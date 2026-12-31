# baked('名前',…) の重なりさがし。同じ名前で中身がちがうと、先に作ったほうの形に入れかわる（銀の台が、船の台になった）
# 使い方: python3 tests/namae.py   （何も出なければ合格）
import re
s=open('src.html').read();D={}
for m in re.finditer(r"baked\('([^']+)'(\s*[,+])",s):
    i=m.end();d=1;j=i;q=None
    while j<len(s) and d:
        c=s[j]
        if q:
            if c=='\\':j+=1
            elif c==q:q=None
        elif c in "'\"`":q=c
        elif c in '([{':d+=1
        elif c in ')]}':d-=1
        j+=1
    D.setdefault(m.group(1)+('+' if '+' in m.group(2) else ''),[]).append((s.count('\n',0,m.start())+1,s[i:j]))
K=list(D)
for k,v in D.items():
    if len({b for _,b in v})>1:print('同じ名前',k,[l for l,_ in v])
    if k.endswith('+'):
        for o in K:
            if o!=k and not o.endswith('+') and re.fullmatch(re.escape(k[:-1])+r'\d+',o):print('番号つきと重なるかも',k,D[k][0][0],'/',o,D[o][0][0])
