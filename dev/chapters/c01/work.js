/* 作業：川も、浜も、陸も行ける船は、どれ？ */
const FU2D=(i,w=1)=>`<svg viewBox="0 0 100 70"><rect width="100" height="70" fill="#c8dce4"/><path d="M0 34 H100 V70 H0Z" fill="#5f96a8"/><path d="M0 58 Q26 53 50 58 T100 57 V70 H0Z" fill="#b8a478"/>${i}</svg>`;
WORKS.fune9=async function(){
 const A0=getScene('tame').api;if(A0)A0.reset();show('tame','base');const A=SC.tame.api;A.reset();const W=$('#wk');W.classList.add('on');const D=t=>`<div class="wkday">村の川${t?'　'+t:''}</div>`;
 await wkAsk(D(),'どんな船で行く？','これから行く国には、あさい川や、港のない砂浜がある。大きな波の海も、わたらなければならない。どの船をえらぶ？',[
  {k:'fuka',n:'荷物がたくさん入る、底の深い、重い船',svg:FU2D('<path d="M22 20 H78 L70 52 Q50 62 30 52Z" fill="#7a5230" stroke="#4a2c18" stroke-width="1.6"/><path d="M50 20 V4" stroke="#5a3a22" stroke-width="3"/>')},
  {k:'ikada',n:'丸太をならべてしばった、平らないかだ',svg:FU2D([0,1,2,3,4,5].map(i=>`<circle cx="${25+i*10}" cy="35" r="5" fill="#a8804e" stroke="#5a3a22" stroke-width="1.6"/>`).join('')+'<path d="M18 30 H82" stroke="#d8c48a" stroke-width="2"/>')},
  {k:'ok',n:'うすい板を重ねた、底のあさい、軽い船',svg:FU2D('<path d="M16 20 Q30 36 50 40 Q70 36 84 20 L78 20 Q66 31 50 34 Q34 31 22 20Z" fill="#a87a4a" stroke="#4a2c18" stroke-width="1.6"/><path d="M24 24 Q36 34 50 37 Q64 34 76 24" stroke="#5a3a22" stroke-width="1.3" fill="none"/><path d="M50 34 V6" stroke="#5a3a22" stroke-width="3"/>')}],
  {fuka:'海には強いけれど、川に入ると、すぐに底がつかえる。砂浜にも、のり上げられない。',ikada:'あさい所はへいきだが、波をかぶるし、進むのがおそい。遠い海は、わたれない。'},'うーん…');
 await wkOk(D(),'それだ！','うすい板を少しずつ重ねて、鉄のくぎでとめる。軽くて、よくしなり、波にも強い。底があさいから、船が行ける所が、ぐんとふえる。','ためしてみる');
 const PL=['あさい川','砂浜','川のない所'];for(let i=0;i<3;i++){let ok=false;while(!ok){
   ok=await wkGauge(D(PL[i]),['水の深さは、ひざの上くらい。底をすらないように、息を合わせて、まっすぐ進もう。印が緑の所に来たら、こぐ。','いきおいをつけて、砂の上まで、いっきにのり上げる。港は、いらない。','川がとぎれたら、丸太をころがして、その上をおしていく。みんなで、力を合わせて！'][i],2.2+i*.35,['こげ！','つっこめ！','おせ！'][i],[['ザアッ','ズザザッ','ゴロゴロ…！'][i],'ばらばら…']);await A.go(i,ok);
   if(!ok){wkSet(`${D(PL[i])}<p class="ng">力がそろわなくて、船が止まってしまった。もう一度、声を合わせよう。</p>`);await wait(1000);}else await wait(350);}}
 wkSet(`${D()}<b class="t">川も、浜も、陸も行けた</b><p>どこからでも来て、どこへでも帰れる。この船が、北の人の、いちばんの強さだった。……そして、守る側には、いちばんこまる船だった。</p><button class="wkgo" data-v="1">つぎへ</button>`);await wkWait('button');W.classList.remove('on');
};
