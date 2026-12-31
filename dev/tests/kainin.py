# 解任（仲間を失いすぎた／長引きすぎた）と、負けの札を、全部の戦いで出して、文と場面を確かめる。写真は /tmp/kn_戦い_種類.png
import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await b.new_page(viewport={'width':375,'height':595});pg.on('pageerror',lambda e:print('ERR',e))
    await pg.goto('http://localhost:8765/test.html');await pg.wait_for_timeout(3000)
    E="x=>window.__ev(x)";L=await pg.evaluate(E,"CH.filter(c=>c.battle).map(c=>[c.short,c.battle])")
    seen={}
    for sh,k in L:
      for w in ['unrest','senate']:
        f=await pg.evaluate(E,"(()=>{const k='%s',w='%s',f=Object.assign({},FAIL[w],(FAILX[k]||{})[w],BATTLES[k].fail[w]);return[f.title,f.lines.map(l=>[l.bg,l.sp,NAMES[l.sp],!!POR[l.sp],!!SC[l.bg.split(':')[0]],l.t]),f.msg,f.tip,f.hist]})()"%(k,w))
        t=f[1][0]
        if t[5] in seen:print('同じ会話',k,w,seen[t[5]])
        seen[t[5]]=k
        bg=(t[0].split(':')+['base'])[:2]
        await pg.evaluate("([k,v])=>{window.__show(k,v);window.__fin();}",bg);await pg.wait_for_timeout(700)
        if not(t[3] and t[2] and await pg.evaluate(E,"!!SC['%s']"%bg[0])):print('人か場面がない',k,w,t)
        await pg.screenshot(path=f'/tmp/kn_{k}_{w}.png');print(sh,k,w,f[0],'｜',t[2],t[5])
asyncio.run(main())
