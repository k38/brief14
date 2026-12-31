# 第12章を足す。python3 chapters/ch11.py のあとに動かす
import os,sys,re
H=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.join(H,'..'))
exec(open('chapters/lib.py',encoding='utf-8').read())
C='chapters/c12/';rd=lambda n:open(C+n,encoding='utf-8').read().rstrip('\n')
exec(rd('data.py'))
for m in re.findall(r"\bR\.(\w+)=",MAPR): assert ('R.'+m+'=') not in globals()['s'],m
people(PEOPLE);chart(CHART);events(EVENTS);yomi(YOMI);kn(KN);ht(HT);por(POR,NAMES)
rep("const SP_={","const SP_={"+SP.strip()+",")
scene(rd('scenes.js'),"sen12:scSen12,no12:scNo12,mih12:scMih12,fus12:scFus12,mon12:scMon12")
mapv(MAPR,LAB,CAM)
story(rd('story.js'));works(rd('work.js'));battle(rd('battle.js'),BATTLE,LOSE.strip())
chapter("つぎの章：川を守る",CH.strip())
bef("};})();\nconst placeOf=",",\n"+rd('basyo.js'))
rep("if(u.akari)akari10(u);","if(u.akari)akari10(u);if(u.fune)fune12(u);")
save();print(len(s))
