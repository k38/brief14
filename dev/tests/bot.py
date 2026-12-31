# 戦闘を最後まで自動で遊ぶ単純なbot。python3 bot.py 章番号 [attack|fire|hold|end|ume]   hold＝動かずに射る・戦う（守る戦い用） end＝ターン終了だけ（負けるはず）
#  attack＝オレンジの輪の敵をめざす  fire＝火のゆるしが出たら、1部隊が屋敷へ行って火をつける（第1章）
import asyncio,sys
from playwright.async_api import async_playwright
CI=sys.argv[1] if len(sys.argv)>1 else '1';MODE=sys.argv[2] if len(sys.argv)>2 else 'attack';T=f'/tmp/b{CI}{MODE[0]}'
PICK="()=>{const {U}=window.__gal();const r=U.filter(u=>u.side==='r'&&!u.gone&&!u.done).sort((a,b)=>(b.ref?1:0)-(a.ref?1:0)||(a.ref&&b.ref?b.y-a.y:0)||(a.vip?1:0)-(b.vip?1:0)||(a.ld?1:0)-(b.ld?1:0)||a.y-b.y)[0];return r?[r.x,r.y]:null}"
DEST="""(fire)=>{const {U,S,F,MAP}=window.__gal();if(!S.R)return null;const u=S.sel;const es=U.filter(e=>!e.gone&&e.side==='e');let best=null;
 const rd=es.filter(e=>e.ridge);const weak=u.hp<=u.mhp*(u.ld?.5:.35);let hs=null;MAP.forEach((r,y)=>{const x=r.indexOf('Y');if(x>=0)hs=[x,y];});
 const BF=(ok)=>{const d={},q=[];MAP.forEach((r,y)=>[...r].forEach((c,x)=>{if(ok(c)){d[x+','+y]=0;q.push([x,y]);}}));while(q.length){const [x,y]=q.shift();for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b,k=X+','+Y;if(!MAP[Y]||!MAP[Y][X]||'QGKRA'.includes(MAP[Y][X])||k in d)continue;d[k]=d[x+','+y]+1;q.push([X,Y]);}}return d;};
 /*GATEHOLD*/if(MAP.some(r=>r.includes('k'))&&(u.id==='g1'||u.id==='g2')){const gx=u.id==='g1'?4:3;let b=null;for(const kk of S.R.keys()){const [x,y]=kk.split(',').map(Number);const q=Math.abs(x-gx)+Math.abs(y-7);if(!b||q<b[2])b=[x,y,q];}return [b[0],b[1]];}
 const Z=0,V=MAP.some(r=>r.includes('u')),vip=U.find(o=>o.vip&&!o.gone);if((V||Z)&&(u.vip||u.ref||(!F.cart&&MAP.some(r=>r.includes('z'))))){const d=BF(c=>c===(F.cart||u.vip||u.ref?'u':'z'));const pick=u.vip||u.ref||((MAP[2].includes('G')||MAP[0].includes('G'))&&u.id==='hero'&&F.turn>2)?2:.45;for(const k of S.R.keys()){const [x,y]=k.split(',').map(Number);const D=Math.min(9,...es.map(e=>Math.abs(e.x-x)+Math.abs(e.y-y)));const s=(d[k]??50)*pick+(u.vip||u.ref?0:D*.8);if(!best||s<best.s)best={s,x,y};}return [best.x,best.y];}
 const near=U.filter(o=>o.side==='r'&&!o.gone&&!o.ld).sort((a,b)=>hs?Math.abs(a.x-hs[0])+Math.abs(a.y-hs[1])-Math.abs(b.x-hs[0])-Math.abs(b.y-hs[1]):0).slice(0,2);
 /*決めたマスへ行く部隊（第2章 fusagu＝わたし場をふさぐ）*/if(window.__sasu&&window.__sasu[u.id]&&!weak){const [gx,gy]=window.__sasu[u.id];let b=null;for(const kk of S.R.keys()){const [x,y]=kk.split(',').map(Number),q=Math.abs(x-gx)+Math.abs(y-gy);if(!b||q<b[2])b=[x,y,q];}return [b[0],b[1]];}
 /*陣や町のマスをめざす部隊*/if(window.__capt&&window.__capt.ids.includes(u.id)&&!weak){const d=BF(c=>c===window.__capt.c);let b=null;for(const kk of S.R.keys()){const q=d[kk]??99;if(!b||q<b[1])b=[kk,q];}return b[0].split(',').map(Number);}
 for(const k of S.R.keys()){const [x,y]=k.split(',').map(Number);const D=l=>l.length?Math.min(...l.map(e=>Math.abs(e.x-x)+Math.abs(e.y-y))):9;let s=D(es)*1.0+(u.ld?.0:.3)*D(rd);if(u.pila>0&&u.hp<u.mhp*.8)s=Math.abs(D(es)-2)*2;
  if(D(es)===1)s-=es.filter(e=>Math.abs(e.x-x)+Math.abs(e.y-y)===1).some(e=>e.ridge||U.some(o=>o.side==='r'&&!o.gone&&o!==u&&Math.abs(o.x-e.x)+Math.abs(o.y-e.y)===1))?1.5:.4;
  if(fire&&hs&&F.turn>=2&&!F.burn&&near.includes(u))s=Math.abs(x-hs[0])+Math.abs(y-hs[1]);
  if(vip)s+=.35*(Math.abs(vip.x-x)+Math.abs(vip.y-y));if(MAP.some(r=>r.includes('k'))&&y<(u.id==='hero'?7:4))s+=20;if(F.cart&&F.fr!==undefined&&y<=F.fr+1&&V)s+=6;if(weak)s=-D(es);if(MAP[y][x]==='r')s+=.4;if(!best||s<best.s)best={s,x,y};}return [best.x,best.y]}"""
# ume＝城を守る戦い（第6章）用：歩兵が、さくの切れ目の内がわへ行って「さくを立てる」。すきまがなければ、いちばん近い敵の内がわで戦う
UME="""()=>{const {U,S,MAP}=window.__gal();const u=S.sel;if(!S.R)return null;const at=(x,y)=>U.find(o=>!o.gone&&o.x===x&&o.y===y);const es=U.filter(e=>!e.gone&&e.side==='e');let b=null;for(const kk of S.R.keys()){const [x,y]=kk.split(',').map(Number);if(y<6||(at(x,y)&&at(x,y)!==u))continue;const op=c=>MAP[5][c]==='s'&&!at(c,5);let s=0;if(!u.cav&&y===6&&op(x))s-=20;else if(!u.cav){const g=[1,2,5,6].filter(op);s+=g.length?Math.min(...g.map(c=>Math.abs(c-x)+Math.abs(6-y))):0;}const D=Math.min(...es.map(e=>Math.abs(e.x-x)+Math.abs(e.y-y)));if(u.pila>0)s+=Math.abs(D-2)*.8;else if(D===1)s-=u.hp>12?3:-3;else s+=D*.3;if(u.ld&&u.hp<16)s-=D*2;if(!b||s<b.s)b={s,x,y};}return b?[b.x,b.y]:[u.x,u.y];}"""
# osa＝第5章用：4ターンめまで「さくを立てる」、そのあとは、いちばん近い長（ld）をめざす
OSA="""()=>{window.__osa=1;const {U,S}=window.__gal();const u=S.sel;if(!S.R)return null;const L=U.filter(e=>!e.gone&&e.side==='e'&&e.ld),E=U.filter(e=>!e.gone&&e.side==='e');const T=L.filter(e=>Math.abs(e.x-u.x)+Math.abs(e.y-u.y)<8);const G=(T.length?T:E);if(!G.length)return [u.x,u.y];let b=null;for(const kk of S.R.keys()){const [x,y]=kk.split(',').map(Number);if(U.some(o=>o!==u&&!o.gone&&o.x===x&&o.y===y))continue;const q=Math.min(...G.map(e=>Math.abs(Math.abs(e.x-x)+Math.abs(e.y-y)-(u.pila>0?2:1))))+(y<5&&!T.length?3:0);if(!b||q<b[2])b=[x,y,q];}return b?[b[0],b[1]]:[u.x,u.y];}"""
# oi＝第7章用：はじめの2ターンは待ち、うわさが広がったら大将がまん中へ出て「かぶとを上げる」。そのあとは、丘をおりた敵（oi）だけをかこむ
OIU="""()=>{const {U,S,F,MAP}=window.__gal();const u=S.sel;if(!S.R)return null;const es=U.filter(e=>!e.gone&&e.side==='e'&&e.oi),at=(x,y)=>U.find(o=>!o.gone&&o.x===x&&o.y===y);if(!es.length)return [u.x,u.y];if(F.uwa===1)return [u.x,u.y];let b=null;for(const kk of S.R.keys()){const [x,y]=kk.split(',').map(Number);if(y<3||(at(x,y)&&at(x,y)!==u))continue;const D=es.map(e=>Math.abs(e.x-x)+Math.abs(e.y-y)),m=Math.min(...D);let s=u.pila>0?Math.abs(m-2)*2:m;if(!u.pila&&m===1)s-=es.filter((e,i)=>D[i]===1).reduce((a,e)=>Math.max(a,(30-e.hp)/12),0);if(u.ld&&u.hp<14)s=-m;if(!b||s<b.s)b={s,x,y};}return b?[b.x,b.y]:[u.x,u.y];}"""
# nige＝第8章用：壁の左のほうへ2〜3部隊だけ寄せて「にげるふり」。おりてきた敵をかこむ。夕方からはハロルドをめざす
NIGU="""()=>{const {U,S,F,MAP}=window.__gal();const u=S.sel;if(!S.R)return null;const at=(x,y)=>U.find(o=>!o.gone&&o.x===x&&o.y===y),E=U.filter(e=>!e.gone&&e.side==='e');const oi=E.filter(e=>e.oi);let T=F.yuu?E:oi;let b=null;const ha=E.find(e=>e.id==='ha');for(const kk of S.R.keys()){const [x,y]=kk.split(',').map(Number);if(at(x,y)&&at(x,y)!==u)continue;let s;if(!T.length){/* 待つ：左の2部隊だけ、壁の2マス前へ */const L=(F.fn?{s1:[5,3],s2:[6,3]}:{b1:[1,3],b2:[2,3]})[u.id]||[u.id==='hero'?(F.fn?5:2):Math.min(6,Math.max(1,u.x)),u.id==='hero'?5:u.pila?5:6];s=Math.abs(x-L[0])+Math.abs(y-L[1])+(y<4&&!L.length?9:0);}else{if(!F.yuu&&y<3)continue;const D=T.map(e=>Math.abs(e.x-x)+Math.abs(e.y-y)),m=Math.min(...D);s=u.pila>0?Math.abs(m-2)*2:m;if(!u.pila&&m===1)s-=T.filter((e,i)=>D[i]===1).reduce((a,e)=>Math.max(a,(30-e.hp)/12),0);if(F.yuu&&ha)s+=.55*(Math.abs(ha.x-x)+Math.abs(ha.y-y));if(u.ld&&u.hp<16)s=-m;}if(!b||s<b.s)b={s,x,y};}return b?[b.x,b.y]:[u.x,u.y];}"""
# hori＝第10章用：ほる兵を屋根の下へ。ほかは、屋根の下と門の前に近い敵をたおす
HORU="""()=>{const {U,S,F,MAP}=window.__gal();const u=S.sel;if(!S.R)return null;const at=(x,y)=>U.find(o=>!o.gone&&o.x===x&&o.y===y),E=U.filter(e=>!e.gone&&e.side==='e'&&e.y>2);const alive=id=>U.some(o=>o.id===id&&!o.gone);const G={d1:[2,3],d2:[5,3]};if(!alive('d1'))G.g2=[2,3];if(!alive('d2'))G.s1=[5,3];let b=null;for(const kk of S.R.keys()){const [x,y]=kk.split(',').map(Number);if(at(x,y)&&at(x,y)!==u)continue;let s;const g=G[u.id];if(g)s=Math.abs(x-g[0])+Math.abs(y-g[1]);else{if(MAP[y][x]==='F')continue;const D=E.map(e=>Math.abs(e.x-x)+Math.abs(e.y-y)),m=D.length?Math.min(...D):Math.abs(x-3.5)+Math.abs(y-5);s=u.pila>0?Math.abs(m-2)*2:m;if(!u.pila&&m===1)s-=E.filter((e,i)=>D[i]===1).reduce((a,e)=>Math.max(a,(30-e.hp)/12+(MAP[e.y][e.x]==='F'?2:0)),0);if(y===3&&!u.pila)s+=.5;if(u.ld&&u.hp<16)s=-m;}if(!b||s<b.s)b={s,x,y};}return b?[b.x,b.y]:[u.x,u.y];}"""
# miru＝第11章用：白く波立つ所を見て、正しい浅瀬へ行く（見て考える人のかわり）。attack だと、あてずっぽうにさがす
# attack＋第11章：浅瀬が見つかるまでは、歩兵 s1・s2 が、まだ調べていない岸へ順に行って「川をさぐる」。ほかは後ろで待つ
ASAU="""()=>{const {U,S,F}=window.__gal();const u=S.sel;if(!S.R||F.asa!==undefined)return null;const at=(x,y)=>U.find(o=>!o.gone&&o.x===x&&o.y===y),L=(window.__miru?[window.__asi]:[4,6,0]).filter(x=>!(F.sa||[]).includes(x));const gx=u.id==='s1'?(L[1]??L[0]):u.id==='s2'?L[0]:null;let b=null;for(const kk of S.R.keys()){const [x,y]=kk.split(',').map(Number);if(at(x,y)&&at(x,y)!==u)continue;const s=gx===null?(window.__miru?Math.abs(y-7)*2+Math.abs(x-window.__asi-.5):Math.abs(y-8)*2+Math.abs(x-4.5)):Math.min(Math.abs(x-gx),Math.abs(x-gx-1))+Math.abs(y-6);if(!b||s<b.s)b={s,x,y};}return b?[b.x,b.y]:[u.x,u.y];}"""
# nigasu＝第13章用：荷車とけが人は「林の道」へ、いちばん近い道で。宝は、敵が2部隊以上近いときにすてる。ほかは、敵と荷車のあいだで戦い、のちに橋の南へ
NIGA="""()=>{const {U,S,F,MAP}=window.__gal();const u=S.sel;if(!S.R)return null;const at=(x,y)=>U.find(o=>!o.gone&&o.x===x&&o.y===y),E=U.filter(e=>!e.gone&&e.side==='e'),C=U.filter(o=>o.ref&&!o.gone);let b=null;const d={},q=[];MAP.forEach((r,y)=>[...r].forEach((c,x)=>{if(c==='u'){d[x+','+y]=0;q.push([x,y]);}}));while(q.length){q.sort((a,b)=>d[a]-d[b]);const [x,y]=q.shift();for(const [a,c] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+c,k=X+','+Y;if(!MAP[Y]||!MAP[Y][X]||'QR'.includes(MAP[Y][X])||k in d)continue;d[k]=d[x+','+y]+('rF'.includes(MAP[Y][X])?2:1);q.push([X,Y]);}}
 for(const kk of S.R.keys()){const [x,y]=kk.split(',').map(Number);if(at(x,y)&&at(x,y)!==u)continue;let s;if(u.ref)s=d[kk]??99;else{const D=E.map(e=>Math.abs(e.x-x)+Math.abs(e.y-y)),m=D.length?Math.min(...D):3,cy=C.length?Math.min(...C.map(c=>c.y)):9;s=u.pila>0?Math.abs(m-2)*2:m;if(!u.pila&&m===1)s-=E.filter((e,i)=>D[i]===1).reduce((a,e)=>Math.max(a,(30-e.hp)/12),0);s+=Math.abs(y-(cy-1))*.7;if(u.ld&&u.hp<18)s=-m;if('nr'.includes(MAP[y][x])&&C.some(c=>c.y<6))s+=4;}if(!b||s<b.s)b={s,x,y};}return b?[b.x,b.y]:[u.x,u.y];}"""
# uma＝第14章用：王が馬から落ちたら、トキが王のとなりへ行って「馬をわたす」。王とルーファスは「陣への道」へ。歩兵は、さくの切れ目へ  aruku＝馬をわたさない
UMAU="""()=>{const {U,S,F,MAP}=window.__gal();const u=S.sel;if(!S.R)return null;const at=(x,y)=>U.find(o=>!o.gone&&o.x===x&&o.y===y),E=U.filter(e=>!e.gone&&e.side==='e'),h=U.find(o=>o.id==='hero');let b=null;for(const kk of S.R.keys()){const [x,y]=kk.split(',').map(Number);if(at(x,y)&&at(x,y)!==u)continue;let s;const D=E.map(e=>Math.abs(e.x-x)+Math.abs(e.y-y)),m=D.length?Math.min(...D):9;if(F.cart&&(u.id==='hero'||u.id==='ru'))s=(9-y)*3+Math.max(0,2-x,x-5)*2-m*.1;else if(F.cart&&u.id==='tk'&&u.cav&&!h.cav&&!window.__aruku)s=Math.abs(x-h.x)+Math.abs(y-h.y);else{s=u.pila>0?Math.abs(m-2)*2:m;if(!u.pila&&m===1)s-=E.filter((e,i)=>D[i]===1).reduce((a,e)=>Math.max(a,(30-e.hp)/12),0);if(!F.cart&&u.id==='tk')s+=Math.abs(x-h.x)+Math.abs(y-h.y);if(F.cart&&!u.pila)s+=Math.abs(y-6)*.8;if(u.ld)s=-m*.3+(y<4?3:0)+(m===1?-.5:0);}if(!b||s<b.s)b={s,x,y};}return b?[b.x,b.y]:[u.x,u.y];}"""
# tasu＝第7章用：動けない仲間のとなりへ、手分けして行く。みな動けるようになったら、敵と仲間のあいだへ。ref は船へ
TASU="""()=>{const {U,S,MAP,F}=window.__gal();const u=S.sel;if(!S.R)return null;const E=U.filter(e=>!e.gone&&e.side==='e'&&!e.stuck),P=U.filter(o=>o.pin&&!o.gone),C=U.filter(o=>o.ref&&!o.gone&&!o.pin),at=(x,y)=>U.find(o=>!o.gone&&o.x===x&&o.y===y);let b=null;const T={hero:'r3',en:'r4',v1:'r1',v2:'r5',w1:'r2'}[u.id],g=P.find(o=>o.id===T)||(!u.pila&&P[0]);for(const kk of S.R.keys()){const [x,y]=kk.split(',').map(Number);if(at(x,y)&&at(x,y)!==u)continue;let s;if(u.ref)s=Math.max(0,x)+Math.max(0,7-y)-(MAP[y][x]==='u'?5:0);else{const D=E.map(e=>Math.abs(e.x-x)+Math.abs(e.y-y)),m=D.length?Math.min(...D):3;if(g)s=Math.abs(Math.abs(g.x-x)+Math.abs(g.y-y)-1)*2;else{s=u.pila>0?Math.abs(m-2):m;if(C.length)s+=.6*Math.min(...C.map(c=>Math.abs(c.x+1-x)+Math.abs(c.y-1-y)));}if(MAP[y][x]==='u')s+=6;if(u.ld&&u.hp<14)s=-m;}if((window.__abu||[]).some(([a,c])=>a===x&&c===y))s+=1.5;if(!b||s<b.s)b={s,x,y};}return b?[b.x,b.y]:[u.x,u.y];}"""
# horu＝第8章用：矢印の列の、まだほっていない土の手前（5段め）へ行って「ほりをほる」。矢印の列には立たない。ロロと弓は、敵の歩兵をねらう
HORI="""()=>{const {U,S,MAP}=window.__gal();const u=S.sel;if(!S.R)return null;const L=(window.__lan||[2,5]).filter(x=>MAP[4][x]==='s'),all=window.__lan||[],E=U.filter(e=>!e.gone&&e.side==='e'),at=(x,y)=>U.find(o=>!o.gone&&o.x===x&&o.y===y);const dig=!u.ld&&!u.pila;let b=null;for(const kk of S.R.keys()){const [x,y]=kk.split(',').map(Number);if(at(x,y)&&at(x,y)!==u)continue;const m=E.length?Math.min(...E.map(e=>Math.abs(e.x-x)+Math.abs(e.y-y))):3;let s;if(dig&&L.length)s=Math.min(...L.map(a=>Math.abs(a-x)))*2+Math.abs(5-y)*2;else s=(u.pila?Math.abs(m-2):m)+Math.abs(y-6)*.8;if(all.includes(x)&&!(MAP[4][x]==='o')&&!(dig&&L.includes(x)&&y===5))s+=4;if(y<5)s+=6;if(u.ld&&u.hp<14)s-=m;if(!b||s<b.s)b={s,x,y};}return b?[b.x,b.y]:[u.x,u.y];}"""
# hikitu＝第9章用：はしごの仲間は後ろの右で待ち、ほかは左の壁の前に集まる。右の見はりが0になったら、はしごをかけ、みな右からかんぬきへ
HIKI="""()=>{const {U,S,F,MAP}=window.__gal();const u=S.sel;if(!S.R)return null;const at=(x,y)=>U.find(o=>!o.gone&&o.x===x&&o.y===y),E=U.filter(e=>!e.gone&&e.side==='e'&&!e.stuck),g6=U.some(e=>e.mih&&!e.gone&&e.x>=5),go=MAP[3][6]==='g';let b=null;for(const kk of S.R.keys()){const [x,y]=kk.split(',').map(Number);if(at(x,y)&&at(x,y)!==u)continue;let s;const m=E.length?Math.min(...E.map(e=>Math.abs(e.x-x)+Math.abs(e.y-y))):3;if(go){s=y<=3?(MAP[y][x]==='g'?4:Math.abs(x-4)+Math.abs(y-2)):6+Math.abs(x-6)+Math.abs(y-4);if(u.id==='hero')s=m;}else if(u.hasi){s=g6||F.turn<3?Math.abs(x-6)+Math.abs(y-(u.id==='h1'?8:7))*2+(y<7?9:0):Math.abs(x-6)+Math.abs(y-4);}else{s=Math.abs(x-1.2)*1.2+(y<5?Math.abs(5-y)*1.5:y>6?(y-6)*3:0);if(m===1)s-=1.2;if(u.pila)s=Math.abs(m-2)+Math.abs(x-1.5)*.6;if(u.ld&&u.hp<14)s=-m;}if(!b||s<b.s)b={s,x,y};}return b?[b.x,b.y]:[u.x,u.y];}"""
# fue＝第10章用：角笛 t1 は左のはしへ走ってふく。若い仲間は、見はりのあかり（2マス）をさけて、右のはしから奥の道へ。t2 は、右にのこった見はりを、左から呼ぶ
FUEU="""()=>{const {U,S,F,MAP}=window.__gal();const u=S.sel;if(!S.R)return null;const at=(x,y)=>U.find(o=>!o.gone&&o.x===x&&o.y===y),E=U.filter(e=>!e.gone&&e.side==='e');window.__fuku=0;let b=null;const T=F.turn;for(const kk of S.R.keys()){const [x,y]=kk.split(',').map(Number);if(at(x,y)&&at(x,y)!==u)continue;const m=E.length?Math.min(...E.filter(e=>!e.oto||e.oto<T).map(e=>Math.abs(e.x-x)+Math.abs(e.y-y)),9):9;let s;if(u.fue!==undefined){const g=u.id==='t1'?(T<3?[0,6]:[1,4]):(T<3?[1,7]:[2,5]);s=Math.abs(x-g[0])+Math.abs(y-g[1]);}else if(u.ref){s=T<2?Math.abs(x-5)+Math.abs(y-7)*2:(MAP[y][x]==='u'?-9:y*1.6+Math.abs(x-(y>2?6:4))*.8)+(m<=2?3.5:0);}else{s=T<2?Math.abs(x-4)+Math.abs(y-7):Math.abs(x-4.5)*.7+Math.abs(y-Math.max(2,8-T*1.4))+(m<=2&&u.ld?2:0);}if(!b||s<b.s)b={s,x,y};}return b?[b.x,b.y]:[u.x,u.y];}"""
# sime＝第13章用：人びとは舟へ。戦う部隊は、人びとが通るまで各とびらの前で敵を止め、通ったら内がわへ入ってしめる
SIME="""()=>{const {U,S,F,MAP}=window.__gal();const u=S.sel;if(!S.R)return null;const at=(x,y)=>U.find(o=>!o.gone&&o.x===x&&o.y===y),E=U.filter(e=>!e.gone&&e.side==='e'),C=U.filter(o=>o.ref&&!o.gone);const d={},q=[];MAP.forEach((r,y)=>[...r].forEach((c,x)=>{if(c==='u'||c==='s'&&y>8){d[x+','+y]=0;q.push([x,y]);}}));while(q.length){const [x,y]=q.shift();for(const [a,c] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+c,k=X+','+Y;if(!MAP[Y]||!MAP[Y][X]||'QG'.includes(MAP[Y][X])||k in d)continue;d[k]=d[x+','+y]+1;q.push([X,Y]);}}
 const cy=C.length?Math.min(...C.map(c=>c.y)):9,st=cy<5?0:cy<8?1:2;window.__sime=st;let b=null;for(const kk of S.R.keys()){const [x,y]=kk.split(',').map(Number);if(at(x,y)&&at(x,y)!==u)continue;let s;const D=E.map(e=>Math.abs(e.x-x)+Math.abs(e.y-y)),m=D.length?Math.min(...D):3;if(u.ref)s=(d[kk]??99)-(MAP[y][x]==='u'?3:0);else if(st===0){s=(u.pila?Math.abs(m-2):m)+(y>4?1:0)+(MAP[y][x]==='g'?5:0);if(u.id==='hero')s=Math.abs(x-3)+Math.abs(y-5)+(MAP[y][x]==='g'?5:0);}else{const g=st===1?[3,5]:[4,8],z=st===1?5:8;s=(y<z?20+(d[kk]??30):0)+(u.id==='hero'||u.id==='en'?Math.abs(x-g[0])+Math.abs(y-g[1]):Math.abs(y-z)+Math.abs(x-g[0])*.3)+(MAP[y][x]==='g'?6:0);}if(!b||s<b.s)b={s,x,y};}return b?[b.x,b.y]:[u.x,u.y];}"""
# tuna＝第12章用：岸の部隊が舟をつなぐ。つなぎ終わったら、弓のほかは、つないだ舟の上か、止まった船のとなりへ
TUNA="""()=>{const {U,S,F,MAP}=window.__gal();const u=S.sel;if(!S.R)return null;const at=(x,y)=>U.find(o=>!o.gone&&o.x===x&&o.y===y),E=U.filter(e=>!e.gone&&e.side==='e'),M=[2,3,4,5].filter(x=>MAP[5][x]==='M'&&!at(x,5));let b=null;for(const kk of S.R.keys()){const [x,y]=kk.split(',').map(Number);if(at(x,y)&&at(x,y)!==u)continue;const D=E.map(e=>Math.abs(e.x-x)+Math.abs(e.y-y)+(e.ld?-.3:0)),m=D.length?Math.min(...D):3;let s=u.pila>0?Math.abs(m-2)*2+Math.abs(y-5)*.5:m+Math.abs(y-5)*.4;if(!u.pila&&M.length&&y===5&&M.some(a=>Math.abs(a-x)===1))s-=12;if(u.ld&&u.hp<14||u.hp<7)s=-m;if(!b||s<b.s)b={s,x,y};}return b?[b.x,b.y]:[u.x,u.y];}"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=await b.new_page(viewport={'width':390,'height':760},reduced_motion='reduce')
    errs=[];pg.on('pageerror',lambda e:(errs.append(str(e)),print('ERR',e,flush=True)));pg.on('console',lambda m:(errs.append(m.text),print('LOG',m.text)) if m.type=='error' and 'ERR_' not in m.text and '404' not in m.text else None)
    await pg.goto('http://localhost:8765/test.html?debug=1');await pg.wait_for_timeout(500)
    await pg.evaluate("localStorage.setItem('rollo_v1',JSON.stringify({clear:{},best:{},seen:{ev:{},pp:{},intro:1}}))")
    await pg.reload();await pg.wait_for_timeout(2500);await pg.add_style_tag(content='#dbgB{display:none!important}')
    await pg.click('#bB');await pg.wait_for_timeout(300);await pg.click(f'#card button[data-v=b{CI}]')
    CAPT={'12':"{c:'I',ids:['s1','s2','d1','g1','li']}",'4':"{c:'I',ids:['s1','s2','fi','ro','hu']}",'11':"{c:'I',ids:['li','k2','s1','s2']}",'19':"{c:'I',ids:['k1','k2','f1','f2']}"}.get(CI)
    if CAPT and MODE=='attack': await pg.evaluate('()=>{window.__capt='+CAPT+'}')
    if MODE=='miru': await pg.evaluate("()=>{window.__miru=1;window.__capt={c:'I',ids:['li','k1','k2','s1','s2','g1']}}")
    if MODE=='mamoru': await pg.evaluate("()=>{window.__sasu={v3:[3,8],v4:[4,8]}}")   # 第3章：2部隊を船つき場の前に残す
    if MODE=='mizu': await pg.evaluate("()=>{window.__sasu={v1:[0,4],w1:[0,7],v2:[7,5],w2:[7,8]}}")   # 第6章：4つの水くみ場に立つ
    if MODE=='tuna': await pg.evaluate("()=>{window.__osa=1}")
    if MODE=='fusagu': await pg.evaluate("()=>{window.__sasu={ul:[1,5],eg:[1,2]}}")
    if MODE=='aruku': await pg.evaluate('()=>{window.__aruku=1}')
    lt=None;btn=lambda a:pg.evaluate(f"()=>document.querySelector('#panel button[data-a={a}]').click()")
    async def shot(f): await pg.evaluate('()=>{window.__nodraw=0}');await pg.wait_for_timeout(700);await pg.screenshot(path=f);await pg.evaluate('()=>{window.__nodraw=1}')
    for step in range(900):
      if await pg.is_visible('#dlg.on'):
        t=await pg.inner_text('#dtx')
        await pg.evaluate("()=>document.querySelector('#dlg').click()");await pg.wait_for_timeout(80);continue
      if await pg.is_visible('#res.on'):
        await pg.wait_for_timeout(5000);await pg.screenshot(path=T+'_res.png');print('RES',(await pg.inner_text('#rb')).replace('\n',' '),flush=True);await pg.click('#rgo');continue
      if await pg.is_visible('#chap.on'):
        await pg.evaluate("()=>document.querySelector('#chap').click()");await pg.wait_for_timeout(300);continue
      if await pg.is_visible('#card.on'):
        t=await pg.inner_text('#card')
        if 'はじめる' in t or 'つづける' in t or '目標が変わった' in t: await pg.click('#card button');await pg.wait_for_timeout(1500);continue
        print('END',t.replace('\n',' ')[:160]);await pg.screenshot(path=T+'_end.png');break
      st=await pg.evaluate("()=>{const g=window.__gal();return [g.S.phase,g.S.mode,g.S.busy,g.F.turn]}")
      if st[3]!=lt:
        lt=st[3];print('T',st[3],await pg.evaluate("()=>window.__gal().U.filter(u=>!u.gone).map(u=>u.id+'@'+u.x+','+u.y+':'+u.hp).join(' ')"),flush=True);await shot(f'{T}_t{st[3]}.png')
      if st[0]!='p' or st[2]: await pg.wait_for_timeout(300);continue
      if st[1]=='idle' and MODE=='end':
        await pg.click('#end');await pg.wait_for_timeout(600);continue
      if st[1]=='idle':
        r=await pg.evaluate(PICK)
        if not r: await pg.wait_for_timeout(300);continue
        await pg.evaluate(f"()=>window.__gal().onTile({r[0]},{r[1]})");await pg.wait_for_timeout(150);d=r if MODE=='hold' else zz if (zz:=(await pg.evaluate(ASAU) if CI=='11' else None)) else await pg.evaluate(UMAU) if MODE in ('uma','aruku') else await pg.evaluate(UME) if MODE=='ume' or (MODE in ('maze','osa') and st[3]<=4) else await pg.evaluate(SIME) if MODE=='sime' else await pg.evaluate(TUNA) if MODE=='tuna' else await pg.evaluate(FUEU) if MODE=='fue' else await pg.evaluate(HIKI) if MODE=='hikitu' else await pg.evaluate(HORI) if MODE=='horu' else await pg.evaluate(TASU) if MODE=='tasu' else await pg.evaluate(OSA) if MODE=='osa' else await pg.evaluate(NIGA) if MODE in ('nigasu','sute') else await pg.evaluate(HORU) if MODE=='hori' else await pg.evaluate(NIGU) if MODE=='nige' else await pg.evaluate(OIU) if MODE=='oi' else await pg.evaluate(DEST,MODE=='fire')
        if d: await pg.evaluate(f"()=>window.__gal().onTile({d[0]},{d[1]})")
        await pg.wait_for_timeout(500);continue
      if st[1]=='act':
        bt=await pg.eval_on_selector_all('#panel button','b=>b.map(x=>x.dataset.a)')
        try:
          if 'stake' in bt and MODE=='fire': await btn('stake');print('  火をつけた');await pg.wait_for_timeout(4500);await shot(T+'_burn.png');continue
          if 'yobi' in bt and MODE!='hold' and st[3]>=4: await btn('yobi');print('  予備を出した',st[3]);await pg.wait_for_timeout(2500);continue
          if 'nige' in bt and MODE=='nige' and await pg.evaluate("()=>window.__gal().U.filter(u=>u.side==='r'&&!u.gone&&!u.done&&u.id!=='hero').length===0"): await btn('nige');print('  にげるふり',st[3]);await pg.wait_for_timeout(3000);continue
          if 'hori' in bt and MODE!='hold': await btn('hori');await pg.wait_for_timeout(1800);continue
          if 'sagu' in bt and MODE!='hold': await btn('sagu');print('  さぐった',st[3]);await pg.wait_for_timeout(2200);continue
          if 'soda' in bt and MODE!='hold': await btn('soda');await pg.wait_for_timeout(900);continue
          if 'uma' in bt and MODE!='aruku': await btn('uma');print('  馬をわたした',st[3]);await pg.wait_for_timeout(2500);continue
          if 'sute' in bt and (MODE=='sute' and st[3]>=2 or MODE=='nigasu') and (MODE=='sute' or await pg.evaluate("()=>{const {U,S}=window.__gal();const u=S.sel;return U.filter(e=>e.side==='e'&&!e.gone&&Math.abs(e.x-u.x)+Math.abs(e.y-u.y)<=3).length>=2}")): await btn('sute');print('  宝をすてた',st[3]);await pg.wait_for_timeout(1500);continue
          if 'act9' in bt and MODE=='fue' and await pg.evaluate("()=>{const {U,S}=window.__gal();const u=S.sel;return U.filter(e=>e.side==='e'&&!e.gone&&!e.oto&&e.mode!=='atk'&&Math.abs(e.x-u.x)+Math.abs(e.y-u.y)<=6).length>=2}"): await btn('act9');print('  角笛',st[3]);await pg.wait_for_timeout(1800);continue
          if 'act9' in bt and MODE=='sime' and await pg.evaluate("()=>{const {U,S,MAP}=window.__gal();const u=S.sel,k=u.y<6?0:1,[x,y]=[[3,4],[4,7]][k];return MAP[y][x]==='g'&&!U.some(o=>o.side==='r'&&!o.gone&&o.y<y&&(o.ref||U.filter(q=>q.side==='r'&&!q.gone&&q.y<y).length>1))}"): await btn('act9');print('  しめた',st[3]);await pg.wait_for_timeout(1500);continue
          if 'act9' in bt and MODE=='tuna': await btn('act9');print('  つないだ',st[3]);await pg.wait_for_timeout(1500);continue
          if 'ume' in bt and CI=='13' and await pg.evaluate("()=>window.__gal().U.some(c=>c.side==='r'&&!c.gone&&c.y<6)"): await btn('wait');continue
          if 'kabu' in bt and MODE!='nokabu': await btn('kabu');print('  かぶとを上げた',st[3]);await pg.wait_for_timeout(2500);continue
          if 'ume' in bt and MODE!='hold': await btn('ume');print('  うめた',st[3]);await pg.wait_for_timeout(900);continue
          if 'feint' in bt and MODE!='hold': await btn('feint');print('  退くふり');await pg.wait_for_timeout(2500);continue
          a='atk' if 'atk' in bt else 'pila' if 'pila' in bt else None
          if a:
            await btn(a);await pg.wait_for_timeout(150)
            if not await pg.query_selector('#panel button[data-a=ok]'):
              tg=await pg.evaluate("()=>{const T=window.__gal().S.targets;const t=T.find(e=>e.ridge)||(window.__osa&&T.find(e=>e.ld))||T.sort((a,b)=>a.hp-b.hp)[0];return [t.x,t.y]}");await pg.evaluate(f"()=>window.__gal().onTile({tg[0]},{tg[1]})");await pg.wait_for_timeout(100)
            await btn('ok');await pg.wait_for_timeout(900);continue
          await btn('wait')
        except Exception as e: print('miss',str(e)[-120:].replace('\n',' '),await pg.evaluate("()=>{const S=window.__gal().S;return [S.mode,S.act,S.targets&&S.targets.map(t=>t.id),S.tgt&&S.tgt.id,document.querySelector('#panel').innerText]}"),flush=True);await pg.wait_for_timeout(300)
        await pg.wait_for_timeout(200);continue
      if st[1]=='tgt':
        try: await btn('back')
        except Exception: pass
      if st[1]=='sel':
        try: await btn('cancel')
        except Exception: pass
      await pg.wait_for_timeout(200)
    print('errs',errs[:3]);await b.close()
asyncio.run(main())
