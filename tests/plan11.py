"""Local-only: python tests/plan11.py after 5393. Run from a dedicated evidence directory. Requires Playwright Chromium and FFmpeg."""
from playwright.sync_api import sync_playwright
import sys, json, pathlib
phase = sys.argv[1]
out = pathlib.Path(phase)
out.mkdir(exist_ok=True)
assert phase in ('before', 'after') and sys.argv[2].isdigit()
base = 'http://127.0.0.1:' + sys.argv[2]
records = []
denied = []
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path='/usr/bin/chromium')
    for w, h in [(1363, 936), (390, 844), (320, 640), (360, 800), (430, 932), (768, 1024), (1024, 768), (1280, 800)]:
        ctx = b.new_context(viewport=dict(width=w, height=h), service_workers='block', reduced_motion='reduce' if w == 320 else 'no-preference', **dict(record_video_dir=str(out), record_video_size=dict(width=w, height=h)) if w == 390 and phase == 'after' else {})
        p = ctx.new_page()

        def gate(r):
            if r.request.method == 'GET' and r.request.url.startswith(base + '/'):
                return r.continue_()
            denied.append(r.request.method)
            r.abort()
        ctx.route('**/*', gate)
        assert p.goto(base, wait_until='networkidle').status == 200
        p.evaluate('document.fonts.ready')
        m = p.evaluate("()=>Object.fromEntries(['#top','#planes','#proyectos','#top figure, .example-board','#top a'].map(s=>[s,Math.round(document.querySelector(s).getBoundingClientRect().top)]).concat([['height',document.documentElement.scrollHeight],['width',document.documentElement.scrollWidth]]))")
        print(w, m, flush=True)
        records.append([w, h, m])
        assert m['width'] == w

        def shot(name):
            if w in [320, 360, 390, 430, 768, 1024, 1280, 1363]:
                p.screenshot(path=str(out / f'{name}-{w}.png'))
        shot('hero')
        if w in [390, 1363]:
            p.locator('#top figure, .example-board').screenshot(path=str(out / f'panel-{w}.png'))
        if phase == 'after':
            panel = p.locator('#top figure, .example-board')
            assert m['#top a'] + 54 < h and m['#planes'] < 2 * h
            if w < 640:
                assert p.locator('#planes figure:visible').count() == 0
                assert p.locator('#planes article:visible').count() == 3
                assert panel.locator('img:visible').count() == 1
            else:
                assert p.locator('#planes img').first.bounding_box()['y'] < 3 * h
            assert p.locator("#proyectos a[href^='/proyectos/']").count() >= 5
            assert p.locator('#top a').count() == 3
            assert 'Compresor' not in p.locator('body').inner_text()
            assert m["#top figure, .example-board"] < h-100
            assert panel.locator("img").evaluate_all("els => els.length===2 && els.filter(e=>e.offsetWidth).every(e=>e.complete && e.naturalWidth>0)")
            assert p.locator('#top video').count() == 0
            for a in p.locator('#top a').all():
                assert a.bounding_box()['height'] >= 44
            project = p.locator('#top a[href="/proyectos/miraflores"]')
            project.focus()
            project.press("Enter")
            p.wait_for_url("**/proyectos/miraflores")
            p.wait_for_selector("main h1")
            assert "Miraflores" in p.locator("main h1").inner_text()
            p.go_back(wait_until='networkidle')
            assert p.url == base + '/'
        for s in ['planes', 'proyectos']:
            p.evaluate("s=>scrollTo({top:document.getElementById(s).offsetTop-66,behavior:'instant'})", s)
            p.wait_for_timeout(1100)
            shot(s)
            if w in [390, 1363]:
                p.locator('#' + s).screenshot(path=str(out / f'full-{s}-{w}.png'))
        if phase == 'after':
            p.evaluate("scrollTo({top:0,behavior:'instant'})")
            p.wait_for_timeout(350)
            p.locator('#top a[href="/diagnostico"]').click()
            p.wait_for_url('**/diagnostico')
            p.wait_for_timeout(400)
        ctx.close()
    b.close()
(out / 'measure.json').write_text(json.dumps(dict(records=records, denied=denied), indent=2))
assert not denied
