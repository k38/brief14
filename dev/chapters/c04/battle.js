/* ---------- 第4章 林の道：にげる王の兵を追う → 3ターンめに、林から待ちぶせ。目標が変わり、若者たち（ref）を、左手前の「浜への道」u へのがす ---------- */
const MAPRI=['FFPPPPFF','FFPPPPFF','FFPPPPFF','FFFPPFFF','FFPPPPFF','FFPPPPFF','FPPPPPPF','PPPPPPPP','PPPPPPPP','ssssPPPP'];
let RI_K=[];
const GOL4=['にげる王の兵を追う（3ターンめに、何かが起こる）','ロロかグリム（金の輪）が退く'],GOL4B=['若者たちを、4部隊、浜への道（黄色いマス）へのがす','ロロ（金の輪）が退く、または、若者が2部隊たおれる'];
const riE=(id,x,y,o={})=>bu(Object.assign({id,side:'e',ban:null,name:'王の兵',sk:['ouk1','ouk2','ouk3'][(x+y)%3],x,y,mhp:20,atk:8,def:4,mov:4,mode:'atk'},o));
function mkUnitsRI(){BATTLES.rin4.goal=GOL4;
 const R=o=>bu(Object.assign({side:'r'},o)),N=(id,x,y,sk)=>R({id,ref:1,name:'若者たち',sk,x,y,mhp:18,atk:6,def:4,mov:4});
 const a=[R({id:'hero',ld:1,big:1,axe:1,name:'ロロ',sk:'rolk',x:3,y:6,mhp:36,atk:10,def:6,mov:4}),R({id:'gu',name:'グリム',sk:'grik',ban:'#a8382e',x:4,y:4,mhp:34,atk:10,def:6,mov:5}),
  R({id:'v1',name:'父の代からの戦士',sk:'vka',x:2,y:6,mhp:28,atk:8,def:6,mov:4}),R({id:'v2',name:'父の代からの戦士',sk:'vkc',x:5,y:6,mhp:28,atk:8,def:6,mov:4}),R({id:'v3',name:'盾の仲間',sk:'vkb',x:4,y:6,mhp:28,atk:8,def:6,mov:4}),
  R({id:'x1',name:'弓の仲間',sk:'yk9',x:4,y:8,mhp:20,atk:6,def:4,mov:4,pila:6,sling:true}),
  N('w1',2,5,'wak1'),N('w2',5,5,'wak2'),N('w3',3,5,'wak3'),N('w4',2,7,'wak2'),N('w5',5,7,'wak1'),
  riE('o1',3,2,{mode:'hold',ogi:1}),riE('o2',4,2,{mode:'hold',ogi:1}),riE('o3',2,1,{mode:'hold',ogi:1})];
 a.forEach(u=>{u.hp=u.mhp;u.done=false;u.gone=false;});return a;}
async function turnRI(){const t=F.turn;S.busy=true;
 if(t===2){/* にげるふり：おとりの兵が、奥へ下がる */const L=U.filter(e=>e.ogi&&!e.gone).sort((a,b)=>a.y-b.y);for(const e of L){for(const d of [2,1]){const y=e.y-d;if(y<0||unitAt(e.x,y)||MAP[y][e.x]==='F')continue;const s=wp(e.x,e.y),q=wp(e.x,y);e.obj.rotation.y=0;pop(e,'にげろ！','d');await tween(.45,k=>{e.obj.position.lerpVectors(s,q,k);});e.y=y;break;}}await talk(T4KA);}
 if(t===3){F.cart=3;BATTLES.rin4.goal=GOL4B;for(let x=0;x<4;x++)setTile(x,9,'u');RI_K.forEach(k=>vis(k,1));
  const J=[[0,4],[7,4],[0,6],[7,6],[2,8],[5,8]],A=[[1,0],[-1,0],[0,-1],[0,1],[2,0],[-2,0]];J.forEach(([x,y],i)=>spawnU(riE('j'+i,x,y,{popT:'待ちぶせ！'}),A.map(([a,b])=>[x+a,y+b]).filter(([a,b])=>a>=0&&a<W&&b>=0&&b<H)));
  for(const e of U)if(e.ogi)e.mode='atk';spawnU(riE('ta',3,0,{name:'王の軍の隊長',sk:'oukt',big:1,ld:1,ban:'#5a2a4a',mhp:32,atk:9,def:6,popT:'王の本隊！'}),[[4,0],[2,0]]);await wait(700);await talk(T4KB);}
 if(t===4)await talk(T4KC);
 if(t>=4&&t<18){const N=t%2?[[3,0],[7,3]]:[[4,0],[0,3]];N.forEach(([x,y],i)=>spawnU(riE('n'+t+i,x,y,{popT:'林から来た！'}),[[2,0],[5,0],[3,1],[4,1]]));}
 S.busy=false;render();}
function decorRI(g){RI_K=[];g.userData.fires=[];const np=o=>o.traverse(q=>q.userData.noPick=1),ad=(o,x,y,z,r=0,s=1)=>{place(o,x,y,z,r,s);np(o);g.add(o);return o;};
 for(let i=0;i<64;i++){const s=i%2?1:-1,f=i<26;ad(kigi(rr(1.2,1.9),['#5e7048','#6c7e52','#566842'][i%3]),f?rr(-W/2-1,W/2+1):s*rr(W/2+.9,W/2+5),0,f?rr(-H/2-6,-H/2-1.2):rr(-H/2-1,H/2-2));}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=MAP[y][x],p=wp(x,y);if(c==='P'&&rnd()<.55)for(let k=0;k<4;k++){const m=mesh(cone(.018,.15,4),M(k%2?'#a4a663':'#848f52'),p.x+rr(-.45,.45),.07,p.z+rr(-.45,.45),false);np(m);g.add(m);}
  }
 /* 右手前：とりでのさく。わなの時に、けむりと火 */for(const [x,z,r] of [[W/2-1.6,H/2+1.0,0],[W/2+.9,H/2-.2,Math.PI/2]])ad(kuiS(20),x,0,z,r,.85);ad(koya9(0),W/2-1.2,0,H/2+2.2,.5,.9);
 const q=new THREE.Group();g.add(q);const u=kemuri(q,W/2-1.0,.8,H/2+1.6,{s:1.3,h:3.8,a:.7,c:'#4a4440',n:10,dx:.8,v:.08});g.userData.noro=u;vis(q,0);RI_K.push(q);
 /* 林の道：マスの線がすける、わだちの道 */{const q=new THREE.Group();tutimiti(q,0,-H/2+7.2,-H/2-3,1.25,'#b09a6c',{gc:'#949c62',W1:1.1,sd:4171,wr:.22,y:.064,owari:2.2});q.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.transparent=true;o.material.opacity=.62;o.material.depthWrite=false;o.castShadow=false;np(o);}});g.add(q);}
 /* 左手前：浜への道と、船 */{const s=mesh(box(5.6,.1,9),M('#cdb985'),-W/2+1.2,-.05,H/2+4.5,false);np(s);g.add(s);for(const [x,z,k] of [[-3.4,H/2+2.4,1],[-1.6,H/2+2.7,2]])ad(kogi9({sail:0,k}),x,-.05,z,.1,.62);}
 ad(hata('#a8382e'),W/2-.6,0,H/2+.45,0,1.2);}
