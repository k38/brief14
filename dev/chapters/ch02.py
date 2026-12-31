# 第2章を足す。python3 chapters/ch01.py のあとに動かす（src.html に足す。ch01.py からやり直せば、何回でも作り直せる）
import os,sys
H=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.join(H,'..'))
exec(open('chapters/lib.py',encoding='utf-8').read())
C='chapters/c02/';rd=lambda n:open(C+n,encoding='utf-8').read().rstrip('\n')
exec(rd('data.py'))
people(PEOPLE);chart(CHART);events(EVENTS);yomi(YOMI);kn(KN);nb(NB);on(ON);ht(HT);por(POR,NAMES)
rep("const SP_={p1:{},","const SP_={"+SP.strip()+",p1:{},")
# 9世紀のフランクの兵（丸い盾）の遠くの大ぜい。第1章のフランドルの兵も、これにする
rep("const GUNC={","const GUNC={fk:[['#8d949c','#9aa0a6','#8a7a5a'],['#4a5f8a','#6a6a80','#3f6a72','#7a4a3a'],'#a8a294','round'],")
rep("[-6.0,-8.4,-1.2,1]],'f',.95)","[-6.0,-8.4,-1.2,1]],'fk',.95)")
scene(rd('bubun.js')+'\n'+rd('scenes.js'),"kud:scKud,rou:scRou,den:scDen,kis:scKis,par:scPar")
mapv(MAPR,LAB,CAM)
story(rd('story.js'));works(rd('work.js'));battle(rd('battle.js'),BATTLE,LOSE.strip())
chapter("つぎの章：二つの岸",CH.strip())
# 戦いのカメラを、戦いごとに変えられるようにする（cam9）
rep("cam:H<=10?[0,0,.6,0,16,12]","cam:def.cam9?def.cam9:H<=10?[0,0,.6,0,16,12]")
# 地名の地図
bef("};})();\nconst placeOf=",",\n"+rd('basyo.js'))
# 作業「銀をはかる」のボタン
bef(".wk .wkgo{",".gn{padding:4px 4px 6px;background:#3a2a1c;border:2px solid #8a7448;border-radius:10px;color:#f4ead4;font:inherit;font-size:13px;line-height:1.35;text-align:center}.gn svg{width:44px;height:30px;display:block;margin:0 auto}.gn b{color:#ffd25a}.gn.on{background:#6a5220;border-color:#ffd25a}")
save();print(len(s))
