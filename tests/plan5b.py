"""Run python tests/plan5b.py OUTPUT against tests/local_ssr.mjs. No external navigation."""
import json
import sys
from pathlib import Path
from urllib.parse import parse_qs, urlsplit
from playwright.sync_api import sync_playwright, expect

base = 'http://127.0.0.1:5293'
out = Path(sys.argv[1])
out.mkdir(parents=True,exist_ok=True)
catalog = '/catalogo-whatsapp'
contexts = {'/':'para mi negocio', '/florerias':'para mi florería',
            '/diseno-web-ayacucho':'en Ayacucho', catalog:'variantes y extras'}
names = ['Web de servicios','Catálogo web a medida','Tienda online']
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium')
    p = browser.new_page(reduced_motion='reduce', service_workers='block')
    p.route('**/*', lambda r:r.continue_() if r.request.method=='GET' and
            r.request.url.startswith(base+'/') else r.abort())
    for width in (320,390,640,768,851,1024,1280):
        p.set_viewport_size(dict(width=width,height=900))
        messages = {}
        for path,context in contexts.items():
            print(width,path,flush=True)
            resp = p.goto(base+path,wait_until='networkidle')
            assert resp.status==200
            p.evaluate('document.fonts.ready')
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(path,width)
            assert p.locator('main h1').count()==1
            anchors = p.locator('a[data-solution]')
            labels = [names[1]] if path==catalog else names
            expect(anchors).to_have_count(len(labels))
            for a,label in zip(anchors.all(),labels):
                expect(a).to_be_visible()
                assert a.get_attribute('data-solution')==label
                url = urlsplit(a.get_attribute('href'))
                assert (url.scheme,url.netloc,url.path)==('https','wa.me','/51921585977')
                msg = parse_qs(url.query)['text'][0]
                assert all(word in msg for word in [label,context,'cotización anual personalizada','diagnóstico'])
                messages[path+' '+label] = msg
            if path != catalog:
                plans = p.locator('#planes')
                expect(plans.locator('a[href="/diagnostico"]')).to_be_visible()
                if path=='/':
                    p.locator('footer a[href="/#planes"]').click()
                    p.wait_for_url(base+'/#planes')
                if width==1280 or (width==390 and path=='/'):
                    p.evaluate("document.querySelector('#planes').scrollIntoView({behavior:'instant'})")
                    p.wait_for_timeout(400)
                    plans.screenshot(path=out/((path[1:] or 'inicio')+'-planes-'+str(width)+'.png'))
                plans.locator('a[href="/catalogo-whatsapp"]').click()
                expect(p).to_have_url(base+catalog)
            else:
                expect(p.locator('main h1')).to_contain_text('Catálogo web a medida')
                expect(p.locator('main')).to_contain_text('Abrir el chat no reserva')
                if width in [390,1280]:
                    p.screenshot(path=out/f'catalogo-{width}.png',full_page=True)
                p.locator('a[href="#contenido"]').press('Enter')
                expect(p.locator('main')).to_be_focused()
                if width<1024:
                    toggle = p.locator('[aria-controls=menu-movil]')
                    toggle.press('Enter')
                    p.keyboard.press('Tab')
                    expect(p.locator('#menu-movil a').first).to_be_focused()
                    p.keyboard.press('Escape')
                    expect(toggle).to_be_focused()
                case = p.locator('main a[href="/proyectos/miraflores"]')
                case.click()
                expect(p.locator('main h1')).to_contain_text('Miraflores')
                p.go_back(wait_until='networkidle')
                p.locator('main a[href="/diagnostico"]').first.click()
                expect(p.locator('main form')).to_be_visible()
        assert len(set(messages.values()))==10
        print(width,'OK',flush=True)
    (out/'cta.json').write_text(json.dumps(messages,ensure_ascii=False,indent=2))
    assert p.goto(base+'/precios-diseno-web',wait_until='networkidle').status==404
    p.screenshot(path=out/'404-precios.png')
    browser.close()
