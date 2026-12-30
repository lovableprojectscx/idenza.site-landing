"""Run against loopback fixture. Never allow external requests or writes."""
from playwright.sync_api import sync_playwright,expect
import sys
base = f"http://127.0.0.1:{int(sys.argv[1])}/"
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path="/usr/bin/chromium")
    for w in (320,360,390,430,639,640):
        p = b.new_page(viewport=dict(width=w,height=844),has_touch=True,is_mobile=True,service_workers="block")
        requests=[]
        def route(r):
            requests.append(r.request.url)
            if r.request.method=="GET" and r.request.url.startswith(base):
                r.continue_()
            else:
                r.abort()
        p.route("**/*",route)
        p.goto(base,wait_until="networkidle")
        img=p.locator(".shop-window picture img")
        url=img.evaluate("async i=>{await i.decode();return i.currentSrc}")
        assert ("mobile-shop" in url)==(w<640) and requests.count(url)==1
        if w<640:
            window=p.locator(".shop-window")
            frame=p.locator("#top figure > div")
            assert window.evaluate("e=>getComputedStyle(e).borderTopWidth==='0px' && getComputedStyle(e).boxShadow==='none' && getComputedStyle(e,'::before').content==='none'")
            assert frame.evaluate("e=>getComputedStyle(e).backgroundColor==='rgba(0, 0, 0, 0)' && getComputedStyle(e).backgroundImage==='none'")
            assert abs(window.bounding_box()["width"]-frame.bounding_box()["width"])<1
            phone=p.locator(".shop-phone img")
            assert not phone.is_visible()
            # Same file serves the visible Miraflores portfolio thumbnail.
            assert requests.count(phone.evaluate("i=>i.src"))<=1
        assert p.evaluate("document.documentElement.scrollWidth===innerWidth")
        link=p.locator("#top a[href='/diagnostico']").first
        link.focus()
        expect(link).to_be_focused()
        assert link.bounding_box()["height"]>=44
        session=p.context.new_cdp_session(p)
        for y in [630,500,380,220,None]:
            session.send("Input.dispatchTouchEvent",dict(type="touchEnd" if not y else "touchStart" if y==630 else "touchMove",touchPoints=[dict(x=150,y=y)] if y else []))
            p.wait_for_timeout(65)
        assert p.evaluate("scrollY>0")
        print(w,url.split("/")[-1],"OK",flush=True)
        p.close()
    b.close()
