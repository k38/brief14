# 戦いのカメラの写真：python3 tests/zoom.py 章番号 → /tmp/z章_*.png（もと・移動・攻撃・攻撃中・もどったあと）
import asyncio,sys
from playwright.async_api import async_playwright
CI=sys.argv[1]
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=await b.new_page(viewport={'width':375,'height':595},device_scale_factor=2)
    pg.on('pageerror',lambda e:print('ERR',e));await pg.goto('http://localhost:8765/test.html?debug=1');await pg.wait_for_timeout(2500);await pg.add_style_tag(content='#dbgB{display:none!important}');await pg.click('#bB');await pg.wait_for_timeout(400);await pg.click(f'#card button[data-v=b{CI}]');await pg.wait_for_timeout(3500)
    for _ in range(8):
      if await pg.is_visible('#dlg.on'):await pg.evaluate("()=>document.querySelector('#dlg').click()");await pg.wait_for_timeout(250)
    for _ in range(6):
      if await pg.is_visible('#card.on'):await pg.click('#card button');break
      await pg.wait_for_timeout(400)
    await pg.wait_for_timeout(2500);S=lambda n:pg.screenshot(path=f'/tmp/z{CI}_{n}.png');await S(0)
    # いちばん近い敵へ、味方を動かす
    await pg.evaluate("()=>{const {U}=window.__gal();const e=U.find(u=>u.side==='e');const r=U.find(u=>u.side==='r'&&u.cav&&!u.ld);const f=U.filter(u=>u.side==='e').sort((a,b)=>b.y-a.y)[0];window.__r=r;window.__f=f;}")
    T=lambda e:pg.evaluate(f"()=>{{const [x,y]={e};window.__gal().onTile(x,y)}}")
    await T('[window.__r.x,window.__r.y]');await pg.wait_for_timeout(1600);await S(1)
    d=await pg.evaluate("()=>{const {S}=window.__gal();let b=null;for(const k of S.R.keys()){const [x,y]=k.split(',').map(Number),es=window.__gal().U.filter(u=>u.side==='e'&&!u.gone),q=Math.min(...es.map(e=>Math.abs(e.x-x)+Math.abs(e.y-y)));if(!b||q<b[2])b=[x,y,q];}return b}");print(d)
    await T(str(d[:2]));await pg.wait_for_timeout(2500);await S(2)
    if await pg.query_selector('#panel button[data-a=atk]'):
      await pg.evaluate("()=>document.querySelector('#panel button[data-a=atk]').click()");await pg.wait_for_timeout(1500);await S(3)
      if not await pg.query_selector('#panel button[data-a=ok]'):
        t=await pg.evaluate("()=>{const t=window.__gal().S.targets[0];return [t.x,t.y]}");await T(str(t));await pg.wait_for_timeout(200)
      await pg.evaluate("()=>document.querySelector('#panel button[data-a=ok]').click()");await pg.wait_for_timeout(1000);await S(4);await pg.wait_for_timeout(18000);await S(5)
    else:
      await pg.evaluate("()=>document.querySelector('#panel button[data-a=undo]').click()");await pg.wait_for_timeout(1500);await S(3);await pg.evaluate("()=>document.querySelector('#panel button[data-a=cancel]').click()");await pg.wait_for_timeout(1500);await S(4)
    await b.close()
asyncio.run(main())
