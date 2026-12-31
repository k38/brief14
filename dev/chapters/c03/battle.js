/* ---------- 第3章 川の島：7ターン、船つき場 B を守りぬく。舟は、1ターン前に、つく所（黄色い輪）の沖まで来る。どろの岸 d に上がった敵は、守りがさがる ---------- */
const MAPSI=['RRRRRRRR','RRRRRRRR','dddddddd','PPPPPPPP','PFPPPPFP','PPPPPPPP','dPPQQPPd','dPPPPPPd','PPPPPPPP','RsBBBBsR'];
const PLAN3={2:[[1,2],[5,2]],3:[[3,2],[7,2]],4:[[0,2],[4,2],[0,6]],5:[[2,2],[6,2]],6:[[1,2],[5,2],[7,6]],7:[[3,2]]};
let SIB=[],SIM=[];
function mkUnitsSI(){
 const R=o=>bu(Object.assign({side:'r'},o)),a=[R({id:'hero',ld:1,axe:1,name:'トーケ',sk:'tok3k',x:3,y:5,mhp:32,atk:9,def:6,mov:4}),R({id:'eg',big:1,name:'エギル',sk:'egk3',ban:'#a8382e',x:5,y:4,mhp:34,atk:10,def:6,mov:5}),
  R({id:'v1',name:'島の戦士',sk:'vka',x:2,y:4,mhp:28,atk:8,def:6,mov:4}),R({id:'v2',name:'島の戦士',sk:'vkc',x:4,y:4,mhp:28,atk:8,def:6,mov:4}),R({id:'v3',name:'盾の仲間',sk:'vkb',x:1,y:5,mhp:28,atk:8,def:6,mov:4}),R({id:'v4',name:'盾の仲間',sk:'vkb',x:6,y:5,mhp:28,atk:8,def:6,mov:4}),
  R({id:'x1',name:'弓の仲間',sk:'yk9',x:2,y:6,mhp:20,atk:6,def:4,mov:4,pila:8,sling:true}),R({id:'x2',name:'弓の仲間',sk:'yk9',x:5,y:6,mhp:20,atk:6,def:4,mov:4,pila:8,sling:true}),
  teki3(2,2,1),teki3(4,2,1),teki3(6,2,1)];
 a.forEach(u=>{u.hp=u.mhp;u.done=false;u.gone=false;});return a;}
function teki3(x,y,t){const k=(x+t)%3===0;return bu({id:'k'+t+x+y,side:'e',ban:null,name:k?'王のよろいの兵':'王の兵',sk:k?'frs':['frw1','frw2','frw3'][(x+y+t)%3],x,y,mhp:k?25:21,atk:k?9:8,def:5,mov:4,mode:(x+t)%4===1?'goal':'atk',goal:[x<4?3:4,9],popT:'上がってきた！'});}
/* 岸に上がれる所：えらんだマスがふさがっていたら、となりのどろの岸 */
const ALT3=(x,y)=>[[1,0],[-1,0],[2,0],[-2,0],[0,1],[0,-1]].map(([a,b])=>[x+a,y+b]).filter(([a,b])=>a>=0&&a<W&&b>=0&&b<H&&MAP[b][a]==='d');
function machi3(t){const L=PLAN3[t]||[];SIB.forEach((b,i)=>{const p=L[i];vis(b,!!p);vis(SIM[i],!!p);if(!p)return;const w=wp(...p),yk=p[1]!==2,s=p[0]?1:-1;b.userData.to=yk?[w.x+s*1.0,w.z]:[w.x,w.z-.95];b.userData.from=yk?[w.x+s*2.0,w.z-.5]:[w.x+.2,w.z-1.9];b.userData.oki=yk?[w.x+s*2.6,w.z-3.5]:[w.x+.5,w.z-4.3];b.rotation.y=yk?-s*Math.PI/2:0;b.position.set(b.userData.oki[0],0,b.userData.oki[1]);vis(b.userData.hito,1);SIM[i].position.set(w.x,.13,w.z);});return L;}
const ugo3=(L,a,b,s)=>tween(s,k=>{const e=ease(k);L.forEach((_,i)=>{const o=SIB[i],p=o.userData[a],q=o.userData[b];o.position.set(p[0]+(q[0]-p[0])*e,0,p[1]+(q[1]-p[1])*e);});});
async function turnSI(){const t=F.turn,L=PLAN3[t]||[];S.busy=true;
 if(L.length){await ugo3(L,'from','to',.8);L.forEach(([x,y],i)=>{vis(SIB[i].userData.hito,0);vis(SIM[i],0);spawnU(teki3(x,y,t),ALT3(x,y));});await wait(500);await ugo3(L,'to','oki',.8);}
 const N=machi3(t+1);if(N.length)await ugo3(N,'oki','from',.9);
 if(t===3)await talk(T3KA);if(t===5)await talk(T3KB);
 S.busy=false;render();}
function decorSI(g){SIB=[];SIM=[];g.userData.fires=[];const np=o=>o.traverse(q=>q.userData.noPick=1),ad=(o,x,y,z,r=0,s=1)=>{place(o,x,y,z,r,s);np(o);g.add(o);return o;},T=-H/2,B=H/2;
 /* 川：盤のまわり全部 */{const w=mizuK(60,46,0,-.012,-2);w.userData.iro('#46707e','#4f7c8a','#6d96a2','#eef6f4',.4,40);np(w);w.traverse(o=>{o.castShadow=o.receiveShadow=false;});g.add(w);const w2=mizuK(W,2,0,.012,T+1);w2.userData.iro('#46707e','#4f7c8a','#6d96a2','#eef6f4',.4,40);np(w2);g.add(w2);}
 g.children.forEach(o=>{if(o.isMesh&&Math.abs(o.position.y+.02)<1e-6)o.position.y=-.4;});/* 下の地面を沈めて、水とちらつかせない */
 g.add(baked('sigan',()=>{const f=new THREE.Group(),r=RN(4001);for(let i=0;i<60;i++){const z=T+2+i*.135*1.0,s=i%2?1:-1;const m=mesh(RK(),M(['#a89c7c','#8f8a78','#b8ac88'][i%3]),s*(W/2+.12+r()*.16),-.02,z);m.scale.set(.3+r()*.3,.22,.3+r()*.4);m.rotation.y=r()*6;f.add(m);}
  for(let i=0;i<56;i++){const m=mesh(RK(),M(['#7e7458','#8f8a78','#6e664e'][i%3]),-W/2+r()*W,.03,T+2+(r()-.5)*.12);m.scale.set(.2+r()*.3,.12,.2+r()*.2);f.add(m);}return f;}));np(g.children[g.children.length-1]);
 /* どろのつや */for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(MAP[y][x]==='d'){const p=wp(x,y);for(let k=0;k<3;k++){const m=mesh(HX8(),M(['#5a4c36','#7c7258','#66583e'][k]),p.x+rr(-.3,.3),.066+k*.002,p.z+rr(-.3,.3),false);m.scale.set(rr(.25,.5),1,rr(.12,.25));np(m);g.add(m);}}
 /* むこう岸の王の軍 */{const bk=mesh(box(60,.3,16),M('#8c9560'),0,-.05,T-10.7,false);np(bk);g.add(bk);const L=[],r=RN(4003);for(let i=0;i<44;i++)L.push([-6.6+(i%22)*.62+r()*.15,T-3.3-Math.floor(i/22)*.6-r()*.2,Math.PI+(r()-.5)*.3,0,.1]);ad(gun('si9',L,'fk',.95),0,0,0);for(const x of [-4.6,0,4.6])ad(hata('#2f4a72'),x,.1,T-3.15,0,1.5);for(let i=0;i<26;i++)ad(kigi(rr(1.1,1.7),['#6c7e52','#7c8c5a','#647648'][i%3]),rr(-11,11),.05,T-5.4-rr(0,3));}
 /* 王の軍の舟と、つぎにつく所の輪 */for(let i=0;i<3;i++){const b=new THREE.Group(),h=new THREE.Group();b.add(place(watasi(),0,0,0,0,.72));for(const [x,z,k] of [[-.16,-.42,'frw2'],[.18,-.1,'frw1'],[-.12,.3,'frw3']])h.add(place(soldier(k),x,.1,z,Math.PI,.86));b.add(h);b.userData.hito=h;np(b);g.add(b);SIB.push(b);
  const m=new THREE.Mesh(new THREE.TorusGeometry(.4,.05,6,28).rotateX(Math.PI/2),new THREE.MeshBasicMaterial({color:'#ffd25a'}));np(m);g.add(m);SIM.push(m);}
 {const N=machi3(2);N.forEach((_,i)=>{const f=SIB[i].userData.from;SIB[i].position.set(f[0],0,f[1]);});}
 /* 小屋・たき火・うしろの船 */{const p=wp(3,6);for(const [x,z,r,v] of [[-.02,.02,.25,0],[1.02,.02,-.25,1]])ad(koya9(v),p.x+x,.06,p.z+z,r,.44);}
 for(let i=0;i<4;i++){const p=wp(2+i,9);for(let k=0;k<5;k++)ad(mesh(box(.96,.05,.16),M(['#b08a5a','#a07c4e','#bc9666'][k%3])),p.x,.075,p.z-.4+k*.2);}
 for(const [x,k] of [[-1.55,1],[0,0],[1.55,2]])ad(kogi9({sail:-1,k}),x,-.1,B+1.35,0,.62);
 for(let y=3;y<H;y++)for(let x=0;x<W;x++){const c=MAP[y][x],p=wp(x,y);if(c==='P'&&rnd()<.5)for(let k=0;k<4;k++){const m=mesh(cone(.018,.15,4),M(k%2?'#a4a663':'#848f52'),p.x+rr(-.45,.45),.07,p.z+rr(-.45,.45),false);np(m);g.add(m);}}}
