# 第8章を足す。python3 chapters/ch07.py のあとに動かす
import os,sys,re
H=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.join(H,'..'))
exec(open('chapters/lib.py',encoding='utf-8').read())
C='chapters/c08/';rd=lambda n:open(C+n,encoding='utf-8').read().rstrip('\n')
exec(rd('data.py'))
people(PEOPLE);chart(CHART);events(EVENTS);yomi(YOMI);kn(KN);nb(NB);por(POR,NAMES)
scene(rd('scenes.js'),"jin8:scJin8,hs8:scHs8,ten8:scTen8,riku8:scRiku8")
story(rd('story.js'));works(rd('work.js'));battle(rd('battle.js'),BATTLE,LOSE.strip())
chapter("つぎの章：のこった者",CH.strip())
bef("};})();\nconst placeOf=",",\n"+rd('basyo.js'))
save();print(len(s))
