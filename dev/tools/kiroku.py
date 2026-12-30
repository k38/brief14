# 記録の小さな写真を先に作る（../kiroku/場面_変化.jpg）。python3 tools/kiroku.py（ship.sh の中で動く。1〜2分）
# iPhone で全部の場面を組み立てるとメモリが足りなくなるので、写真はファイルにしておく（km さん 12/30）
import asyncio,base64,os,subprocess,sys,functools,threading,http.server
from playwright.async_api import async_playwright
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');O=os.path.join(D,'..','kiroku')
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
async def main():
    sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=D));threading.Thread(target=sv.serve_forever,daemon=True).start()
    os.makedirs(O,exist_ok=True);bad=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':375,'height':640});pg.on('pageerror',lambda e:bad.append(str(e)))
        await pg.goto(f'http://127.0.0.1:{sv.server_port}/test.html');await pg.wait_for_timeout(2500);await pg.evaluate('window.__nodraw=1')
        L=await pg.evaluate('__imgs()');want=set()
        for i in L:
            u=await pg.evaluate('i=>window.__pic(i)',i);n=i.replace(':','_')+'.jpg';want.add(n)
            d=base64.b64decode(u.split(',')[1]);f=os.path.join(O,n)
            if not os.path.exists(f) or open(f,'rb').read()!=d:open(f,'wb').write(d)
        await b.close()
    for f in os.listdir(O):
        if f.endswith('.jpg') and f not in want:os.remove(os.path.join(O,f))
    print('kiroku',len(L),'まい',sum(os.path.getsize(os.path.join(O,f)) for f in os.listdir(O))//1024,'KB',bad)
    if bad:sys.exit(1)
asyncio.run(main())
