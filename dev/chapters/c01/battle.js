/* ---------- 第1章 セーヌ川の口：水くみの仲間を、手前の船までにがす。潮が引くと、右の船が先に出てしまう ---------- */
const MAPSN=['FFPPPPFF','FPPPPPPF','PPPFPPPP','PPPPPPPP','PPPPPPFP','ssssssss','ssssssss','ssssssss','suusssuu','suusssuu'];
let SN_G=null,SN_B=[];
function snE(id,k,x,y,mode){const c=k===2,K=c?['frk1','frk2'][x%2]:['frw1','frw2','frw3'][(x+y)%3];return bu(Object.assign({id,side:'e',ban:null,name:c?'馬に乗った兵':'海べの守りの兵',sk:K,x,y,mhp:c?20:20,atk:c?8:7,def:4,mov:c?5:4,mode:mode||'atk'},c?{cav:1,col:HC[x%5]}:{}));}
function mkUnitsSN(){
 const R=o=>bu(Object.assign({side:'r'},o)),N=(id,x,y,sk)=>R({id,ref:1,noatk:1,name:'水くみの仲間',sk,x,y,mhp:14,atk:1,def:3,mov:2});
 const a=[R({id:'hero',ld:1,name:'トーケ',sk:'tokk',x:3,y:4,mhp:22,atk:7,def:5,mov:5}),R({id:'ul',ld:1,axe:1,name:'ウルフ',sk:'ulf',ban:'#a8382e',x:4,y:2,mhp:36,atk:11,def:6,mov:4}),
  R({id:'v1',name:'北の戦士',sk:'vka',x:2,y:2,mhp:28,atk:8,def:6,mov:4}),R({id:'v2',name:'北の戦士',sk:'vkc',x:5,y:2,mhp:28,atk:8,def:6,mov:4}),R({id:'v3',name:'盾の仲間',sk:'vkb',x:1,y:3,mhp:26,atk:7,def:6,mov:4}),R({id:'v4',name:'盾の仲間',sk:'vkb',x:6,y:3,mhp:26,atk:7,def:6,mov:4}),
  R({id:'x1',name:'弓の仲間',sk:'yk9',x:4,y:4,mhp:20,atk:6,def:4,mov:4,pila:6,sling:true}),
  N('m1',2,3,'kog1'),N('m2',4,3,'kog3'),N('m3',5,3,'kog4'),N('m4',7,3,'kog5'),N('m5',0,2,'kog6'),
  snE('e1',1,2,1),snE('e2',1,4,1),snE('e3',1,5,0),snE('e4',1,1,1)];
 a.forEach(u=>{u.hp=u.mhp;u.done=false;u.gone=false;});return a;}
async function turnSN(){const t=F.turn;S.busy=true;
 if(t===3)await talk(T9A);
 if(t===4){await talk(T9B);for(const [x,y] of [[6,8],[7,8],[6,9],[7,9]])setTile(x,y,'s');const b=SN_B[1];if(b){const z=b.position.z;tween(2.2,k=>{b.position.z=z+7.5*k*k;b.position.y=.0-.12*k;});}await wait(900);}
 if(t===4)await talk(T9C);
 const L=[[3,0],[4,0],[2,0],[5,0],[2,1],[5,1],[1,1],[6,1],[3,1],[4,1]],N={2:[[1,2],[2,5]],3:[[1,4],[1,3],[2,2]],4:[[1,5],[2,4]],5:[[1,2],[2,3],[1,4]],6:[[2,2],[2,5],[1,3]],7:[[2,3],[2,4],[1,5]],8:[[2,2],[2,3],[2,4]],9:[[2,2],[2,5],[1,3]],10:[[2,3],[2,4],[2,5]]}[t]||(t>10&&t<19?[[2,2+t%4],[2,3],[2,4]]:[]);
 N.forEach(([k,x],i)=>spawnU(Object.assign(snE('n'+t+i,k,x,0),{popT:k===2?'馬の兵が来た！':'丘から来た！'}),L));
 if(t===4)spawnU(bu({id:'ta',side:'e',name:'守りの隊長',sk:'taik',cav:1,big:1,ld:1,ban:'#2f4a72',col:'bay',x:3,y:0,mhp:30,atk:9,def:5,mov:4,mode:'atk',popT:'守りの隊長！'}),L);
 S.busy=false;render();}
function decorSN(g){SN_G=g;SN_B=[];g.userData.fires=[];const np=o=>o.traverse(q=>q.userData.noPick=1),ad=(o,x,y,z,r=0,s=1)=>{place(o,x,y,z,r,s);np(o);g.add(o);return o;};
 for(let i=0;i<44;i++){const f=i<22;ad(kigi(rr(1.1,1.7),['#5e7048','#6c7e52','#566842'][i%3]),(i%2?1:-1)*(f?rr(.4,W/2+4):rr(W/2+1.0,W/2+7)),0,f?rr(-H/2-5.5,-H/2-1.2):rr(-H/2-1,-.6));}
 for(const [x,z,r,h] of [[-11,-24,11,3],[6,-20,10,4]])hillAt(g,x,z,r*1.2,h*.8,'#7e8a58',.5);ad(miharu(),4.6,2.6,-17.4,.2,1.1);
 /* のろし */{const u=kemuri(g,4.6,5.2,-17.4,{s:1.6,h:4.6,a:.7,c:'#55504c',n:10,dx:1.4,v:.09});g.userData.noro=u;}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=MAP[y][x],p=wp(x,y);if(c==='P'&&rnd()<.55)for(let k=0;k<4;k++){const m=mesh(cone(.018,.15,4),M(k%2?'#a4a663':'#848f52'),p.x+rr(-.45,.45),.07,p.z+rr(-.45,.45),false);np(m);g.add(m);}
  if(y>4&&y<9&&rnd()<.5){const m=mesh(HX8(),M('#b8a26e'),0,0,0,false);ad(m,p.x+rr(-.25,.25),.012,p.z+rr(-.25,.25));m.scale.set(rr(.4,.8),1,rr(.12,.3));if(rnd()<.4)ad(mesh(sph(.03,6,4),M('#f0e8d8')),p.x+rr(-.4,.4),.02,p.z+rr(-.4,.4));}}
 /* 海と、波うちぎわ。盤の下の砂浜 */{const s=mesh(new THREE.PlaneGeometry(60,6.6).rotateX(-Math.PI/2),M('#cdb985'),0,-.012,H/2-1.7,false);np(s);g.add(s);const w=mizuK(90,26,0,.004,H/2+13.6);w.userData.iro('#4f8492','#4f8492','#6d9aa6','#f6faf6',.4,1);np(w);g.add(w);const k=kisi(g,H/2+.72,-1,'#cdb985',{sd:3807,c:'#d0bd8c',c2:'#a8946a',nr:0,na:0,wy:.012});np(k);}
 /* 左の船と、右の船。へさきを陸へ */for(const [x,k] of [[-2,1],[3,2]]){const b=kogi9({sail:0,k});ad(b,x,-.05,H/2+2.75,0,.8);SN_B.push(b);}
 ad(hata('#a8382e'),-.2,0,H/2+.35,0,1.2);}
