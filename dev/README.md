# ロロ ―北から来た人びとの物語― 開発用ファイル

土台は「ノルマン・コンクエスト」（k38/brief12、12/30 の main `783dd1c`）。場面・台本・戦い・記録は新しく作り、しくみと部品だけを写した。顔の部品 `kaolib.js` はカール大帝（k38/brief13）から。**brief12・brief13 には手を入れない。**

## このゲームでの作り方
- **`src.html` は、じかに書きかえない。** `chapters/c01/` を直して `python3 chapters/ch01.py && python3 build.py && node --check /tmp/g.js`。新しい章は `chapters/ch07.py`・`c07/` を足す（道具は `chapters/lib.py`、手本は `ch06.py`）。
- 公開：`tools/ship.sh "題"`（brief14 に push される。記録の写真 `kiroku/` も作り直す）。保存の名前は `rollo_v1`。
- 曲：物語 `bgm/shield.mp3`（Shadow of the Shield Wall）、戦い `bgm/gale.mp3`（Iron Against the Gale）。勝ち・負け・「政敵」はシリーズ共通。
- 章の案と事実メモは、プロジェクトの資料「試作22_ロロ」。
- 場面：`mura`(base/sakana/tabi/kae) `iti`(base/gin) `ie`(base/haha/kae) `tame`（作業 fune9） `umi`(base/yoru/kara) `hama`(fla/bou) `kawa`(base/nor/kemu)。地図：nd/vik/heze/frank/miti/sein/aki/tugi。
- 部品：`nagaya(k)` 北の長い家、`kogi9({k,sail,cr,ryu,tate,aki,nuku})` 人の乗る船（`cr` こぐ人、`aki` 空いた席、動きは `kogu9`）、`ryusen` 遠くの船、`kaiM` かい、`hosizao` 干し魚、`amiM` あみ、`itidai` 市の台、`miharu` 見はり台、`nagaro` 長い炉、`sunaG`・`umiW` 砂浜と海。立ち絵の服は `kitaF`（北の人）`onnaF`（女の人のブローチ）。
- 丸い盾に `s2` だけ書くと十字のもようになる。北の人の盾には `sp:'h'` をつける。
- 第1章の戦い：`esc:4`。水くみの仲間 `ref`（移2）を4部隊、`u` へ。4ターンめに右の船が出て、右の `u` が砂 `s` になる（`turnSN`）。同じターンに守りの隊長。自動：`bot.py 1 attack` で4ターン・評価S、`end` は敗北。
- **組み立ては `python3 chapters/ch01.py && python3 chapters/ch02.py && python3 chapters/ch03.py && python3 chapters/ch04.py && python3 chapters/ch05.py && python3 chapters/ch06.py && python3 build.py && node --check /tmp/g.js`**（章がふえたら続けて順に）。
- 第2章（`ch02.py`・`c02/`）：場面 `kud`(base 841年の川/kisi 両岸の軍/kae 銀をつんで帰る) `rou`(base 焼けたルーアン/toku 買いもどし) `den`（サン・ドニの教会の中） `kis`（戦いのあとの岸） `par`(base 島の町/naka 人のいない町/jin 病の陣/yoru ウルフの天幕/gin 銀の山と作業)。地図 rou2/par2/kae2。`bubun.js` は、ほかのゲームから写した部品（`basiF` 教会、`yakeie`・`yakeA`・`yakeK` 焼けあと、`watasi` わたし舟）。
- 第2章の部品：`teboK(key,x,s,色)` 川の土手（奥へのびる岸）、`ginY(0|1)` 銀の山、`tenbinM` てんびん、`nemuru(q,人,x,z,r)` 毛皮をかけてあおむけにねる人（頭は +z）。`kogi9({tomo:0})`＝ともの、うずまきなし。`gun(…,'fk')`＝9世紀のフランクの兵（丸い盾）。**`gun` の `'f'` はたこ形の盾なので、このゲームでは使わない。**
- 人：大人のトーケ `tokh`（戦い `tokk2`、すわる `toks:sit`、立ち絵 `toke2`・`toke2s`）、年をとったウルフ `uloh`（`ulo`、`ulf2`・`ulf2n`）、エギル `egih`（少年）`egih2`（大人、`egk`、`egi`・`egi2`・`egi2s`）、レギンヘリ `regh`/`regk`、王シャルル `sya`、修道士 `gr`・`p9`。
- 作業 `hakari`：てんびんで銀をはかる（3回、答えは1つとはかぎらない）。
- 第2章の戦い `kisib`：`kill:['ta']`。左の2列は川、`n`＝わたし場。`funeKS` が3ターンめから手前・奥と、かわるがわる舟を出し、わたし場に味方がいると引き返す。5ターンめに隊長たちが前へ出る。`cam9:[見る x,y,z,角度,高さ,距離]` で、戦いごとにカメラを変えられる。自動：`bot.py 2 fusagu`（ふさぐ）と `attack` は勝ち、`end` は敗北。
- 第3章（`ch03.py`・`c03/`）：場面 `sim`（オワセル島。fuyu 冬/haru 麦まき/kaki 王の軍/ato かこみのあと/nise べつの北の船団/ue うえ/hana 話し合い/saru 去る） `nog`（人のにげた村） `hmb`（862年、子どもに話すトーケ）。地図 owa1/ver3/owa3/wel3（矢印の色は `blu3`・`kin3` の材質をわたす。文字の色ではだめ）。`cams` には、かならず `base` を入れる。
- 第3章の部品：`koya9(k,雪)` 冬ごしの草屋根の小屋、`kuiS(本数,雪)` くいのさく、`hatak(0 芽|1 ふまれた)` 小さな畑。人：50代のトーケ `tokh3`（`tok3k`・`tok3s:sit`・`toke3`・`toke3s`）、エギル `egih3`（`egk3`・`egi3`）、リヴ `livh`、オッタル `otah`、ヴェーラント `welh`（手下 `wek1`・`wek2`）、子どものロロ `rokh`・`roko`、王 `charl2`。
- 第3章の戦い `simab`：`holdT:7`、`B`＝船つき場。`PLAN3` が、舟のつくターンと場所。1ターン前に `machi3` が黄色い輪と舟を出す。`doro:'d'`＝どろの岸の敵は守り−3（`calc0`）。自動：`bot.py 3 mamoru`（2部隊を船つき場の前に残す）で勝ち、`attack`（だれも残さない）と `end` は敗北。
- 第4章（`ch04.py`・`c04/`。ここからロロが主人公）：場面 `oka4`（海を見る丘と船形の石） `yak4`（やかたの中。base 父/waka 若者/kara 父のいない席/ou 王の広間/tuka 使い） `tor4`（朝のとりでと林の道） `ham4`(base 浜/oki 海の上/ska スカンザ/yume 夜)。地図 skan4/igi4（東は14度、北は61度までしか形がない。カメラのはしに注意）。
- 第4章の部品：`ieNaka(H,kh,{nabe0:1})` 長い家の中（第1章の `scIe` から `ch04.py` が取り出す。nabe0＝なべなし）、`takaza()` 長の高い席（すわる人は `:sit` を y .42、z を席の +.17 に）、`funeisi()` 船形の石。人：ロロ `rolh`（よろい `rolh2`、戦い `rolk`、すわる `rols:sit`、大きさ 1.64、立ち絵 `rolo`・`rolos`）、グリム `grih`・`grih2`・`grik`、エイナル `einh`、若者 `wah1〜3`（槍 `wak1〜3`）、王の兵 `ouk1〜3`・`oukt`。
- 第4章の戦い `rin4`：1〜2ターンめは、にげるおとり（`ogi`）を追う。3ターンめに待ちぶせ、`F.cart=3` で目標が変わる（`escW:1`、`esc:4`、`goal` も書きかえる）。自動：`bot.py 4 nigasu` で評価A、`end` は敗北。
- 第5章（`ch05.py`・`c05/`）：場面 `jin5`（浜の陣。base 秋/asa 初雪と丘の村人/ato 戦いのあと/iti 売り買い/haru 春） `mur5`（イングランドの村） `den5`（王アルステムの広間） `hat5`（牛とすき） `yum5`（山の泉と鳥の夢。`tori5`・`hane5`＝左だけ赤いつばさ） `ara5`（あらしの海）。地図 eng5/fr5。`mure` と `k.p` は高さを持たないので、丘の上の人は `soldier` を `place(m,x,oY(x,z),z)` で置く。
- 人：エドリック `edrh`（戦い `edrk`）、となり村の長 `edr2h`（`edrk2`）、村人 `muh1〜3`・`muwh`・`en1〜3`、アルステム `alsh:sit`、オーラヴ `olah`、とらわれの老人 `p8`。
- 第5章の戦い `jinb5`：`kill:['ta','tb']`。二人の長は4・5ターンめに前へ出る。`ume` で「さくを立てる」（木は `SAKN5`＝7回分。限りがないと、ふさぎ続けて終わらない）。10ターンめから、村人は食べ物の置き場 `B` をめざす。自動：`bot.py 5 osa`（さくを立ててから、長をねらう）で8ターン・評価A、`end` は敗北、`maze`（長をねらわない）は長引いて不合格。
- 第6章（`ch06.py`・`c06/`）：場面 `ruan`（ルーアン。base 876年の荒れた町/yane 棟木を上げる作業/iti 九年後の市） `kaw6`（885年の大軍の船） `tai6`（川をはさんだ話し合い） `pon6`（ポントワーズ。base 川ごしに見る/ato 門の前/moe 焼かれる）。地図 rua6/oas6/par6。`bubun.js` は brief12 から写した `kisaku`・`kiyagura`・`miyagura`。
- 第6章の部品：`hone6()` 組み立てとちゅうの家、`taru6()` たるき、`kuzuK(種,長さ)` くずれた城壁、`yagura6()` 屋根のない弓兵のやぐら。人：大司教 `fr6`、ベルタ `berh`、シグフレド `sigh`、ハスティング `hash`、アルトラン `alth`（戦い `altk`）、水くみの兵 `mzk1`・`mzk2`。
- 作業 `mati6`：問い3つ（どうする・約束・船のつなぎ場）と、棟木を引き上げるゲージ3回（`SC.ruan.api.go(i,ok)`）。
- 第6章の戦い `ponb6`：`F.mizu`（とりでの水、はじめ `MIZN6`＝5）がターンごとに1へり、水くみの兵（`mizE`。`goal` は、あいている近い水くみ場を返す）が `s` に着くと1ふえる（`onGoal`）。0で勝ち、15ターンめで負け。画面の上の表示は `hud:()=>文字`（どの戦いでも使える）。部隊に `yy` を書くと、その高さに立つ。自動：`bot.py 6 mizu`（4つの水くみ場に立つ）で6ターン・評価A、`attack`・`end` は敗北。

---
（ここから下は、brief12 と、その前の brief6 から引きついだ説明。場面と章の話は、このゲームにはない）

# ウィリアムとノルマン・コンクエスト 開発用ファイル

土台は「ボエモンと第一回十字軍」（k38/brief6、12/29 の main）。十字軍の場面・台本・戦い・記録は取りのぞき、しくみと部品だけを移した（`chapters/strip.py`）。

## このゲームでの作り方
- **`src.html` は、じかに書きかえない。** 章ごとのファイル `chapters/c01/`・`c02/` を直して、`python3 chapters/ch01.py && python3 chapters/ch02.py && python3 chapters/ch03.py && python3 chapters/ch04.py && python3 chapters/ch05.py && python3 chapters/ch06.py && python3 chapters/ch07.py && python3 chapters/ch08.py`（章がふえたら、続けて順に）→ `python3 build.py` → `node --check /tmp/g.js`。`chapters/base.html` から毎回作り直す。
- ビルドは ch01〜ch16 の順（ch16＝終章。これで全部）。人の id は、前の章と重ならないか確かめる（マティルダは matil）
- 公開：`tools/ship.sh "題"`（そのゲームのリポジトリに push される）。保存の名前は `rollo_v1`。
- 地図：経度 -9〜14・緯度 45〜61（`geo/ext2.js`）。1度 `MK=4`、東西のちぢみ `CF=.6`。変化は kita/vik/nd/mid/val/nige/poi/ved/bri/kuni。
- 旗：`wi` ウィリアム（青に金の十字）、`fr` フランス王、`gu` ギー。
- 場面：`vik`(base/roro/koro) `fale`(base/kado/kodo/oka) `yk`(tabi/sira/mamo/poi) `neya`(osb/nuke/val) `yoru`(作業) `noka` `mitu` `kake`(base/kata/ryes) `val`(base/tes/orne/haka) `bri`(base/naka) `kyu`。
- 新しい部品：`ryusen` 竜の頭の長い船、`isiyak` 石の館、`kisaku` 木のさく、`falaise` 岩の上の館、`neDai` 寝台、`seibako` 聖遺物の箱。
- 第1章の戦い：3ターンめにテソンの3部隊が味方に、4ターンめに王アンリが馬から落ちる（`noriU` で駒を作り直す）、6ターンめにまた乗る、5ターンめにルヌフが去る、7ターンめにネールが前へ、9ターンめから1つおきに敵の騎士が来る。攻めると5ターン・評価B、何もしないと敗北。
- 第2章の場面：`hiro`(burg/sirase/orl) `rans` `dom`(base/tori/tukai/kara/kou) `aln`(yoru/kawa/ato) `eu`。部品：`yukiM` 雪のまだら、`domIwa` 岩の上の城、`kibasi` 木の橋、`hasiTori` 橋のとりで、`kawaH` 皮。旗 `an` アンジュー伯。
- 第2章の戦い：2部隊が `I`（とりでの中）に入れば終わり（`capt`・`captN`）。さく `X` は `ume` で引きたおす（`umeF:sakuF` でたおれる動き）。塔の弓兵は `snipe`。6ターンめから助けの騎士。攻めると7ターン・評価A、何もしないと敗北。
- **子ども（km さん 12/29）**：大人をちぢめない。`HT` に `ko:1`（2〜3歳、約3.2頭身）`2`（7歳ごろ、約4）`3`（12歳ごろ、約4.8）を書くと、`kodomo` の体になる（頭が大きく、手足が短く、肩がせまい）。立ち絵は `koF`（せまい肩）と `hoho`（ほお）、目は大きく低く。
- **城壁（km さん 12/29）**：れんがの赤い帯は入れない（ローマ末期やビザンツの積み方）。`ishiM` は荒い石の段と、ななめの「矢はず積み」。`jouB`・`touB`・`monB2` と、`f` のつくもの全部に効く。
- **火の光（km さん 12/29）**：光は、火がいちばん強くもえる所（根もとの少し上）に置き、動かさない。ゆらぎは明るさの強弱だけ。`fire`・`fireK`（ゆらぎ）・`fireL`（近くの `glowL` を火の所へ移す。`KIT` の中で自動）。場面では、火のそばに `glowL` を1つ置けばよい。直す所は `chapters/base.html`。
- 第3章の場面：`uma` `arq`(base/kou) `njin`(base/siru/ki/ou/fal) `sio`(mori 作業/sio/oka/ato) `can`、`hiro:yuru`（c02 の中）。部品：`ookiM` 大きな木、`numaT` 沼地。カメラの `cams` は [見る所 x,y,z, 左右の角度, 高さ, 距離]。
- 第3章の戦い：潮。`SIOT(ターン)` が浅瀬の列を決め、`sioF` が `setTile` で変える（3ターンめに消え、9ターンめにもどる。水の中の敵は去り、味方は -6 で岸へ）。`siroK` ＝川のこちら側。勝ちは `kill:{every:()=>…}`（こちら側に敵がいない）。攻めると6ターン・評価B、何もしないと敗北。
- 第4章の場面：`umi4`(base/kaeru) `pon`(base/eu) `suna`(base/ryu 作業/tasuke) `din`(base/kagi/yoroi) `bay`、`hiro:utage`（c02 の中）。部品：`iwasima` 岩山の修道院、`higata` 干潟、`ryusaM` 流砂、`dinanS` 盛り土の木の城、`kiyagura`・`miyagura` 木の塔（c02。ドンフロンも木の城）。`KN` の `yo:1`＝両手を横へのばす。
- 第5章の場面：`kari` 冬の森、`hiro:kaigi`・`hiro:hatam`（c02 の中）、`sui` ほうき星、`zo`(base/fune 作業/dekita/mora) `hama5`(base/ame/gyo/kaze) `umi5`(yoru・naka 作業/hitori/kita)。部品：`fune5` よろい張りの船（`funeB` 0 竜骨〜8 帆柱）、`awa5` 船のまわりの波、`kazami` 風見。
- **物語のカメラ**：`sLine(l)`→`sCam(寄り,右,上,角度,秒)`（base.html の `nextLine` の前）。話す人の側へ少し寄る。ナレーションはゆっくり。台本に `cam:[…]` で1行だけ指定。作業は `wkAsk`・`wkOk`・`wkGauge` の中。地図・戦い・動きをへらす設定では動かない。寄るほど、人が会話の枠にかくれないように見る所を下げる。
- `yukaI`（石の床）は石を1枚ずつ＋`isiTex` の絵を重ねる。`seibako(0)` は台なしの聖遺物箱。`msm` はモン・サン・ミシェル（11世紀の教会。とがった塔はまだない）。
- 第6章の場面：`peve`(base/koro/tori) `hes`(meshi/base/tuti 作業/siro/jin/mori/ato/tukai/yoi) `mura6`。部品：`motte()` 土の山と木の城（`userData.dan(n)`：1〜6 土の層、6.5 塔の骨組み、7 塔、8 上のさくと旗）、`romaK` ローマの砦（れんがの段はローマ時代のものなので入れてよい）。土地の人は `sak0〜3`・`saks`・`saks0`・`sakw`・`sakc`。
- 第6章の戦い：`holdT:6` を守りぬく。敵は奥（上）の森から来る。`umeX:'s'`（さくの切れ目、5段め）に、となりの歩兵が「さくを立てる」（`umeU` で騎馬は不可、`umeC:'Q'`）。さくのすぐ外の敵が、ターンごとにこわす（`SAKU6` の `hp` は2、おのは2ずつ）。`B` に敵が入ると負け。土の山は `K` のマス（左下）。目安：`bot.py 6 ume` で評価S、attack で評価A、hold と end は敗北。
- **戦いの向き（km さん 12/29）**：プレイヤーの軍は、いつも画面の手前（下）に置く。守る戦いでも同じ。敵は奥（上）から。
- **場面の兵隊（km さん 12/29）**：人数が少なく近い所（8人くらいまで）は、`gun`（かんたんな人形）でなく、`k.p` のふつうの兵にする。`gun` は、遠くの大ぜいだけ。
- **子どもの大きさ**：`ko:2` は 1.0〜1.05、`ko:3` は 1.2 くらいで置く（大人は 1.4〜1.55）。大人と同じ数字を入れない。
- **物は、かならず何かにのせる**：台の上の盾や皿は板の上に、くい・十字架は地面の下まで通す。
- **ローマの壁 `romaK`**：小さな四角い石を水平な段にならべ、たての継ぎ目は1段ごとに半分ずらす。赤いれんがは2段ずつ。
- `tetsuki(0|1)`：両手をついた公／ひざ立ちで砂をつかんだ公。`:oj` で大きく倒す代わりに使う。
- 第7章の場面：`sen`(sitaku/base/tate/narabi/tai/kabuto/oka)。部品：`uneM`・`uneH(z)` 長い丘、`tateK` 遠くの盾の壁、旗 `ss` 教皇からの旗・`dr` 竜・`fm` 戦う人。`KN` の `nr:1`＝右うでを作らない（上げた腕などを別に足す）、`w:'club'` こん棒。
- 第7章の戦い：盾の壁（`tateU`、動かない）はくずさなくてよい。3ターンめに左がくずれ、うわさ（`F.uwa=1`）で大将のほかは動けない。大将の「かぶとを上げる」（`kabu:1`、`doKabu`）で全員が動け、4マス以内は攻+3。毎ターン1部隊がにげ、3ターンたつと負け。丘をおりた敵（`oi:1`）を全部退けると終わり。目安：`bot.py 7 oi` で評価A、attack（丘へ突っこむ）・end は敗北。
- 第8章の場面：`sen8`(base 日ぐれ/asa つぎの朝/abby 修道院)、`sen:oka8`（ギヨームとアランがいる `oka`）。人の死は、旗とのこされた盾だけで見せる。
- 第8章の戦い：`nige:2`＝大将の「にげるふりをする」（`doNige`）。味方が2マス以内にいる盾の壁の部隊（`sasoi`）だけが追ってくる。つぎのターン、味方は攻+3。2回さそって片づけるか、7ターンめで夕方（`F.yuu`、壁の盾がなくなり、光が赤くなる）。13ターンめで負け。`kill:['ha']`。目安：`bot.py 8 nige` で8ターン・評価B、attack（にげるふりを使わない）・end は敗北。
- 第9章の場面：`lon9`(byou/hasi/kou/tou)、`zu9`（地図の台、作業 mawaru）、`wes`(base/toi/kan/furue/soto、作業 taikan)。人 edga/eald/stig/jofr、冠の立ち絵 `wil_o`、人形 `wilo`。
- 第10章の場面：`exe`(fek/jin/naka/kado/kuzu/kawa/siro)、`ana`（地面の断面、作業 ana）、`wmt`（マティルダの戴冠）。城壁 `exK`・`exMon`・`exKabe(q,z,{ana})`。人 meul/hus10/sisa10。
- 第10章の戦い：`hori:1`＝歩兵が木の屋根（F）の下から「壁の下をほる」（`doHori`、2か所を `HORI_N` まで。ほる兵 `sap` は2ずつ）。敵がFに入ると2へる。`yane:2`＝Fの上は矢のきずが半分、林の木を出さない。自動は `bot.py 10 hori`。
- 第11章の場面：`yor`(dura/sima/moe/mori/kawa/yake/xmas/are/hito/tee/yama)、`ord`（本を書くオルデリク）。`yakeA`・`yakeK`＝焼けあと。「北部の荒廃」は遊ばせず、人の死はすがたで見せない。人 walth/liso/orde/vkC。
- 第11章の戦い：`sagu:1`＝岸（6段め）で「川をさぐる」（`doSagu`）。ほんとうの浅瀬 `AI_I` は、0・4・6列めから毎回えらび、白い波と石で見分ける。見つけたターンは全員もう一度動けて攻+3。自動は `bot.py 11 miru`（正しい浅瀬へ行く）／`attack`（あてずっぽう）。
- 第12章の場面：`ely`(pet/iri/sima/siz/kou/nig/aber)、`ono`（王の部屋。base ランフランク/fuho 知らせ）、`num`（沼の道の作業 numa）。`asiM`＝アシ、`numaQ`＝沼、`dote(0|1|2)`＝土手道、`simaE`＝島、`hiraB`＝平舟。人 hewa/morc/malc。
- 第12章の戦い：`soda:1`＝歩兵が目の前（上）の沼 M を枝の道 n にする（`doSoda`、1ターンに `SODA_N` 回まで）。アシ F は、`HI_T` のターンに「こげくさい」、つぎのターンに火（−10）。自動は `bot.py 12 attack`。
- 第13章の場面：`utg`(base 宴/kok 告白/nor/oka/jin/ato/ame/rob)。宴の場面の曲は `bgm:'senate'`（政敵）。`nibaS(1|0)`＝荷車、`dolS`＝ドルの町。人 rald/roje/emma/robe/phil_o（大人のフィリップ）。
- 第13章の戦い：`esc:4`＝`ref` の部隊（荷車 `nib`・けが人）を4つ `u` へのがす。`sute:1`＝「宝をすてる」（移+1・体力−8、3マス以内の敵は `toru` で1ターン止まる）。`ume` を使って橋 n を落とす。自動は `bot.py 13 nigasu`／`sute`。
- 第14章の場面：`ger`(base レーグルの宿/mizu 水がふる/yoru/gin/oko/jo/koe/toki/te/naka/sho 本を写す部屋)。`gerJo`＝丘の上の石の城。作業 `WORKS.kiroku`＝三つの本をくらべる。人 rufu/hens/sams/toki。
- 第14章の戦い：`uma:1`＝3ターンめに王が馬から落ちる（移1、体力−14）。それまで王は y>5 へ下がれない（`reach`）。トキ `tk` が王のとなりで「馬をわたす」（`doUma`）と、王は移5にもどり、すぐ動ける。`esc:2`＋`escW:1`＝`F.cart` のあと、`ref` のついた王とルーファスを `u` へ。のがれた大将（`left`）は負けにしない。`escP`＝にげた時の言葉。自動は `bot.py 14 uma`／`aruku`（馬をわたさない＝負けるはず）。
- 第15章の場面：`doom`(wai オドをとらえる/yamai マティルダの病/haka カンの墓/base グロスター/mura・kiku 村の調べ/hon・kaku 紙と本/sol ソールズベリー)。`dom` は第2章のドンフロンなので使わない。作業 `shirabe`（誓わせて聞く→牛の数→水車→三つの時の値うち→羽ペン。答えが紙 `form` にたまる）と `yomu`（棒グラフを読む、書かれていないこと）。戦いなし。
- 年を取ったウィリアム：場面 `wilg`／冠 `wilgo`、すわる時は `wils:sit`／冠 `wilt5:sit`（`:sit` は NB の人だけ。KN では、すわらない）、立ち絵 `wil_g`／冠 `wil_og`。ランフランクは場面では `gr`。
- 終章（`ch16.py`・`c16/`、`CH` の番号は16）の場面：`nok`(mant/toko/asa からっぽの部屋/sou アスラン/base いまの墓/tabi 十字軍へ/syok 館の食卓/siro いまの白い塔/nuno 長い布)。`nunoTex` は、刺しゅうのふんいきで新しくかいた布の絵（canvas）。作業 `kotoba`。さいごは `map:fin`（雲が閉じる）。
- km さんの指摘（12/30）：マントは `mantoG`（腰の鎖かたびらより外を通る丸い布）。道 `tutimiti` は、行き止まりを見せず、`owari` を長くとって遠くで消す（門や岸へ続く道はのぞく）。机は人（高さ約1）に合わせ、天板 y .44〜.5。立ち絵のかみは `usiroK` がうしろを自動でうめる。修道士の頭は同じ輪の形を使う。丘は、だ円体 `sp` を直に置かず `okaM(x,cy,z,rx,ry,rz,色,地面の色,sd)`、雪山は `yukiYama`、ふつうの丘は `hillAt`／`okaK`。地図は、文に出てくる場所と矢印だけをのせる（1枚に1つの話）。
- 教会：`juji(0)` ウェストミンスター・`juji(1)` バトル（十字形とまん中の塔。奥行き約11なので、遠くに小さめに置き、塔まで画面に入れる）、`kyokaiEi(0|1)` イングランドの古い小さな教会、`romakyo()` ノルマンディーの村の教会。古代ローマ風の金のモザイク（`kyokaiBz`）は、この2つの国では使わない。中の壁画は `hekiga`。
- `kiri` は、同じ場面の中で変化を切りかえた時も、霧の近さ・遠さを変える。
- 第4章の戦い：さく `X` に `ume` で火をつける（`umeC:'y'`、`hiTuke`）。2ターンでもえ落ちて `e`、となりへもうつる。`captN:4`。攻めると6ターン・評価A、何もしないと敗北。
- **戦いのカメラ（km さん 12/29）**：`bCam`（`render` から呼ぶ）と `bFight`。移動をえらぶ＝動ける範囲、攻撃をえらぶ＝とどく範囲、攻撃の時＝二つの部隊へ寄る（たてにならぶ時は、ななめ横から）。やめた時・終わった時は、もとへ。敵のターンは動かさない。写真は `tests/zoom.py 章`。
- **戦いの川（km さん 12/29）**：`kawaBan(g,奥の岸,手前の岸,[明るい水,暗い水],{…})`。水の色はマスの色 `R` と同じにする。`gap` 橋、`oku` 盤のうしろまで水、`isi` 浅瀬の石、`mashi` 潮がみちた時の1段。
- **丘のふもと（km さん 12/29）**：球と平面のつぎ目を見せない。`hillAt` は、ふもとがゆるく広がる形（`okaF`）で、外は地面にとけこむ。近くの丘 `okaK` は、`susoI` が岩・やぶ・草をきわに置く。丘の半径の1.36倍まで広がるので、手前に物を置く時は気をつける。高さは `h*okaF(d)`。
- 立ち絵の `mayu(t)`：t がプラスだと心配顔、マイナスだときびしい顔。

---
（ここから下は、brief6 から引きついだ説明。十字軍の場面と章の話は、このゲームにはない）

# ボエモンと第一回十字軍 開発用ファイル

公開中のゲーム（リポジトリ直下の `index.html`）の元になるファイル一式です。会話・記録・作業・戦闘のしくみは「源平合戦」（k38/brief3）から来ています。ヨーロッパ中世の部品をそろえるため、源平合戦をもとにした「ジャンヌ・ダルク」（k38/brief5、第2章の時点）のソースを土台にし、場面・台本・地図・戦闘データを新しくしました。
**戦闘の設定（守って進む、にげる、守りぬく など）は、k38/brief3 の `dev/README.md` を見てください。** ただし brief3 の第10章よりあとのしくみ（ねむっている敵 `sleep`、海の戦い、川の流れ、`captN`・`captPop` の一部など）は、まだ入っていないものがあります。使う章（第11章など）で brief3 から移します。

| ファイル | 内容 |
|---|---|
| `src.html` | ゲームの全ソース（1ファイル）。陸地データの所だけ `%%LAND%%` |
| `build.py` | `geo/land.txt` を埋めこみ、`index.html`（公開用）と `test.html`（テスト用）を作る |
| `geo/ext2.js` | 陸地データを作る（`npm install` のあと `node ext2.js`）。範囲は経度-2〜45、緯度23〜53、land-50m |
| `tests/`、`tools/ed.py` | Playwright のテスト、文字の置きかえ |

## ビルドと確認
```
python3 build.py && node --check /tmp/g.js
python3 -m http.server 8765     # このフォルダで起動
python3 tests/shots.py 場面,変化,ミリ秒 ...
python3 tests/story.py 章番号 [pre|post]
python3 tests/bot.py 章番号 [attack|hold|end]
python3 tests/por.py 立ち絵の名前,…   # /tmp/por.png
python3 tests/rec.py            # [] なら、関係図の文字の重なりなし
```
- `end`＝ターン終了だけ（負けるか、評価Dになるはず。決着がつかないときは敵の `mode` を直す）。
- 公開：`index.html` をリポジトリ直下にコピーして push。

## 部品（人は全員 -z が正面、建物は +z が正面、船のへさきは -z）
- `soldier('種類:姿勢')`：`KN`（鎖かたびら。関数は `kusari`）、`AR` 弓兵、`gen` 弩の兵、`NB` 王・貴族（`:sit` すわる）、`ON` 女の人、`HT_` 町や村の人、`SP_` 聖職者。
- `KN` の項目：`c` 服、`m`・`md` よろいの色、`lam:1` うろこのよろい、`hl` かぶと（nas 鼻あて / rnd 丸い / byz 赤い羽根 / turk 毛皮つき / bare なし）、`cp` マント、`sh`・`sc`・`s2`・`sp` 盾の形・色・もよう、`w` 持ち物（sword/lance/couch/spear/dane/bow/bare）、`be` ひげ、`kr:1` 冠。
- 主な人物：`boh`・`boh0` ボエモン（`0` はかぶとなし）、`rob`・`rob0`・`roby`（若い）・`robd`（NB、ふだん着）ロベール、`sik`・`sikd` シケルガイタ、`alx`・`alx0`・`bas`（NB、玉座）アレクシオス、`pal`・`pal0` パレオロゴス、`va`・`va2`・`nab` ヴァリャーグ、`by`・`by2`・`byc` 帝国の兵、`tk`・`tk0` トルコ系の兵、`sul` スルタン、`bo` 小さいボエモン（4頭身のまま）。
- ボエモンは背が高いので、場面では大きさ 1.62 くらい（ほかの人は 1.42〜1.5）。
- 場面の人は約6頭身、戦闘の駒（材料つき）は約4頭身。
- `hata('bo'|'ro'|'bz'|'po'|'se'|色)`：ボエモン、ロベール、ビザンツ、教皇、セルジューク朝。
- 建物など：`ishi` 石の家、`dokyo` 円い屋根の教会、`hagia` ハギア・ソフィア、`jouB`・`touB`・`monB2` 帝国の城壁・塔・門、`toride` 木のとりで、`yaguraN` 攻める塔、`norF(色, 帆)` ノルマンの船、`gale` 櫂の軍船、`tento`。

## 場面
`cp` 都の広場、`kyuden`（base/iru 玉座）、`toride`、`tuku`（base/ato、`api` は作業用）、`yakata`（base/ko/tan/kou）、`manz`、`hama`（base/hero）、`umi`（base 嵐/yoru）、`dyr`（base/paleo/yamai/mon）、`jin`（base 皇帝/va/nor/kaeru）、`no`（base/kyo/alex）。
地図は `map:` med/byz/nor/civ/bari/manz/aft/adr/wat/dyr/via/alx/gre。色分けは `overlayTex`（地形の上にうすくかさねる）。東西に広い所は `PAN` で動かす。

- 第13章から：`CHART` の `nodes` に書いた人が `PEOPLE` にいないと、記録の画面がまるごと空になる（重なりの試験は `[]` のまま通ってしまう）。`rec.py` が章のボタンの数を確かめるようにした。会話だけに出ていた人（ソクマンなど）を関係図に出すときは、`people` に足す。
- 第14章から：教会の中（`scDare` の `kyo(q)`）、組み立て中の攻城塔（`maa`）、門の前の別れ（`wak`）がある。教会の柱は影を落とさない（壁に変な影が出るため）。手に持つ物は、人の子ではなく場面に置く（人の大きさで拡大されて浮く）。
- 第15章から：エルサレムの部品 `jouE`（石の城壁）`touE`（塔）`haE`（平らな屋根の家）`iwaD`（岩のドーム）`erMachi`（丘から見る町）`koutou`（攻城塔）。長い衣の人（総督など）は `nb` に書く（`ht` だと麦わら帽子になる）。
- 第16章から：山あいの谷（`scTora` の `tani`。丘は x=±5.3 より内側に置かないと、スマホの画面に入らない）、城の一室（`rou`）、夜の谷を走る兵（`api.hasiru`）。アンティオキアの門の前は `dare:wak` を使い回す。知らない人の種類を `rider` にわたすと麦わら帽子の人になるので、写真で確かめる。
- 第17章から：はちの巣の形の家 `hatiE`、川べり `kawa`、夜の列（`har:yami`）。夜の戦いの `nightK` は、大きいほど明るい（0.46 くらい）。結果の見出し `winH` は4〜5文字だと1行に入る。
- 第18章から：教会や宮殿の中（`scNisi` の `hall(k,壁の色)`）、船の上（`nisi:fune`、通りすぎる船は `api.kensa`）、大人のアンナの立ち絵 `anna2`。関係図で別の立ち絵を使うときは `as:{anna:{por:'anna2'}}`。`sheet.sh` の地図は CAM の位置で写るので、動きの終わり（PAN の2つめ）は test.html の CAM を一時的に書きかえて見る。
- 第19章から：丸太のさく `maruta(幅)`、もえる船と塔（`futa:fune`・`futa:tou`）、皇帝の天幕（`futa:devol`）、年をとったパレオロゴスの立ち絵 `paleo2`。町の門が遠くに見える場面では、人を z=-1 くらいまで奥に置かないと、会話の枠にかくれる。
- 終章：ボエモンの墓 `haka`、市場（`noko:ichi`）、ウサーマの庭（`noko:usa`）。さいごの `map:fin` は、7秒ほどで地図が引いて雲が閉じる。全21章がそろったので、`chapter()` の「準備中」はもうない。章を足すときは、終章の `next` ではなく、`CH` の並びに直接入れる。
第2章から：`lar`（base/mati/suku）、`tes`（base 車/tani/otori/toru/sima/uma）、`jin:kam`・`jin:kyu`、`kyuden:takara`。第3章から：`cler`（base 教皇/pet 民衆の列/rain 夕方の町）、`amal`（base/retsu/manto＝作業/ato/nokori）、`hama:otou`・`hama:tatsu`、`yakata:ani`。第4章から：`miti`（base 街道の列／usi 牛を返す）、`kos`（base 食卓／niku＝作業「肉を焼く」／asa／kura 金貨と絹の部屋）、`kyuden:boe`・`anna`・`isu`・`chika`、`umi:tan`（夜の海峡）。第5章から：`roum`（ルーム・セルジューク朝の宮殿 base/hito/wakare）、`mal`（base/tukai/dan/hasi）、`nik`（ニカイアを見おろす山 base/yoru/kabe 城壁の上/juji 十字軍の側）。第6章から：`mizu`（ニカイアの西の湖 base 小舟/hiku＝作業「船を引く」/asa 帝国の船/hata 城壁の旗/pel 皇帝の天幕）、`roum:mitu`、`kyuden:oku`。第7章から：`dori`（ドリュラエウムの野 base/sul/asa/en 盾の輪/mizu 水をはこぶ人/kita 本隊/ato らくだ/yoru/oka）、部品 `rakuda()`。第8章から：`natu`（夏の道 base/usi 牛に乗る騎士/ike 川べり/mizu＝作業「水をくむ」/tar タルソス/yoru/yama 山道/arm アルメニアの町/aki アンティオキアを望む）、部品 `hituji()`・`inu()`・`fukuro()`。第9章から：`ant`（アンティオキア base/yagi 城壁の上/otoko 門の外/aki/fuyu/iti/tori＝作業「とりで」/sora 赤い空/pier/tati）。町は `antMachi({kawa:false で川なし})`、雨は `ameM()`（`userData.up(t)` を毎フレームよぶ）。第10〜14章で使い回す。第10章から：`mizube`（base 天幕の会議/yoru 船の橋/asa 丘のうしろ/rid/kati/sisya エジプトの使い）。第11章から：`tou`（base 塔の下/mitu/niga/hata/asa 朝の通り/nige）。第12章から：`kako`（base 城壁の上から見る大軍/hara 飢えた通り/nawa 縄/mon＝作業「門をしめる」/phil 皇帝の陣/moe 燃える家/kyo 教会/ker ケルボガの天幕）。作業のとちゅうで場面を変えるときは `show(名,変化)` をよぶ。
人の `ju:1`＝胸の十字のしるし（`boj` ボエモン、`tanj` タンクレード、`pk` 騎馬の騎士、`ps`・`pb` 歩兵）。東への旅の章では、これを使う。

## 戦闘で新しくしたこと
- 部隊の `lan:1`：槍をかかえた突撃。3マス以上走ってから攻めると 攻+3（`CHG`）。
- 部隊の `axe:1`：大きなおの。騎馬に 攻+3。`tired:1` になると、なくなる。
- `BATTLES` の `tx:{マス:説明}`：マスの説明を戦いごとに変える。
- 第1章：2ターンめに味方の右がにげ、3ターンめにシケルガイタが来て、親衛隊の息が切れる。4ターンめにやとわれた兵が去り、5ターンめにパレオロゴスが来る。6ターンめから敵の全員が前へ、9ターンめから皇帝も前へ出る（何もしないで決着がつかなくなるのをふせぐ）。

- （いまは使う章なし。東征記から移したしくみ）`feint:true, feintBy:'部隊のid', feintW:u=>…`＝「退くふりをする」。`feintW` の部隊だけが下がる。敵の `chase:1, mode:'wait'` は追いかけ、`chaseT`（4）ターンめまではおとりだけをねらう。`capt:'I', captN:2`＝陣に2部隊で勝ち。
- 弓の部隊の `um:1`（`sling:true` といっしょに）：馬をねらう。当たった騎馬は移-2、突撃もできなくなる（`lame`）。
- 第2章（12/28 からボエモンの側）：谷の入り口（`z`）に1部隊が着くか、6ターンめになると `onVip2`。`midScene(lines)` で戦いの途中に場面を見せて盤へもどる。そのあと仲間（`ref`）2部隊が `u` に着けば終わり（`esc`、`escW:true`＝合図のあとだけ数える）。`goal2`・`note2` があると、合図のあと「目標」のカードが変わる。`popT` で現れた時の言葉を変えられる。
- 目安（第2章）：攻めると5〜6ターンで評価S〜A、何もしないと敗北。

- 第5章（12/29 から十字軍の側）：敵の `mode:'goal'` が門の前（`B`）へ走る。1部隊でも `B` に入ると負け（`bLose`）。`kill:['ki']` でスルタンを退けると終わり。スルタンは4ターンめから動く。敵が下から来るので、駒の向きは `face` で決めている。
- 目安（第5章）：攻めると5ターン・評価A、何もしないと6ターンめに敗北。
- 第7章：守りぬく戦い（`holdT:7`、`B` に敵が入ると負け）。騎馬の弓兵は `mode:'kite'`（はなれた部隊をねらい、射ては下がる）、槍兵の一部は `mode:'goal'` で陣のまん中をめざす。`I`（水のある所）にいる味方は、`turnDL` で体力がもどる。
- 目安（第7章）：動かずに守ると評価A、前へ攻めて出ると敗北、何もしないと敗北。
- `BATTLES` の `pre`（戦い前のセリフ）には `bg` をつけない（戦場が画面に出なくなる）。
- 第10章：`yobi:true`＝予備の隊。`yob:1` の部隊は `mov:0` で始まり、ボエモンのボタン「予備の隊を出す」（`doYobi`、1回だけ）で動けるようになる。敵の本隊が動いたあと（`F.hon`、3ターンめから）に出すと、そのターン味方はみな攻+3（`amb`）、敵は守-2。早いと効果なし。`kill:['ri']` でリドワーンを退ければ勝ち。
- 第11章：`mode:'sleep', m1:'起きたあとの mode'`＝眠っている敵（動かず、反撃せず、攻撃+3。戦いの音で2マス以内が目をさます `wakeU`）。`quiet:true`＝静かな終わり方（「勝利」の文字も曲も出さず、敵も消えない）。第15章でも使う。
- 目安（第11章）：左の道から攻めて7ターン・評価A、何もしないと敗北。

- 第13章：1ターンに2隊ずつ橋から出る（`turnAN` の `spawnU`、置けないときは `HAN13` の順にさがす）。予備の大将は `mov:0` で始め、5ターンめに `mov:4`。火は `setTile(x,3,'y')`（通れないマス、2ターンで消える。人のいるマスには置かない）。ドゥカークの隊は `dam:1`、7ターンめに `leaveU` で去り、のこった敵の守りが1下がる。

- 第15章：攻城塔の部隊（`kind:'tower'`、`noatk`、`vip`）。`vipAt:'u'` のマスに着くと終わり、`vipWho` は塔のid。`mov` はとなりの味方が2部隊以上で2、ほかは1（`Object.defineProperty`）。`ume:true` で、となりの空ぼり（`X`）を「石でうめる」（`e` になる）。火の玉は `turnER`。

- 第17章：味方をにがす戦い（`esc:3`＝にがす部隊の数、`escLose`、部隊に `ref:1,noatk:1`、出口は `u`）。出口に着いた部隊は `leaveU` で去り、戦意の計算では「のこった」に数える。負けの説明は `vipLose` と `vipHist` に書く。

- 第19章：第15章の「石でうめる」の言葉を変えて使う（`umeL` ボタン、`umeP` 出る文字、`umeC` あとのマス、`umeF(x,y)` 飾りを消す）。10ターンめから敵がうしろから来つづけるので、待っていると負ける。

## 曲の使い方（km さんの決定）
- 物語（ナレーション・会話・タイトル）＝ Crown of Cold Stone（`crown.mp3`）。戦い＝ Blood on the Heath（`heath.mp3`）。どちらも km さんの曲（12/29）。勝ち・負け・「政敵」（`marble.mp3`）はシリーズ共通で、変えない。
- 勝ち（`victory.mp3`）、負け（`defeat.mp3`）、「政敵」（`marble.mp3`）は、**戦略シミュレーションのシリーズ共通の曲**。変えない（km さん 12/29 決定）。
- 「政敵」（`bgm:'senate'`、marble.mp3）は、**ボエモンの味方の立場の人が、裏切りを企てている場面だけ**に使う（第2章の給料の場面、第6章のひそかな話し合い、第19章のクラレが皇帝のもとへ走る夜）。病気や死の場面も無音にせず、曲を続ける（12/28 決定。`bgm:'off'` は使わない）。`quiet:true` の戦いでも、勝利の曲は流す。

## 記録
- 関係図の名前の上（`y`）には、もとのつづり、または読みを書く。`col` は、赤＝ノルマン、青＝ビザンツ、緑＝トルコ系、金＝そのほか。
- セーブは localStorage `bohemond_v1`、デバッグは `?debug=1`。

## 章を1つ足す手順
1. `chapters/chN.py` を作り、`dev/` で `python3 chapters/chN.py` を1回だけ実行する（道具は `chapters/lib.py`、見本は `chapters/ch2.py`）。足す所：人（`kn` `nb` `on` `ht`）、場面（`scene`。`cams` には必ず `base` を入れる）、地図（`mapv`）、立ち絵（`por`）、記録（`people` `chart` `events` `yomi`）、台本（`story`）、作業（`works`）、戦闘（`battle`）、章の一覧（`chapter`。前の章の `next` も直る）。直すときは `src.html` と `chN.py` の両方を直す。
2. テストをして、写真を目で見る。エラーや、勝てない・決着がつかない戦いがあるときは push しない。

気をつけること：答えを作業の前に見せない。同じ操作は3回まで。死や処刑は短く静かに。どちらの宗教も、悪や正しさとして描かない。「異教徒」などの言葉は当時の人のセリフだけ。伝説は「伝えられる」。ひらがな多め。

章の番号のセーブの名前：戦いのある章は `BATTLES` の id、ない章は `story章番号`。戦いの見出しを「勝利」にしないときは `winH`。

## 12/28 の直し（A. 全体に効く不具合）
- `chapters/fix_1228_a.py` にまとめた（当てるのは1回だけ。もう当ててある）。部品は k38/brief5 の dev から写し、鎖かたびらと十字軍の旗に合わせた。`chapters/chN.py` は作った時の記録で、直したあとの正しい中身は `src.html`。
- **腕**：`udeM(g,肩,ひじ,手,{w,c,…})`。**おじぎ**：`put(P.x,'ps:oj28',…)`（腰から28度）。体ごと `rotation.x` で倒さない。
- **旗**：`hata(色,材料,風)`。風なし＝垂れ下がる（ふだん）。`hata('bo',0,1)`＝なびく（城壁・塔・船の上）。馬の旗は `{flag,kz,fy}`。たおれた旗は `h.rotation.z=1.56;neruH(h);`。
- **たおれた馬**：`neruU(h)`。いちばん低い所を地面に合わせる。
- **城壁の上の兵**：壁の中心より少しうしろ、足もとは壁の高さより 0.2〜0.3 下。
- 草と木の色は、黄緑の彩度をおさえる（目安 `#a5b57a`）。
- 場面の写真と重さ：`python3 tests/utusu.py 場面,変化 …` / `--all`（iPhone 13 mini の大きさ）。
- ちらつき（同じ面の重なり）さがし：`python3 tests/tiratuki.py 場面,変化 …`（つけないと全場面）。数が300点をこえたら、面が重なっていないか見る。板をならべて壁を作るときは、はばを間かくより広くしない。

## 12/28 地面・背景・光の共通部品と、見本の1場面（ant の base）
- `chapters/fix_1228_b1.py`（もう当ててある）。いまは**見本の1場面だけ**。km さんが見て決まったら、ほかへ広げる。
- **地面**：`kusaji`（草地）、`tutimiti`（土の道）、`isimiti`（石だたみ）、`kusaT`（草のたば）、`iwakusa(n,at,sd,s)`（かわいた丘の低い木と岩）。
- **水**：`mizuK(w,d,x,y,z)` と `w.userData.iro(…)`、`kisi(g,z,向き,地面の色)`（岸の帯）、`asi`（アシ）、`isibasi(z0,z1,はば,高さ,アーチ)`（石橋）。
- **昼の光**：`dayN(g,sun)` を1回よび、見せる変化だけ `g.userData.day=1`。日ざしが強く、空の明かりが弱くなり、雲と、流れる雲のかげが出る。0 なら前のまま。
- **帝国の町の細かい形**：`jouBf`・`touBf`・`monB2f`・`ishif`・`dokyof`。画面の手前だけに使い、遠くと戦いの盤は、もとの軽い形（`f` のない名前）。
- `P.base` のように、まとまりごと奥へずらしてある場面がある（ant の base は z -3.6）。地面はずれないよう、`g` に直接入れる。

## 12/28 アンティオキア（ant）の全部の変化の近景と、共通の天幕・火・けむり
- `chapters/fix_1228_b2.py`（もう当ててある）。
- **どの場面にも効く部品**：`tento(壁,屋根,o)`（o：0 ふつう、1 遠くの軽い形、'b' 雨にたるんだ形）、`fire(s)`（s が .36 より小さいと、ろうそく・たいまつ用の炎1つ）、`smoke`、`usi`、`mountain`（つぎ目のすき間を直した）。
- **陣の地面**：`jinti(g,色,{…})`（ふまれた草地）、`nukarumi(g,{mizu,wadati,ame})`（雨のぬかるみ。返す関数を update でよぶと、雨の輪が動く）。
- **小物**：`komono('名前',[[種類,x,z,向き,大きさ,y,傾き],…])`。種類：taru kara hako fukuro mugi budou ringo maki oke yari tate isi ya kame kura wara tuna sukop kuwa kago hibati。1つの形にまとまるので、描画は1回。
- **近くのけむり**：`kemuri(g,x,y,z,{…})`。返す関数を update でよぶ。
- **場所の部品（第10〜14章で作った。中身は chapters/b3/bui.js）**：`antKawa(m,q,GC,n)`（antMachi に新しい川・アーチ橋・岸をつける。m を動かす前によぶ。n は場面ごとに変える）、`hasiY(z)`（橋の上の高さ）、`jouUe(q,{key,c,n,nh,ha})`（城壁の上と、見おろす天幕の野）、`tenumi(key,n,at,色)`（遠くの天幕を1つの形に）、`gun(key,L,"f"/"t"/"b")`（遠くの列や軍勢を1つの形に。L=[x,z,向き,馬,y]）、`monA(W,H,T,D)`（開いた門のアーチ）、`toori(q,{sd,k,g,c})`（石だたみの通り）、`juutan(色,色,色,w,d)`、`okaK(…)`（岩と木の丘）、`yamajiro(q)`（山の上の城）、`robaM(horse(…))`（ろば）。key と sd は、場面ごとに別の名前・数にする（形をためて使い回すため）。
- **場所の部品（第15〜19章で作った。中身は chapters/b4/bui.js）**：`jouEf`・`touEf`・`haEf`・`iwaDf`（切り石だけの城壁・塔・家・岩のドーム。近くで見る形）、`hamabe(q,z,{c,iro,awa,sd})`（砂浜と波うちぎわ。返す関数を update でよぶ）、`taniM`（谷の両がわの丘）、`zaimoku(0/1)`、`marutaF(w)`、`kinbako()`。ひざをつく人は `put(…,'w1:oj28',…,y=-.26)`（足もとを地面の下へ）。
- **机の高さ**：1.5倍くらいの人に対して、天板の高さは .5 くらい（腰の少し下）。胸の高さにしない。
- 赤い空（ant:sora）は北を向いた別の景色（町は出ない）。光は地平の側から当て、手前を暗くする。はじめの約4秒、地面がゆれる（動きをへらす設定のときは、ゆれない）。

## 12/28 序章〜第8章と終章の外の場面
- `chapters/fix_1228_f.py`（もう当ててある）。場面の中身は `chapters/b5/*.js`（関数まるごと）。これで、外の場面は全部作り込んだ。
- **場面づくりの道具（b5/bui.js）**：`KIT(g,P)`（人 `p`・馬 `rd`・たき火 `hi`・火 `f1`・けむり `ke` を置き、`tick(t,場面=>[馬の速さ,ゆれ])` で見えているものだけ動かす）、`hikari(g,sun,'d/s/e/n/c',{…})`（昼・夏・夕方・夜・くもりの光）、`kiri(this,色,近く,遠く)`、`jiG(q,色,{…})`（平らな面と草）、`hayasi`・`waki`（林）、`oliv`・`itosugi`、`mure(key,L,{j,t,c})`（町や村の人びとを1つの形に。j=十字 t=つえ）。
- **建物**：`hagiaf`（聖ソフィア）、`hasira`（柱の廊）、`mise(0-3)`（市の店）、`toridef`（ノルマンのとりで）、`yaguraf`（攻城塔）、`duraMati(q,{aki})`（デュッラキウム）、`romakyo`・`kominka(0-2)`・`dai18`・`gan`（nisi の中から外へ出した）、`mizuteri`（水にうつる火）。
- ニカイア（nik）の遠くの町は、野だけを傾け、建物は `Y(z)` の高さにまっすぐ立てる。juji は北の陣から見るので左右を反対にする（湖は右）。
- 歩く列は、`HL`＝右向き、`HR`＝左向き。`position.x` を動かす向きと、顔の向きを合わせる。

## 12/28 火の形と、屋内・教会の光
- `chapters/fix_1228_g.py`（もう当ててある）。中身は `chapters/b6/`。
- **火**：`honoG`。外の舌ほど根もとが広く、先はまん中へ集まる（km さん 12/28）。`fire()` を使う所の全部に効く。ゆれは `f.userData.s0` のもとの大きさにかける（1 をかけると、たいまつが縦に長くのびる）。
- **屋内の光**：`okunai(g,sun,'hi/yo/kyo',{…})`（窓の光／あかりだけの夜／教会）。まわりは暗く、人のいる所は `glowL` で照らす。外の変化もある場面では、on() の `nakaOn(this,g,sun,{変化:[種類,{…},霧の色,近く,遠く]}[k])`。
- **光のもと**：`mado`（窓。k=1 丸いガラス、2 ななめ格子）、`hisasi`（窓からの光のすじ）、`tomosi(q,key,L)`（ろうそくを何本でも1つの形に）、`turi`（つるした輪）、`shokudai`（燭台）、`sumibi`（炭の火鉢）。
- **部屋**：`kyokaiBz`（帝国の町の教会）、`kyokaiRo`（西の国の教会。kin=1 で金のモザイク）、`heyaEd`（エデッサの一室）、`apusu`・`apuKabe`（奥の丸いくぼみ）、`hasiraN`・`arcZ`（柱とアーチ）、`saidan`、`yukaI`・`yukaIta`（床）、`kabeI`（石の壁）、`oriM`（かべかけ）。
- 聖なる槍の場面（kako:kyo）は、光のすじを入れない（本物だと決めつけないため）。

## 12/28 第2章をボエモンの側に
- `chapters/fix_1228_h.py`（もう当ててある）。中身は `chapters/b7/`（story・work・battle・tes）。`chapters/ch2.py` と作業 `otori` は、前の形（アレクシオスの側）の記録。
- 皇帝の作戦（ケファラスの手紙、教会の宝、スルタンの兵、おとり、くぼ地）は、戦いのあとの種明かしで見せる。戦いの前には、ボエモンが知らないことを書かない。

## 12/29 第5章を十字軍の側に
- `chapters/fix_1229_a.py`（もう当ててある）。中身は `chapters/b8/`（story・work・battle・nik）。前の形（クルチ・アルスラーンの側）は `chapters/ch5.py`。
- 相手の側から遊ぶ章は、もうない。スルタンの身の上は、戦いのあとに、とらえた使いの話として見せる。
- 場面 `nik` に kome（北の陣に食べ物）・supai（とらえた使い、夜）・nawa（南の門の前の縄）を足した。夜は湖の色も `mzI(1)` で暗くする。

## 12/29 台本と画面の見くらべ
- `chapters/fix_1229_b.py`（もう当ててある）。中身は `chapters/b9/`。全部の行（約500行）を、その場面の画像と見くらべ、合わない所の場面をさしかえた。
- **`an2`**（アンティオキアを取ったあとの外の景色）：yuu 夕方・nirami にらみ合い・natu 夏・aka 冬、みんな赤い旗・yakou 夜の行軍・ikusa 都の城壁の前。橋の門と塔の旗は `FL`、山の上の城の旗は `mc.userData.siroT`（緑）/`siroB`（赤）で変える。`ant:base` は1097年10月だけに使う。
- **広間** `hiroma(n)`（noko の中）：kou 公・rusu るす番・kin からの箱・kara だれもいない。
- 同じ場面で、物だけ変えるもの：`mizu:sou`（帝国の旗があがる前）、`hasi:toji`（門が開く前）、`noko:hama2`（ボエモンがいない浜）、`ant:yagi2`（夕方）。
- ほかに足したもの：`dare:zen`、`tora:ato`、`futa:yamai`、`kyuden:ray`、`dori:kaku`、`natu:tar0`・`mami`。
- 城壁の細かい形（`jouBf`・`touBf`）のそばの門は、`monB2f` を使う（`monB2` は戦いの盤用）。

## 地名の地図・火のルール・門の壁（12/30、km さんの指摘）
- 左上の地名（`#dtag`）をタップすると、場所の地図が開く。`base.html` の `PL`（地名→経度・緯度・説明・広がり・地図の名前）。場所がはっきりしないときは「広がり」を入れて、点線の円で出す。戦いの左上の名前からは、その章のさいごの場所が開く（`placeOfBattle`）。章をたしたら `PL` にもたし、`tests/places.py` でぬけを調べる（「夜空」「味方の陣」「戦いのあと」は、わざと地図なし）。
- 共通の CSS は短いクラス名がぶつかりやすい（`.pm` は戦いの説明、`.rg` は結果で使用中）。
- 戦いの前の物語で、敵がだれか・なぜ来るか・何をめざすかを、かならず先に話す（第13章で、フランス王が急に出てきたのを直した）。
- 第12章の火：3・6・9・12ターンめに「こげくさい」予告→つぎのターンに火。中の部隊は敵味方とも体力−10。もえているあいだは入れない（`moeT`・`asiTx`）。
- 門の壁は `monBf`（城壁と同じ石積み）。地図は1枚1つの話に分ける。
- 城壁に矢を射るすきまは作らない（西ヨーロッパの城にふえるのは12世紀の末から）。`jouBf`・`monB2f` は石積みだけ、`touBf` は高い所に明かりとりの細い窓を1つ（太い塔は2つ）。
- 勝ちの画面：見出し（winH）の上に「勝利」の札。のがれる戦いと立て直しは「目標をはたした」。見出しは、良い結果とわかる言葉にする。
- 地面の剣は `kenY`。モン・サン・ミシェルは1064年ごろの工事中の姿（石の町壁は置かない）。
- 地図のピン（`a.pin`）と「マップ／Googleマップ」は地図アプリへのリンク。ピンは、はじめ Google マップ。下のリンクで選んだほうを覚えて、つぎからピンでも使う（localStorage `norman-map`）。細かい座標は `PGO`（[緯度,経度]）。地名をたしたら、ここにもたす。
- 門は、塔・アーチの上・かどまで城壁と同じ石積みにする（のっぺりした面をのこさない）。
- ロマネスクの教会（`romakyo`）は、横の壁も石積み・アーチの窓・ひかえ壁・のき下の石。屋根は板石の段。建物は、見えない側と思っても横の面まで石積みにする。
- **記録の写真とメモリ（km さん 12/30「出来事をタップするとページがリロードされる」）**：記録の写真は `../kiroku/場面_変化.jpg`（`tools/kiroku.py`。`ship.sh` が毎回作り直す）。前は、開いた時に全49場面を組み立てて持ち続け、1GBをこえていた。写真のファイルがない時（アーティファクト、test.html）は `snap` で1まいずつとって、すぐ片づける。
- 物語でも、使い終わった場面は `useScene`・`freeScene` が片づける（いまの場面・地図・戦いの盤と、さいごに見た分をあわせて4つまで残す）。場面の中身を、外の変数に長く持たない。
- `romakyo` のひかえ壁は、まっすぐな柱に石の継ぎ目だけ（交互に出っぱらせると、正面から見た時にふちがのこぎりになる）。階の帯は、正面と横で同じ高さにして角をまわす。十字架の横木は、見えている所の上から3分の1（km さん 12/30）。
- 木（`hayasi`）が家や教会の屋根・戸口に重なる時は、`YOKE` に林の名前と、植えない所 [x,z,半径] を書く。木の色は、石や草屋根と同じ灰色・黄土色にしない（同化して見える）。
- 登場人物に、景色を「美しい」「きれい」とながめさせない（今の人の感想に聞こえる。km さん 12/30）。その人の立場で気にすること（足場、敵、食べ物、税）を言わせる。
- **音（km さん 12/30「地図アプリからもどると音が鳴らず、♪でも直らない」）**：iPhone は、別のアプリへ行くと AudioContext が止まり、resume では直らないことがある。もどったら `BGM.stale`、つぎのタップ（`bgmUnlock` → `bgmRebuild`）で AudioContext と曲を作り直し、続きから鳴らす。その時の♪は、切らずに鳴らし直すだけ。
