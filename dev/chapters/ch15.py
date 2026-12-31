# 終章を足す（戦いのない章、番号は15）。python3 chapters/ch14.py のあとに動かす。これで全部
import os,sys,re
H=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.join(H,'..'))
exec(open('chapters/lib.py',encoding='utf-8').read())
C='chapters/c15/';rd=lambda n:open(C+n,encoding='utf-8').read().rstrip('\n')
exec(rd('data.py'))
for m in re.findall(r"\bR\.(\w+)=",MAPR): assert ('R.'+m+'=') not in globals()['s'],m
people(PEOPLE);chart(CHART);events(EVENTS);yomi(YOMI);kn(KN);ht(HT);por(POR,NAMES)
rep("const SP_={","const SP_={"+SP.strip()+",")
scene(rd('scenes.js'),"owa15:scOwa15,hak15:scHak15,dud15:scDud15,sag15:scSag15,umi15:scUmi15")
mapv(MAPR,LAB,CAM)
story(rd('story.js'))
chapter("つぎの章：のこったもの",CH.strip())
bef("};})();\nconst placeOf=",",\n"+rd('basyo.js'))
save();print(len(s))
