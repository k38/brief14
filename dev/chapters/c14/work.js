/* 作業：人質を、返す？ 使いへの返事 → 待つあいだ → 返す順番を、4枚の札でならべる */
WORKS.hito14=async function(){
 show('ki14','base');const W=$('#wk');W.classList.add('on');const D=t=>`<div class="wkday">人質を、返す？${t?'　'+t:''}</div>`;
 await wkAsk(D('1／3'),'使いに、何と答える？','伯エルベールは、銀とひきかえに、息子のオドを返せ、と言っている。王シャルルへの約束には、何もふれていない。',[
  {k:'nibai',n:'銀を、二倍にしろ。そうすれば返す'},{k:'ok',n:'王への約束を、もう一度、みなの前でしろ'},{k:'naka',n:'おまえが破ったのだから、二度と返さない'}],
  {nibai:'銀は、手に入る。でも、「ロロは、銀で約束を売る」と、みんなが思うだろう。昔に、もどってしまう。',naka:'返さないと決めたら、エルベールには、約束を守る理由が、なくなる。オドも、家に帰れない。'},'むむ…');
 await wkOk(D(),'ほしいのは、銀ではなく、約束','使いは、銀をつんだまま、帰って行った。','返事を、待つ');
 await wkAsk(D('2／3'),'待つあいだ、オドを、どうする？','返事が来るまで、何か月もかかるかもしれない。父が約束を守らなければ、人質は、ひどい目にあうことも、あった時代だった。',[
  {k:'rou',n:'くさりでつないで、とじこめる'},{k:'ok',n:'いままでどおり、家で、いっしょにくらす'},{k:'nige',n:'かわいそうだから、だまって、にがす'}],
  {rou:'約束を破ったのは、父のほうで、オドではない。それに、とじこめられた王を助けたい人が、同じことを、するのだろうか。',nige:'やさしいけれど、これでは、王シャルルを助ける、ただ一つの手がかりも、なくなってしまう。'},'うーん…');
 await wkOk(D(),'同じ食卓で、待つ','冬がすぎた。オドは、北の言葉で、ハルドルの子どもたちと、けんかができるようになった。','返事が、来た');
 /* ならべる */const C=[['oku','オドが、橋をわたって、父のもとへ帰る'],['tika','エルベールが、王の両手の間に、手をおく'],['sita','どちらの軍も、川から、はなれさせる'],['bas','会う日と、場所を決める']],T=['bas','sita','tika','oku'],SR=['bas','sita','tika','oku'];let S=[],ng='';
 const Y=()=>{for(let i=0;i<4;i++)if(S[i]!==T[i]){const a=S[i],b=T[i];return b==='bas'?'会う場所が決まらなければ、だれも、集まれない。はじめに決めることは、何だろう。':b==='sita'?(a==='tika'?'軍がにらみあったままでは、約束をしている王のそばで、戦いになるかもしれない。':'軍が、岸にならんだままだ。オドが橋をわたるのは、あぶない。'):'先にオドを返したら、エルベールは、約束をせずに、帰ってしまうかもしれない。';}return '';};
 let msg='エルベールが、「会って、約束する」と言ってきた。だますことも、だまされることも、ないように、<b>4つを、順番にタップ</b>しよう。';
 for(;;){wkSet(`${D('3／3')}<b class="t">どんな順番で、返す？</b><p${ng?' class="ng"':''}>${msg}</p><div style="display:grid;gap:6px">${C.map(c=>{const i=S.indexOf(c[0]);return `<button class="gn${i>=0?' on':''}" data-v="${c[0]}" style="padding:8px 8px 8px 38px;min-height:40px;text-align:left;position:relative"><span style="position:absolute;left:9px;top:50%;margin-top:-11px;width:22px;height:22px;line-height:22px;border-radius:50%;text-align:center;font-weight:700;background:${i>=0?'#e8b23a':'transparent'};color:#2a1e10;border:1px solid #b08a3a;box-sizing:border-box;line-height:20px">${i>=0?i+1:''}</span>${c[1]}</button>`;}).join('')}</div><button class="wkgo" data-v="go"${S.length===4?'':' disabled style="opacity:.45"'}>この順番で、行う</button>`);
  const v=await wkWait('.gn,.wkgo');ng='';
  if(v!=='go'){const i=S.indexOf(v);if(i>=0)S=S.slice(0,i);else S.push(v);msg='番号を、もう一度タップすると、そこから、選び直せる。';continue;}
  if(S.length<4)continue;const e=Y();if(!e){wkFx('うまくいった！',true);await wait(1200);break;}ng=1;msg=e;wkFx('むむ…',false);S=S.slice(0,S.findIndex((q,i)=>q!==T[i]));}
 wkSet(`${D()}<b class="t">約束が先、人質はあと</b><p>どちらか一方だけが得をする順番では、約束は、うまくいかない。おたがいに、少しずつ、相手を信じられる順番が、いる。</p><button class="wkgo" data-v="1">つぎへ</button>`);await wkWait('button');W.classList.remove('on');
};
