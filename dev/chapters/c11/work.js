/* 作業：何をもらい、何を約束する？ 土地をえらぶ → 約束を3つえらぶ（王と仲間の、両方がうなずく組み合わせ） → 約束の形 */
const YK2D=(p)=>`<svg viewBox="0 0 100 70"><rect width="100" height="70" fill="#7fb0c4"/><path d="M100 6 L90 10 L78 14 L70 26 L58 32 L50 39 L42 40 L34 38 L26 30 L20 29 L22 42 L14 50 L0 50 V70 H100Z" fill="#a4b478" stroke="#6a7a4a" stroke-width="1"/>${p}<path d="M49 40 Q56 46 62 44 T72 52 T84 58 L100 66" fill="none" stroke="#4a88a8" stroke-width="2.2"/><path d="M72 36 Q70 44 72 52" fill="none" stroke="#4a88a8" stroke-width="1.4"/><circle cx="62" cy="44" r="2.2" fill="#fff" stroke="#5a3a22"/><circle cx="84" cy="58" r="2.6" fill="#fff" stroke="#5a3a22"/></svg>`;
WORKS.yaku11=async function(){
 show('ept11','naka');const W=$('#wk');W.classList.add('on');const D=t=>`<div class="wkday">サン・クレール${t?'　'+t:''}</div>`;const RG='fill="#e8b23a" fill-opacity=".85" stroke="#8a5a1e" stroke-width="1.4"';
 await wkAsk(D('1／3'),'どの土地を、もらう？','王は、いくつかの土地を考えている。船で川と海を守れて、畑も作れる所がいい。地図は、上が北。白い点は、ルーアンと、パリ。',[
  {k:'fla',n:'北のフランドル。海べの、低い土地',svg:YK2D(`<path d="M99 7 L90 10 L79 14 L80 22 L99 24Z" ${RG}/>`)},{k:'par',n:'パリと、そのまわり',svg:YK2D(`<path d="M74 50 L88 48 L94 58 L86 66 L74 62Z" ${RG}/>`)},{k:'ok',n:'海から、エプト川まで',svg:YK2D(`<path d="M50 39 L58 32 L69 27 L72 36 L70 44 L72 52 L62 55 L48 50 L42 41Z" ${RG}/>`)}],
  {fla:'王も、はじめは、ここをすすめた。だが、沼が多くて、畑にしにくい。「これでは、食べていけない」と、ロロは、ことわった。',par:'国のまん中を、王がわたすはずがない。それに、海から遠くて、川の口を守れない。'},'うーん…');
 await wkOk(D(),'川の口と、畑のある土地','ルーアンを通って、セーヌ川が海へ出る所。もう、仲間が住みはじめている土地でもある。','つぎは、約束');
 /* 約束を3つ */const C=[['kawa','川の口を守り、ほかの船を入れない',2,1],['gin','毎年、銀七千ポンドをはらう',1,-2],['sen','ロロが、キリスト教の洗礼を受ける',2,-1],['ko','土地は、子や孫にも、受けつがれる',0,2],['ow','いやになったら、いつでも、おそってよい',-3,1],['hei','北の人の船を、ぜんぶ、王にわたす',2,-3]];const on=new Set();let msg='約束を、3つえらぼう。王と、北の仲間の、<b>両方がうなずく</b>組み合わせは、どれ？ えらんだあとで、もう一度タップすると、外せる。',ng=false;
 const M=(n,v,need)=>{const p=Math.max(0,Math.min(5,v));return `<div style="flex:1;text-align:center;font-size:13px;line-height:1.5"><b>${n}</b><br><span style="letter-spacing:2px;color:${v>=need?'#8fe08f':'#f0b060'};font-size:17px">${'●'.repeat(p)}${'○'.repeat(Math.max(0,need-p))}</span></div>`;};
 for(;;){const S=C.filter(c=>on.has(c[0])),k=S.reduce((a,c)=>a+c[2],0),r=S.reduce((a,c)=>a+c[3],0),ok=S.length===3&&k>=4&&r>=2;
  wkSet(`${D('2／3')}<b class="t">何を、約束する？</b><p${ng?' class="ng"':''}>${msg}</p><div style="display:flex;margin:2px 0 6px">${M('王',k,4)}${M('北の仲間',r,2)}</div><div style="display:grid;gap:6px;grid-template-columns:1fr 1fr">${C.map(c=>`<button class="gn${on.has(c[0])?' on':''}" data-v="${c[0]}" style="padding:7px 5px;min-height:46px">${c[1]}</button>`).join('')}</div><button class="wkgo" data-v="go"${S.length===3?'':' disabled style="opacity:.45"'}>この3つで、約束する</button>`);
  const v=await wkWait('.gn,.wkgo');ng=false;
  if(v!=='go'){if(on.has(v))on.delete(v);else if(on.size<3)on.add(v);else{msg='3つまで。どれかを外してから、えらぼう。';ng=true;continue;}msg='王と仲間の○が、ぜんぶ●になる組み合わせをさがそう。えらぶたびに、気持ちが変わる。';continue;}
  if(S.length<3)continue;if(ok){wkFx('両方が、うなずいた！',true);await wait(1300);break;}
  ng=true;wkFx('むむ…',false);msg=on.has('ow')?'「いつでも、おそってよい」では、約束にならない。王は、席を立ってしまった。':on.has('gin')?'銀をはらうために、また、どこかをおそうことになる。仲間が、首を横にふった。':on.has('hei')?'船をわたしたら、川の口を、どうやって守るのか。仲間が、おこりだした。':k<4?'王の顔が、くもっている。王が、いちばんほしい約束は、何だろう。':'仲間が、ざわついている。仲間が、いちばん心配していることは、何だろう。';}
 await wkOk(D(),'川の口・洗礼・子や孫の土地','王は、守ってくれる人を。北の人は、追いだされない土地を。ロロは、王と同じ神に、約束をちかうことになる。');
 await wkAsk(D('3／3'),'約束を、どんな形で見せる？','両岸の何千人もの人に、約束ができたことを、見せたい。',[
  {k:'kami',n:'長い文書を読み上げて、わたす'},{k:'ok',n:'ロロの手を、王の両手の間におく'},{k:'nani',n:'何もしないで、口で言うだけ'}],
  {kami:'文書も、大事だ。でも、北の人のほとんどは、フランクの文字が読めない。見ただけで分かる形が、いる。',nani:'うしろの人には、聞こえない。あとで「そんな約束は、していない」と、言われるかもしれない。'},'むむ…');
 wkSet(`${D()}<b class="t">手と手の約束</b><p>主君が、家来の手を、両手でつつむ。「守る」と「守られる」を、だれの目にも見える形にする、フランクのやり方だった。</p><button class="wkgo" data-v="1">つぎへ</button>`);await wkWait('button');W.classList.remove('on');
};
