"""Plan 14/14.1: GET-only service catalog responsive and keyboard-route regression.
Run against tests/plan13-local-release.mjs on a local release build.
Before commit: python tests/plan14.py before; after candidate: python tests/plan14.py candidate.
"""
import os,json,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
version=sys.argv[1]
root=Path(os.environ.get('EVIDENCE','plan14-evidence'))
root.mkdir(parents=True,exist_ok=True)
base=os.environ.get('BASE','http://127.0.0.1:5750').rstrip('/')
web=['/web-de-servicios','/catalogo-whatsapp','/tiendas-online']
creative=['/identidad-visual','/diseno-grafico','/edicion-de-video']
routes=web+creative
records=[]
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM','/tmp/chromium'),args=['--no-sandbox'])
    for w,h in [(320,844),(390,844),(430,932),(640,844),(768,1024),(932,747),(1280,900),(1363,936)]:
        c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=1,reduced_motion='reduce',service_workers='block')
        p=c.new_page();blocked=[];errors=[]
        def guard(r):
            if r.request.method=='GET' and r.request.url.startswith(base+'/'):r.continue_()
            else:blocked.append((r.request.method,r.request.url));r.abort()
        p.route('**/*',guard);p.on('pageerror',lambda e:errors.append(str(e)))
        r=p.goto(base+'/servicios',wait_until='networkidle');assert r.status==200
        p.evaluate("document.fonts.ready")
        p.locator('main img').evaluate_all("async es=>{for(const e of es){if(e.offsetWidth){e.loading='eager';try{await e.decode()}catch{}}}}")
        m=p.evaluate("""()=>({width:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,mainHeight:document.querySelector('main').offsetHeight,h1:document.querySelector('h1').textContent,body:document.querySelector('main').innerText,hero:document.querySelector('.s13-hub-hero').getBoundingClientRect().height,groups:[...document.querySelectorAll('section#web,section#marca-contenido')].map(e=>({id:e.id,y:e.offsetTop,height:e.offsetHeight})),cards:[...document.querySelectorAll('.s13-tile')].map(e=>({url:e.getAttribute('href'),title:e.querySelector('h3').textContent,imgWidth:e.querySelector('img').offsetWidth,imgHeight:e.querySelector('img').offsetHeight,w:e.offsetWidth,h:e.offsetHeight,y:Math.round(e.getBoundingClientRect().top+scrollY),imageLoaded:e.querySelector('img').naturalWidth>0,currentSrc:e.querySelector('img').currentSrc,titleFont:getComputedStyle(e.querySelector('h3')).fontSize}))})""")
        assert m['width']==w,(w,m['width'])
        assert p.locator('h1').count()==1
        assert len(m['cards'])==6 and all(t['imageLoaded'] for t in m['cards'])
        assert sorted(t['url'] for t in m['cards'])==sorted(routes)
        assert p.locator('link[rel=canonical]').get_attribute('href')=='https://www.idenza.site/servicios'
        assert len(m['groups'])==2
        assert not errors
        assert all(method=='GET' for method,url in blocked)
        p.screenshot(path=str(root/f'{version}-top-{w}.png'),animations='disabled')
        p.screenshot(path=str(root/f'{version}-full-{w}.png'),full_page=True,animations='disabled')
        if version=='before':
            # Old page had no visible category shortcut; use the existing section ID
            # to capture the same creative group at the same header offset.
            p.evaluate("window.scrollTo(0,document.querySelector('#marca-contenido').offsetTop-80)")
            p.screenshot(path=str(root/f'{version}-section1-{w}.png'),animations='disabled')
        else:
            assert p.locator('nav.s14-family-jumps a').count()==2
            if version=='plan141':
                assert p.locator('.s14-tile-link').count()==0
                assert p.locator('.s14-tile-arrow').count()==6
                assert p.locator('.s14-tile').evaluate_all("cards=>cards.every(e=>getComputedStyle(e).backgroundColor==='rgba(0, 0, 0, 0)' && getComputedStyle(e).borderTopWidth==='0px')")
                assert p.locator('.s14-tile h3 span').count()==6
            assert all('-480' in card['currentSrc'] for card in m['cards'][3:]),(w,m['cards'][3:])
            assert p.locator('header nav[aria-label="Principal"]').is_visible()==(w>=1280)
            assert p.locator('.s14-tile').evaluate_all("""cards=>cards.every(card=>{
              const box=card.getBoundingClientRect();
              return [...card.querySelectorAll('h3,h3 span,.s14-tile-arrow,p,img,figcaption,.s14-tile-link')].every(el=>{
                const r=el.getBoundingClientRect();
                return r.left>=box.left-1 && r.right<=box.right+1 &&
                  r.top>=box.top-1 && r.bottom<=box.bottom+1 &&
                  el.scrollWidth<=el.clientWidth+1;
              });
            })"""),w
            assert len(set(p.locator('.s14-tile').evaluate_all("cards=>cards.map(e=>e.getAttribute('aria-label'))")))==6
            # All category buttons visible initially and at least 44×44.
            for anchor,target in [('#web',0),('#marca-contenido',1)]:
                button=p.locator(f'nav.s14-family-jumps a[href="{anchor}"]')
                box=button.bounding_box();assert box['width']>=44 and box['height']>=44 and box['y']+box['height']<=h,(w,box)
                button.focus();button.press('Enter')
                p.wait_for_function(f'location.hash==="{anchor}"')
                p.wait_for_timeout(100)
                group=p.locator('section'+anchor)
                assert group.bounding_box()['y']>=64,(w,anchor,group.bounding_box())
                assert p.evaluate("document.activeElement.id") == anchor[1:]
                assert group.bounding_box()['y']<h*.5,(w,anchor,group.bounding_box())
                if anchor=='#marca-contenido' and w in [320,390]:
                    last=group.locator('.s14-tile').last.bounding_box()
                    assert last['y']+last['height']<=h,(w,last)
                p.screenshot(path=str(root/f'{version}-section{target}-{w}.png'),animations='disabled')
                p.evaluate("window.scrollTo(0,0)")
            for path in routes:
                p.goto(base+'/servicios',wait_until='networkidle')
                link=p.locator(f'.s13-tile[href="{path}"]')
                link.focus()
                assert link.evaluate('e=>document.activeElement===e')
                assert link.evaluate('e=>getComputedStyle(e).outlineStyle')!='none'
                link.press('Enter')
                p.wait_for_url(base+path)
                assert p.locator('h1').count()==1
                assert p.locator('link[rel=canonical]').get_attribute('href')=='https://www.idenza.site'+path
                assert p.locator('main').inner_text().strip()
            assert not errors,(w,errors)
            assert all(method=='GET' for method,url in blocked),(w,blocked)
        records.append(dict(viewport=w,screenHeight=h,**m,blocked=blocked,errors=errors))
        print(w,'PASS',m['height'],m['mainHeight'],m['hero'],[(g['id'],g['y']) for g in m['groups']],flush=True)
        c.close()
    if version!='before':
        # Repeat the hub's paths without client JavaScript: all routes and anchors are present
        # in the server HTML. The GET-only guard remains in place.
        c=b.new_context(viewport={'width':390,'height':844},java_script_enabled=False,service_workers='block')
        p=c.new_page(); p.route('**/*',guard)
        assert p.goto(base+'/servicios').status==200
        assert p.locator('h1').inner_text()=='Servicios de diseño web, marca y contenido'
        assert sorted(p.locator('.s13-tile').evaluate_all("els=>els.map(e=>e.getAttribute('href'))"))==sorted(routes)
        assert p.locator('.s14-family-jumps a[href="#marca-contenido"]').count()==1
        assert p.locator('section#marca-contenido .s14-tile').count()==3
        assert 'Muestra editorial' in p.locator('section#marca-contenido').inner_text()
        assert 'Piloto' in p.locator('section#marca-contenido').inner_text()
        c.close()
        print('SSR/no-JS hub PASS',flush=True)
    b.close()
(root/f'{version}.json').write_text(json.dumps(records,indent=2,ensure_ascii=False))
