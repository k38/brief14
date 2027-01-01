/* ---------- 第9章 バイユーの壁：見はり（mih）は、味方の多いほうへ走る。手うすになった Y に「はしごをかける」と g になり、中の I に着けば勝ち ---------- */
const MAPBY=['QQddddQQ','dddddddd','dddIIddd','QYQQQQYQ','nnnnnnnn','nnnnnnnn','nnnnnnnn','PFPPPPFP','PPPPPPPP','PPPPPPPP'];
const HASG9={};
const matB=(id,x,y,k,m)=>bu({id,side:'e',ban:null,name:k?'馬に乗った兵':'バイユーの兵',sk:k?['frk1','frk2'][x%2]:['frw1','frw2','frw3'][(x+y)%3],cav:k?1:0,col:['bay','dun','grey'][x%3],x,y,mhp:k?22:20,atk:8,def:4,mov:k?5:4,mode:m||'atk',popT:'門から出てきた！'});
function mkUnitsBY(){
 const R=o=>bu(Object.assign({side:'r'},o));
 const a=[R({id:'hero',ld:1,big:1,axe:1,name:'ロロ',sk:'rolk',x:3,y:7,mhp:36,atk:10,def:6,mov:4}),R({id:'en',big:1,name:'エイナル',sk:'wak2',ban:'#a8382e',x:4,y:8,mhp:28,atk:9,def:5,mov:5}),
  R({id:'v1',name:'盾の仲間',sk:'vkb',x:2,y:7,mhp:32,atk:8,def:7,mov:4}),R({id:'v2',name:'盾の仲間',sk:'vkb',x:4,y:7,mhp:32,atk:8,def:7,mov:4}),R({id:'w1',name:'ロロの戦士',sk:'vka',x:5,y:7,mhp:30,atk:9,def:6,mov:4}),
  R({id:'h1',name:'はしごの仲間',sk:'has9',ban:'#d8a83a',hasi:1,x:2,y:9,mhp:26,atk:7,def:5,mov:4}),R({id:'h2',name:'はしごの仲間',sk:'has9',ban:'#d8a83a',hasi:1,x:5,y:9,mhp:26,atk:7,def:5,mov:4}),R({id:'x1',name:'弓の仲間',sk:'yk9',x:3,y:9,mhp:20,atk:6,def:4,mov:4,pila:7,sling:true}),
  ...[1,3,6].map((x,i)=>bu({id:'g'+i,side:'e',mih:1,ban:'#2f4a72',name:'壁の見はり',sk:['frw1','frs','frw3'][i],x,y:3,mhp:34,atk:7,def:9,mov:0,mode:'snipe',rng:2,bow:4,bowT:'石を投げた！',stuck:1,yy:1.02})),
  matB('m1',2,5,0),matB('m2',5,5,0),matB('d1',1,1,0,'hold'),matB('d2',6,1,0,'hold'),
  bu({id:'ta',side:'e',name:'伯のベランジェ',sk:'bek',ld:1,big:1,ban:'#4a5a3a',x:4,y:1,mhp:28,atk:9,def:5,mov:4,mode:'hold'})];
 a.forEach(u=>{u.hp=u.mhp;u.done=false;u.gone=false;});return a;}
const gaw9=x=>x<3?0:x<5?1:2;
function mih9(){const n=[0,0,0];U.forEach(u=>{if(u.mih&&!u.gone)n[gaw9(u.x)]++;});return n;}
function hasi9F(x,y){const m=HASG9[key(x,y)];if(m){vis(m,1);/* かかったら、壁の上に立てる */const q=TILES[y*W+x];if(q){q.position.y+=1.03;q.scale.z=.74;}const r=m.rotation.x;m.rotation.x=1.3;tween(.45,k=>{m.rotation.x=1.3+(r-1.3)*ease(k);});}F.hasi=1;}
/* 見はりの行き先：味方の多い所から順に。各所のはじめの1人は、はしごをかける所・門の前に立つ */
async function hasiru9(){const c=[0,0,0];U.forEach(u=>{if(u.side==='r'&&!u.gone&&u.y>=4&&u.y<=6)c[gaw9(u.x)]++;});const G=U.filter(u=>u.mih&&!u.gone).sort((a,b)=>a.x-b.x),n=[0,0,0],PO=[[1,2,0],[3,4],[6,5,7]];
 for(let i=0;i<G.length;i++){let b=0,s=-1;for(const j of [1,0,2]){if(n[j]>=PO[j].length)continue;const v=(c[j]+1.3)/(n[j]+1);if(v>s+1e-6){s=v;b=j;}}n[b]++;}
 const T=[];n.forEach((q,j)=>T.push(...PO[j].slice(0,q)));T.sort((a,b)=>a-b);const mv=[];const use=new Set();
 G.forEach((u,i)=>{let x=u.x+Math.max(-3,Math.min(3,T[i]-u.x));while(use.has(x)||(MAP[3][x]==='g'&&unitAt(x,3)&&unitAt(x,3)!==u))x+=x<T[i]?-1:1;x=Math.max(0,Math.min(7,x));use.add(x);if(x!==u.x)mv.push([u,u.x,x]);});
 if(!mv.length)return;mv.forEach(([u,,x])=>{u.x=x;if(u.obj)u.obj.rotation.y=0;});pop(mv[0][0],'見はりが走る！','s');await tween(.75,k=>mv.forEach(([u,a,b])=>{const p=wp(a,3);p.x+=(b-a)*ease(k);u.obj.position.set(p.x,u.yy+Math.abs(Math.sin(k*14))*.06,p.z);}));mv.forEach(([u])=>{u.obj.rotation.y=defFace(u);});}
async function turnBY(){const t=F.turn;S.busy=true;
 if(!U.some(u=>u.hasi&&!u.gone)&&!F.hasi){S.busy=false;await lose('はしごを、かける者がいなくなった');return;}
 if(t>=13){S.busy=false;await lose('となりの町から、助けの軍が着いた');return;}
 await hasiru9();if(F.hasi&&!F.h2){F.h2=1;await talk(T9YB);}
 if(t===3)await talk(T9YA);
 const N={3:[[3,1]],5:[[4,0]],7:[[3,1]],9:[[4,0]],11:[[3,1]]}[t]||[];N.forEach(([x,k],i)=>spawnU(matB('n'+t+i,x,4,k),[[4,4],[3,4],[3,5],[4,5],[2,4],[5,4]]));
 S.busy=false;render();}
function decorBY(g){g.userData.fires=[];for(const q in HASG9)delete HASG9[q];const np=o=>o.traverse(q=>q.userData.noPick=1),ad=(o,x,y,z,r=0,s=1)=>{place(o,x,y,z,r,s);np(o);g.add(o);return o;},T=-H/2,Z=T+3.5;
 /* 石の壁：上は、見はりの通る道 */ad(baked('kabe9',()=>{const f=new THREE.Group(),r=RN(9211),C=['#b8ae96','#aca188','#c6bca4','#9e947c'],w=W+7;bx(f,w,1.0,.72,C[1],0,.5,0);bx(f,w,.16,.86,C[3],0,.08,0);isiFc(f,r,C,W+.2,1.0,0,0,.36,0,.9,{h:.17,l:.3});for(const s of [-1,1])isiFc(f,r,C,3.3,1.0,s*(W/2+1.75),0,.36,0,.7,{h:.2,l:.36});for(let i=0;i<Math.round(w/.42);i++){const x=-w/2+.21+i*.42;if(Math.abs(x)<.0)continue;bx(f,.24,.17,.12,C[i%4],x,1.09,.32);}
  /* 門 */for(const s of [-1,1])bx(f,.3,1.5,.9,C[2],s*.95,.75,.04);archK(f,C,0,0,.4,1.3,.55,'#2a2018',9,.1);for(let i=0;i<8;i++)bx(f,.15,.95,.05,['#6a4a2c','#7a5836'][i%2],-.53+i*.151,.48,.43);for(const y of [.25,.72])bx(f,1.2,.06,.03,'#3a3632',0,y,.47);return f;}),0,0,Z);
 for(const s of [-1,1])ad(touBf(1.7,1.1),s*(W/2+.62),0,Z+.05);
 /* 門のうらの、かんぬき *//* 町は、壁のうらが少し高い（入った部隊が、壁にかくれない） */ad(mesh(box(W+13,.4,13),M('#a39a80'),0,0,0),0,.2,Z-.36-6.5);ad(baked('kannuki',()=>{const f=new THREE.Group();bx(f,1.9,.14,.14,'#8a6438',0,.42,0);for(const s of [-1,1]){bx(f,.12,.5,.24,'#4a4038',s*.75,.32,.02);}return f;}),0,.42,Z-.56);
 for(const x of [1,6]){const p=wp(x,3),m=ad(baked('hasig9',()=>{const f=new THREE.Group();for(const s of [-1,1])segM(f,[s*.17,0,0],[s*.17,1.55,0],.032,.028,'#8a6438');for(let i=0;i<7;i++)bx(f,.36,.035,.035,'#c09458',0,.15+i*.21,0);return f;}),p.x,.02,Z+.78);m.rotation.x=-.34;vis(m,0);HASG9[key(x,3)]=m;for(let k=0;k<2;k++)ad(mesh(box(k?.74:.86,.02,k?.06:.1),M(k?'#ffe28a':'#c89a3a'),0,0,0,false),p.x,.9-k*.0,Z+.375+k*.008);}
 for(const [x,z,v,r] of [[-3.0,-.9,0,.1],[3.0,-1.0,1,-.1],[-1.5,-2.1,2,.05],[1.7,-2.2,0,0],[-4.6,-1.6,1,.2],[4.7,-1.8,2,-.2]])ad(kominka(v),x,.4,T+z+(Math.abs(x)>2.5&&Math.abs(x)<4?.9:0),r,.95);ad(basiF(1),.2,.4,T-3.0,0,.85);
 for(let i=0;i<26;i++){const s=i%2?1:-1;ad(kigi(rr(1.1,1.7),['#6c7e52','#7c8c5a','#647648'][i%3]),s*(W/2+rr(.9,6)),0,rr(T+5,H/2+1));}
 for(let y=4;y<H;y++)for(let x=0;x<W;x++)if('Pn'.includes(MAP[y][x])&&rnd()<.4){const p=wp(x,y);for(let k=0;k<3;k++)ad(mesh(cone(.018,.13,4),M(['#7c8a4a','#a09a58'][k%2]),0,0,0,false),p.x+rr(-.4,.4),.1,p.z+rr(-.4,.4));}
 ad(hata('#a8382e'),-.4,0,H/2+.35,0,1.2);ad(hata('#4a5a3a'),W/2+.62,1.8,Z,0,1.3);}
