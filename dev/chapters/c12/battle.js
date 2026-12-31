/* ---------- 第12章 川をふさぐ：両岸から、つなぎ場 M に舟を出して I にする。川を下から上へ来る船（fune）は、毎ターン2マス進み、つないだ舟で止まる。3せき通すと負け。船に乗る男 yo を退ければ勝ち ---------- */
const MAPKW=['PPRRRRPP','PPRRRRPF','FPRRRRPP','PPRRRRPP','PPRRRRPP','PPMMMMPP','PPRRRRPP','PPRRRRPP','PFRRRRPP','PPRRRRFP'];
const TNG=5,KWM={},KWF={2:[[4]],3:[[2]],4:[[5]],5:[[3,1]],6:[[4]],7:[[2]],9:[[5]],11:[[3]]};
const funE=(id,x,k)=>bu({id,side:'e',fune:1,big:1,ld:k?1:0,ban:k?'#4a4a52':null,name:k?'船に乗る男':'北の船',sk:k?'yok':['vka','vkc','vkb'][x%3],x,y:0,mhp:k?32:22,atk:k?9:8,def:k?5:4,mov:0,mode:'wait',popT:k?'大きな船！':'船が来た！'});
const oriE=(id,x)=>bu({id,side:'e',ban:null,name:'岸におりた北の人',sk:['vka','vkc'][x%2],x,y:0,mhp:20,atk:8,def:4,mov:4,mode:'atk',popT:'岸におりた！'});
function mkUnitsKW(){
 const R=o=>bu(Object.assign({side:'r'},o));
 const a=[R({id:'hero',ld:1,big:1,axe:1,name:'ロロ',sk:'rolgk',x:1,y:7,mhp:34,atk:10,def:6,mov:4}),R({id:'en',big:1,name:'エイナル',sk:'eingk',ban:'#a8382e',x:6,y:7,mhp:27,atk:8,def:5,mov:4}),R({id:'ha',big:1,name:'ハルドル',sk:'wkk1',ban:'#e0c04a',x:0,y:6,mhp:27,atk:9,def:5,mov:4}),
  R({id:'v1',name:'盾の仲間',sk:'vkb',x:1,y:6,mhp:30,atk:8,def:6,mov:4}),R({id:'v2',name:'盾の仲間',sk:'vkb',x:6,y:6,mhp:30,atk:8,def:6,mov:4}),R({id:'w1',name:'村の若者',sk:'wkk2',x:7,y:6,mhp:25,atk:7,def:5,mov:4}),
  R({id:'x1',name:'弓の仲間',sk:'yk9',x:0,y:8,mhp:20,atk:6,def:4,mov:4,pila:8,sling:true}),R({id:'x2',name:'弓の仲間',sk:'yk9',x:7,y:8,mhp:20,atk:6,def:4,mov:4,pila:8,sling:true}),
  funE('f0',3,0)];
 a.forEach(u=>{u.hp=u.mhp;u.done=false;u.gone=false;});return a;}
/* 船に乗った部隊。船体は、足もとの輪より大きいので、輪は消す */
function fune12(u){const h=place(ryusen(u.ld?0:u.x%3,0),0,-.1,-.05,0,u.ld?.66:.55);h.traverse(o=>{o.userData.noPick=1;o.raycast=()=>{};});u.obj.add(h);u.obj.userData.st.position.y=.17;u.obj.userData.ring.scale.setScalar(.01);u.obj.userData.ring.visible=false;}
const tunagi12=()=>baked('tunagi12',()=>{const g=new THREE.Group(),W=['#9a7448','#8a6640','#a88254'];for(let i=0;i<5;i++)bx(g,.155,.05,.86,W[i%3],-.32+i*.16,.03,0);for(const s of [-1,1]){bx(g,.05,.13,.9,'#6e4c2c',s*.42,.03,0);const m=bx(g,.84,.05,.22,'#7a5636',0,.05,s*.5);m.rotation.x=s*-.5;}/* くさり */for(const z of [-.3,.3])for(let i=0;i<9;i++){const m=mesh(geo('kus12',()=>new THREE.TorusGeometry(.04,.013,4,8)),M('#5a5e64'),-.48+i*.12,.1+Math.abs(i-4)*.008,z);m.rotation.x=i%2?Math.PI/2:0;g.add(m);}return g;});
const okeru12=(x)=>MAP[TNG][x]==='M'&&!unitAt(x,TNG);
/* 岸か、つないだ舟から、となりのつなぎ場へ。左から・右からは、1ターンに1せきずつ（F.lk） */
const saki12=u=>{if(u.y!==TNG||u.pila)return null;const L=[u.x-1,u.x+1].filter(x=>x>=0&&x<W&&okeru12(x)&&(F.lk||{})[x>u.x?'l':'r']!==F.turn);return L.length?L[0]:null;};
const nTun=()=>[...MAP[TNG]].filter(c=>c==='I').length;
async function tuna12(u){const x=saki12(u);S.busy=true;u.done=true;S.mode='busy';render();faceTo(u,x,TNG);F.lk=F.lk||{};F.lk[x>u.x?'l':'r']=F.turn;setTile(x,TNG,'I');F.it=F.it||{};F.it[x]=2;const m=KWM[x];if(m){vis(m.o,1);m.o.position.y=.4;await tween(.4,k=>{m.o.position.y=.4*(1-ease(k));});}pop(u,'つないだ！','s');u.obj.rotation.y=defFace(u);await wait(300);if(nTun()===4&&!F.zen){F.zen=1;await banner('川を、ふさいだ！','p');}reset();S.busy=false;render();await after();}
async function kowasu12(x){setTile(x,TNG,'M');const m=KWM[x];if(m){await tween(.35,k=>{m.o.position.y=-.3*k;m.o.rotation.z=.5*k;});vis(m.o,0);m.o.position.y=0;m.o.rotation.z=0;}}
async function susumu12(){const L=U.filter(u=>u.fune&&!u.gone).sort((a,b)=>b.y-a.y);
 for(const u of L){if(F.over)return;let n=0,y=u.y;while(n<2){const ny=y+1;if(ny>=H){y=H;break;}if(MAP[ny][u.x]==='I'||U.some(o=>o!==u&&!o.gone&&o.x===u.x&&o.y===ny))break;y=ny;n++;}
  if(y!==u.y){const a=u.obj.position.clone(),b=wp(u.x,Math.min(y,H-1));if(y>=H)b.z+=1.6;u.y=Math.min(y,H-1);if(y>=H)u.gone=true;await tween(.42,k=>{u.obj.position.lerpVectors(a,b,ease(k));u.obj.position.y=Math.sin(k*9)*.02;});
   if(y>=H){F.nuke=(F.nuke||0)+1;pop(u,'川上へ、ぬけた！','r');BT.units.remove(u.obj);if(u.bar)u.bar.style.display='none';render();await wait(450);if(u.ld)F.nuke=9;}}
  if(!u.gone&&n===0&&u.y===TNG-1&&MAP[TNG][u.x]==='I'){const g=unitAt(u.x,TNG),z=u.obj.position.z;await tween(.16,k=>{u.obj.position.z=z-.3*k;});await tween(.12,k=>{u.obj.position.z=z-.3+.45*k;});
   if(g&&g.side==='r'){pop(g,'盾で、受けた！','s');await hit(g,u.ld?5:4);if(g.hp<=0)await rout(g);}else{F.it[u.x]=(F.it[u.x]||2)-1;pop(u,'ドシン！','d');await wait(250);if(F.it[u.x]<=0){await kowasu12(u.x);pop(u,'舟が、われた！','r');if(!F.wa){F.wa=1;await wait(300);await talk(T12KB);}}}
   await tween(.2,k=>{u.obj.position.z=z+.15*(1-k);});}}}
async function turnKW(){const t=F.turn;S.busy=true;await susumu12();
 if((F.nuke||0)>=3){S.busy=false;render();await lose(F.nuke>=9?'男の船が、川上へぬけてしまった':'三せきの船が、川上へぬけてしまった');return;}
 if(U.some(u=>u.id==='hero'&&u.gone)){S.busy=false;await checkEnd();return;}
 if(t>=15){S.busy=false;await lose('日がくれて、船団の本隊が、着いてしまった');return;}
 (KWF[t]||[]).forEach(([x,k],i)=>spawnU(funE(k?'yo':'f'+t+i,x,k),[[x+1,0],[x-1,0],[7-x,0]].filter(([a])=>a>=2&&a<=5)));if(t===5)await talk(T12KA);
 const O={3:[0],4:[7],6:[1],7:[6],9:[0],12:[6]}[t]||[];O.forEach((x,i)=>spawnU(oriE('o'+t+i,x),[[x,1],[x?x-1:1,0]]));
 S.busy=false;render();}
function decorKW(g){g.userData.fires=[];const np=o=>o.traverse(q=>q.userData.noPick=1),ad=(o,x,y,z,r=0,s=1)=>{place(o,x,y,z,r,s);np(o);g.add(o);return o;},T=-H/2;for(const k in KWM)delete KWM[k];
 {const q=mizuK(4,46,0,.012,-4);q.userData.iro('#457482','#5a8896','#86acb4','#eef6f4',.4,-34);q.traverse(o=>{o.castShadow=o.receiveShadow=false;});np(q);g.add(q);}
 /* 岸の砂と石 */ad(baked('kisi12',()=>{const f=new THREE.Group(),r=RN(12071);for(const s of [-1,1])for(let i=0;i<110;i++){const z=-13+i*.21,m=mesh(RK(),M(['#a89a76','#8e8468','#b8aa86','#7e8a58'][i%4]),s*(2.02+r()*.12),.02,z+r()*.2);m.scale.set(.5+r()*.5,.25+r()*.3,.5+r()*.6);f.add(m);}return f;}),0,0,0);
 for(let x=2;x<6;x++){const p=wp(x,TNG),o=ad(tunagi12(),p.x,0,p.z);vis(o,0);KWM[x]={o};for(const [dx,dz,w,d] of [[0,-.46,.94,.05],[0,.46,.94,.05],[-.46,0,.05,.94],[.46,0,.05,.94]])ad(mesh(box(w,.012,d),BM('#ffe08a'),0,0,0,false),p.x+dx,.03,p.z+dz);}
 /* 岸のくい（くさりのはし） */for(const s of [-1,1])for(const e of [-.3,.3])ad((()=>{const f=new THREE.Group();cy(f,.07,.08,.6,'#5e4329',0,.28,0,0,0,0,8);cy(f,.085,.085,.08,'#5a5e64',0,.36,0,0,0,0,8);return f;})(),s*2.12,0,wp(0,TNG).z+e);
 for(let i=0;i<36;i++){const s=i%2?1:-1;ad(kigi(rr(1.1,1.7),['#6c8a4a','#7c965a','#647f45'][i%3]),s*(W/2+rr(.8,6)),0,rr(T-5,H/2+1));}
 for(const [x,z,k,s] of [[-1.1,T-3.0,0,.62],[.9,T-4.6,1,.62],[-.2,T-6.6,2,.62]])ad(ryusen(k,1),x,-.05,z,Math.PI,s);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(MAP[y][x]==='P'&&rnd()<.45){const p=wp(x,y);for(let k=0;k<3;k++)ad(mesh(cone(.018,.13,4),M(['#7c9a4a','#93a65a'][k%2]),0,0,0,false),p.x+rr(-.4,.4),.08,p.z+rr(-.4,.4));}
 ad(kominka(1),-W/2-1.7,0,H/2-1.6,.5,1.0);ad(kominka(0),W/2+1.8,0,H/2-2.6,-.4,1.0);ad(hata('#a8382e'),-3.4,0,H/2+.35,0,1.2);}
