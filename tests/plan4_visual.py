"""Local build checks, no form posts, service workers or third-party requests."""
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright, expect

base = 'http://127.0.0.1:5293/'
out = Path(sys.argv[1])
final = out.name == 'after'
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path='/usr/bin/chromium')
    p = b.new_page(reduced_motion='reduce',service_workers='block')
    media = []
    def filter_request(r):
        if not r.request.url.startswith(base) or r.request.method != 'GET':
            return r.abort()
        if '.mp4' in r.request.url:
            media.append(r.request.url)
        return r.continue_()
    p.route('**/*',filter_request)
    def visit(path):
        p.goto(base+path,wait_until='networkidle')
        p.evaluate("document.fonts.ready")
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"), path
        expect(p.locator('h1')).to_be_visible()
    def capture(label):
        p.wait_for_timeout(600)
        p.screenshot(path=out/(label+'.png'),animations='disabled')
    for width in (320,390,768,1280):
        p.set_viewport_size({'width':width,'height':844})
        for path in ('','florerias','diseno-web-ayacucho','diagnostico','proyectos/miraflores'):
            visit(path)
            capture((path.split('/')[-1] or 'inicio')+'-'+str(width))
            if not path:
                p.locator('footer a[href="/#planes"]').click()
                p.wait_for_url(base+'#planes')
                expect(p.locator('#planes a[data-solution]')).to_have_count(3)
        print(width,'OK',flush=True)
    assert not media
    if final:
        p.set_viewport_size({'width':320,'height':844})
        p.emulate_media(reduced_motion='no-preference')
        for path in ('','florerias'):
            for _ in range(3):
                visit(path)
                button=p.locator('[aria-controls=menu-movil]')
                button.press('Enter')
                expect(button).to_have_attribute('aria-expanded','true')
                p.keyboard.press('Escape')
                expect(button).to_be_focused()
                button.click()
                expect(p.locator('#menu-movil')).to_be_visible()
                button.click()
                expect(p.locator('#menu-movil')).to_be_hidden()
            assert not media
            if not path:
                expect(p.locator('video')).to_have_count(0)
                continue
            p.get_by_role('button',name='Reproducir video').click()
            p.wait_for_function("document.querySelector('video').currentTime>0")
            assert media and all(x.endswith('.mp4') for x in media)
            p.get_by_role('button',name='Pausar video').click()
            assert p.locator('video').evaluate('v=>v.paused')
            media.clear()
        print('Repeated menus and on-demand playback OK')
        p.set_viewport_size({'width':390,'height':844})
        visit('florerias')
        total = p.locator('.demo-total')
        p.wait_for_timeout(2500)
        expect(total).to_have_text('S/ 65')
        total.evaluate("el=>el.scrollIntoView({block:'center',behavior:'instant'})")
        expect(total).to_have_text('S/ 80',timeout=6000)
        p.evaluate("window.scrollTo({top:0,behavior:'instant'})")
        p.wait_for_timeout(2600)
        expect(total).to_have_text('S/ 80')
        p.emulate_media(reduced_motion='reduce')
        total.evaluate("el=>el.scrollIntoView({block:'center',behavior:'instant'})")
        p.wait_for_timeout(2500)
        expect(total).to_have_text('S/ 80')
        print('Phone animation runs only on screen with motion allowed')
    b.close()
