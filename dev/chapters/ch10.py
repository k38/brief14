# 第10章を足す。python3 chapters/ch09.py のあとに動かす
import os,sys,re
H=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.join(H,'..'))
exec(open('chapters/lib.py',encoding='utf-8').read())
C='chapters/c10/';rd=lambda n:open(C+n,encoding='utf-8').read().rstrip('\n')
exec(rd('data.py'))
for m in re.findall(r"\bR\.(\w+)=",MAPR): assert ('R.'+m+'=') not in globals()['s'],m
people(PEOPLE);chart(CHART);events(EVENTS);yomi(YOMI);kn(KN);nb(NB);por(POR,NAMES)
rep("const SP_={","const SP_={"+SP.strip()+",")
scene(rd('scenes.js'),"sya10:scSya10,oka10:scOka10,kaw10:scKaw10,pal10:scPal10")
mapv(MAPR,LAB,CAM)
story(rd('story.js'));battle(rd('battle.js'),BATTLE,LOSE.strip())
chapter("つぎの章：シャルトルの夜",CH.strip())
bef("};})();\nconst placeOf=",",\n"+rd('basyo.js'))
# どの戦いでも使える行動ボタン：BATTLES に act9:{L:u=>名前,can:u=>使えるか,go:async u=>…}
rep("${BD.ume&&umeT(u)?","${BD.act9&&BD.act9.can(u)?'<button data-a=\"act9\" class=\"go2\">'+BD.act9.L(u)+'</button>':''}${BD.ume&&umeT(u)?")
rep(" else if(a==='ume'){await doUme(u);return;}"," else if(a==='ume'){await doUme(u);return;}\n else if(a==='act9'){await BD.act9.go(u);return;}")
rep("if(u.yy)u.obj.position.y+=u.yy;","if(u.yy)u.obj.position.y+=u.yy;if(u.akari)akari10(u);")
save();print(len(s))
