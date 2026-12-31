# 第3章を足す。python3 chapters/ch02.py のあとに動かす
import os,sys
H=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.join(H,'..'))
exec(open('chapters/lib.py',encoding='utf-8').read())
C='chapters/c03/';rd=lambda n:open(C+n,encoding='utf-8').read().rstrip('\n')
exec(rd('data.py'))
import re
# 地図の名前が、前の章と重なっていないか（重なると、前の章の地図が変わってしまう）
for m in re.findall(r"\bR\.(\w+)=",MAPR): assert ('R.'+m+'=') not in s,m
people(PEOPLE);chart(CHART);events(EVENTS);yomi(YOMI);kn(KN);nb(NB);on(ON);ht(HT);por(POR,NAMES)
scene(rd('scenes.js'),"sim:scSim,nog:scNog,hmb:scHmb")
mapv(MAPR,LAB,CAM)
story(rd('story.js'));battle(rd('battle.js'),BATTLE,LOSE.strip())
chapter("つぎの章：川の島の冬",CH.strip())
# どろの岸：そこにいる敵は、守りが3さがる
rep("const bd=(a.amb?3:0)","const bd=(BD&&BD.doro&&d.side==='e'&&MAP[dp.y][dp.x]===BD.doro?3:0)+(a.amb?3:0)")
bef("};})();\nconst placeOf=",",\n"+rd('basyo.js'))
save();print(len(s))
