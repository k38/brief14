/* ---------- 第6章 ポントワーズ：とりでの水 F.mizu は、ターンごとに1へる。水くみの兵（miz）が水くみ場 s に着くと1ふえる。0になれば勝ち ---------- */
const MAPPN=['QQQQQQQQ','QQQQQQQQ','QKQQQQKQ','RPPPPPPR','sPPFPPPR','RPPPPFPs','RPFPPPPR','sPPPPFPR','RPPPPPPs','RPPPPPPR'];
const MIZN6=5,MIZB6=[[0,4],[0,7],[7,5],[7,8]],MON6=[2,5];
/* 水くみの兵は、あいている、いちばん近い水くみ場をめざす */
function mizE(id,x){const u=bu({id,side:'e',ban:'#4a9ac0',name:'水くみの兵',sk:id.length%2?'mzk1':'mzk2',miz:1,x,y:3,mhp:14,atk:6,def:3,mov:4,mode:'goal',popT:'水くみの兵！'});Object.defineProperty(u,'goal',{enumerable:true,configurable:true,get(){const L=MIZB6.map(([a,b])=>{const o=unitAt(a,b);return[a,b,Math.abs(a-u.x)+Math.abs(b-u.y)+(o&&o!==u?30:0)];}).sort((a,b)=>a[2]-b[2]);return L[0].slice(0,2);},set(){}});return u;}
const mamE=(id,x,y,k)=>bu({id,side:'e',ban:null,name:k?'よろいの兵':'とりでの兵',sk:k?'frs':['frw1','frw2','frw3'][x%3],x,y,mhp:k?24:19,atk:k?9:8,def:k?5:4,mov:4,mode:'atk',popT:'打って出た！'});
function mkUnitsPN(){
 const R=o=>bu(Object.assign({side:'r'},o));
 const a=[R({id:'hero',ld:1,big:1,axe:1,name:'ロロ',sk:'rolk',x:3,y:8,mhp:36,atk:10,def:6,mov:4}),R({id:'en',big:1,name:'エイナル',sk:'wak2',ban:'#a8382e',x:4,y:8,mhp:28,atk:9,def:5,mov:5}),
  R({id:'v1',name:'盾の仲間',sk:'vkb',x:1,y:7,mhp:30,atk:8,def:6,mov:4}),R({id:'v2',name:'盾の仲間',sk:'vkb',x:6,y:7,mhp:30,atk:8,def:6,mov:4}),R({id:'w1',name:'ロロの戦士',sk:'vka',x:2,y:8,mhp:30,atk:9,def:6,mov:4}),R({id:'w2',name:'ロロの戦士',sk:'vkc',x:5,y:8,mhp:30,atk:9,def:6,mov:4}),
  R({id:'x1',name:'弓の仲間',sk:'yk9',x:2,y:9,mhp:20,atk:6,def:4,mov:4,pila:7,sling:true}),R({id:'x2',name:'弓の仲間',sk:'yk9',x:5,y:9,mhp:20,atk:6,def:4,mov:4,pila:7,sling:true}),
  mamE('m1',2,3,0),mamE('m2',5,3,0),mamE('m3',3,4,1),
  ...[1,6].map((x,i)=>bu({id:'y'+i,side:'e',ban:null,name:'やぐらの弓兵',sk:'yk9',x,y:2,mhp:20,atk:5,def:8,mov:0,mode:'snipe',rng:3,yy:1.02,bow:4,bowT:'矢！',stuck:1}))];
 a.forEach(u=>{u.hp=u.mhp;u.done=false;u.gone=false;});return a;}
async function turnPN(){const t=F.turn;S.busy=true;F.mizu=(F.mizu??MIZN6)-1;render();
 if(F.mizu<=0){S.busy=false;F.fall=true;await checkEnd();return;}
 if(t>=15){S.busy=false;await lose('王の助けの軍が、着いてしまった');return;}
 await banner('とりでの水　あと'+F.mizu,'p');
 const M=(x)=>[[x,3],[x-1,3],[x+1,3],[x,4],[x-1,4],[x+1,4]].filter(([a,b])=>MAP[b][a]!=='R');
 if(t===5){spawnU(bu({id:'ta',side:'e',name:'アルトラン',sk:'altk',ld:1,big:1,ban:'#2f4a72',x:3,y:3,mhp:30,atk:10,def:5,mov:4,mode:'atk',popT:'アルトラン！'}),[[4,3],[3,4],[4,4]]);await talk(T6PA);}
 if(F.mizu===2&&!F.siz){F.siz=1;await talk(T6PB);}
 const C={2:[2],3:[5],4:[2,5],5:[5],6:[2,5],7:[2]}[t]||(t%2?[5]:[2,5]);C.forEach((x,i)=>spawnU(mizE('c'+t+'_'+i+(i?'':'a'),x),M(x)));
 const G={3:[2,0],5:[2,1],7:[5,0],9:[2,1],11:[5,0]}[t];if(G)spawnU(mamE('g'+t,G[0],3,G[1]),M(G[0]));
 S.busy=false;render();}
/* 屋根のない、弓兵のやぐら（台の高さ 1.0。部隊の yy と合わせる） */
const yagura6=()=>baked('yagura6',()=>{const g=new THREE.Group(),W=['#8a6640','#7a5836','#96744c'];for(const x of [-.4,.4])for(const z of [-.4,.4])cy(g,.055,.065,1.22,'#5e4329',x,.61,z,0,0,0,7);for(let i=0;i<6;i++)bx(g,.155,.06,.94,W[i%3],-.39+i*.157,.97,0);for(let i=0;i<6;i++)bx(g,.15,.2,.04,W[(i+1)%3],-.39+i*.157,1.06,.47);for(const s of [-1,1])bx(g,.04,.2,.9,W[0],s*.47,1.06,0);return g;});
function decorPN(g){g.userData.fires=[];const np=o=>o.traverse(q=>q.userData.noPick=1),ad=(o,x,y,z,r=0,s=1)=>{place(o,x,y,z,r,s);np(o);g.add(o);return o;},T=-H/2,Z3=T+3;
 /* 左の本流、右の小さな流れ */for(const [w,x,l] of [[9,-W/2-3.5,34],[1.3,W/2-.35,34]]){const q=mizuK(w,l,x,.014,-6);q.userData.iro('#4c7886','#5a8896','#7ca4ae','#eef6f4',.4,30);q.traverse(o=>{o.castShadow=o.receiveShadow=false;});np(q);g.add(q);}
 /* 岸：左の本流の右、右の小川の両がわ。水くみ場の板の所はあける */{const e=(x,f=0)=>{const P=[];for(let z=-22;z<=11;z++)P.push([x+Math.sin(z*.7+f)*.05,z]);return P;},gp=(x,z)=>MIZB6.some(([a,b])=>{const p=wp(a,b);return Math.abs(p.z-z)<.5&&Math.abs(p.x-x)<.8;});ganB(g,e(-W/2+1.02),{e:-1,sd:6061,gc:'#93975a',gap:gp,ns:44,na:40});ganB(g,e(W/2-1.02,2),{e:1,sd:6063,gc:'#93975a',gap:gp,ns:34,na:34});ganB(g,e(W/2+.32,4),{e:-1,sd:6065,gc:'#93975a',ns:34,na:40});}
 /* とりで：土の土手、くいのかべ、門ふたつ、やぐらふたつ */ad(baked('toriD6',()=>{const f=new THREE.Group(),r=RN(6071);for(const [a,b] of [[-W/2+.1,-W/2+2.05],[-W/2+2.95,-W/2+5.05],[-W/2+5.95,W/2-.1]]){const l=b-a;f.add(place(kisaku(+l.toFixed(2)),(a+b)/2,.12,-.18,0,1.0),place(kisaku(+l.toFixed(2)),(a+b)/2,.62,-.26,0,1.0));}
  for(const x of MON6){const c=x+.5-W/2;for(const s of [-1,1])cy(f,.09,.1,1.9,'#5e4329',c+s*.47,.95,-.2,0,0,0,7);bx(f,1.12,.12,.14,'#5a3e26',c,1.72,-.2);for(const s of [-1,1]){const d=bx(f,.42,1.3,.06,'#7a5a38',c+s*.62,.72,-.42);d.rotation.y=s*1.0;}bx(f,.86,.03,.7,'#a08a64',c,.075,.1);}
  for(let i=0;i<50;i++){const m=mesh(RK(),M(['#7c7a52','#8a8458','#6e6c48'][i%3]),-W/2+r()*W,.04,.02+r()*.12);m.scale.set(.5,.3,.4);f.add(m);}return f;}),0,0,Z3);
 for(const x of [1,6])ad(yagura6(),x+.5-W/2,0,Z3-.5);ad(kiyagura(1),.1,.05,T+1.0,0,.8);ad(kominka(1),-2.4,.05,T+.9,.2,.8);ad(kominka(0),2.6,.05,T+.8,-.2,.8);ad(hata('#2f4a72'),.1,2.8,T+.9,0,1.2);
 /* 水くみ場：板と、おけ */for(const [x,y] of MIZB6){const p=wp(x,y),s=x?1:-1;for(let k=0;k<2;k++)ad(mesh(box(k?.86:.94,.04,k?.86:.94),M(k?'#ecd48a':'#b89a50'),0,0,0,false),p.x,.03+k*.012,p.z);const o=new THREE.Group();o.add(baked('mizb6',()=>{const f=new THREE.Group();for(let i=0;i<4;i++)bx(f,.5,.04,.13,['#8a6844','#7a5a38','#96744c'][i%3],.42,.05,-.22+i*.145);for(const z of [-.24,.24])cy(f,.04,.045,.36,'#5e4329',.62,.06,z,0,0,0,6);return f;}),place(komono('oke6',[['oke',.18,-.3,0,1.5]]),0,.03,0));ad(o,p.x+s*.12,.06,p.z,s>0?0:Math.PI);}
 for(let i=0;i<34;i++){const f=i<14;ad(kigi(rr(1.0,1.6),['#6c7e52','#8a8a4e','#a0803e'][i%3]),f?rr(-W/2,W/2+4):W/2+rr(.9,6),0,f?T-rr(1,5):rr(T-1,3));}
 for(let y=3;y<H;y++)for(let x=0;x<W;x++)if(MAP[y][x]==='P'&&rnd()<.4){const p=wp(x,y);for(let k=0;k<3;k++)ad(mesh(cone(.018,.13,4),M(['#7c8a4a','#a09a58'][k%2]),0,0,0,false),p.x+rr(-.4,.4),.1,p.z+rr(-.4,.4));}
 for(const [x,z,r,k] of [[-W/2-1.5,H/2-1.4,.1,1],[-W/2-3.0,H/2+.8,.05,0],[-W/2-1.7,H/2+2.3,-.05,2]])ad(kogi9({sail:-1,k}),x,-.02,z,r,.6);
 ad(hata('#a8382e'),W/2-1.4,0,H/2+.4,0,1.2);}
