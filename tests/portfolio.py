"""Run python tests/portfolio.py OUT with the local SSR build on 5293."""
from pathlib import Path
import json, re, sys
from playwright.sync_api import sync_playwright, expect
root="http://127.0.0.1:5293"
out=Path(sys.argv[1])
out.mkdir(exist_ok=True,parents=True)
work={"rtj-maquinarias":"RTJ Maquinarias S.A.C.","max-global":"Max Global","miraflores":"Miraflores Boutique Floral","gerenciaglobal":"Grupo Gerencia Global","vadillo":"Fabio Vadillo"}
links={"gerenciaglobal":"https://www.grupogerenciaglobal.com/","miraflores":"https://floreriamiraflores.com/","vadillo":"https://www.vadillobroker.com/"}
retired=['bocafest','velorio','sorpresas']
records=[]
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='/usr/bin/chromium')
    ctx=b.new_context(service_workers='block',reduced_motion='reduce')
    blocked=[]
    def gate(r):
        if r.request.method=='GET' and r.request.url.startswith(root+'/'):return r.continue_()
        blocked.append(r.request.method)
        return r.abort()
    ctx.route('**/*',gate)
    p=ctx.new_page()
    p.set_default_timeout(8000)
    for width in [390,1280,320,640,768,851,1024,1715]:
        p.set_viewport_size({'width':width,'height':844})
        for slug in ['inicio','proyectos',*work]:
            path='/' if slug=='inicio' else '/proyectos' if slug=='proyectos' else '/proyectos/'+slug
            response=p.goto(root+path,wait_until='networkidle')
            assert response.status==200
            assert not re.search('bocafest|velorio|sorpresas|ZSXn1HPp5',response.text(),re.I),path
            assert p.locator('link[rel=canonical]').get_attribute('href')=='https://www.idenza.site'+path
            assert p.locator('main h1').count()==1
            if slug in work:
                expect(p.locator('main h1')).to_have_text(work[slug])
                hrefs=p.locator('main a[target="_blank"]').evaluate_all('els=>els.map(e=>e.href)')
                assert hrefs==([links[slug]] if slug in links else []),(slug,hrefs)
                if slug=='max-global':assert 'Esquema ilustrativo' in p.locator('main').inner_text()
            else:
                hrefs=p.locator('main a[href^="/proyectos/"]').evaluate_all('els=>els.map(e=>e.pathname)')
                assert hrefs==['/proyectos/'+s for s in work],hrefs
            if slug in work:
                gallery=p.locator("main section figure")
                assert gallery.count()==(2 if slug=="rtj-maquinarias" else 1)
                for figure in gallery.all():
                    figure.evaluate("el=>el.scrollIntoView({block:'center',behavior:'instant'})")
                    expect(figure.locator("img")).to_be_visible()
            for image in p.locator('main figure img,main img[alt^="RTJ"]').all():
                image.evaluate("async el=>{el.scrollIntoView({block:'center',behavior:'instant'});await el.decode()}")
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(slug,width)
            records.append([slug,width,p.locator('main h1').inner_text(),p.locator('main figure img').evaluate_all('els=>els.map(e=>e.currentSrc)')])
            if width in (390,1280):
                p.evaluate('window.scrollTo({top:0,behavior:"instant"})')
                p.wait_for_timeout(450)
                p.screenshot(path=out/f'{slug}-{width}.png',full_page=slug!='inicio',animations='disabled')
                if slug=='inicio':
                    p.locator('#proyectos').evaluate('el=>el.scrollIntoView({behavior:"instant"})')
                    p.wait_for_timeout(450)
                    p.locator('#proyectos').screenshot(path=out/f'seleccion-{width}.png')
        print(width,'OK',flush=True)
    for slug in retired:
        assert p.goto(root+'/proyectos/'+slug,wait_until='networkidle').status==404
        expect(p.locator('h1')).to_have_text('404')
        assert not p.locator('img,iframe,link[rel=canonical],meta[property="og:url"]').count()
        if slug==retired[0]:p.screenshot(path=out/'retirado.png')
        p.get_by_role('link',name='Ver proyectos',exact=True).first.click()
        expect(p).to_have_url(root+'/proyectos')
    for slug in work:
        p.locator(f'main a[href="/proyectos/{slug}"]').click()
        expect(p.locator('main h1')).to_have_text(work[slug])
        p.locator('main a[href="/proyectos"]').first.click()
        expect(p).to_have_url(root+'/proyectos')
    assert not blocked,blocked
    print('56 route/viewports, 3 withdrawn and 5 internal links OK; no external requests or POST')
    (out/'checks.json').write_text(json.dumps(records,indent=2))
    b.close()
