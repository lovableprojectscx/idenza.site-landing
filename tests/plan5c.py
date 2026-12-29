"""Run python tests/plan5c.py OUTPUT [--baseline] on a local build. No external navigation."""
import json
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

out = Path(sys.argv[1])
out.mkdir(exist_ok=True, parents=True)
baseline = '--baseline' in sys.argv
root = 'http://127.0.0.1:' + ('5294' if baseline else '5293') + '/'
# Chromium converts computed foreground and ancestor backgrounds to sRGB.
read = """el=>{
 const ctx=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
 const chain=[];
 for(let x=el;x;x=x.parentElement) chain.unshift(getComputedStyle(x));
 const paint=color=>{ctx.fillStyle=color;ctx.fillRect(0,0,1,1)};
 const rgb=()=>[...ctx.getImageData(0,0,1,1).data].slice(0,3);
 paint('white');
 for(const style of chain){
   if(style.opacity!=='1'||style.backgroundImage!=='none')throw Error('Requires manual compositing');
   paint(style.backgroundColor)
 }
 const bg=rgb(),css=getComputedStyle(el);
 paint(css.color);
 return {label:el.innerText,size:css.fontSize,computed:css.color,bg,fg:rgb()}
}"""
def luminance(rgb):
    channels = [v/255 for v in rgb]
    return sum(w*(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4)
               for w,x in zip([.2126,.7152,.0722],channels))

results=[]
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='/usr/bin/chromium')
    p=b.new_page(reduced_motion='reduce',service_workers='block')
    attempts=[]
    measurements=[]
    p.context.on('request', lambda req: attempts.append((req.method, req.url.startswith(root+'assets/') and '?' not in req.url, req.resource_type, 'ConsultaV3Local' in (req.url+(req.post_data or '')))))
    p.context.route('**/*',lambda r:r.continue_() if r.request.url.startswith(root) and r.request.method=='GET' else r.abort())
    for width in ([1280,390,320,768] if baseline else [1280,390,320,768,640,851,1024]):
        p.set_viewport_size(dict(width=width,height=844))
        for path in ['', 'catalogo-whatsapp','florerias','diseno-web-ayacucho']:
            assert p.goto(root+path,wait_until='networkidle').status==200
            p.evaluate('document.fonts.ready')
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(path,width)
            catalog=path=='catalogo-whatsapp'
            nodes=p.locator('main .eyebrow, main h3 span' if catalog else '#planes .eyebrow')
            assert nodes.count()==(6 if catalog else 4)
            for node in nodes.all():
                item=node.evaluate(read)
                lo,hi=sorted(luminance(item[k]) for k in ['bg','fg'])
                results.append(dict(path='/'+path,width=width,ratio=(hi+.05)/(lo+.05),**item))
            if not baseline:
                targets='main section a, main aside button, main aside label:has(input), main aside textarea' if catalog else '#planes a'
                boxes=p.locator(targets).evaluate_all('els=>els.map(e=>[e.tagName,e.offsetWidth,e.getBoundingClientRect().height])')
                assert len(boxes)==(8 if catalog else 5) and all(min(w,h)>=44 for _,w,h in boxes),(path,width,boxes)
                measurements.append(dict(width=width,path=path,targets=boxes))
            if not path:
                p.screenshot(path=out/f'hero-{width}.png')
                if not baseline:
                    switch=p.locator('.example-board button').last
                    switch.press('Enter')
                    expect(switch).to_have_attribute('aria-pressed','true')
                    expect(p.locator('.example-board')).to_contain_text('Consulta de producto')
            if catalog:
                p.screenshot(path=out/f'catalogo-{width}.png',full_page=True)
                demo=p.locator('main aside')
                y=demo.bounding_box()['y']
                hero=p.locator('main section').first.bounding_box()['height']
                print(width,'demo',y,'hero',hero,flush=True)
                if not baseline:
                    assert y<844
                    assert p.locator('main a[href="/diagnostico"]').first.bounding_box()['y']<790
                    cta=p.locator('main a[data-solution]')
                    href=cta.get_attribute('href')
                    p.locator('main a[href="/diagnostico"]').first.focus()
                    p.keyboard.press('Tab')
                    expect(cta).to_be_focused()
                    attempts.clear()
                    p.evaluate("""() => {
                      window.demoClicks=0;
                      document.addEventListener('click', e=>{if(e.target.closest('a')) window.demoClicks++},true);
                    }""")
                    for element in [*demo.locator('button').all(),demo.get_by_role('checkbox'),demo.locator('textarea')]:
                        p.keyboard.press('Tab')
                        expect(element).to_be_focused()
                        assert element.evaluate("e=>e.matches(':focus-visible')")
                    demo.get_by_text('Grande',exact=True).press('Enter')
                    expect(demo.locator('[aria-live]')).to_contain_text('grande con globo extra')
                    demo.get_by_role('checkbox').press('Space')
                    expect(demo.locator('[aria-live]')).not_to_contain_text('globo')
                    demo.locator('textarea').fill('ConsultaV3Local')
                    demo.get_by_text('Mediana',exact=True).click()
                    expect(demo.locator('textarea')).to_have_value('ConsultaV3Local')
                    p.wait_for_timeout(500)
                    assert p.url==root+path and len(p.context.pages)==1
                    assert cta.get_attribute('href')==href and p.evaluate('window.demoClicks')==0
                    assert all(method=='GET' and static and kind in ('image','font','script','stylesheet') and not leak
                               for method,static,kind,leak in attempts), attempts
                    measurements[-1].update(staticRequests=len(attempts),postOrExternal=0,freeTextSent=0,ctaClicks=0,tab=True)
            else:
                p.evaluate("document.querySelector('#planes').scrollIntoView({behavior:'instant'})")
                p.wait_for_timeout(450)
                if not baseline and path=='florerias' and width in (390,1280):
                    full=out/f'florerias-full-{width}.png'
                    p.screenshot(path=full,full_page=True,animations='disabled')
                    rect=p.locator('#planes').evaluate("""s=>{
                      const b=s.getBoundingClientRect(),cards=[...s.querySelectorAll('article')];
                      return {top:b.top+scrollY,bottom:b.bottom+scrollY,scrollHeight:document.documentElement.scrollHeight,
                        cards:cards.map(c=>[c.getBoundingClientRect().bottom+scrollY,c.scrollHeight-c.clientHeight,c.scrollWidth-c.clientWidth])}
                    }""")
                    assert len(rect['cards'])==3 and all(y<=rect['bottom']<=rect['scrollHeight'] and h<=1 and w<=1 for y,h,w in rect['cards']),rect
                    measurements[-1]['geometry']=rect
                    from PIL import Image
                    import math
                    with Image.open(full) as image:
                        assert image.height >= rect['bottom']
                        image.crop((0,math.floor(rect['top']),width,math.ceil(rect['bottom']))).save(out/f'{path}-planes-{width}.png')
                    continue
                p.locator('#planes').screenshot(path=out/f'{path or "inicio"}-planes-{width}.png',animations='disabled')
    b.close()
(out/'contrast.json').write_text(json.dumps(results,ensure_ascii=False,indent=2))
print(len(results),'samples, minimum',min(x['ratio'] for x in results))
if not baseline:
    assert all(x['ratio']>=4.5 for x in results)

(out/'touch.json').write_text(json.dumps(measurements,indent=2))
