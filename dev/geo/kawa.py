"""地図の川の道すじを作る。Natural Earth 1:10m（だれでも使える地図のデータ）→ chapters/c01/rv.js の RV
python3 -I geo/kawa.py ne_10m_rivers_lake_centerlines.json ne_10m_rivers_europe.json"""
import json,sys,math
B=(-9,14,45,61);S={}
for f in sys.argv[1:]:
    for q in json.load(open(f))['features']:
        g=q['geometry'];n=q['properties'].get('name')
        if g and n:S.setdefault(n,[]).extend(g['coordinates'] if g['type']=='MultiLineString' else [g['coordinates']])
def tunagu(names,hx,start):
    """切れ切れの線を、start に近いはしから順につなぐ"""
    L=[[(p[0],p[1]) for p in l] for n in names for l in S.get(n,[]) if any(B[0]<p[0]<B[1] and B[2]-1<p[1]<B[3] for p in l)];cur=start;out=[]
    while L:
        d,i,e=min((math.dist(l[k],cur),i,k) for i,l in enumerate(L) for k in (0,-1))
        if out and d>.12:break
        l=L.pop(i);out+=l if e==0 else l[::-1];cur=out[-1]
    return out
def herasu(P,e):
    if len(P)<3:return P
    (a,b),(c,d)=P[0],P[-1];l=math.hypot(c-a,d-b) or 1e-9;m,k=max((abs((x-a)*(d-b)-(y-b)*(c-a))/l,i) for i,(x,y) in enumerate(P[1:-1],1))
    return herasu(P[:k+1],e)[:-1]+herasu(P[k:],e) if m>e else [P[0],P[-1]]
N=dict(sein=(['Seine'],(4.7,47.5)),marn=(['Marne'],(5.3,47.8)),yonn=(['Yonne'],(4.0,47.0)),aube=(['Aube'],(4.9,47.8)),eure=(['Eure'],(.9,48.5)),somm=(['Somme'],(3.4,49.9)),loir=(['Loire'],(4.0,44.8)),vien=(['Vienne'],(1.9,45.7)),vila=(['Vilaine'],(-1.0,48.1)),sche=(['Schelde'],(3.3,50.0)),
 rhin=(['Rhein','Rhin','Rhine','Waal'],(8.8,47.7)),meus=(['Maas'],(5.5,48.0)),mose=(['Mosel'],(6.9,47.9)),main=(['Main'],(11.5,50.0)),wese=(['Weser'],(9.66,51.4)),elbe=(['Elbe','Labe'],(15.7,50.5)),
 tham=(['Thames'],(-2.1,51.7)),sevr=(['Severn'],(-3.7,52.5)),tren=(['Trent'],(-2.1,53.1)),ouse=(['Great Ouse'],(-1.2,52.0)))
R={}
for k,(n,s) in N.items():
    P=tunagu(n,None,s);print(k,len(P),P[:1],P[-1:],file=sys.stderr);run=[];best=[]
    for p in P:
        if B[0]+.05<p[0]<B[1]-.05 and B[2]+.05<p[1]<B[3]-.05:run.append(p)
        else:best=max(best,run,key=len);run=[]
    best=max(best,run,key=len)
    if best:R[k]=[[round(x,2),round(y,2)] for x,y in herasu(best,.012)]
# データにない川は、町の場所をつないだ（だいたいの道すじ）
R.update(oise=[[3.63,49.9],[3.5,49.75],[3.36,49.66],[3.22,49.61],[3.0,49.57],[2.9,49.48],[2.82,49.42],[2.7,49.33],[2.47,49.26],[2.33,49.17],[2.2,49.13],[2.1,49.05],[2.07,48.99]],epte=[[1.6,49.6],[1.72,49.48],[1.76,49.38],[1.78,49.28],[1.68,49.21],[1.64,49.14],[1.56,49.08]],
 orne=[[.1,48.65],[-.1,48.72],[-.35,48.75],[-.42,48.88],[-.45,48.98],[-.36,49.18],[-.24,49.28]],vire=[[-.9,48.84],[-.95,48.96],[-1.06,49.08],[-1.0,49.2],[-1.12,49.33]],risl=[[.6,48.85],[.72,48.98],[.72,49.2],[.52,49.35],[.42,49.42]],dive=[[.1,48.82],[-.02,49.0],[-.05,49.16],[-.1,49.29]])
print('/* 川の道すじ：Natural Earth 1:10m（だれでも使える地図のデータ）から作った（geo/kawa.py）。oise・epte・orne・vire・risl・dive は、町の場所をつないだ、だいたいの道すじ。今の流れなので、9〜10世紀とは少しちがう所がある */\nconst RV={\n '+',\n '.join(k+':'+json.dumps(v,separators=(',',':')) for k,v in R.items())+'\n};\nconst RIVERS=Object.values(RV);')
