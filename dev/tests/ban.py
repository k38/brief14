"""戦いの盤のはじまりを撮る。python3 tests/ban.py 1 3 10 … → /tmp/ban_章.png と、ならべた /tmp/BAN.png"""
import asyncio,sys
from playwright.async_api import async_playwright
from PIL import Image
async def main():
  L=sys.argv[1:] or ['1','2','3','4','5','6','7','8','9','10','12','13']
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for c in L:
      pg=await b.new_page(viewport={'width':375,'height':595},device_scale_factor=2,reduced_motion='reduce');pg.on('pageerror',lambda e:print('ERR',e))
      await pg.goto('http://localhost:8765/test.html?debug=1');await pg.wait_for_timeout(400)
      await pg.evaluate("localStorage.setItem('rollo_v1',JSON.stringify({clear:{},best:{},seen:{ev:{},pp:{},intro:1}}))")
      await pg.reload();await pg.wait_for_timeout(2500);await pg.add_style_tag(content='#dbgB{display:none!important}')
      await pg.click('#bB');await pg.wait_for_timeout(300);await pg.click(f'#card button[data-v=b{c}]');await pg.evaluate('()=>{window.__nodraw=1}')
      for i in range(200):
        if await pg.is_visible('#dlg.on'): await pg.evaluate("()=>document.querySelector('#dlg').click()");await pg.wait_for_timeout(80);continue
        if await pg.is_visible('#chap.on'): await pg.evaluate("()=>document.querySelector('#chap').click()");await pg.wait_for_timeout(300);continue
        if await pg.is_visible('#card.on'): await pg.click('#card button');await pg.wait_for_timeout(1200);continue
        s=await pg.evaluate("()=>{const g=window.__gal();return [g.S.phase,g.S.mode,g.S.busy]}")
        if s[0]=='p' and not s[2]: break
        await pg.wait_for_timeout(200)
      await pg.evaluate('()=>{window.__nodraw=0}');await pg.wait_for_timeout(1500);await pg.screenshot(path=f'/tmp/ban_{c}.png');print(c);await pg.close()
    await b.close()
  w,h=560,889;n=min(4,len(L));S=Image.new('RGB',(w*n,h*((len(L)+n-1)//n)))
  for i,c in enumerate(L):S.paste(Image.open(f'/tmp/ban_{c}.png').convert('RGB').resize((w,h)),(i%n*w,i//n*h))
  S.save('/tmp/BAN.png')
asyncio.run(main())
