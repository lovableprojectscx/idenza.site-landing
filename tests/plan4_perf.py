"""Run from repo root against PERF_CACHE=1 node tests/local_ssr.mjs. Pass output folder."""
import gzip
import json
import subprocess
import sys
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect

local = 'http://127.0.0.1:5293'
out = Path(sys.argv[1])
out.mkdir(exist_ok=True, parents=True)
static = Path('.vercel/output/static')
inventory = []
for file in sorted(static.rglob('*')):
    if not file.is_file():
        continue
    data = file.read_bytes()
    item = dict(path=str(file.relative_to(static)), raw=len(data), gzip9=len(gzip.compress(data, 9)))
    if file.suffix in ('.jpg', '.png', '.webp', '.mp4'):
        item['streams'] = json.loads(subprocess.check_output([
            'ffprobe', '-v', 'error', '-show_entries', 'stream=codec_name,width,height,duration',
            '-of', 'json', str(file)]))['streams']
    inventory.append(item)
(out/'assets.json').write_text(json.dumps(inventory, indent=2))

paths = ['/', '/florerias', '/diseno-web-ayacucho', '/diagnostico', '/proyectos',
         '/proyectos/miraflores', '/blog', '/blog/por-que-mi-pagina-web-no-vende', '/catalogo-whatsapp']
records = []
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=[
        '--disable-background-networking', '--disable-quic', '--proxy-server=http://127.0.0.1:1',
        '--proxy-bypass-list=127.0.0.1', '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1'])
    for path in paths:
        ctx = browser.new_context(viewport={'width':390,'height':844}, is_mobile=True,
                                  has_touch=True, service_workers='block')
        page = ctx.new_page()
        client = ctx.new_cdp_session(page)
        client.send('Network.enable')
        # Avoid Playwright routing: it disables Chromium's HTTP cache.
        client.send('Network.setBlockedURLs', {'urls':['https://*','http://*.com/*','http://*.site/*']})
        pending = {}
        entries = []
        def response(evt):
            r = evt['response']
            if r['url'].startswith(local+'/'):
                pending[evt['requestId']] = dict(path=urlsplit(r['url']).path,
                    conn=r['connectionId'], status=r['status'], cached=r.get('fromDiskCache',False))
        def done(evt):
            e = pending.pop(evt['requestId'],None)
            if e is not None:
                entries.append(dict(**e, size=evt['encodedDataLength']))
        client.on('Network.responseReceived',response)
        client.on('Network.loadingFinished',done)
        def snapshot(stage):
            page.wait_for_timeout(400)
            live = [e for e in entries if e['size']]
            records.append(dict(path=path,stage=stage,requests=len(live),connections=len(set(
                e['conn'] for e in live)),size=sum(e['size'] for e in live),resources=list(entries),
                ttfb=page.evaluate("performance.getEntriesByType('navigation')[0].responseStart")))
            entries.clear()
        for stage in ['cold','warm']:
            page.goto(local+path,wait_until='networkidle')
            page.wait_for_timeout(900)
            snapshot(stage)
            if stage == 'cold':
                page.goto('about:blank')
        if path == "/":
            assert page.locator("#top video").count() == 0
        elif path in paths[:2]:
            v = page.locator('#top video')
            if v.evaluate('v=>v.paused'):
                page.get_by_role('button',name='Reproducir video').click()
            page.wait_for_function("document.querySelector('#top video').currentTime>0")
            page.get_by_role('button',name='Pausar video').click()
            assert v.evaluate('v=>v.paused')
            snapshot('play-pause')
            page.screenshot(path=out/'video.png')
        if path in paths[:3]:
            page.get_by_role('button',name='Pedir orientación gratis').click()
            expect(page.get_by_role('dialog')).to_be_visible()
            page.keyboard.press('Escape')
            snapshot('dialog')
        for y in range(0,page.evaluate('document.body.scrollHeight'),620):
            page.evaluate("y=>window.scrollTo({top:y,behavior:'instant'})",y)
            page.wait_for_timeout(100)
        snapshot('scroll')
        print(path,[(r['stage'],r['size']) for r in records if r['path']==path],flush=True)
        ctx.close()
    (out/'network.json').write_text(json.dumps(records,indent=2))
    browser.close()
