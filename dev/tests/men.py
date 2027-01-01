"""質感の点検：とった写真から「のっぺりした面」（1色の大きな面）を見つける。また、水の面があるのに、きわの処理がない場面を、ソースからさがす。
使い方（dev で、先に tests/utusu.py で写真をとる）:
  python3 tests/men.py                # /tmp/v_*.png を全部。大きい順に出し、上位24枚を /tmp/men.jpg にならべる（赤わく）
  python3 tests/men.py 場面,変化 …
見方：空（画面の上のはしにふれる面）と、画面の2%より小さい面は出さない。出た所は、自分の目で見て、木目・石・うね・草などを足すか、そのままでよいか決める。0にするのが目的ではない
"""
import sys,glob,re,os
import numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage as nd
A=sys.argv[1:];F=[f"/tmp/v_{a.replace(',','_')}.png" for a in A] or sorted(glob.glob('/tmp/v_*.png'))
L=[]
for f in F:
  m=Image.open(f).convert('RGB');W,H=m.size;m=m.crop((0,0,W,int(H*.765)));s=m.resize((m.width//3,m.height//3),Image.BOX);a=np.asarray(s).astype(float)
  d=np.zeros(a.shape[:2]);
  for ax in (0,1):
    g=np.abs(np.diff(a,axis=ax)).max(2);p=[(0,0),(0,0)];p[ax]=(0,1);d=np.maximum(d,np.pad(g,p))
  lb,n=nd.label(d<1.6);
  if not n:continue
  ar=nd.sum(np.ones_like(lb),lb,range(1,n+1))/lb.size;ob=nd.find_objects(lb)
  for i in np.argsort(-ar)[:6]:
    y,x=ob[i]
    if ar[i]<.02 or y.start<=1:continue
    c=a[lb==i+1].mean(0);L.append((ar[i],os.path.basename(f)[2:-4],[x.start*3,y.start*3,x.stop*3,y.stop*3],'#%02x%02x%02x'%tuple(int(v) for v in c),f))
L.sort(key=lambda t:-t[0])
for a,k,b,c,_ in L[:60]:print('%4.1f%%'%(a*100),k,c,b)
S=Image.new('RGB',(6*300,4*370))
K=[];
for t in L:
  if t[4] not in K:K.append(t[4])
for i,f in enumerate(K[:24]):
  m=Image.open(f).convert('RGB');D=ImageDraw.Draw(m)
  for t in L:
    if t[4]==f:D.rectangle(t[2],outline='red',width=6)
  m=m.crop((0,0,m.width,int(m.height*.765)));S.paste(m.resize((300,int(300*m.height/m.width))),(i%6*300,i//6*370))
S.save('/tmp/men.jpg')
if not A:
  print('== 水があるのに、きわの部品（kisi・sunaG・umiW・ganB・岸壁）がない所')
  for p in sorted(glob.glob('chapters/c*/scenes.js')):
    for fn in re.split(r'\nfunction ',open(p).read())[1:]:
      w=len(re.findall(r'mizuK\(',fn));e=len(re.findall(r'kisi\(|umiW\(|ganB\(|isiFc\(',fn))
      if w>e and not re.search(r'kogi9\(\{[^}]*cr:1',fn):print('  ',p,fn.split('(')[0],'水',w,'きわ',e)
