/* 作業：銀を、重さではかる。てんびんの左に分銅、右に銀をのせて、つり合わせる。3回 */
const GIN2D={ka:(x)=>`<circle cx="${x}" cy="20" r="8.5" fill="#d4d9de" stroke="#7a8086" stroke-width="1.6"/><path d="M${x-5} 20 h10 M${x} 15 v10" stroke="#8a9096" stroke-width="1.6"/>`,
 wa:(x)=>`<path d="M${x-10} 26 A11 11 0 1 1 ${x+10} 26" fill="none" stroke="#7a8086" stroke-width="7.4"/><path d="M${x-10} 26 A11 11 0 1 1 ${x+10} 26" fill="none" stroke="#dce0e4" stroke-width="4.6" stroke-dasharray="4 1.4"/>`,
 bo:(x)=>`<path d="M${x-17} 26 L${x-13} 13 H${x+13} L${x+17} 26Z" fill="#d4d9de" stroke="#7a8086" stroke-width="1.6"/><path d="M${x-13} 13 l3 5 h20 l3 -5" fill="#eef1f3" stroke="#7a8086" stroke-width="1"/>`,
 ki:(x)=>`<path d="M${x-7} 25 L${x-5} 15 L${x+4} 13 L${x+8} 22 L${x+2} 27Z" fill="#c4cad0" stroke="#7a8086" stroke-width="1.6"/>`};
WORKS.hakari=async function(){
 show('par','gin');const W=$('#wk');W.classList.add('on');const D=t=>`<div class="wkday">セーヌ川の岸${t?'　'+t:''}</div>`;
 const Q=[{m:7,s:[['bo','のべぼう',5],['ka','銀貨のたば',3],['wa','うでわ',2],['ki','切った銀',1]],t:'左のさらに、7のおもりをのせた。右のさらに銀をのせて、つり合わせよう。同じ物を、もう一度タップすると、おろせる。'},
  {m:9,s:[['bo','のべぼう',6],['wa','うでわ',4],['ka','銀貨のたば',3],['ka','銀貨のたば',2]],t:'こんどは、おもりが9。いちばん重い物から、ためしてみるのも、よい手だ。'},
  {m:11,s:[['bo','のべぼう',7],['wa','うでわ',5],['ka','銀貨のたば',3],['ki','切ったさら',3],['ki','切った銀',2]],t:'おもりは11。皇帝の顔がきざまれた銀貨も、こわれたうでわも、重さが同じなら、同じねうちだ。'}];
 const sv=(q,on,a)=>{const L=(cx,w,g)=>`<path d="M${cx} 0 L${cx-30} 44 M${cx} 0 L${cx+30} 44" stroke="#8a7448" stroke-width="1.4"/><path d="M${cx-34} 44 Q${cx} 64 ${cx+34} 44Z" fill="#c8a04a" stroke="#7a5a1e" stroke-width="1.6"/><g>${g}</g>`,y=a*1.6,sel=q.s.filter((_,i)=>on.has(i)),n=sel.length,gin=sel.map(([k],i)=>`<g transform="translate(${(i-(n-1)/2)*(n>3?14:18)} 22) scale(.82)">${GIN2D[k](0)}</g>`).join('');
  return `<svg viewBox="0 0 300 132" style="width:100%;max-height:150px;display:block"><path d="M150 126 V22" stroke="#6a4a2c" stroke-width="6"/><path d="M118 127 H182" stroke="#6a4a2c" stroke-width="7" stroke-linecap="round"/><g transform="rotate(${a} 150 24)"><path d="M66 24 H234" stroke="#c8a04a" stroke-width="5" stroke-linecap="round"/><circle cx="150" cy="24" r="6" fill="#e8c86a" stroke="#7a5a1e" stroke-width="1.6"/></g><g transform="translate(68 ${26-y})">${L(0,1,`<path d="M-14 45 L-11 24 H11 L14 45Z" fill="#5c5f66" stroke="#2e3036" stroke-width="1.6"/><text x="0" y="41" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">${q.m}</text>`)}</g><g transform="translate(232 ${26+y})">${L(0,1,gin)}</g></svg>`;};
 for(let r=0;r<3;r++){const q=Q[r],on=new Set();let done=false,msg='';
  while(!done){const w=q.s.reduce((a,x,i)=>a+(on.has(i)?x[2]:0),0),d=w-q.m,a=Math.max(-9,Math.min(9,d*2.2));
   wkSet(`${D((r+1)+'／3')}<b class="t">銀を、はかる</b><p>${d===0?'つり合った。どちらのさらも、同じ重さだ。':msg||q.t}</p>${sv(q,on,a)}<div class="opts" style="display:grid;gap:6px;grid-template-columns:repeat(${q.s.length>4?3:4},1fr)">${q.s.map(([k,n,v],i)=>`<button class="gn${on.has(i)?' on':''}" data-v="${i}"><svg viewBox="-20 4 40 28">${GIN2D[k](0)}</svg><span>${n}<br><b>重さ${v}</b></span></button>`).join('')}</div>`);
   if(d===0){wkFx('つり合った！',true);await wait(1100);done=true;break;}
   const v=+await wkWait('.gn');if(on.has(v))on.delete(v);else on.add(v);const e=q.s.reduce((s,x,i)=>s+(on.has(i)?x[2]:0),0)-q.m;msg=e>0?'銀のほうが重い。どれかを、おろしてみよう。':e<0?'まだ、おもりのほうが重い。':q.t;}}
 wkSet(`${D()}<b class="t">七千ポンドの銀</b><p>これを、何度も何度もくり返して、ようやく七千ポンドになる。教会のさらも、銀貨も、うでわも、ただの重さになって、船につまれていった。</p><button class="wkgo" data-v="1">つぎへ</button>`);await wkWait('button');W.classList.remove('on');
};
