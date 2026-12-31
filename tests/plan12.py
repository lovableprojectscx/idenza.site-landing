"""Local real browser, no outgoing GET or POST; run from repository parent."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json, os
root=Path(os.environ.get("EVIDENCE","plan12-final-evidence"))
base=os.environ.get("BASE","http://127.0.0.1:5750")
records=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get("CHROMIUM","/tmp/chromium"),args=['--no-sandbox'])
 for w in (320,360,390,430,639,640,768,1024,1363):
  h=844 if w<640 else 936
  c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=1,is_mobile=w<640,has_touch=w<640,reduced_motion='reduce',service_workers='block')
  blocked=[]
  p=c.new_page()
  def guard(r):
   if r.request.method=='GET' and r.request.url.startswith(base+'/'): r.continue_()
   else: blocked.append((r.request.method,r.request.url));r.abort()
  p.route('**/*',guard)
  res=p.goto(base+'/',wait_until='networkidle',timeout=60000)
  assert res.status==200
  p.evaluate('document.fonts.ready')
  p.locator('img').evaluate_all("async es=>{for(const e of es){if(e.offsetWidth){e.loading='eager';try{await e.decode()}catch{}}}}")
  m=p.evaluate("""()=>({width:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,words:document.querySelector('main').innerText.trim().split(/\\s+/).length,sections:Object.fromEntries(['top','planes','proyectos','metodo','nosotros','contacto'].map(s=>{let r=document.getElementById(s).getBoundingClientRect();return [s,{y:Math.round(r.top),h:Math.round(r.height)}]})),hero:document.querySelector('.p12-hero-art img').currentSrc,targets:[...document.querySelectorAll('main a,main summary,main button')].filter(e=>e.getClientRects().length&&getComputedStyle(e).visibility==='visible'&&!e.closest('details:not([open]) .p12-disclosure-body')).map(e=>({text:e.innerText.trim(),height:e.getBoundingClientRect().height,width:e.getBoundingClientRect().width}))})""")
  assert m['width']==w,(w,m)
  assert ('hero-papel-mobile' in m['hero'])==(w<1024),m['hero']
  assert p.locator('h1').count()==1
  assert p.locator('#planes article').count()==3
  assert p.locator('#proyectos a[href^="/proyectos/"]').count()==5
  assert p.locator('main details[open]').count()==0
  assert 'primer año y renovación' in p.locator('#planes').inner_text()
  cta=p.locator('#top a[href="/diagnostico"]')
  assert cta.bounding_box()['y']+cta.bounding_box()['height']<=h
  assert all(t['height']>=43.99 and t['width']>=43.99 for t in m['targets']),(w,m['targets'])
  p.screenshot(path=str(root/f'final-viewport-{w}.png'),animations='disabled')
  if w in (320,390,430,1363):
   p.set_viewport_size({'width':w,'height':m['height']+250})
   p.screenshot(path=str(root/f'final-full-{w}.png'),clip={'x':0,'y':0,'width':w,'height':m['height']},animations='disabled')
   p.set_viewport_size({'width':w,'height':h})
  for i in range(4):
   d=p.locator('#planes details').nth(i);s=d.locator('summary');s.scroll_into_view_if_needed();s.focus()
   s.press('Enter')
   assert d.get_attribute('open') is not None,(w,i)
   assert d.locator('.p12-disclosure-body').is_visible()
   assert d.locator('.p12-less').is_visible() and not d.locator('.p12-more').is_visible()
   assert d.locator('.p12-plus').evaluate("e=>getComputedStyle(e).transitionDuration")=='0s'
   if w==390 and i==1: d.screenshot(path=str(root/'final-detail-390.png'),animations='disabled')
   s.press('Escape'); assert d.get_attribute('open') is None
   assert s.evaluate('e=>document.activeElement===e')
   s.press('Space');assert d.get_attribute('open') is not None
   s.click();assert d.get_attribute('open') is None
  assert not any(method!='GET' for method,url in blocked),blocked
  if w<1024:
   menu=p.locator('button[aria-controls=menu-movil]');menu.click()
   assert menu.get_attribute('aria-expanded')=='true'
   p.keyboard.press('Escape');assert menu.get_attribute('aria-expanded')=='false'
  if w==390:
   for dest in ('/catalogo-whatsapp','/proyectos/miraflores','/diagnostico'):
    assert p.goto(base+dest,wait_until='domcontentloaded').status==200
  records.append(dict(viewport=w,blocked=blocked,**m))
  print(w,'PASS',m['height'],m['words'],flush=True)
  c.close()
 b.close()
(root/'playwright.json').write_text(json.dumps(records,indent=2))
