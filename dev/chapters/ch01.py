# 序章と第1章を組み立てる。chapters/base.html（brief12 から写した土台）→ src.html
# 直すときは chapters/c01/ を書きかえて、これをもう一度動かす。第2章からは ch02.py で src.html に足していく
import re,os
H=os.path.dirname(os.path.abspath(__file__));C=os.path.join(H,'c01')
s=open(os.path.join(H,'base.html'),encoding='utf-8').read()
rd=lambda n:open(os.path.join(C,n),encoding='utf-8').read().rstrip('\n')
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]);s=s.replace(a,b)
def cut(a,b,new,inc=False):
    """a で始まる所から b の手前（inc なら b もふくむ）までを new にかえる"""
    global s
    assert s.count(a)>=1,a[:80];i=s.index(a);j=s.index(b,i+1)+(len(b) if inc else 0);s=s[:i]+new+s[j:]
# --- 地図
rep("const LON0=-2,LON1=45,LAT0=23,LAT1=53,MK=2,CF=.77,","const LON0=-9,LON1=14,LAT0=45,LAT1=61,MK=4,CF=.6,");rep("CLON=20,CLAT=40;","CLON=1,CLAT=52;")
s=re.sub(r"/\* ヴァン湖[^\n]*\n",'',s);s=re.sub(r"const LAKES=\[\[\[[^\n]*","const LAKES=[[[6.15,46.2],[6.25,46.32],[6.5,46.46],[6.85,46.42],[6.9,46.38],[6.6,46.36],[6.3,46.24]]];",s)
cut("/* 山なみ：","/* かわいた土地",rd('map.js')+"\n");s=re.sub(r"/\* かわいた土地[^\n]*\n",'',s);s=re.sub(r"function SUNA[^\n]*\n",'',s)
cut("const RV={","function tube(",rd('rv.js')+"\n")
s=re.sub(r"const SUC=new THREE\.Color\('#d9bf84'\);",'',s);s=re.sub(r"  if\(h>0&&h<\.7&&lat<38\.5\)[^\n]*\n",'',s)
s=re.sub(r"const TEX=\{[^}]*\}","const TEX={nd:overlayTex('nd'),fk:overlayTex('fk'),san:overlayTex('san')}",s);rep("map:TEX.byz","map:TEX.nd")
cut(" const CP=[28.98"," const L=(t,lon,lat",rd('mapr.js')+"\n");cut(" const labels=["," const clouds=",rd('maplab.js')+"\n");cut(" const PAN={"," let cur='base'",rd('mappan.js')+"\n")
rep("openV:'med'","openV:'nd'")
s=s.replace("Math.max(50,d*1.8)","Math.max(50,d*2.2)")
s=s.replace('V3(0,78,4)','V3(0,108,4)').replace('clouds.position.set(c[0],30,c[2]+6);clouds.scale.setScalar(1.8)','clouds.position.set(c[0],44,c[2]+6);clouds.scale.setScalar(2.3)')
# --- 人
ch=re.split(r'^(KN|NB|ON|HT)\n',rd('chars.txt'),flags=re.M);D=dict(zip(ch[1::2],ch[2::2]))
def ent(k,mark):
    global s
    t=D[k].strip('\n').rstrip(',');assert s.count(mark)==1,(s.count(mark),mark);s=s.replace(mark,",\n"+t+mark)
s=re.sub(r",\s*\n\};\nfor\(const k of \['nk'","\n};\nfor(const k of ['nk'",s)
ent('KN',"\n};\nfor(const k of ['nk'");ent('NB',"};\nconst ON={");ent('ON',"};\nconst HT_={");ent('HT',"};\nconst SP_={")
rep("const AR={","const AR={yk9:{c:'#7a6a4a',h:'#5a4a3a',hl:'cap',hr:'#a8743a'},")
# --- 場面
s=re.sub(r"/\* タイトル：[^\n]*\n",'/* タイトル：朝の海を行く、北の船団 */\n',s);cut("function scTitle(","\n/* ",rd('title.js'))
cut("const SCN={","/*SCN*/","const SCN={map:buildMap,hill:scTitle,mura:scMura,iti:scIti,ie:scIe,tame:scTame,umi:scUmi,hama:scHama,kawa:scKawa};")
rep("function scVoid(){",rd('scenes.js')+"\nfunction scVoid(){")
# --- 立ち絵・記録・台本
kl=open(os.path.join(H,'kaolib.js'),encoding='utf-8').read().rstrip('\n')
cut("const POR={","const NAMES={",kl+"\n"+rd('por.js')+"\n");s=re.sub(r"const NAMES=\{[^\n]*",lambda m:rd('names.js'),s)
cut("const PEOPLE={","/* 関係図。",rd('people.js')+"\n");cut("const CHART=[","const EVENTS=[",rd('chart.js')+"\n")
i=s.index("const EVENTS=[");j=s.index("\n];",i)+3;s=s[:i]+rd('events.js')+s[j:]
rep("/*YOMI*/'"," 農民:のうみん 毛皮:けがわ 海ぞく:かいぞく 船団:せんだん 炉:ろ 潮:しお 銀:ぎん 銀貨:ぎんか 年代記:ねんだいき 修道院:しゅうどういん 飢える:うえる 荒らし:あらし 荒らされ:あらされ 分け前:わけまえ 盾:たて 船大工:ふなだいく 帝国:ていこく 皇帝:こうてい 商売:しょうばい 市場:いちば 砂丘:さきゅう/*YOMI*/'")
rep("/*STORY*/",rd('story.js'));rep("/*WORKS*/",rd('work.js'))
cut("WORKS.totsugeki=","/* 絵：夜の村",'') if "/* 絵：夜の村" in s else cut("WORKS.totsugeki=","/* 作業：川も",'')
rep("/*BATTLE_CODE*/",rd('battle.js')+"\n"+rd('yobi.js')+"\n/*BATTLE_CODE*/")
cut("const CH=[","function goalCard(",rd('chap.js')+"\n")
# --- 地名の地図
cut("const PL=(()=>","const placeOf=",rd('basyo.js')+"\n")
cut("const PREF=[","let pmN=","""const PREF=[['ロンドン',-.1,51.51],['ルーアン',1.1,49.44],['パリ',2.35,48.86],['ヘゼビュー',9.57,54.49],['ナント',-1.55,47.22],['ドーレスタット',5.34,51.97]],
 PREG=[['フランク',3.4,48.3],['ブルターニュ',-3.0,48.15],['イングランド',-1.4,52.5],['アキテーヌ',.4,45.8],['デンマーク',9.2,56.1],['ノルウェー',7.6,59.3],['北の海',3.6,56.4,'sea'],['イギリス海峡',-1.0,50.15,'sea']];
""")
s=re.sub(r"const PGO=\{[^\n]*","const PGO={'ヘゼビュー':[54.4911,9.5653],'ブアン':[46.9739,-1.9983]};",s)
# --- 題と説明
s=re.sub(r'<meta name="claude:search"[^\n]*','<meta name="claude:search" content="ヴァイキングの南下から、ロロがノルマンディーを得て、そこに住むようになるまでをたどる、シミュレーションゲーム。中学1年生向けの学習ゲーム。">',s)
s=re.sub(r"   IDEA: ローポリ3D[^\n]*","   IDEA: ローポリ3Dのジオラマ。底のあさい長い船、北の海、丸い盾",s);s=re.sub(r"   COLOUR and TYPE:[^\n]*","   COLOUR and TYPE: 海の青灰、帆の赤、こはくの金。Shippori Mincho B1（見出し・名札）+ Zen Maru Gothic（本文）",s)
s=re.sub(r'(white-space:nowrap">)ボエモン</h1>(<p class="ch"[^>]*>)[^<]*',r'\1ロロ<span style="font-size:.42em;letter-spacing:.08em;margin-left:.5em;opacity:.9">Rollo</span></h1>\2北から来た人びとの物語',s)
s=re.sub(r'<p class="ss">試作版[^<]*</p>','<p class="ss">試作版　ヴァイキングの南下と、ノルマンディーの始まりを、フランクの年代記などをもとにえがく物語です</p>',s)
open(os.path.join(H,'..','src.html'),'w',encoding='utf-8').write(s);print(len(s))
