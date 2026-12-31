# 第9章を足す。python3 chapters/ch08.py のあとに動かす
import os,sys,re
H=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.join(H,'..'))
exec(open('chapters/lib.py',encoding='utf-8').read())
C='chapters/c09/';rd=lambda n:open(C+n,encoding='utf-8').read().rstrip('\n')
exec(rd('data.py'))
for m in re.findall(r"\bR\.(\w+)=",MAPR): assert ('R.'+m+'=') not in globals()['s'],m
people(PEOPLE);chart(CHART);events(EVENTS);yomi(YOMI);kn(KN);on(ON);ht(HT);por(POR,NAMES)
scene(rd('scenes.js'),"bay9:scBay9,nak9:scNak9,ru9:scRu9,ie9:scIe9,hat9:scHat9")
mapv(MAPR,LAB,CAM)
story(rd('story.js'));battle(rd('battle.js'),BATTLE,LOSE.strip())
chapter("つぎの章：バイユー",CH.strip())
bef("};})();\nconst placeOf=",",\n"+rd('basyo.js'))
rep("!o.gone&&o.mode!=='sleep'&&o.side!==u.side&&!(u.side==='r'&&hidE(o))","!o.gone&&!o.mih&&o.mode!=='sleep'&&o.side!==u.side&&!(u.side==='r'&&hidE(o))")
save();print(len(s))
