/* ---------- 第13章 ウーのとりで：人びと（ref）を海べの舟へ。とびら2つを、しめて時間をかせぎながら下がる ---------- */
const MAPEU=['PPPPPPPP','QQgQQgQQ','PPPPPPPP','PPPPPPPP','QQQgQQQQ','PPPPPPPP','PPPPPPPP','QQQQgQQQ','PPPPPPPP','PPssssPP'];
const TOB=[[3,4],[4,7]],TOBN=2,TBM=[],FNM=[],EUT=15,SIO13=8;
const tobD=k=>MAP[TOB[k][1]][TOB[k][0]];
/* 敵：とどく味方がいれば戦う。いなければ、つぎのとびらへ */
function furE(id,x,k){const u=bu({id,side:'e',ban:null,name:k?'よろいの兵':'フランクの兵',sk:k?'frs':['frw1','frw2','frw3'][x%3],x,y:0,mhp:k?24:19,atk:k?9:8,def:k?5:4,mov:4,popT:'壁をこえて来た！'});return susE(u);}
function susE(u){u.sus=1;u.mode='atk';Object.defineProperty(u,'goal',{enumerable:true,configurable:true,get(){const k=u.y<4?0:u.y<7?1:2;if(k===2)return[4,9];const [x,y]=TOB[k];return tobD(k)==='g'?[x,y+1]:[x,y-1];},set(){}});return u;}
function mkUnitsEU(){
 const R=o=>bu(Object.assign({side:'r'},o)),N=(id,x,y,sk)=>R({id,ref:1,noatk:1,name:'とりでの人びと',sk,ban:'#e0c04a',x,y,mhp:18,atk:1,def:4,mov:3});
 const a=[R({id:'hero',ld:1,big:1,axe:1,name:'ロロ',sk:'rolgk',x:3,y:5,mhp:34,atk:10,def:6,mov:4}),R({id:'en',big:1,name:'エイナル',sk:'eingk',ban:'#a8382e',x:4,y:5,mhp:26,atk:8,def:5,mov:4}),R({id:'ha',big:1,name:'ハルドル',sk:'wkk1',ban:'#e0c04a',x:3,y:2,mhp:28,atk:9,def:5,mov:4}),
  R({id:'v1',name:'盾の仲間',sk:'vkb',x:2,y:2,mhp:30,atk:8,def:6,mov:4}),R({id:'v2',name:'盾の仲間',sk:'vkb',x:5,y:2,mhp:30,atk:8,def:6,mov:4}),R({id:'w1',name:'ロロの戦士',sk:'vka',x:2,y:5,mhp:29,atk:9,def:5,mov:4}),
  R({id:'x1',name:'弓の仲間',sk:'yk9',x:2,y:6,mhp:20,atk:6,def:4,mov:4,pila:7,sling:true}),R({id:'x2',name:'弓の仲間',sk:'yk9',x:5,y:6,mhp:20,atk:6,def:4,mov:4,pila:7,sling:true}),
  N('r1',1,3,'mur1'),N('r2',6,3,'onn2'),N('r3',4,3,'mur2'),N('r4',2,3,'onn1'),N('r5',0,2,'mur3'),N('r6',7,3,'mur1'),
  furE('m1',2,0),furE('m2',5,0),furE('m3',3,1)];
 a.forEach(u=>{u.hp=u.mhp;u.done=false;u.gone=false;});return a;}
const saki13=u=>{if(u.ref)return -1;return TOB.findIndex(([x,y],k)=>!(F.tw||{})[k]&&Math.abs(u.x-x)+Math.abs(u.y-y)===1&&!unitAt(x,y));};
async function tobu13(k,sime,t=.4){const [x,y]=TOB[k];setTile(x,y,sime?'G':'g');const m=TBM[k];if(m)await tween(t,q=>{const v=sime?1-ease(q):ease(q);m.L.rotation.y=-1.75*v;m.R.rotation.y=1.75*v;});}
async function sime13(u){const k=saki13(u),on=tobD(k)==='g';S.busy=true;u.done=true;S.mode='busy';render();faceTo(u,...TOB[k]);pop(u,on?'とびらを、しめた！':'とびらを、あけた','s');F.th=F.th||{};if(F.th[k]===undefined)F.th[k]=TOBN;await tobu13(k,on);await wait(250);reset();S.busy=false;render();await after();}
async function turnEU(){const t=F.turn;S.busy=true;
 for(const k of [0,1])if(tobD(k)==='G'){const [x,y]=TOB[k],e=unitAt(x,y-1);if(e&&e.side==='e'){F.th[k]--;faceTo(e,x,y);const m=TBM[k];pop(e,'ドン！ ドン！','d');if(m)await tween(.5,q=>{m.g.position.z=m.z+Math.sin(q*25)*.04*(1-q);});
   if(F.th[k]<=0){F.tw=F.tw||{};F.tw[k]=1;await tobu13(k,0,.25);if(m){vis(m.L,0);vis(m.R,0);}pop(e,'とびらが、やぶれた！','r');await wait(300);if(!F.yb){F.yb=1;await talk(T13UB);}}}}
 if(t>=EUT){S.busy=false;await lose('海べも、かこまれてしまった');return;}
 const A=[[2,0],[5,0],[3,0],[4,0],[1,0],[6,0]];
 if(t===3){const u=susE(bu({id:'ta',side:'e',name:'伯アルヌール',sk:'ark',ld:1,big:1,ban:'#c8a02a',x:5,y:0,mhp:32,atk:10,def:6,mov:4,popT:'アルヌール！'}));spawnU(u,A);await talk(T13UA);}
 if(t===SIO13){for(let x=2;x<6;x++)setTile(x,9,'u');FNM.forEach(m=>vis(m,1));await tween(1.0,q=>FNM.forEach(m=>{m.position.z=H/2+1.45+4*(1-ease(q));}));await talk(T13UC);}
 const N={2:[[2,0],[5,1]],3:[[2,0]],4:[[2,1],[5,0]],5:[[5,0],[3,1]],6:[[2,0],[5,1]],7:[[3,0],[2,0]],8:[[2,1]],9:[[5,0],[2,0]],10:[[5,1]],11:[[3,0],[2,0]],12:[[2,1],[5,0]]}[t]||[];N.forEach(([x,k],i)=>spawnU(furE('n'+t+i,x,k),A));
 S.busy=false;render();}
function decorEU(g){g.userData.fires=[];const np=o=>o.traverse(q=>q.userData.noPick=1),ad=(o,x,y,z,r=0,s=1)=>{place(o,x,y,z,r,s);np(o);g.add(o);return o;},T=-H/2;TBM.length=0;FNM.length=0;
 /* 海 */{const q=mizuK(70,30,0,.012,H/2+15.05);q.userData.iro('#4a7486','#6590a0','#a8c4c6','#f4f8f4',.4,-34);q.traverse(o=>{o.castShadow=o.receiveShadow=false;});np(q);g.add(q);}for(const [x,k,r] of [[-1.5,1,.12],[0,0,-.05],[1.5,2,-.12]]){const m=ad(kogi9({sail:-1,k}),x,-.03,H/2+1.45,r,.56);vis(m,0);FNM.push(m);}
 /* 波うちぎわ */ganB(g,[[-34,H/2+.3],[-14,H/2+.1],[-5,H/2+.2],[0,H/2+.12],[5,H/2+.2],[14,H/2+.08],[34,H/2+.3]],{e:-1,sd:13073,gc:'#c4b07e',suna:'#d2bf90',doro:'#a08c62',w:1.6,ns:20,na:0});
 ad(baked('suna13',()=>{const f=new THREE.Group(),r=RN(13071);for(let i=0;i<70;i++){const m=mesh(HX8(),M(['#d0bc8c','#c4ae7e','#dac898'][i%3]),(r()*2-1)*8,.004+i*.0001,H/2-.1+r()*.35);m.scale.set(.5+r()*.6,1,.2);f.add(m);}return f;},null,false),0,0,0);
 /* 外の壁：くずれた石と、やぶれたくい */const kabe=(y,gx,ore)=>ad(baked('kabeE'+y,()=>{const f=new THREE.Group(),r=RN(13073+y);let a=-W/2;const L=[];for(const x of [...gx,99]){const b=x===99?W/2:x-W/2;if(b-a>.1)L.push([a,b]);a=b+1;}for(const [p,q] of L)f.add(place(kisaku(+(q-p).toFixed(2)),(p+q)/2,.0,0,0,1.0),place(kisaku(+(q-p).toFixed(2)),(p+q)/2,ore?.12:.22,-.1,0,1.0));for(let i=0;i<46;i++){const m=mesh(RK(),M(['#7c7a52','#8a8458','#6e6c48'][i%3]),-W/2+r()*W,.03,-.2+r()*.4);m.scale.set(.5,.3,.4);if(!gx.some(x=>Math.abs(m.position.x-(x+.5-W/2))<.5))f.add(m);}
  for(const x of gx){const c=x+.5-W/2;if(ore){for(let i=0;i<7;i++)segM(f,[c-.4+r()*.8,.05,-.4+r()*.8],[c-.4+r()*.8,.1,-.4+r()*.8],.06,.06,['#5e4329','#3a2c20'][i%2]);}else{for(const s of [-1,1])cy(f,.09,.1,1.35,'#5e4329',c+s*.5,.66,0,0,0,0,7);bx(f,1.16,.1,.14,'#5a3e26',c,1.28,0);}}return f;}),0,0,wp(0,y).z);kabe(1,[2,5],1);kabe(4,[3],0);kabe(7,[4],0);
 for(const [x,y] of TOB){const p=wp(x,y),G=new THREE.Group(),mk=s=>{const h=new THREE.Group();h.add(place(baked('tobi13',()=>{const f=new THREE.Group();for(let i=0;i<3;i++)bx(f,.14,.98,.06,['#8a6640','#7a5836','#96744c'][i],.07+i*.145,.5,0);for(const y of [.25,.78])bx(f,.44,.08,.09,'#4e5258',.22,y,0);return f;}),0,0,0,s>0?0:0));if(s<0)h.scale.x=-1;h.position.x=-s*.46;return h;};const L=mk(1),R=mk(-1);L.rotation.y=-1.75;R.rotation.y=1.75;G.add(L,R);ad(G,p.x,.03,p.z);TBM.push({g:G,L,R,z:p.z});}
 /* 中の小屋と、燃える屋根 */for(const [x,z,r,k] of [[-W/2-1.5,-2.4,.4,1],[W/2+1.5,-2.6,-.4,0],[-W/2-1.5,.6,.3,0],[W/2+1.5,.9,-.3,1]])ad(kominka(k),x,0,z,r,1.0);for(const [x,z,s] of [[-W/2-1.5,-2.4,1.0],[W/2+1.4,-2.6,1.1],[-2.6,T+1.35,.5],[2.4,T+1.4,.5]]){const f=fire(s);ad(f,x,s>.8?.95:.3,z);g.userData.fires.push(f);}
 for(const [x,z] of [[-W/2-1.5,-2.6],[W/2+1.5,-2.8]]){const u=kemuri(g,x,1.6,z,{s:1.2,h:4.6,a:.6,c:'#4a4440',n:11,dx:1.6,v:.07});(g.userData.kem=g.userData.kem||[]).push(u);}
 {const L=[],r=RN(13075);for(let i=0;i<42;i++)L.push([-4.6+(i%14)*.7+r()*.2,T-1.4-Math.floor(i/14)*.8-r()*.2,(r()-.5)*.3]);ad(gun('eu13',L,'fk',1.0),0,0,0);}for(const [x,c] of [[-2.6,'#2f4a72'],[2.6,'#c8a02a']])ad(hata(c),x,0,T-1.0,0,1.6);
 for(let i=0;i<20;i++){const s=i%2?1:-1;ad(kigi(rr(1.0,1.5),['#6c7e52','#7c8c5a','#647648'][i%3]),s*(W/2+rr(2.6,7)),0,rr(T-4,2.5));}}
