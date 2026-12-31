/* ---------- 第5章 雪の浜の陣：さくの切れ目 s を「さくを立てる」でふさいで足を止め、前へ出てきた二人の隊長（ta・tb）を退ける ---------- */
const MAPJI=['FFPPPPFF','FPPPPPPF','PPPFPPPP','PPPPPPPP','PPPPPPPP','QsQssQsQ','IIIIIIII','IIIIIIII','IIQIIQII','IIIBBIII'];
const SAKU5={},SAKN5=7;/* さくを立てられる回数 */
function muE(id,ax,x,y,mode){return bu({id,side:'e',ban:null,name:ax?'おのを持つ村人':'すきを槍に持ちかえた村人',sk:ax?'en3':(x%2?'en1':'en2'),axe:ax,x,y,mhp:ax?17:15,atk:ax?8:7,def:3,mov:4,mode:mode||(x%3===1?'goal':'atk'),goal:[x<4?3:4,9]});}
function mkUnitsJI(){
 const R=o=>bu(Object.assign({side:'r'},o));
 const a=[R({id:'hero',ld:1,big:1,axe:1,name:'ロロ',sk:'rolk',x:3,y:7,mhp:36,atk:10,def:6,mov:4}),R({id:'en',name:'エイナル',sk:'wak2',ban:'#a8382e',x:4,y:7,mhp:28,atk:9,def:5,mov:5}),
  R({id:'v1',name:'ロロの戦士',sk:'vka',x:2,y:6,mhp:30,atk:9,def:6,mov:4}),R({id:'v2',name:'ロロの戦士',sk:'vkc',x:5,y:6,mhp:30,atk:9,def:6,mov:4}),R({id:'w1',name:'さくを作る仲間',sk:'wak1',x:1,y:7,mhp:22,atk:7,def:5,mov:4}),R({id:'w2',name:'さくを作る仲間',sk:'wak3',x:6,y:7,mhp:22,atk:7,def:5,mov:4}),
  R({id:'x1',name:'弓の仲間',sk:'yk9',x:3,y:8,mhp:20,atk:6,def:4,mov:4,pila:7,sling:true}),R({id:'x2',name:'弓の仲間',sk:'yk9',x:4,y:8,mhp:20,atk:6,def:4,mov:4,pila:7,sling:true}),
  muE('m1',0,2,1),muE('m2',1,3,1),muE('m3',0,5,1),muE('m4',1,4,2),
  bu({id:'ta',side:'e',name:'長のエドリック',sk:'edrk',ld:1,big:1,ban:'#4a7a3a',x:2,y:0,mhp:26,atk:9,def:5,mov:4,mode:'hold'}),bu({id:'tb',side:'e',name:'となり村の長',sk:'edrk2',ld:1,big:1,axe:1,ban:'#a89a3a',x:5,y:0,mhp:26,atk:9,def:5,mov:4,mode:'hold'})];
 a.forEach(u=>{u.hp=u.mhp;u.done=false;u.gone=false;});return a;}
function sakuT5(x,y){const s=SAKU5[key(x,y)];if(!s)return;F.saku=(F.saku||0)+1;const u0=U.find(u=>u.side==='r'&&!u.gone&&Math.abs(u.x-x)+Math.abs(u.y-y)===1);if(u0&&F.saku>=4)setTimeout(()=>pop(u0,F.saku<SAKN5?'木は、あと'+(SAKN5-F.saku)+'回分':'もう、木がない！','s'),700);s.hp=2;s.t.visible=false;s.m.visible=true;s.m.rotation.x=0;const m=s.m;tween(.4,k=>{m.position.y=-.8*(1-ease(k));});}
async function turnJI(){const t=F.turn;S.busy=true;
 for(const q in SAKU5){const s=SAKU5[q],[x,y]=unkey(q);if(MAP[y][x]!=='Q')continue;const es=U.filter(u=>u.side==='e'&&!u.gone&&u.y===y-1&&u.x===x);for(const e of es){s.hp-=e.axe?2:1;pop(e,s.hp>0?'さくが、きずついた':'さくをこわした！','d');await tween(.25,k=>{s.m.position.x=wp(x,y).x+Math.sin(k*18)*.05*(1-k);});if(s.hp<=0){setTile(x,y,'s');tween(.5,k=>{s.m.rotation.x=1.5*k;}).then(()=>{s.m.visible=false;s.t.visible=true;});break;}}}
 /* 長く続いたら、みな食べ物の置き場をめざす */if(t>=10)for(const e of U)if(e.side==='e'&&!e.gone&&!e.ld&&e.mode==='atk'){e.mode='goal';e.goal=[e.x<4?3:4,9];}
 const mae=id=>{const e=U.find(u=>u.id===id&&!u.gone);if(e){e.mode='atk';pop(e,'前へ！','d');return true;}};
 if(t===4&&mae('ta'))await talk(T5JA);if(t===5&&mae('tb'))await talk(T5JB);
 const L=[[2,0],[5,0],[3,0],[4,0],[1,1],[6,1]],N={2:[[3,1],[6,0]],3:[[2,0],[5,0]],4:[[1,1]],5:[[4,0]],6:[[2,1]],8:[[5,0]]}[t]||(t>8&&t<20?[[1+t*3%6,t%2]]:[]);
 N.forEach(([x,ax],i)=>spawnU(Object.assign(muE('v'+t+i,ax,x,0),{popT:'村の人が来た！'}),L));
 S.busy=false;render();}
function decorJI(g){g.userData.fires=[];const np=o=>o.traverse(q=>q.userData.noPick=1),ad=(o,x,y,z,r=0,s=1)=>{place(o,x,y,z,r,s);np(o);g.add(o);return o;};for(const q in SAKU5)delete SAKU5[q];
 for(let i=0;i<40;i++){const f=i<20;ad(kigi(rr(1.1,1.7),['#a4aeac','#b4bcba','#94a09e'][i%3]),(i%2?1:-1)*(f?rr(.2,W/2+3):rr(W/2+.9,W/2+6)),0,f?rr(-H/2-5,-H/2-1):rr(-H/2-1,1.0));}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=MAP[y][x],p=wp(x,y);
  if(c==='s'){const t=new THREE.Group();t.add(baked('sirusi5',()=>{const f=new THREE.Group();for(const e of [-.42,.42])cy(f,.03,.035,.34,'#8a6a48',e,.17,-.3,0,0,0,5);segM(f,[-.42,.28,-.3],[.42,.28,-.3],.012,.012,'#c8a050');for(let i=0;i<3;i++)cy(f,.055,.06,.7,['#8a6844','#7a5a38','#96744c'][i],0,.06,-.05+i*.12-.1,0,0,Math.PI/2,7);return f;}));ad(t,p.x,0,p.z);const m=ad(place(new THREE.Group(),0,0,0).add(kuiS(6,1)),p.x,0,p.z-.3);m.visible=false;SAKU5[key(x,y)]={m,t,hp:0};}
  if(c==='Q'&&y===5)ad(kuiS(6,1),p.x,0,p.z-.3);if(c==='Q'&&y===8)ad(koya9(x%2,1),p.x,.05,p.z,x<4?.3:-.3,.46);
  if(c==='B'){ad(baked('mugi5',()=>{const f=new THREE.Group(),r=RN(5001);for(let i=0;i<7;i++){const a=i*.9,q=i<4?.24:.1;sp(f,.15,['#c8b48c','#b8a47c','#d4c29a'][i%3],Math.cos(a)*q,i<4?.12:.3,Math.sin(a)*q,1,.85,.9);cy(f,.03,.05,.06,'#a08c60',Math.cos(a)*q,i<4?.27:.45,Math.sin(a)*q,0,0,0,6);}return f;}),p.x,.05,p.z,x,1);}
  if(c==='P'){if(rnd()<.35)for(let k=0;k<3;k++)ad(mesh(cone(.016,.14,4),M('#a8a47c'),0,0,0,false),p.x+rr(-.4,.4),.07,p.z+rr(-.4,.4));if(rnd()<.3)for(let k=0;k<4;k++){const m=mesh(HX8(),M('#b4c0c8'),0,0,0,false);ad(m,p.x-.3+k*.17,.063,p.z+(k%2)*.1);m.scale.set(.09,1,.15);}}}
 for(const [x,z,r,k] of [[-2.4,H/2+2.6,.1,1],[.2,H/2+2.9,0,0],[2.7,H/2+2.6,-.1,2]])ad(kogi9({sail:-1,k}),x,-.02,z,r,.66);
 {const y=okaK(g,3.5,-H/2-9,7,1.9,.7,'#d4dce0',5003,{n:8,k:0});for(const [x,z,r,v] of [[2.2,-H/2-8.4,.2,0],[4.6,-H/2-9.2,-.2,2]])ad(kominka(v),x,y(x,z)-.05,z,r,1.1);}
 ad(hata('#a8382e'),W/2-.6,0,H/2+.45,0,1.2);}
