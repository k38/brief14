# 人の向き：場面ごとに、中心の人（手前の人）が、ほかの人もカメラも見ていない（そっぽを向いている）所をさがす。python3 tests/muki.py
import asyncio,re
from playwright.async_api import async_playwright
JS='''()=>{const k=__kiki(),L=[],T=k.scene.position.constructor;k.scene.updateMatrixWorld(true);k.scene.traverseVisible(o=>{const b=(o.userData.bk||'')+'';let n=null;if(/^(h_|ko_|te_)/.test(b))n=b.replace(/\\{.*/,'');else if(o.userData.U&&o.userData.seat!==undefined)n='sit';if(!n)return;const p=new T(),f=new T(0,0,-1);o.getWorldPosition(p);f.transformDirection(o.matrixWorld);const s=new T();o.getWorldScale(s);L.push({n,x:p.x,y:p.y,z:p.z,fx:f.x,fz:f.z,s:s.y});});const c=k.cam.position;const O=[];
for(const a of L){if(a.z<-3.2)continue;const q=new T(a.x,a.y+.5,a.z).project(k.cam);if(Math.abs(q.x)>1)continue;let best=-1;for(const b of L){if(a===b)continue;const dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz);if(d>4||d<.01)continue;best=Math.max(best,(dx*a.fx+dz*a.fz)/d);}O.push([a.n,+a.x.toFixed(1),+a.z.toFixed(1),+(Math.atan2(a.fx,-a.fz)*57.3).toFixed(0),+best.toFixed(2)]);}return O;}'''
async def main():
  s=open('src.html').read();S=[]
  for k in re.findall(r"bg:'([a-z0-9]+(?::[A-Za-z0-9]+)?)'",s):
    a=(k.split(':')+['base'])[:2]
    if a[0]!='map' and a not in S:S.append(a)
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=await b.new_page(viewport={'width':120,'height':190})
    await pg.goto('http://localhost:8765/test.html');await pg.wait_for_timeout(3000)
    for k,v in S:
      await pg.evaluate("([k,v])=>{__show(k,v);__fin();}",[k,v])
      for n,x,z,r,be in await pg.evaluate(JS):
        if be<.45 and abs(r)<150: print(k,v,n,'位置',x,z,'向き(0=奥,90=右,±180=手前)',r,'合い',be)
    await b.close()
asyncio.run(main())
