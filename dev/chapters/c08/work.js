/* 作業：丸太で、船を町のむこうへ運ぶ。問い2つ → 「うしろの丸太を前へ」とゲージを3回 */
const MR2D=(on,sx,ls)=>`<svg viewBox="0 0 300 96" style="width:100%;max-height:120px;display:block"><rect width="300" height="96" fill="#cfd6c4"/><path d="M0 74 H300 V96 H0Z" fill="#94945c"/><path d="M${sx} 40 Q${sx+12} 60 ${sx+60} 62 Q${sx+110} 60 ${sx+124} 34 L${sx+114} 38 Q${sx+100} 50 ${sx+60} 50 Q${sx+22} 50 ${sx+10} 36Z" fill="#a87a4a" stroke="#4a2c18" stroke-width="2"/>${ls.map((x,i)=>`<circle cx="${x}" cy="68" r="8" fill="${on===i?'#f0c860':'#a8804e'}" stroke="#5a3a22" stroke-width="2"/><text x="${x}" y="91" text-anchor="middle" font-size="12" font-weight="700" fill="#2e2418">${'ABCD'[i]}</text>`).join('')}<path d="M${sx+134} 48 h26 m-8 -6 l8 6 l-8 6" stroke="#a8382e" stroke-width="3.4" fill="none"/></svg>`;
WORKS.maru8=async function(){
 const A0=getScene('riku8').api;if(A0)A0.reset();show('riku8','base');const A=SC.riku8.api;A.reset();const W=$('#wk');W.classList.add('on');const D=t=>`<div class="wkday">パリの下流${t?'　'+t:''}</div>`;
 await wkAsk(D('1／3'),'どうやって、パリをこえる？','橋は、とじたまま。上流のブルグントへ行くには、船が、どうしてもいる。',[
  {k:'yoru',n:'夜のうちに、橋の下をこっそり通る'},{k:'ok',n:'船を陸にあげて、町のまわりを運ぶ'},{k:'sute',n:'船をすてて、歩いて行く'}],
  {yoru:'橋は低くて、帆柱をたおしても、つかえてしまう。塔の上には、一晩じゅう、見はりがいる。',sute:'川ぞいの国では、船が、足であり、家でもある。すてたら、もう、もどって来られない。'},'うーん…');
 await wkOk(D(),'川がだめなら、陸がある','トーケの船が、そうだったように、北の人の船は、丸太の上なら、陸も進める。だが、こんどは、何百せきもある。');
 await wkAsk(D('2／3'),'運ぶ前に、まず、することは？','船は、大人が何十人も乗れる大きさ。このまま引いたら、丸太がつぶれてしまう。',[
  {k:'mizu',n:'船の中に、水を入れておく'},{k:'ho',n:'帆をいっぱいに張る'},{k:'ok',n:'荷物と、帆柱と、かいをおろす'}],
  {mizu:'かわかないように、ぬらしておくのは大事。でも、水を入れると、ずっと重くなってしまう。',ho:'追い風なら、少しは助けになるかも。だが、丸太の上で風にあおられたら、横にたおれてしまう。'},'むむ…');
 await wkOk(D(),'からっぽにして、軽く','荷物は、べつに、かついで運ぶ。軽い船だから、できることだ。','丸太をならべる');
 const Q=[[70,[52,96,132,168],0],[84,[190,60,112,150],1],[60,[92,132,36,172],2]];
 for(let i=0;i<3;i++){let msg='船が少し進むと、丸太が1本、船のうしろに、のこされた。船は右へ進む。前へ運ぶのは、どの丸太？';
  for(;;){const [sx,ls,an]=Q[i];wkSet(`${D('3／3　'+(i+1)+'回め')}<p>${msg}</p>${MR2D(-1,sx,ls)}<div class="opts">${ls.map((x,j)=>`<button class="opt" data-v="${j}">${'ABCD'[j]}</button>`).join('')}</div>`);const v=+await wkWait('.opt');if(v===an){wkSet(`${D('3／3　'+(i+1)+'回め')}<p class="ok">そう、${'ABCD'[an]}。うしろに出た丸太を、かついで走って、船の前におく。</p>${MR2D(an,sx,ls)}`);wkFx('それだ！',true);await wait(1300);break;}
   const x=ls[v];msg=x<sx+124&&x>sx+4?`${'ABCD'[v]}は、まだ船をのせている。ぬいたら、船が落ちてしまう。`:`${'ABCD'[v]}は、もう、船の前にある。そのままでいい。`;wkFx('むむ…',false);}
  let ok=false;while(!ok){ok=await wkGauge(D('3／3　'+(i+1)+'回め'),['つなを持って、みんなで引こう。印が緑の所に来たら、引く。','坂だ。息を合わせて、いっきに！','川が見えた。さいごの、ひと引き！'][i],2.3+i*.35,['引け！','引け！','せーの！'][i],[['ゴロッ','ゴロゴロ…','ザブーン！'][i],'すべった！']);await A.go(i,ok);}}
 wkSet(`${D()}<b class="t">町を、まわりこんだ</b><p>一せき、また一せき。同じことを、何百回も、くり返した。橋で川をふさいでも、陸を行く船までは、止められなかった。</p><button class="wkgo" data-v="1">つぎへ</button>`);await wkWait('button');W.classList.remove('on');
};
