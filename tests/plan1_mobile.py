"""Run with Python Playwright and Chromium against local build (tests/local_ssr.mjs) on port 5293."""
from urllib.parse import parse_qs, urlsplit
from playwright.sync_api import sync_playwright

origin = "http://127.0.0.1:5293/"
plans = ["Web de servicios", "Catálogo web a medida", "Tienda online"]


from playwright.sync_api import expect
from pathlib import Path
import os

shots = os.getenv("IDENZA_SHOTS")
topics = {"": "diagnóstico gratuito", "contacto": "contacto", "diagnostico": "diagnóstico gratuito"}


def intercept(route):
    req = route.request
    if not req.url.startswith(origin):
        return route.abort()
    if req.method == "GET":
        return route.continue_()
    if req.method == "POST" and "_serverFn" in req.url:
        calls.append(req.method)
        if outcome == "offline":
            return route.abort()
        return route.fulfill(json={"result": {"status": outcome, "retryAfterMs": 1800}})
    route.abort()


def check_width():
    actual = page.evaluate("document.documentElement.scrollWidth")
    assert actual <= width, (path, width, actual)


def capture(name, target):
    target.evaluate("el => el.scrollIntoView({block:'center',behavior:'instant'})")
    page.wait_for_timeout(900)
    assert target.evaluate("el => el.checkVisibility({opacityProperty:true})")
    page.screenshot(path=str(Path(shots) / (name+".png")), animations="disabled")


def check_form():
    global outcome
    if not path:
        page.evaluate("window.scrollTo({top:0,behavior:'instant'})")
        page.get_by_role("button", name="Pedir orientación gratis", exact=False).click()
        form = page.locator("form:has(#popup-whatsapp)")
        form.locator("input[type=checkbox]").check()
    else:
        form = page.locator("main form")
        page.wait_for_function("el => el.checkVisibility({opacityProperty:true})", arg=form.element_handle(), timeout=30000)
        if shots and path == "diagnostico" and width == 390 and final == "accepted":
            capture("03-diagnostico", form)
        form.locator("input[type=text]").first.fill("Prueba ficticia · simulación")
    number = form.locator("input[type=tel]")
    submit = form.locator("button[type=submit]")
    number.fill("abc")
    submit.click()
    form.locator("[role=alert], [role=status]").filter(has_text="9 dígitos").first.wait_for()
    assert not calls
    number.fill("9" * 9)
    for outcome in (["rejected", "cooldown", final] if final == "accepted" else [final]):
        before = len(calls)
        submit.click()
        if outcome == "accepted":
            page.get_by_text("Solicitud enviada", exact=False).first.wait_for()
            if not path:
                expect(page.get_by_role("button", name="Cerrar", exact=True)).to_be_focused()
            else:
                expect(submit).to_be_disabled()
        else:
            pending = outcome in ("unknown", "offline")
            link = form.locator("a[href^='https://wa.me/']")
            expect(link).to_be_visible()
            expect(submit).to_be_disabled()
            url = urlsplit(link.get_attribute("href"))
            assert url.netloc == "wa.me" and url.path == "/51921585977"
            topic = topics[path]
            message = (f"Hola IDENZA, ¿pueden verificar si recibieron mi solicitud de {topic}?"
                       if pending else f"Hola IDENZA, quisiera consultar sobre {topic}.")
            assert parse_qs(url.query) == {"text": [message]}
            if pending:
                expect(form).to_contain_text("No vuelvas a enviarla")
                expect(form).not_to_contain_text("Reintenta")
            else:
                expect(form).to_contain_text("Envío en pausa" if outcome == "cooldown" else "no aceptó")
                expect(submit).to_be_enabled()
        assert len(calls) == before + 1 and page.url == origin + path
        check_width()
        if shots and path == "diagnostico" and width == 390 and outcome == final:
            capture("04-aceptada-simulada" if final == "accepted" else "05-pendiente-simulada", form)
    print(width, path or "popup", final, len(calls), flush=True)


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path="/usr/bin/chromium")
    for width in map(int, os.getenv("WIDTHS","390 320 768 1280").split()):
        for path in ["", "florerias", "diseno-web-ayacucho", "contacto", "diagnostico"]:
            page = browser.new_page(viewport={"width": width, "height": 1080 if width==390 else 844},
                                    is_mobile=width<1000, has_touch=width<1000,
                                    reduced_motion="reduce", service_workers="block")
            page.set_default_timeout(30000)

            page.route("**/*", intercept)
            calls = []
            page.goto(origin + path, wait_until="networkidle", timeout=60000)
            check_width()
            if path in ["", "florerias", "diseno-web-ayacucho"]:
                local = path == "diseno-web-ayacucho"
                anchors = page.locator("#planes a[data-solution]")
                labels = plans
                assert anchors.count() == len(labels)
                for a, label in zip(anchors.all(), labels):
                    url = urlsplit(a.get_attribute("href"))
                    assert url.netloc == "wa.me" and url.path == "/51921585977"
                    assert label in parse_qs(url.query)["text"][0]
                if not local:
                    demo = page.get_by_text("Vista de ejemplo · datos ilustrativos") if path else page.locator("#top figcaption")
                    expect(demo).to_be_visible()
                    page.wait_for_function("el => el.checkVisibility({opacityProperty:true})", arg=demo.element_handle())
                if shots and not path and width == 1280:
                    capture("01-planes",page.locator("#planes"))
                if shots and not path and width == 390:
                    capture("02-ejemplo",demo.locator("xpath=ancestor::section"))
            if path in topics:
                for final in ["accepted","offline" if width == 320 else "unknown"]:
                    if final != "accepted":
                        calls = []
                        page.evaluate("localStorage.removeItem('idza_popup_submitted')")
                        page.reload(wait_until="networkidle",timeout=60000)
                    check_form()
            page.close()
    browser.close()
