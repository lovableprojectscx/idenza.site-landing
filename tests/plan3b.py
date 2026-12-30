"""Run after npm run build and node tests/local_ssr.mjs. No external requests."""
import re
import json
import os
from pathlib import Path
from urllib.parse import urlsplit, parse_qs
from xml.etree import ElementTree
from playwright.sync_api import sync_playwright, expect

local = "http://127.0.0.1:5293"
host = "https://www.idenza.site"
query = "?utm_source=prueba&utm_campaign=abc&ref=uno%20dos"
cases = ["rtj-maquinarias","max-global","miraflores","gerenciaglobal","vadillo"]
project_paths = ["/proyectos/" + slug for slug in cases]
article = "/blog/por-que-mi-pagina-web-no-vende"
schemas = {"/": "Organization", "/catalogo-whatsapp": "Service", "/diseno-web-ayacucho": "Service", "/florerias": "Service",
           "/fundador": "Person", article: "Article"}
paths = list(schemas) + ["/proyectos", "/blog", "/diagnostico", "/contacto"] + project_paths
invalid = ["/prueba-3a-ausente", "/blog/prueba-3a-ausente"] + [
    "/proyectos/" + slug for slug in ("prueba-3a-ausente", "constructor", "__proto__", "toString")]
invalid += ["/proyectos/vadillo/extra", article + "/extra", "/florerias/extra"]
invalid += ["/precios-diseno-web", "/catalogo-whatsapp/extra"]
retired=["/proyectos/"+s for s in ("bocafest","velorio","sorpresas")]
invalid+=retired
out = os.getenv("IDENZA_SHOTS")


def inspect(page, path):
    title = page.title()
    visible=page.locator("body").evaluate("e=>{let x=e.cloneNode(true);x.querySelectorAll('script,style').forEach(s=>s.remove());const w=document.createTreeWalker(x,NodeFilter.SHOW_TEXT);let parts=[];while(w.nextNode())parts.push(w.currentNode.data);return parts.join(' ')}")
    refs=page.locator("a,img,iframe,meta").evaluate_all("els=>els.map(e=>e.outerHTML).join(' ')")
    assert not re.search("bocafest|velorio|sorpresas|ZSXn1HPp5",visible+refs+title,re.I),(path,re.findall(".{0,30}(?:sorpresas|bocafest|velorio|ZSXn1HPp5).{0,35}",visible+refs+title,re.I))
    if path in retired:
        assert page.locator('a[href="/proyectos"]').count()>=1
        assert not page.locator('img,iframe').count()
    canonical = page.locator("link[rel=canonical]").evaluate_all("els=>els.map(e=>e.getAttribute('href'))")
    og = page.locator("meta[property='og:url']").evaluate_all("els=>els.map(e=>e.content)")
    ld = [json.loads(x) for x in page.locator('script[type="application/ld+json"]').all_text_contents()]
    assert title and page.locator("title").count() == 1, path
    if path in invalid:
        assert not (canonical or og or ld) and "404" in title, (path, title, canonical)
        assert "Miraflores" not in page.locator("body").inner_text()
        assert page.locator("h1").inner_text() == "404", path
    else:
        assert canonical == og == [host + path], (path, canonical, og)
        assert "404" not in title and not page.locator('meta[content*="404"]').count(), path
        assert not page.locator('meta[name=robots][content*="noindex"]').count()
        assert [x["@type"] for x in ld] == ([schemas[path]] if path in schemas else []), (path, ld)
        for data in ld:
            assert data["url"] == host + path and data["@context"] == "https://schema.org"
        assert "Offer" not in json.dumps(ld)
        stale = r"mensual|catálogo único|pago único|S/\s*(850|500|149|1,?650|2,?900)\b|DIZI|más solicitado|cero comisiones|pedido pagado"
        copy = title
        copy += page.locator("body").evaluate("e=>{let x=e.cloneNode(true);x.querySelectorAll('script,style').forEach(s=>s.remove());const w=document.createTreeWalker(x,NodeFilter.SHOW_TEXT);let parts=[];while(w.nextNode())parts.push(w.currentNode.data);return parts.join(' ')}")
        copy += page.locator("meta").evaluate_all("els=>els.map(e=>e.content).join(' ')")
        assert not re.search(stale,copy,re.I), (path,re.search(stale,copy,re.I))
        if path in ["/", "/florerias", "/diseno-web-ayacucho"]:
            plans = page.locator("#planes").text_content()
            assert all(t in plans for t in ("Web de servicios", "Catálogo web a medida", "Tienda online", "primer año", "renovación"))
            assert page.locator("#planes a[href='/catalogo-whatsapp']").count()==1
        if path == "/proyectos":
            links = page.locator("a[href^='/proyectos/']").evaluate_all("els=>els.map(e=>e.getAttribute('href'))")
            assert set(links) == set(project_paths)
    return dict(title=title, canonical=canonical, og=og, jsonld=ld)


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path="/usr/bin/chromium")
    ctx = browser.new_context(reduced_motion="reduce", service_workers="block")
    ctx.route("**/*", lambda r: r.continue_() if r.request.method == "GET" and
              r.request.url.startswith(local + "/") else r.abort())
    page = ctx.new_page()
    raw = browser.new_page(java_script_enabled=False, service_workers="block")
    raw.route("**/*", lambda r: r.abort())
    records = []

    def get(path):
        return ctx.request.get(local + path, max_redirects=0)

    xml = ElementTree.fromstring(get("/sitemap.xml").body())
    urls = [node.text for node in xml.findall(".//{*}loc")]
    assert len(urls) == len(paths) and set(urls) == {host + path for path in paths}
    assert host + "/sitemap.xml" in get("/robots.txt").text()
    for alias, dest in [("/portafolio", "/proyectos"), ("/ayacucho", "/diseno-web-ayacucho")]:
        resp = get(alias + query)
        location = urlsplit(resp.headers["location"])
        assert resp.status in [301, 302, 307, 308] and location.path == dest
        assert parse_qs(location.query) == parse_qs(query[1:])
        records.append(dict(path=alias + query, status=resp.status, location=resp.headers["location"]))
    for path in paths + ["/bio", "/politica-de-privacidad"] + invalid:
        for suffix in ["", query]:
            resp = get(path + suffix)
            assert resp.status == (404 if path in invalid else 200), (path, resp.status)
            raw.set_content(resp.text(), wait_until="domcontentloaded")
            data = inspect(raw, path)
            records.append(dict(path=path + suffix, status=resp.status, **data))
        page.goto(local + path + query, wait_until="networkidle")
        assert data == inspect(page, path), path
        print(path, resp.status, data["canonical"], flush=True)
    if out:
        Path(out, "despues.json").write_text(json.dumps(records, ensure_ascii=False, indent=2))

    for width in [320, 390, 768, 1280]:
        page.set_viewport_size({"width": width, "height": 844})
        for path, label in [("/", "inicio"), ("/diseno-web-ayacucho", "ayacucho"),
                            (project_paths[1], "max-global"), (invalid[2], "404")]:
            page.goto(local + path, wait_until="networkidle")
            inspect(page, path)
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (path, width)
            expect(page.locator("h1")).to_be_visible()
            if out and (width == 1280 or (width == 390 and label == "inicio")):
                page.wait_for_timeout(550)
                page.screenshot(path=Path(out, f"{label}-{width}.png"), animations="disabled")
        print(width, "OK", flush=True)

    page.goto(local + "/", wait_until="networkidle")
    page.locator('a[href="/proyectos"]').filter(visible=True).first.click()
    page.locator('a[href="/proyectos/max-global"]').first.click()
    expect(page.locator("h1")).to_contain_text("Max Global")
    inspect(page, project_paths[1])
    # Simulate an obsolete history entry within the SPA, without a document request.
    page.evaluate("""path => {
        window.spaMarker = true;
        history.pushState({}, '', path);
        dispatchEvent(new PopStateEvent('popstate', {state:history.state}));
    }""", invalid[2])
    expect(page.locator("h1")).to_have_text("404")
    inspect(page, invalid[2])
    assert page.evaluate("window.spaMarker")
    page.get_by_text("Volver al inicio").click()
    expect(page.locator("h1")).to_contain_text("Diseñamos webs para tu negocio")
    inspect(page, "/")
    print("Internal navigation OK")
    browser.close()
