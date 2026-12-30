"""Local Chromium checks with all external traffic and actual submissions blocked."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

origin = "http://127.0.0.1:5293/"
out = os.getenv("IDENZA_SHOTS")


def route_request(route):
    r = route.request
    if not r.url.startswith(origin):
        return route.abort()
    if r.method == "GET":
        return route.continue_()
    if "_serverFn" in r.url and r.method == "POST":
        if defer:
            queue.append(route)
            return
        return route.fulfill(json={"result": {"status": "unknown"}})
    return route.abort()


def shot(name):
    if out:
        page.wait_for_timeout(450)
        page.screenshot(path=str(Path(out) / (name + ".png")), animations="disabled")


def fit():
    actual = page.evaluate("document.documentElement.scrollWidth")
    assert actual <= width, (page.url, actual, width)


def reachable(loc):
    loc.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
    page.wait_for_timeout(100)
    assert loc.evaluate("""e=>{
        const r=e.getBoundingClientRect();
        return r.left>=0 && r.right<=innerWidth+1 &&
          e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))
    }"""), (page.url, loc, loc.bounding_box())


def menu():
    button = page.locator("[aria-controls=menu-movil]")
    panel = page.locator("#menu-movil")
    if width >= 1024:
        expect(button).to_be_hidden()
        expect(page.locator("header nav[aria-label=Principal]")).to_be_visible()
        return
    expect(button).to_have_attribute("aria-expanded", "false")
    button.press("Enter")
    expect(button).to_have_attribute("aria-expanded", "true")
    expect(panel).to_be_visible()
    if path == "" and width == 390:
        shot("03-menu")
    page.keyboard.press("Tab")
    expect(panel.locator("a").first).to_be_focused()
    page.keyboard.press("Escape")
    expect(button).to_be_focused()
    expect(panel).to_be_hidden()
    button.click()
    button.click()
    expect(panel).to_be_hidden()


def popup():
    dialog = page.get_by_role("dialog")
    trigger = page.get_by_role("button", name="Pedir orientación gratis")
    page.mouse.move(100, 1)
    page.evaluate("window.scrollTo({top:document.body.scrollHeight/2,behavior:'instant'})")
    page.wait_for_timeout(4200)
    expect(dialog).to_have_count(0)
    reachable(trigger)
    trigger.press("Enter")
    expect(dialog).to_have_attribute("aria-modal", "true")
    expect(page.locator("#popup-whatsapp")).to_be_focused()
    if width == 390:
        shot("04-reporte")
    fit()
    for key in ["Tab"]*8 + ["Shift+Tab"]*8:
        page.keyboard.press(key)
        assert dialog.evaluate("e=>e.contains(document.activeElement)")
    original = page.evaluate("scrollY")
    page.mouse.move(1, 1)
    page.mouse.wheel(0, 400)
    page.wait_for_timeout(250)
    assert abs(page.evaluate("scrollY")-original) < 2
    page.keyboard.press("Escape")
    expect(trigger).to_be_focused()
    trigger.click()
    page.get_by_role("button", name="Cerrar ventana").click()
    expect(trigger).to_be_focused()
    expect(dialog).to_have_count(0)


def video_controls():
    video = page.locator("#top video")
    assert video.evaluate("v=>v.paused && !v.autoplay && !!v.poster")
    assert page.evaluate("window.playCount") == 0
    play = page.get_by_role("button", name="Reproducir video")
    reachable(play)
    play.click()
    page.wait_for_function("document.querySelector('#top video').currentTime>0")
    page.get_by_role("button", name="Pausar video").press("Enter")
    expect(play).to_be_visible()
    assert video.evaluate("v=>v.paused")
    page.evaluate("window.scrollTo({top:0,behavior:'instant'})")


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path="/usr/bin/chromium")
    for width in map(int, os.getenv("WIDTHS", "320 390 768 1280").split()):
        defer = False
        queue = []
        page = browser.new_page(viewport={"width":width, "height":844}, has_touch=width<1024,
                                is_mobile=width<1024, reduced_motion="reduce", service_workers="block")
        page.set_default_timeout(20000)
        page.route("**/*", route_request)
        page.add_init_script("""window.playCount=0;
          const original=HTMLMediaElement.prototype.play;
          HTMLMediaElement.prototype.play=function(){window.playCount++;return original.call(this)}""")
        for path in ["", "florerias", "diseno-web-ayacucho", "contacto", "diagnostico"]:
            page.goto(origin+path, wait_until="networkidle", timeout=60000)
            page.wait_for_function("document.querySelector('main h1')?.checkVisibility({opacityProperty:true})")
            fit()
            expect(page.locator("main#contenido")).to_have_count(1)
            expect(page.locator("a[href='#contenido']")).to_have_count(1)
            if not path:
                expect(page.locator("h1")).to_contain_text("Diseñamos webs para tu negocio")
                desc = page.get_by_text("Muestra tus servicios", exact=False)
                assert desc.bounding_box()["y"]+desc.bounding_box()["height"]<=844
                if width in [390,1280]:
                    shot("01-inicio-movil" if width==390 else "02-inicio-escritorio")
                page.locator("a[href='#contenido']").press("Enter")
                expect(page.locator("main")).to_be_focused()
            menu()
            if path == "florerias":
                video_controls()
            elif not path:
                expect(page.locator("#top video")).to_have_count(0)
            if not path:
                popup()
                for link in page.locator("#planes a[data-solution]").all():
                    reachable(link)
                    expect(link).to_contain_text("WhatsApp")
            if path in ["contacto","diagnostico"]:
                form = page.locator("main form")
                expect(form.locator("a[href='/politica-de-privacidad']")).to_be_visible()
                for field in form.locator("input, textarea, button").all():
                    reachable(field)
                if path == "diagnostico" and width in [320,390]:
                    page.set_viewport_size({"width":width,"height":1450})
                    page.evaluate("window.scrollTo({top:0,behavior:'instant'})")
                    if width == 320:
                        shot("05-diagnostico-320")
                    else:
                        form.locator("#nombre").fill("Prueba ficticia · simulación")
                        form.locator("#whatsapp").fill("9"*9)
                        form.locator("button[type=submit]").click()
                        expect(form).to_contain_text("No vuelvas a enviarla")
                        shot("06-pendiente")
                    page.set_viewport_size({"width":width,"height":844})
            fit()
            print(width, path or "/", "OK", flush=True)
        if width == 390:
            # Visit home via the logo. Back must dismiss the in-flight dialog.
            page.locator("header a[href='/']").first.click()
            page.wait_for_url(origin)
            defer = True
            page.get_by_role("button", name="Pedir orientación gratis").click()
            page.locator("#popup-whatsapp").fill("9"*9)
            page.get_by_role("checkbox").check()
            with page.expect_request(lambda r: r.method=="POST"):
                page.locator("form button[type=submit]").click()
            page.go_back(wait_until="commit")
            page.wait_for_url(origin+"diagnostico")
            expect(page.get_by_role("dialog")).to_have_count(0)
            assert len(queue)==1
            queue.pop().fulfill(json={"result":{"status":"accepted"}})
            page.wait_for_function("localStorage.getItem('idza_popup_submitted')==='true'")
            expect(page.get_by_role("dialog")).to_have_count(0)
            expect(page.get_by_text("Solicitud enviada")).to_have_count(0)
            print("Back during submission OK", flush=True)
        page.close()
    if 390 in map(int, os.getenv("WIDTHS", "320 390 768 1280").split()):
        page = browser.new_page(viewport={"width":390,"height":844}, service_workers="block")
        page.route("**/*", route_request)
        for path in ("", "florerias"):
            page.emulate_media(reduced_motion="no-preference")
            page.goto(origin+path,wait_until="networkidle",timeout=60000)
            if path:
                video = page.locator("#top video")
                assert video.evaluate("v=>v.paused && !v.currentSrc && !!v.poster")
                page.get_by_role("button",name="Reproducir video").click()
                page.wait_for_function("document.querySelector('#top video').currentTime>0")
                page.emulate_media(reduced_motion="reduce")
                page.wait_for_function("document.querySelector('#top video').paused")
            else:
                expect(page.locator("#top figure img")).to_have_count(2)
            page.locator("[aria-controls=menu-movil]").click()
            page.locator("#menu-movil a[href='/diagnostico']").click()
            page.wait_for_url(origin+"diagnostico")
            expect(page.locator("#menu-movil")).to_be_hidden()
            print(path or "/", "motion change and menu navigation OK",flush=True)
        page.goto(origin+"ruta-inexistente-prueba", wait_until="networkidle")
        expect(page.get_by_text("Página no encontrada")).to_be_visible()
        page.close()
    browser.close()
