# 第7章を足す。python3 chapters/ch06.py のあとに動かす
import os,sys,re
H=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.join(H,'..'))
exec(open('chapters/lib.py',encoding='utf-8').read())
C='chapters/c07/';rd=lambda n:open(C+n,encoding='utf-8').read().rstrip('\n')
exec(rd('data.py'))
people(PEOPLE);chart(CHART);events(EVENTS);yomi(YOMI);kn(KN);ht(HT);por(POR,NAMES)
rep("const SP_={","const SP_={"+SP.strip()+",")
# 第2章のパリの島を、部品 sima7(大きさ) として取り出す（壁の正面は z=-11.5×大きさ）
_i=s.index("I.add(baked('siteS'");_j=s.index("I.add(place(basiF(1),.6,.55,-15.2,.12,1.0));")
SIMA="const sima7=(sc=1)=>{const I=new THREE.Group();I.scale.setScalar(sc);"+s[_i:_j].replace("\n","")+"I.add(place(basiF(1),.6,.55,-15.2,.12,1.0));}return I;};\n"
SIMA=SIMA.replace("1.0));}return I;","1.0));return I;")
scene(SIMA+rd('scenes.js'),"par7:scPar7,kyo7:scKyo7,tou7:scTou7,ue7:scUe7")
story(rd('story.js'));battle(rd('battle.js'),BATTLE,LOSE.strip())
chapter("つぎの章：パリの塔",CH.strip())
bef("};})();\nconst placeOf=",",\n"+rd('basyo.js'))
rep("async function checkEnd(){\n if(F.over)return true;","async function checkEnd(){\n if(F.over)return true;if(BD.onCheck&&BD.onCheck())render();")
save();print(len(s))
