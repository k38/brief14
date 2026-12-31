# 第5章を足す。python3 chapters/ch04.py のあとに動かす
import os,sys,re
H=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.join(H,'..'))
exec(open('chapters/lib.py',encoding='utf-8').read())
C='chapters/c05/';rd=lambda n:open(C+n,encoding='utf-8').read().rstrip('\n')
exec(rd('data.py'))
for m in re.findall(r"\bR\.(\w+)=",MAPR): assert ('R.'+m+'=') not in s,m
people(PEOPLE);chart(CHART);events(EVENTS);yomi(YOMI);kn(KN);nb(NB);on(ON);por(POR,NAMES)
rep("const SP_={","const SP_={"+SP.strip()+",")
scene(rd('scenes.js'),"jin5:scJin5,mur5:scMur5,den5:scDen5,hat5:scHat5,yum5:scYum5,ara5:scAra5")
mapv(MAPR,LAB,CAM)
story(rd('story.js'));battle(rd('battle.js'),BATTLE,LOSE.strip())
chapter("つぎの章：海のむこうの冬",CH.strip())
bef("};})();\nconst placeOf=",",\n"+rd('basyo.js'))
save();print(len(s))
