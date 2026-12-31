# 第11章を足す。python3 chapters/ch10.py のあとに動かす
import os,sys,re
H=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.join(H,'..'))
exec(open('chapters/lib.py',encoding='utf-8').read())
C='chapters/c11/';rd=lambda n:open(C+n,encoding='utf-8').read().rstrip('\n')
exec(rd('data.py'))
for m in re.findall(r"\bR\.(\w+)=",MAPR): assert ('R.'+m+'=') not in globals()['s'],m
people(PEOPLE);chart(CHART);events(EVENTS);yomi(YOMI);kn(KN);ht(HT);por(POR,NAMES)
rep("const SP_={","const SP_={"+SP.strip()+",")
scene(rd('bubun.js')+'\n'+rd('scenes.js'),"ie11:scIe11,kai11:scKai11,ept11:scEpt11")
mapv(MAPR,LAB,CAM)
story(rd('story.js'));works(rd('work.js'))
chapter("つぎの章：エプト川の約束",CH.strip())
bef("};})();\nconst placeOf=",",\n"+rd('basyo.js'))
save();print(len(s))
