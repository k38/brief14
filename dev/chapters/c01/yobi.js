/* 予備の隊・堀をうめる（使い方は README） */
async function doYobi(c){
 S.busy=true;F.yobi=F.turn;S.mode='busy';render();const good=!!F.hon;await talk(good?(BD.yobiT||ROUT):(BD.hayaT||ROUT));
 for(const u of U)if(u.yob&&!u.gone){u.mov=5;u.done=false;}
 if(good){for(const u of U)if(u.side==='r'&&!u.gone){u.amb=1;pop(u,'攻+3','s');}for(const e of U)if(e.side==='e'&&!e.gone){e.def=Math.max(0,e.def-2);e.shield=false;paint(e);pop(e,'身動きがとれない！','r');}}
 await wait(700);reset();S.busy=false;render();await after();
}
const umeT=u=>{if(!BD||!BD.ume||u.kind==='tower'||(BD.umeU&&!BD.umeU(u)))return null;const l=[[0,-1],[1,0],[-1,0],[0,1]].map(([a,b])=>[u.x+a,u.y+b]).filter(([x,y])=>MAP[y]&&MAP[y][x]===(BD.umeX||'X')&&(!BD.umeX||!unitAt(x,y)));if(!l.length)return null;const w=U.find(q=>q.kind==='tower');return l.sort((a,b)=>Math.abs(a[0]-(w?w.x:3))-Math.abs(b[0]-(w?w.x:3)))[0];};
async function doUme(u){const t=umeT(u);if(!t)return;S.busy=true;u.done=true;S.mode='busy';render();setTile(t[0],t[1],BD.umeC||'e');if(BD.umeF)BD.umeF(t[0],t[1]);pop(u,BD.umeP||'石でうめた','s');await wait(450);reset();S.busy=false;render();await after();}
