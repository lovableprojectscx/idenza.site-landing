from pathlib import Path
from playwright.sync_api import sync_playwright
import json, os, re

base=os.environ.get("BASE","http://127.0.0.1:5750").rstrip("/")
out=Path(os.environ.get("EVIDENCE","plan13-evidence"))
out.mkdir(exist_ok=True)
records=[]
branches = {
 "web": ("Recibir solicitudes de cotización", "Web de servicios", "Enumera qué información"),
 "catalogo": ("Ordenar tamaños, cantidades y variantes", "Catálogo web a medida", "Define las variantes"),
 "tienda": ("Evaluar cómo cobrar desde la web", "Tienda online", "Enumera los medios"),
 "identidad": ("Crear identidad desde cero", "Identidad visual y logo", "Define el nombre"),
 "grafico": ("Flyers o anuncios de una oferta", "Flyers, banners y diseño gráfico", "Define la oferta"),
 "video": ("Aún no tengo grabaciones", "Edición de video y reels", "no grabación"),
 "orientacion": ("Mostrar mis productos y vender mejor", "Comparemos catálogo y tienda online", "Aclara si el pedido"),
}
with sync_playwright() as pw:
  browser=pw.chromium.launch(executable_path=os.environ.get("CHROMIUM","/usr/bin/chromium"),args=["--no-sandbox"])
  for width in [320,390,430,1363]:
    height=844 if width<640 else 936
    context=browser.new_context(viewport={"width":width,"height":height},device_scale_factor=1,reduced_motion="reduce",service_workers="block")
    for goal,(need,title,guide) in branches.items():
      p=context.new_page()
      blocked=[]
      def guard(route):
        req=route.request
        if req.method=="GET" and req.url.startswith(base+"/"): route.continue_()
        else: blocked.append((req.method,req.url)); route.abort()
      p.route("**/*",guard)
      r=p.goto(f"{base}/diagnostico?servicio={goal}",wait_until="networkidle",timeout=50000)
      assert r.status==200,(width,goal,r.status)
      assert p.locator("input#nombre,input#whatsapp").count()==0
      assert p.locator(".d13-choice input:checked").count()==1
      assert p.locator(".d13-choice input:checked").input_value()==goal
      assert p.locator("#d13-question").inner_text()=="¿Qué quieres conseguir?"
      assert p.evaluate("document.documentElement.scrollWidth")==width
      if width==390 and goal=="identidad":
        p.screenshot(path=str(out/"diag-paso-1-390.png"),animations="disabled")
      p.get_by_role("button",name="Continuar").press("Enter")
      p.get_by_role("radio",name=need).check()
      if width==390 and goal=="identidad":
        p.screenshot(path=str(out/"diag-paso-2-390.png"),animations="disabled")
      # Test back, edit and retention before proceeding.
      p.get_by_role("button",name="Atrás",exact=True).press("Enter")
      assert p.locator(".d13-choice input:checked").input_value()==goal
      p.get_by_role("button",name="Continuar").press("Enter")
      assert p.get_by_role("radio",name=need).is_checked()
      p.get_by_role("button",name="Continuar").press("Enter")
      p.get_by_role("radio",name="Tengo una parte").check()
      if width==390 and goal=="identidad":
        p.screenshot(path=str(out/"diag-paso-3-390.png"),animations="disabled")
      assert p.evaluate("document.documentElement.scrollWidth")==width
      p.get_by_role("button",name="Ver mi orientación").press("Enter")
      assert p.locator(".d13-result h2").first.inner_text()==title,(goal,p.locator(".d13-result h2").first.inner_text())
      assert guide in p.locator(".d13-next").inner_text()
      assert "Identifica lo que falta" in p.locator(".d13-next").inner_text()
      assert p.locator("input#nombre,input#whatsapp").count()==0
      assert p.evaluate("document.documentElement.scrollWidth")==width
      p.wait_for_function("document.activeElement.tagName==='H2'")
      if width in [320,390,430,1363]:
        p.evaluate("window.scrollTo(0,0)")
        p.screenshot(path=str(out/f"diag-resultado-{goal}-{width}.png"),animations="disabled",full_page=True)
      assert p.locator(".d13-sample").is_visible()
      for detail in p.locator(".d13-detail").all():
        summary=detail.locator("summary")
        assert summary.bounding_box()["height"]>=44
        assert detail.get_attribute("open") is None
        summary.press("Enter")
        assert detail.get_attribute("open") is not None
        assert summary.evaluate("e=>document.activeElement===e")
        if width in [320,390,430,1363] and goal=="identidad":
          p.screenshot(path=str(out/f"diag-detail-open-{width}-{summary.inner_text().split()[0]}.png"),animations="disabled")
        summary.press("Space")
        assert detail.get_attribute("open") is None
      cta=p.get_by_role("button",name="Solicitar orientación gratuita").bounding_box()
      assert cta["height"]>=44
      assert p.locator(".d13-reason").evaluate("el=>getComputedStyle(el).fontSize")=="16px"
      p.evaluate("window.scrollTo(0,0)")
      cta=p.get_by_role("button",name="Solicitar orientación gratuita").bounding_box()
      assert cta["y"]+cta["height"]<=height,(width,goal,cta)
      # Toggle editing and confirm changing the branch clears previous need.
      if goal=="identidad":
        p.get_by_role("button",name="Cambiar respuestas").click()
        p.get_by_role("radio",name="Editar un video").check()
        p.get_by_role("button",name="Continuar").click()
        assert p.locator(".d13-choice input:checked").count()==0
        assert p.get_by_role("button",name="Continuar").is_disabled()
        p.get_by_role("button",name="Atrás").click()
        p.get_by_role("radio",name="Crear o renovar mi logo").check()
        p.get_by_role("button",name="Continuar").click()
        p.get_by_role("radio",name=need).check()
        p.get_by_role("button",name="Continuar").click()
        assert p.get_by_role("radio",name="Tengo una parte").is_checked()
        p.get_by_role("button",name="Ver mi orientación").click()
        p.wait_for_function("document.activeElement.tagName==='H2'")
        if width in [320,390]:
          p.evaluate("window.scrollTo(0,0)")
          p.screenshot(path=str(out/f"diag-resultado-identidad-tap-{width}.png"),animations="disabled",full_page=True)
      p.get_by_role("button",name=re.compile(r"Solicitar orientación")).click()
      assert p.locator("input#nombre,input#whatsapp").count()==2
      p.wait_for_function("document.activeElement.tagName==='H2'")
      assert p.evaluate("document.documentElement.scrollWidth")==width
      assert p.locator("#whatsapp").get_attribute("type")=="tel"
      assert p.locator("#whatsapp").get_attribute("required") is not None
      if width in [320,390] and goal=="identidad":
        p.locator(".d13-contact-option").screenshot(path=str(out/f"diag-contacto-opcional-{width}.png"),animations="disabled")
      # No form submission: only assert presence/constraints; require zero provider/external traffic.
      assert all(method=="GET" and url.startswith(base+"/") for method,url in blocked),(width,goal,blocked)
      records.append({"viewport":width,"goal":goal,"steps":3,"contactOptIn":True,"blocked":blocked,"result":title,"ctaBottomPx":round(cta["y"]+cta["height"]),"bodyFontPx":16})
      p.close()
      print(width,goal,"PASS",flush=True)
    # Invalid preselection should show no checked option and disable Continue.
    q=context.new_page()
    def safe_get(r):
      if r.request.method=="GET" and r.request.url.startswith(base+"/"): r.continue_()
      else:r.abort()
    q.route("**/*",safe_get)
    q.goto(base+"/diagnostico?servicio=toString",wait_until="networkidle")
    assert q.locator(".d13-choice input:checked").count()==0
    assert q.get_by_role("button",name="Continuar").is_disabled()
    q.close()
    context.close()
  browser.close()
(out/"diag-orientation-qa.json").write_text(json.dumps(records,ensure_ascii=False,indent=2))
print("PASS",len(records),"branches/widths; no external sends")
