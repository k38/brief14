# 左上の地名：地図の場所（PL）がぬけている地名を調べる。python3 places.py
import re,os
s=open(os.path.join(os.path.dirname(__file__),'..','src.html'),encoding='utf-8').read();PL=s[s.index('const PL='):s.index('const placeOf=')]
ks=set(k.split('|')[-1] for k in re.findall(r"'([^']+)':(?:\[|yk)",PL));out=set()
for m in re.finditer(r"bg:'([^']+)'[^{}]*?tag:\['([^']*)','([^']*)'\]",s):
    if not m.group(1).startswith('map') and m.group(3) not in ks: out.add((m.group(1),m.group(3)))
print(sorted(out) or '[]')
