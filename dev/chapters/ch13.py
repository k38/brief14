# 第13章を足す。python3 chapters/ch12.py のあとに動かす
import os,sys,re
H=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.join(H,'..'))
exec(open('chapters/lib.py',encoding='utf-8').read())
C='chapters/c13/';rd=lambda n:open(C+n,encoding='utf-8').read().rstrip('\n')
exec(rd('data.py'))
for m in re.findall(r"\bR\.(\w+)=",MAPR): assert ('R.'+m+'=') not in globals()['s'],m
people(PEOPLE);chart(CHART);events(EVENTS);yomi(YOMI);kn(KN);por(POR,NAMES)
scene(rd('scenes.js'),"ie13:scIe13,mu13:scMu13,uu13:scUu13,ha13:scHa13")
mapv(MAPR,LAB,CAM)
story(rd('story.js'));battle(rd('battle.js'),BATTLE,LOSE.strip())
chapter("つぎの章：破られた平和",CH.strip())
bef("};})();\nconst placeOf=",",\n"+rd('basyo.js'))
rep(" if(e.mode==='sleep')return;\n if(e.mode==='snipe')"," if(e.sus)e.mode=bestAtk(e,reach(e))?'atk':'goal';\n if(e.mode==='sleep')return;\n if(e.mode==='snipe')")
save();print(len(s))
