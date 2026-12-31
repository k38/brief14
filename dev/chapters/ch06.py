# 第6章を足す。python3 chapters/ch05.py のあとに動かす
import os,sys,re
H=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.join(H,'..'))
exec(open('chapters/lib.py',encoding='utf-8').read())
C='chapters/c06/';rd=lambda n:open(C+n,encoding='utf-8').read().rstrip('\n')
exec(rd('data.py'))
for m in re.findall(r"\bR\.(\w+)=",MAPR): assert ('R.'+m+'=') not in s,m
people(PEOPLE);chart(CHART);events(EVENTS);yomi(YOMI);kn(KN);on(ON);por(POR,NAMES)
rep("const SP_={","const SP_={"+SP.strip()+",")
scene(rd('bubun.js')+'\n'+rd('scenes.js'),"ruan:scRuan,kaw6:scKaw6,tai6:scTai6,pon6:scPon6")
mapv(MAPR,LAB,CAM)
story(rd('story.js'));works(rd('work.js'));battle(rd('battle.js'),BATTLE,LOSE.strip())
chapter("つぎの章：川をのぼる",CH.strip())
bef("};})();\nconst placeOf=",",\n"+rd('basyo.js'))
rep("'ターン '+F.turn+(BD?'/'+BD.par:'');","'ターン '+F.turn+(BD?'/'+BD.par:'');{let h=$('#hud9');if(!h){h=document.createElement('div');h.id='hud9';$('#battle').appendChild(h);}h.textContent=BD&&BD.hud?BD.hud():'';h.hidden=!(BD&&BD.hud);}")
rep("#turn{","#hud9{position:absolute;left:50%;top:calc(env(safe-area-inset-top) + 66px);transform:translateX(-50%);padding:3px 12px;border-radius:14px;background:rgba(18,30,42,.78);color:#a8dcf4;font:700 15px/1.5 sans-serif;white-space:nowrap;pointer-events:none;z-index:3}#hud9[hidden]{display:none}\n#turn{")
rep("BT.units.add(u.obj);if(u.mode==='sleep')","if(u.yy)u.obj.position.y+=u.yy;BT.units.add(u.obj);if(u.mode==='sleep')")
save();print(len(s))
