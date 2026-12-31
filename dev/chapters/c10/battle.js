/* ---------- 第10章 夜の丘：角笛で、見はりを音のほうへ走らせ、若い仲間（ref）を奥の川への道へ ---------- */
const MAPYO=['FFFuuFFF','PPPPPPPP','PPFPPPPP','PPPPPFPP','FPPPPPPF','PPPFPPPP','PPPPPPPP','HHHHHHHH','HHSSSSHH','HHSSSSHH'];
const YOA10=10;
const mihE=(id,x,y)=>bu({id,side:'e',ban:null,name:'たき火の見はり',sk:['frw1','frw2','frw3'][(x+y)%3],akari:1,x,y,mhp:20,atk:8,def:4,mov:4,mode:'hold',goal:[x,y]});
function mkUnitsYO(){
 const R=o=>bu(Object.assign({side:'r'},o)),W=(id,x,y)=>R({id,ref:1,name:'若い仲間',sk:x%2?'wkk1':'wkk2',ban:'#e0c04a',x,y,mhp:22,atk:6,def:4,mov:4});
 const a=[R({id:'hero',ld:1,big:1,axe:1,name:'ロロ',sk:'rolgk',x:3,y:8,mhp:34,atk:10,def:6,mov:4}),R({id:'en',big:1,name:'エイナル',sk:'eingk',ban:'#a8382e',x:4,y:8,mhp:26,atk:8,def:5,mov:4}),
  R({id:'v1',name:'盾の仲間',sk:'vkb',x:2,y:7,mhp:30,atk:8,def:6,mov:4}),R({id:'v2',name:'盾の仲間',sk:'vkb',x:5,y:7,mhp:30,atk:8,def:6,mov:4}),
  R({id:'t1',name:'角笛の仲間',sk:'tun1',ban:'#e8e0cc',fue:3,x:1,y:7,mhp:24,atk:6,def:5,mov:5}),R({id:'t2',name:'角笛の仲間',sk:'tun1',ban:'#e8e0cc',fue:3,x:6,y:7,mhp:24,atk:6,def:5,mov:5}),
  W('r1',3,7),W('r2',4,7),W('r3',2,8),W('r4',5,8),W('r5',4,9),
  mihE('m1',1,5),mihE('m2',4,4),mihE('m3',6,5),mihE('m4',1,3),mihE('m5',3,2),mihE('m6',6,3),mihE('m7',5,1)];
 a.forEach(u=>{u.hp=u.mhp;u.done=false;u.gone=false;});return a;}
/* あかり：足もとのたいまつと、2マスのあかりの輪 */
function akari10(u){const g=new THREE.Group(),m=new THREE.Mesh(geo('ak10',()=>new THREE.CircleGeometry(2.35,30).rotateX(-Math.PI/2)),new THREE.MeshBasicMaterial({color:'#ffb050',transparent:true,opacity:.2,depthWrite:false})),r=new THREE.Mesh(geo('ak10r',()=>new THREE.RingGeometry(2.26,2.36,40).rotateX(-Math.PI/2)),new THREE.MeshBasicMaterial({color:'#ffc870',transparent:true,opacity:.6,depthWrite:false}));m.position.y=.03;r.position.y=.034;const f=fire(.34);f.position.set(-.36,.06,.2);g.add(m,r,f);g.traverse(o=>{o.userData.noPick=1;o.raycast=()=>{};});u.obj.add(g);u.akG=g;}
async function fuku10(u){S.busy=true;u.done=true;u.fue--;S.mode='busy';render();pop(u,'ブオオオ――！','s');const L=U.filter(e=>e.side==='e'&&!e.gone&&e.mode!=='atk'&&md(e,u)<=6);
 for(let i=0;i<3;i++){const c=new THREE.Mesh(new THREE.RingGeometry(.9,1,40).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:'#fff0b0',transparent:true,opacity:.8,depthWrite:false}));c.position.copy(u.obj.position);c.position.y=.3;BT.fx.add(c);tween(.9,k=>{c.scale.setScalar(.4+k*(3+i*1.6));c.material.opacity=.8*(1-k);}).then(()=>BT.fx.remove(c));await wait(160);}
 for(const e of L){e.mode='goal';e.goal=[u.x,u.y];e.oto=F.turn;pop(e,'何の音だ！？','d');}await wait(600);reset();S.busy=false;render();await after();}
async function turnYO(){const t=F.turn;S.busy=true;
 /* 音のほうへ走った見はりは、その場で、また見はりにもどる */for(const e of U)if(e.oto&&e.oto<t){e.oto=0;e.mode='hold';}
 const sc=SC['battle_syat10'],k1=t<5?.46:Math.min(1,.46+(t-4)*.11),k0=sc.k||0;sc.k=k1;if(k1!==k0)tween(1.2,k=>sc.setTime(k0+(k1-k0)*k));
 if(t>=YOA10){S.busy=false;await lose('夜が明けて、騎馬にかこまれてしまった');return;}
 const X=[[0,3],[0,2],[0,4],[1,2]],Y=[[7,2],[7,3],[7,1],[6,2]];
 if(t===4){spawnU(bu({id:'ta',side:'e',name:'伯のエブル',sk:'ebk',cav:1,col:'black',ld:1,big:1,ban:'#3a6a4a',x:0,y:3,mhp:30,atk:10,def:5,mov:4,mode:'atk',popT:'エブル！'}),X);await talk(T10SA);}
 if(t===6){spawnU(bu({id:'c1',side:'e',ban:null,name:'馬に乗った兵',sk:'frk1',cav:1,col:'bay',x:7,y:2,mhp:20,atk:8,def:4,mov:5,mode:'atk',popT:'騎馬！'}),Y);await talk(T10SB);}
 S.busy=false;render();}
function decorYO(g){g.userData.fires=[];const np=o=>o.traverse(q=>q.userData.noPick=1),ad=(o,x,y,z,r=0,s=1)=>{place(o,x,y,z,r,s);np(o);g.add(o);return o;},T=-H/2;
 g.add(stars(150));{const w=mizuK(70,7,0,-.0,T-5.2);w.userData.iro('#1e3448','#2e4c60','#5a7a90','#a8c0d0',.4,30);w.traverse(o=>{o.castShadow=o.receiveShadow=false;});np(w);g.add(w);ganB(g,[[-34,T-1.7],[-14,T-1.8],[-5,T-1.66],[0,T-1.76],[5,T-1.66],[14,T-1.8],[34,T-1.7]],{e:1,sd:10055,gc:'#6c7048',suna:'#8a7e5c',wy:.0,w:1.4,ns:40,na:40});}
 for(const [x,z] of [[-1.7,T-1.0],[1.7,T-1.0]])ad(hata('#a8382e'),x,0,z,0,1.1);for(const [x,k,r] of [[-.9,1,.5],[1.2,0,.4]])ad(kogi9({sail:-1,k}),x,-.05,T-3.4,Math.PI/2+r-.4,.62);
 for(let i=0;i<34;i++){const s=i%2?1:-1;ad(kigi(rr(1.0,1.6),['#4e6444','#5a6e48','#48603e'][i%3]),s*(W/2+rr(.8,6)),0,rr(T-1.4,H/2+1));}
 /* 敵の陣の天幕と、奥の町 */for(const [x,z,r,c] of [[-W/2-1.6,-1.6,.4,'#a89c86'],[W/2+1.7,-2.4,-.4,'#a89c86'],[-W/2-2.0,1.4,.5,'#b8ae96'],[W/2+1.9,1.0,-.5,'#b8ae96']])ad(tento(c),x,0,z,r,.95);
 for(let y=1;y<H;y++)for(let x=0;x<W;x++)if('PH'.includes(MAP[y][x])&&rnd()<.35){const p=wp(x,y);for(let k=0;k<3;k++)ad(mesh(cone(.018,.13,4),M(['#6c7a48','#8a9058'][k%2]),0,0,0,false),p.x+rr(-.4,.4),p.y+.08,p.z+rr(-.4,.4));}}
