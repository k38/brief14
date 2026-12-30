# brief6 の src.html から、十字軍だけの場面・台本・戦い・記録を取りのぞく（1回だけ使った。記録としてのこす）
import re,sys
s=open('src.html',encoding='utf-8').read()
L=s.split('\n');n0=len(L)
def idx(p,a=0):
    for i in range(a,len(L)):
        if L[i].startswith(p):return i
    raise SystemExit('ない: '+p)
# 台本
a=idx('/* ================= 台本');b=idx('/* 絵：野を上から見た図');L[a+1:b]=['/*STORY*/']
# 作業：第2章からあと
a=idx('/* 第2章の作業');b=idx('const DIRS=[[1,0]');mid=L[a:b];L[a:b]=['/*WORKS*/']
# 戦い：bu・midScene だけのこす
a=idx('/* ---------- 第1章 デュ');b=idx('/*BATTLE_CODE*/');bl=L[a:b]
keep=[x for x in bl if x.startswith('const bu=') or x.startswith('async function midScene')]
L[a:b]=['/* 部隊：sk=人の形, col=馬の色（あれば騎馬）, ban=旗, pila=矢の数（sling:弓、rng:とどくマス）, axe=おの（騎馬に 攻+3）, lan=槍をかかえた突撃（3マス以上走って攻めると 攻+3） */',keep[0],'/* 戦いのとちゅうで、ほかの場面を見せて、また戦いの画面へもどる */',keep[1]]
# 場面 sc*
out=[];i=0;cut=[]
top=re.compile(r'^(function|const|let|async function|/\*|WORKS\.)')
while i<len(L):
    m=re.match(r'function (sc[A-Z0-9]\w*)\(',L[i])
    if m and m[1] not in('scRet','scVoid','scTitle'):
        cut.append(m[1])
        if out and out[-1].startswith('/*') and out[-1].rstrip().endswith('*/') and '=====' not in out[-1]:out.pop()
        i+=1
        while i<len(L) and not top.match(L[i]):i+=1
        continue
    out.append(L[i]);i+=1
L=out;s='\n'.join(L)
open('src.html','w',encoding='utf-8').write(s);print(n0,len(L),len(s),cut)
print([x[:90] for x in mid if re.match(r'(const|function)',x)]);print([x[:110] for x in bl if re.match(r'(const|function|async)',x)])
