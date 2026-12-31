/* ---------- 第7章 パリの塔：塔の下で動けない仲間（pin）を、となりに立ってかばい、日ぐれまでに船へつれて帰る ---------- */
const MAPPT=['RRRQQRRR','RRRQQRRR','PPPQQPPP','PPPPPPPP','PFPPPPPP','PPPPPFPP','PPFPPPPP','PPPPPPPP','uPPPPFPP','uPPPPPPP'];
const HI7=9;let ABU7=[];
const refE=(id,x,y)=>bu({id,side:'r',ref:1,pin:1,name:'動けない仲間',sk:'sit7',ban:'#d88a2a',x,y,mhp:20,atk:6,def:5,mov:0});
const matE=(id,x,y,k)=>bu({id,side:'e',ban:null,name:k?'よろいの兵':'塔の兵',sk:k?'frs':['frw1','frw2','frw3'][x%3],x,y,mhp:k?25:20,atk:k?9:8,def:k?5:4,mov:4,mode:'atk',popT:'打って出た！'});
function mkUnitsPT(){
 const R=o=>bu(Object.assign({side:'r'},o));ABU7=[];
 const a=[R({id:'hero',ld:1,big:1,axe:1,name:'ロロ',sk:'rolk',x:3,y:8,mhp:36,atk:10,def:6,mov:4}),R({id:'en',big:1,name:'エイナル',sk:'wak2',ban:'#a8382e',x:2,y:8,mhp:28,atk:9,def:5,mov:5}),
  R({id:'v1',name:'盾の仲間',sk:'vkb',x:4,y:8,mhp:30,atk:8,def:6,mov:4}),R({id:'v2',name:'盾の仲間',sk:'vkb',x:5,y:7,mhp:30,atk:8,def:6,mov:4}),R({id:'w1',name:'ロロの戦士',sk:'vka',x:6,y:8,mhp:30,atk:9,def:6,mov:4}),R({id:'x1',name:'弓の仲間',sk:'yk9',x:3,y:9,mhp:20,atk:6,def:4,mov:4,pila:7,sling:true}),R({id:'x2',name:'弓の仲間',sk:'yk9',x:5,y:9,mhp:20,atk:6,def:4,mov:4,pila:7,sling:true}),
  refE('r1',2,2),refE('r2',5,2),refE('r3',3,3),refE('r4',1,3),refE('r5',5,4),
  matE('m1',7,2,0),matE('m2',6,3,0),matE('m3',7,4,1),
  ...[3,4].map((x,i)=>bu({id:'y'+i,side:'e',ban:null,name:'塔の弓兵',sk:'yk9',x,y:1,mhp:20,atk:5,def:9,mov:0,mode:'snipe',rng:3,bow:3,yy:2.02,bowT:'矢！',stuck:1}))];
 a.forEach(u=>{u.hp=u.mhp;u.done=!!u.pin;u.gone=false;});return a;}
/* 味方がとなりに来たら、動けるようになる */
function kabau7(){let n=0;for(const u of U)if(u.pin&&!u.gone&&U.some(o=>o.side==='r'&&!o.gone&&!o.pin&&!o.ref&&Math.abs(o.x-u.x)+Math.abs(o.y-u.y)===1)){u.pin=0;u.mov=3;u.name='塔の下の仲間';u.done=false;pop(u,'盾でかばった！ 動ける','s');n=1;}return n;}
/* つぎに落ちる所：塔のすぐ下から2か所、せまい所に集まった味方へ1か所 */
function abuE(t){const T=[[2,2],[5,2],[3,3],[4,3],[2,3],[5,3]],at=(x,y)=>{const u=unitAt(x,y);return u&&u.side==='r'?1:0;},L=T.map((p,i)=>[p,at(...p)*3+((i*5+t*3)%6)/6]).sort((a,b)=>b[1]-a[1]).slice(0,2).map(a=>a[0]);
 const O=U.filter(u=>u.side==='r'&&!u.gone&&u.y>2&&u.y<7&&!T.some(([a,b])=>a===u.x&&b===u.y)).sort((a,b)=>a.y-b.y||((a.x+t)%3)-((b.x+t)%3));if(O[0]&&t>2)L.push([O[0].x,O[0].y]);return L;}
const ABG=()=>baked('abu7',()=>{const f=new THREE.Group();const a=mesh(cyl(.42,.42,.02,20),M('#e88a2a'),0,0,0);f.add(a);f.add(mesh(cyl(.3,.3,.024,20),M('#f0b04a'),0,.004,0));for(let i=0;i<4;i++){const b=i*Math.PI/2+.78;bx(f,.2,.03,.06,'#a8481e',Math.cos(b)*.36,.008,Math.sin(b)*.36,0,-b,0);}return f;},new THREE.MeshBasicMaterial({vertexColors:true}),false);
async function turnPT(){const t=F.turn;S.busy=true;U.forEach(u=>{if(u.pin)u.done=true;});render();
 /* 落ちる */if(ABU7.length){for(const a of ABU7){const p=wp(a.x,a.y),b=mesh(sph(a.s?.16:.13,8,6),M(a.s?'#8f897c':'#3a2a1a'));BT.fx.add(b);await tween(.32,k=>b.position.set(p.x,3.4*(1-k*k)+.1,p.z));BT.fx.remove(b);BT.fx.remove(a.m);const u=unitAt(a.x,a.y);if(u&&u.side==='r'){pop(u,a.s?'石が、落ちた！':'にえた油！','d');await hit(u,7);if(u.hp<=0)await rout(u);}}ABU7=[];if(await checkEnd()){return;}}
 if(t>=HI7){S.busy=false;await lose('日がくれて、塔の下の仲間を、見うしなった');return;}
 /* 日がかたむく */if(t>=4){const g=SC['battle_pari9'].g,k0=Math.min(1,(t-3)/5);g.children.forEach(o=>{if(o.isDirectionalLight){o.color.set('#fff1d6').lerp(new THREE.Color('#ff8a4a'),k0);o.intensity=.78-.26*k0;}if(o.isHemisphereLight){o.intensity=.62-.2*k0;o.color.set('#e8f4ff').lerp(new THREE.Color('#e8b8a8'),k0);}});}
 const E=[[3,3],[4,3],[5,3],[2,3],[6,3]];
 if(t===3){spawnU(bu({id:'ta',side:'e',name:'伯のオド',sk:'odok',ld:1,big:1,ban:'#7a2f3a',x:4,y:3,mhp:32,atk:10,def:6,mov:4,mode:'atk',popT:'オドが打って出た！'}),E);spawnU(matE('g1',5,3,1),E);await talk(T7PA);}
 if(t===5)await talk(T7PB);
 const N={2:[[6,2,0]],4:[[7,3,0]],5:[[4,3,0]],6:[[5,3,1]],7:[[3,3,0]],8:[[4,3,1]]}[t]||[];N.forEach(([x,y,k],i)=>spawnU(matE('n'+t+i,x,y,k),E));
 ABU7=abuE(t).map(([x,y],i)=>{const m=ABG(),p=wp(x,y);m.position.set(p.x,.1,p.z);m.userData.noPick=1;BT.fx.add(m);return{x,y,m,s:i>1};});
 S.busy=false;render();}
function decorPT(g){g.userData.fires=[];g.children.forEach(o=>{if(o.isDirectionalLight){o.color.set('#fff1d6');o.intensity=.78;}});const np=o=>o.traverse(q=>q.userData.noPick=1),ad=(o,x,y,z,r=0,s=1)=>{place(o,x,y,z,r,s);np(o);g.add(o);return o;},T=-H/2;
 const wa=(w,l,x,z)=>{const q=mizuK(w,l,x,.014,z);q.userData.iro('#4c7886','#5a8896','#7ca4ae','#eef6f4',.4,30);q.traverse(o=>{o.castShadow=o.receiveShadow=false;});ad(q,q.position.x,q.position.y,q.position.z,q.rotation.y);};wa(60,16,0,T-6);wa(12,20,-W/2-6.05,T+12);
 /* 岸：塔の足もとの川ぎわと、左の船つき場 */ganB(g,[[-30,T+2.05],[-16,T+2.0],[-W/2-.05,T+2.04],[-1.02,T+2.0]],{e:1,sd:7051,gc:'#93975a',gap:x=>x<-W/2-.1,ns:14,na:12});ganB(g,[[1.02,T+2.0],[W/2,T+2.04],[14,T+1.9],[28,T+2.05]],{e:1,sd:7053,gc:'#93975a',ns:26,na:26});ganB(g,[[-W/2-.02,T+2.0],[-W/2-.05,T+8],[-W/2-.02,T+16],[-W/2-.05,T+22]],{e:-1,sd:7055,gc:'#93975a',ns:34,na:28});
 /* 橋と塔、むこうの島の壁 */ad(tou7M(1),0,0,T+2.0,0,.66);ad(hasi7(9),0,0,T+1.1,0,.8);for(let i=-3;i<=3;i++)if(i)ad(jouBf(2,1.3),i*2.0,0,T-6.4);ad(monB2f(1.4),0,0,T-6.4);for(const [x,v] of [[-3.4,0],[-1.9,2],[2.0,1],[3.8,0]])ad(kominka(v),x,.5,T-8.0,.1*x,1.1);
 for(const [z,k] of [[2.6,1],[3.8,0],[5.0,2]])ad(kogi9({sail:-1,k}),-W/2-.55,-.02,z-.1,.06,.6);
 for(let i=0;i<22;i++)ad(kigi(rr(1.0,1.6),['#a0803e','#8a8a4e','#b0743a'][i%3]),W/2+rr(1.0,6),0,rr(T+2,5));
 for(let y=2;y<H;y++)for(let x=0;x<W;x++)if(MAP[y][x]==='P'&&rnd()<.4){const p=wp(x,y);for(let k=0;k<3;k++)ad(mesh(cone(.018,.13,4),M(['#7c8a4a','#a09a58'][k%2]),0,0,0,false),p.x+rr(-.4,.4),.1,p.z+rr(-.4,.4));}
 /* 折れたはしご、落ちた石 */ad(baked('hasig7',()=>{const f=new THREE.Group();for(const s of [-1,1])segM(f,[-.9,.09,s*.12],[.9,.09,s*.12],.03,.03,'#8a6438');for(let i=0;i<7;i++)bx(f,.03,.03,.24,'#a07c50',-.78+i*.26,.1,0);return f;}),1.6,0,T+3.4,.7,.7);
 ad(hata('#a8382e'),-W/2+.6,0,H/2+.4,0,1.2);}
