/* ---------- 第8章 かくしたほり：矢印の列に、つぎのターン騎馬が来る。やわらかい土 s を「ほりをほる」で o にしておくと落ちる。ハインリヒ（赤）を落とせば終わり ---------- */
const MAPHR=['PPPPPPPP','PPPPPPPP','PPPPPPPP','FPPPPPPF','ssssssss','PPPPPPPP','PPPPPPPP','PFPPPPFP','IIIIIIII','IIQIIQII'];
const HON8=4,HRL={2:[4],3:[2,5],4:[1,6],5:[3,4],6:['5H',2],7:['2H',6],8:['6H',3],9:['1H',4],10:['4H',7],11:['3H',0],12:['5H',2]},HM8={};let RID8=[];
const hoE=(id,x,y,k)=>bu({id,side:'e',ban:null,name:k?'よろいの兵':'皇帝の歩兵',sk:k?'rk8':['frw1','frw2','frw3'][x%3],x,y,mhp:k?25:19,atk:k?9:8,def:k?5:4,mov:4,mode:'atk',popT:'歩兵が来た！'});
function mkUnitsHR(){
 const R=o=>bu(Object.assign({side:'r'},o));RID8=[];
 const a=[R({id:'hero',ld:1,big:1,axe:1,name:'ロロ',sk:'rolk',x:3,y:6,mhp:36,atk:10,def:6,mov:4}),R({id:'en',big:1,name:'エイナル',sk:'wak2',ban:'#a8382e',x:4,y:6,mhp:28,atk:9,def:5,mov:5}),
  R({id:'w1',name:'ほりをほる仲間',sk:'wak1',x:1,y:6,mhp:26,atk:7,def:5,mov:4}),R({id:'w2',name:'ほりをほる仲間',sk:'wak3',x:6,y:6,mhp:26,atk:7,def:5,mov:4}),R({id:'v1',name:'ロロの戦士',sk:'vka',x:2,y:7,mhp:30,atk:9,def:6,mov:4}),R({id:'v2',name:'ロロの戦士',sk:'vkc',x:5,y:7,mhp:30,atk:9,def:6,mov:4}),
  R({id:'x1',name:'弓の仲間',sk:'yk9',x:3,y:8,mhp:20,atk:6,def:4,mov:4,pila:8,sling:true}),R({id:'x2',name:'弓の仲間',sk:'yk9',x:4,y:8,mhp:20,atk:6,def:4,mov:4,pila:8,sling:true}),
  hoE('m1',2,1,0),hoE('m2',5,1,0)];
 a.forEach(u=>{u.hp=u.mhp;u.done=false;u.gone=false;});return a;}
const kusaH=()=>baked('kusaH8',()=>{const f=new THREE.Group(),r=RN(8011);for(let i=0;i<9;i++)segM(f,[-.44,.085,-.4+i*.1],[.44,.09,-.4+i*.1+(r()-.5)*.08],.014,.012,'#7a5a3a');for(let i=0;i<54;i++){const x=(r()*2-1)*.4,z=(r()*2-1)*.4,a=r()*6;segM(f,[x,.1,z],[x+Math.cos(a)*.16,.11+r()*.03,z+Math.sin(a)*.16],.012,.01,['#c8b464','#a8a050','#d8c67a','#8f9a4a'][i%4]);}return f;}),anaH=()=>baked('anaH8',()=>{const f=new THREE.Group(),r=RN(8013);bx(f,.8,.02,.72,'#2a2018',0,.075,0);for(let i=0;i<26;i++){const a=i/26*6.283,m=mesh(RK(),M(['#6a5236','#7c6242','#5a442c'][i%3]),Math.cos(a)*.44,.08,Math.sin(a)*.4);m.scale.setScalar(.24+r()*.25);f.add(m);}return f;});
function horiF8(x,y){const m=HM8[key(x,y)];if(!m)return;vis(m.k,1);vis(m.a,0);m.k.scale.set(.2,1,.2);tween(.35,k=>m.k.scale.set(.2+.8*k,1,.2+.8*k));}
function umaru8(x,y,ana){setTile(x,y,'s');const m=HM8[key(x,y)];if(m){vis(m.k,0);vis(m.a,ana?1:0);}}
const yaG=c=>baked('ya8'+c,()=>{const g=new THREE.Group();for(let i=0;i<4;i++){for(const s of [-1,1]){const m=bx(g,.34,.02,.1,c,s*.11,0,-1.4+i*.62);m.rotation.y=s*.75;}}return g;},new THREE.MeshBasicMaterial({vertexColors:true}),false);
function narabu8(t){const T=-H/2;RID8=(HRL[t]||[]).map(q=>{const h=typeof q==='string',x=parseInt(q),p=wp(x,0),o=rider(h?'heik':['frk1','frk2'][x%2],h?'black':['bay','grey','chest','dun'][x%4],h?{flag:'#c8a040'}:{}),y=yaG(h?'#e03a2a':'#f4c83a');place(o,p.x,0,T-1.1-(h?.2:0),Math.PI,h?1.6:1.36);place(y,p.x,.13,T+3.2,0,1.15);y.scale.z=1.7;for(const m of [o,y]){m.traverse(e=>e.userData.noPick=1);BT.fx.add(m);}return{x,h,o,y};});window.__lan=RID8.map(r=>r.x);}
async function kakeru8(){const T=-H/2;for(const r of RID8){vis(r.y,0);let end=8,k='jin';for(let y=0;y<=8;y++){const u=unitAt(r.x,y);if(u&&u.side==='r'){end=y;k='hit';r.u=u;break;}if(MAP[y][r.x]==='o'){end=y;k='ana';break;}}r.end=end;r.k=k;}
 if(!RID8.length)return;const z0=RID8.map(r=>r.o.position.z);await tween(.5+.09*Math.max(...RID8.map(r=>r.end)),q=>RID8.forEach((r,i)=>{const zt=wp(r.x,r.end).z-(r.k==='hit'?.75:0),L=Math.max(...RID8.map(e=>e.end)),f=Math.min(1,q*(L+2)/(r.end+2));r.o.position.z=z0[i]+(zt-z0[i])*f;if(f<1)gallop(r.o.userData.h||r.o,q*26+i);}));
 for(const r of RID8){const P0={obj:{position:r.o.position},x:r.x,y:r.end};
  if(r.k==='ana'){pop(P0,'ほりに、落ちた！','s');await tween(.4,q=>{r.o.position.y=-.55*ease(q);r.o.rotation.x=.75*ease(q);});await wait(250);BT.fx.remove(r.o);umaru8(r.x,r.end,1);if(r.h){F.fall=true;}else spawnU(Object.assign(hoE('u'+F.turn+r.x,r.x,r.end-1,0),{name:'馬をうしなった兵',sk:'rk8',mhp:13,popT:'馬をうしなった'}),[[r.x,r.end-2],[r.x-1,r.end-1],[r.x+1,r.end-1]].filter(([a])=>a>=0&&a<W));}
  else if(r.k==='hit'){pop(r.u,r.h?'ハインリヒの突撃！':'突撃を、受けた！','d');await hit(r.u,r.h?14:11);if(r.u.hp<=0)await rout(r.u);const z=r.o.position.z;await tween(.5,q=>{r.o.position.z=z-q*3.2;r.o.position.y=Math.sin(q*20)*.04;});BT.fx.remove(r.o);}
  else{F.jin=(F.jin??3)-1;pop(P0,'陣に、ふみこまれた！','d');await wait(500);BT.fx.remove(r.o);}
  render();if(F.fall)break;}
 for(const r of RID8){BT.fx.remove(r.o);BT.fx.remove(r.y);}RID8=[];}
async function turnHR(){const t=F.turn;S.busy=true;
 for(const u of U)if(u.side==='e'&&!u.gone&&MAP[u.y][u.x]==='o'){umaru8(u.x,u.y,1);pop(u,'ほりに落ちた！','s');await hit(u,8);if(u.hp<=0)await rout(u);}
 await kakeru8();if(F.fall||F.jin<=0||U.some(u=>u.id==='hero'&&u.gone)){S.busy=false;if(F.jin<=0&&!F.fall){await lose('陣を、ふみあらされた');return;}await checkEnd();return;}
 if(t>=13){S.busy=false;await lose('皇帝の本隊が、着いてしまった');return;}
 narabu8(t);if(t===6)await talk(T8HA);if(t===8)await talk(T8HB);
 const N={3:[[3,0]],4:[[6,0]],5:[[1,1]],7:[[5,1]],9:[[2,1]],11:[[4,1]]}[t]||[];N.forEach(([x,k],i)=>spawnU(hoE('n'+t+i,x,0,k),[[x+1,0],[x-1,0],[x,1]]));
 S.busy=false;render();}
function decorHR(g){g.userData.fires=[];const np=o=>o.traverse(q=>q.userData.noPick=1),ad=(o,x,y,z,r=0,s=1)=>{place(o,x,y,z,r,s);np(o);g.add(o);return o;},T=-H/2;for(const q in HM8)delete HM8[q];
 for(let x=0;x<W;x++){const p=wp(x,4),k=ad(kusaH(),p.x,0,p.z),a=ad(anaH(),p.x,0,p.z);vis(k,0);vis(a,0);HM8[key(x,4)]={k,a};for(let i=0;i<4;i++){const m=mesh(RK(),M(['#8a6c48','#9c7c54','#7a5e3e'][i%3]),0,0,0,false);ad(m,p.x+rr(-.38,.38),.06,p.z+rr(-.38,.38));m.scale.setScalar(rr(.14,.3));}}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=MAP[y][x],p=wp(x,y);if(c==='P'&&rnd()<.45)for(let k=0;k<3;k++)ad(mesh(cone(.018,.14,4),M(['#7c8a4a','#a8a058'][k%2]),0,0,0,false),p.x+rr(-.4,.4),.1,p.z+rr(-.4,.4));if(c==='Q')ad(tento(x<4?'#d8ccb0':'#c8a890'),p.x,.05,p.z,x<4?.2:-.2,.72);}
 for(let i=0;i<30;i++){const s=i%2?1:-1;ad(kigi(rr(1.1,1.7),['#6c7e52','#7c8c5a','#647648'][i%3]),s*(W/2+rr(.9,6)),0,rr(T-4,H/2));}
 for(const x of [-3.4,3.4])ad(kuiS(4),x,0,H/2-2.05,0,.7);ad(hata('#a8382e'),-.4,0,H/2+.35,0,1.2);{const L=[],r=RN(8015);for(let i=0;i<40;i++)L.push([-4.4+(i%14)*.68+r()*.2,T-4.2-Math.floor(i/14)*.8-r()*.2,(r()-.5)*.3,i%3===0?1:0]);ad(gun('hr8',L,'fk',1.0),0,0,0);}for(const x of [-2.6,2.6])ad(hata('#c8a040'),x,0,T-3.7,0,1.7);}
