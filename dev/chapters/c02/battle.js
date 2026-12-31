/* ---------- 第2章 南の岸：王の兵が、わたし舟で来る前に、小さいほうの軍の隊長をたおす。わたし場 n に味方が立つと、舟はつけられない ---------- */
const MAPKS=['RRPPPPFF','RRPPPPPF','RnPPFPPP','RRPPPPPP','RRPPPPFP','RnPPPPPP','RRPPPPPP','RRFPPPPP','RsssPPPP','RsssPPPP'];
const KSF2=[];let KSB=[];
function mkUnitsKS(){
 const R=o=>bu(Object.assign({side:'r'},o)),E=(id,x,y,o={})=>bu(Object.assign({id,side:'e',ban:null,name:'岸を守る兵',sk:['frw1','frw2','frw3'][(x+y)%3],x,y,mhp:20,atk:7,def:4,mov:4,mode:'atk'},o));
 const a=[R({id:'hero',ld:1,name:'トーケ',sk:'tokk2',x:3,y:8,mhp:32,atk:9,def:6,mov:4}),R({id:'re',ld:1,axe:1,name:'レギンヘリ',sk:'regk',ban:'#a8382e',x:4,y:7,mhp:38,atk:11,def:6,mov:4}),
  R({id:'ul',axe:1,big:1,name:'ウルフ',sk:'ulo',x:2,y:8,mhp:28,atk:10,def:6,mov:4}),R({id:'eg',name:'エギル',sk:'egk',x:5,y:8,mhp:24,atk:8,def:5,mov:5}),
  R({id:'v1',name:'北の戦士',sk:'vka',x:3,y:7,mhp:28,atk:8,def:6,mov:4}),R({id:'v2',name:'北の戦士',sk:'vkc',x:5,y:7,mhp:28,atk:8,def:6,mov:4}),R({id:'v3',name:'盾の仲間',sk:'vkb',x:6,y:8,mhp:26,atk:7,def:6,mov:4}),
  R({id:'x1',name:'弓の仲間',sk:'yk9',x:4,y:9,mhp:20,atk:6,def:4,mov:4,pila:6,sling:true}),
  E('e1',3,4),E('e2',5,4),E('e3',4,3),E('e4',2,3),E('e6',3,1,{mode:'hold'}),
  E('c1',6,2,{name:'馬に乗った兵',sk:'frk1',cav:1,col:'bay',mov:5}),E('c2',2,1,{name:'馬に乗った兵',sk:'frk2',cav:1,col:'grey',mov:5}),
  E('ta',4,0,{name:'南の岸の隊長',sk:'taick',ld:1,ban:'#2f4a72',mhp:32,atk:9,def:6,mode:'hold'})];
 a.forEach(u=>{u.hp=u.mhp;u.done=false;u.gone=false;});return a;}
/* わたし舟：i=0 奥のわたし場、1 手前のわたし場 */
async function funeKS(i,t){const y=i?5:2,b=KSB[i],u0=unitAt(1,y),p=wp(1,y),x0=b.position.x,to=u0&&u0.side==='r'?p.x-1.9:p.x-.95;
 await tween(.9,k=>{b.position.x=x0+(to-x0)*ease(k);});
 if(u0&&u0.side==='r')pop(u0,'わたし場をふさいだ！','s');
 else if(!u0){vis(b.userData.hito,0);spawnU(bu({id:'o'+i+t,side:'e',ban:null,name:'王の兵',sk:['frw2','frw1'][t%2],x:1,y,mhp:22,atk:8,def:5,mov:4,mode:'atk',popT:'王の兵が、わたって来た！'}));}
 await wait(450);await tween(.8,k=>{b.position.x=to+(x0-to)*ease(k);});vis(b.userData.hito,1);}
async function turnKS(){const t=F.turn;S.busy=true;
 if(t===2)await talk(T2KA);
 if(t>=3&&t<=20){if(t%2)await funeKS(1,t);else await funeKS(0,t);if(t>=6)await funeKS(t%2?0:1,t+40);}
 if(t===5){await talk(T2KB);for(const e of U)if(e.side==='e'&&!e.gone&&e.mode==='hold'){e.mode='atk';}}
 S.busy=false;render();}
function decorKS(g){KSB=[];g.userData.fires=[];const np=o=>o.traverse(q=>q.userData.noPick=1),ad=(o,x,y,z,r=0,s=1)=>{place(o,x,y,z,r,s);np(o);g.add(o);return o;},XL=wp(0,0).x,E0=XL+1.5;
 /* 川：盤の左の2列と、その先。流れの向きは、奥から手前 */{const G=new THREE.Group(),w=mizuK(34,4.8,0,.012,0);w.userData.iro('#46707e','#4f7c8a','#6d96a2','#eef6f4',.4,40);G.add(w);G.rotation.y=Math.PI/2;G.position.set(E0-2.4,0,0);np(G);g.add(G);
  g.add(baked('ksgan',()=>{const f=new THREE.Group(),r=RN(3907);for(let i=0;i<54;i++){const z=-H/2-2+i*(H+4)/54,m=mesh(RK(),M(['#a89c7c','#8f8a78','#b8ac88'][i%3]),E0-.06+(r()-.5)*.12,.0,z);if([2,5].some(y=>Math.abs(wp(0,y).z-z)<.4))continue;m.scale.set(.3+r()*.3,.2+r()*.2,.3+r()*.4);m.rotation.y=r()*6;f.add(m);}for(let i=0;i<40;i++){const m=mesh(RK(),M(['#a89c7c','#8f8a78','#b8ac88'][i%3]),E0-3.6+(r()-.5)*.2,.02,-13+i*.62);m.scale.set(.5+r()*.5,.25,.6+r()*.4);f.add(m);}return f;}));np(g.children[g.children.length-1]);
  const bk=mesh(box(14,.2,40),M('#8c9560'),E0-10.7,-.06,-2,false);np(bk);g.add(bk);}
 /* むこう岸の王の軍 */{const L=[],r=RN(3911);for(let i=0;i<34;i++)L.push([E0-3.95-(i%3)*.6-r()*.2,-H/2-1.4+Math.floor(i/3)*.9+r()*.2,-Math.PI/2+(r()-.5)*.3,0,.04]);ad(gun('ks9',L,'fk',.95),0,0,0);for(const z of [-3.4,.4,3.6])ad(hata('#2f4a72'),E0-3.8,.04,z,0,1.5);}
 /* わたし舟と、わたし場の板 */for(const y of [2,5]){const p=wp(1,y);for(let i=0;i<5;i++)ad(mesh(box(1.06,.05,.17),M(['#b08a5a','#a07c4e','#bc9666'][i%3])),p.x,.075,p.z-.4+i*.2);for(const s of [-1,1])ad(mesh(cyl(.05,.06,.5,7),M('#5e4329')),p.x-.46,.1,p.z+s*.46);
  const b=new THREE.Group(),f=place(watasi(),0,0,0,Math.PI/2,.72),h=new THREE.Group();b.add(f);for(const [x,z,k] of [[.35,-.2,'frw2'],[.3,.24,'frw1'],[-.35,.02,'frw3']])h.add(place(soldier(k),x,.1,z,-Math.PI/2,.86));b.add(h);b.userData.hito=h;b.position.set(E0-2.75,.0,p.z);np(b);g.add(b);KSB[y===2?0:1]=b;}
 for(let i=0;i<40;i++){const f=i<26;ad(kigi(rr(1.1,1.7),['#6c7e52','#7c8c5a','#647648'][i%3]),f?rr(-W/2+1.6,W/2+5):rr(W/2+1.0,W/2+6),0,f?rr(-H/2-7,-H/2-3.4):rr(-H/2-1,H/2-1));}
 for(const [x,z,r,v] of [[-.6,-H/2-1.9,.1,0],[1.5,-H/2-2.3,-.15,2],[3.4,-H/2-1.8,-.3,1]])ad(kominka(v),x,0,z,r,1.15);
 for(let y=0;y<H;y++)for(let x=2;x<W;x++){const c=MAP[y][x],p=wp(x,y);if(c==='P'&&rnd()<.55)for(let k=0;k<4;k++){const m=mesh(cone(.018,.15,4),M(k%2?'#a4a663':'#848f52'),p.x+rr(-.45,.45),.07,p.z+rr(-.45,.45),false);np(m);g.add(m);}}
 /* 手前の岸につけた船 */for(const [x,z,r,k] of [[E0-1.05,H/2-.3,.04,1],[E0-2.5,H/2+2.2,.02,2]]){const b=kogi9({sail:0,k});ad(b,x,-.12,z,r,.78);}
 ad(hata('#a8382e'),W/2-.7,0,H/2+.4,0,1.2);}
