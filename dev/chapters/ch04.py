# 第4章を足す。python3 chapters/ch03.py のあとに動かす
import os,sys,re
H=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.join(H,'..'))
exec(open('chapters/lib.py',encoding='utf-8').read())
C='chapters/c04/';rd=lambda n:open(C+n,encoding='utf-8').read().rstrip('\n')
exec(rd('data.py'))
for m in re.findall(r"\bR\.(\w+)=",MAPR): assert ('R.'+m+'=') not in s,m
# 長い家の中（第1章の scIe の家の部分）を、ほかの場面でも使えるようにする
a=s.index(" {const f0=mesh(new THREE.PlaneGeometry(26,20)");b=s.index(" {const q=P.base;put(q,'ulf0'")
IE="/* 長い家の中：床・壁・柱・炉（第1章の場面 ie と同じ物） */\nfunction ieNaka(H,kh,o={}){\n"+s[a:b].rstrip('\n').replace("H.add(baked('nabe9',","if(!o.nabe0)H.add(baked('nabe9',").replace("[-2.7,.3]]","[-2.7,o.nabe0?.6:.3]]")+"\n}\n"
people(PEOPLE);chart(CHART);events(EVENTS);yomi(YOMI);kn(KN);nb(NB);por(POR,NAMES)
scene(IE+rd('scenes.js'),"oka4:scOka4,yak4:scYak4,tor4:scTor4,ham4:scHam4")
mapv(MAPR,LAB,CAM)
story(rd('story.js'));battle(rd('battle.js'),BATTLE,LOSE.strip())
chapter("つぎの章：追われた兄弟",CH.strip())
bef("};})();\nconst placeOf=",",\n"+rd('basyo.js'))
save();print(len(s))
