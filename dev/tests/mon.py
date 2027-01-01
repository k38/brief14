# 門と、となりの壁・塔のあいだの、すきまを調べる。使い方：python3 tests/mon.py （サーバー 8765 が要る）
import asyncio,re
from playwright.async_api import async_playwright
JS='''()=>{const {scene}=__kiki(),L=[];scene.updateMatrixWorld(true);scene.traverseVisible(o=>{const k=o.userData.bk;if(k&&/^(mon|jb|jou|tb|tou)/.test(k))L.push(o);});
const out=[];for(const g of L.filter(o=>/^mon(b|bf)/.test(o.userData.bk))){const inv=g.matrixWorld.clone().invert();g.geometry.computeBoundingBox();const A=g.geometry.boundingBox;let r=null,l=null;
for(const o of L){if(o===g)continue;o.geometry.computeBoundingBox();const M=inv.clone().multiply(o.matrixWorld),B=o.geometry.boundingBox.clone().applyMatrix4(M);if(B.min.z>A.max.z+.3||B.max.z<A.min.z-.3)continue;const c=(B.min.x+B.max.x)/2;if(c>0)r=r===null?B.min.x:Math.min(r,B.min.x);else l=l===null?B.max.x:Math.max(l,B.max.x);}
/* かど石・土台の出っぱりを引いた、柱のはしは .06 内がわ */out.push([g.userData.bk,r===null?null:+(r-A.max.x).toFixed(2),l===null?null:+(A.min.x-l).toFixed(2)]);}return out;}'''
async def main():
  s=open('src.html').read();S=[]
  for k in re.findall(r"bg:'([a-z0-9]+(?::[A-Za-z0-9]+)?)'",s):
    a=(k.split(':')+['base'])[:2]
    if a[0]!='map' and a not in S:S.append(a)
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=await b.new_page(viewport={'width':120,'height':190})
    pg.on('pageerror',lambda e:print('ERR',e))
    await pg.goto('http://localhost:8765/test.html');await pg.wait_for_timeout(3000)
    for k,v in S:
      await pg.evaluate("([k,v])=>{__show(k,v);__fin();}",[k,v])
      for n,r,l in await pg.evaluate(JS):
        bad=any(x is not None and x>-.1 for x in (r,l));print('★すきま' if bad else 'ok',k,v,n,'右',r,'左',l)
    await b.close()
asyncio.run(main())
