"""Read-only local Playwright: run from checkout parent."""
import json,os
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(os.environ.get("EVIDENCE","plan13-evidence"));base=os.environ.get("BASE","http://127.0.0.1:5750")
routes=["/","/servicios","/web-de-servicios","/catalogo-whatsapp","/tiendas-online","/identidad-visual","/diseno-grafico","/edicion-de-video","/diagnostico"]
records=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get("CHROMIUM","/tmp/chromium"),args=['--no-sandbox'])
 for w in [320,390,430,640,1363]:
  h=844 if w<640 else 936
  c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=1,reduced_motion="reduce",service_workers="block")
  for path in routes:
   p=c.new_page();blocked=[];page_errors=[];hydration=[]
   p.on("pageerror",lambda err:page_errors.append(str(err)))
   p.on("console",lambda msg:hydration.append(msg.text[:200]) if "hydration" in msg.text.lower() else None)
   def guard(r):
    if r.request.method=='GET' and r.request.url.startswith(base+'/'):r.continue_()
    else:blocked.append((r.request.method,r.request.url));r.abort()
   p.route('**/*',guard)
   r=p.goto(base+path,wait_until="networkidle",timeout=60000);assert r.status==200,(w,path,r.status)
   p.evaluate("document.fonts.ready")
   p.locator('img').evaluate_all("async es=>{for(const e of es){if(e.offsetWidth){e.loading='eager';try{await e.decode()}catch{}}}}")
   m=p.evaluate("""()=>({width:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,h1:document.querySelector('h1').innerText,broken:[...document.querySelectorAll('main img')].filter(e=>e.offsetWidth&&(!e.complete||!e.naturalWidth)).map(e=>e.src)})""")
   assert m['width']==w and not m['broken'],(w,path,m)
   assert p.locator('h1').count()==1
   if path=="/servicios": assert p.locator('.s13-tile').count()==6
   if path=="/": assert p.locator('.p12-hero-art img').count()==1
   if path in routes[2:-1] and path!="/catalogo-whatsapp":
    cta=p.locator('.s13-detail-hero .s13-cta');box=cta.bounding_box()
    assert box['height']>=44 and box['y']+box['height']<=h,(w,path,box)
    for details in p.locator('main details').all():
     summary=details.locator('summary');summary.scroll_into_view_if_needed();summary.press('Enter')
     assert details.get_attribute('open') is not None
     summary.press('Space');assert details.get_attribute('open') is None
   if path=="/edicion-de-video":
    v=p.locator('video').first;assert v.get_attribute('preload')=='none' and v.get_attribute('autoplay') is None
    assert v.get_attribute('controls') is not None and v.get_attribute('poster')
   if path=="/diagnostico":assert p.locator('input#nombre,input#whatsapp').count()==0
   assert not any(method!='GET' for method,url in blocked)
   assert not page_errors,(w,path,page_errors)
   assert not hydration,(w,path,hydration)
   if w in [390,1363]:
    name=path.strip('/') or 'home'
    p.evaluate("window.scrollTo(0,0)")
    p.screenshot(path=str(root/f'{name}-{w}.png'),animations='disabled')
    p.set_viewport_size({'width':w,'height':m['height']+250})
    p.screenshot(path=str(root/f'{name}-full-{w}.png'),clip={'x':0,'y':0,'width':w,'height':m['height']},animations='disabled')
   records.append(dict(viewport=w,path=path,blocked=blocked,pageErrors=page_errors,hydration=hydration,**m));print(w,path,'PASS',m['height'],flush=True);p.close()
  c.close()
 b.close()
root.joinpath('playwright-pages.json').write_text(json.dumps(records,indent=2,ensure_ascii=False))
