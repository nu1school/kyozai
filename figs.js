'use strict';
// 本文の体裁と，節ごとの動かせる図。
window.KyozaiFigs=(function(){
// 横に長い図。何コマか並んだ図は，せまい画面では2つずつ折り返す（数字は各コマの左端と右端）。ほかの横長の図は，縮めすぎずに横へ送れるようにする
const PANEL={'4231a8fe39d981a9a88fc1991daa5d4e':[10,160,310,460,620],'4231a8fe39d981dca5d6c7b36f57c67e':[5,130,255,380,505,635],'4231a8fe39d9813299adea9900c7d810':[0,128,256,384,512,648]};
const wide=sheet=>sheet.querySelectorAll('figure>img').forEach(im=>{const go=()=>{
  const w=im.naturalWidth,h=im.naturalHeight,f=im.parentNode;if(!f||!w||w<600||w/h<2.6||sheet.clientWidth>560)return;
  const c=PANEL[(im.getAttribute('src').match(/([0-9a-f]{32})\.svg/)||[])[1]];
  if(!c){const b=document.createElement('div');b.className='wscroll';im.before(b);b.append(im);return}
  const b=document.createElement('div');b.className='wpan';const m=Math.max(...c.slice(1).map((x,i)=>x-c[i]));
  c.slice(1).forEach((x,i)=>{const d=document.createElement('div'),g=document.createElement('img');d.style.aspectRatio=m+'/'+h;g.src=im.src;g.alt='';g.style.cssText=`position:absolute;left:${-c[i]/m*100}%;top:0;width:${w/m*100}%;max-width:none;clip-path:inset(0 ${(w-x)/w*100}% 0 ${c[i]/w*100}%)`;d.append(g);b.append(d)});
  im.replaceWith(b)};
  if(im.complete&&im.naturalWidth)go();else im.addEventListener('load',go,{once:true})});
const SAMPLE='4231a8fe39d98186bbb9dc4bf2a33519';
const f1=x=>(Math.round(x*10)/10).toString().replace('-','−');
// 下に凸の放物線 y=(x-p)^2 と区間 [l,r]。太い線が定義域の部分。
function draw(p,l,r,lab){
  const W=390,H=280,x0=-1.7,x1=6.9,X=x=>(x-x0)/(x1-x0)*W,Y=y=>228-y*11,F=x=>(x-p)**2;
  const path=(a,b)=>{let d='';for(let i=0;i<=60;i++){const x=a+(b-a)*i/60;d+=(i?'L':'M')+X(x).toFixed(1)+' '+Y(F(x)).toFixed(1)}return d};
  const lim=Math.sqrt(18.5),mn=p<l?l:p>r?r:p,c=(l+r)/2,same=Math.abs(p-c)<.001,mx=same?[l,r]:[p<c?r:l];
  const dot=(x,t,up)=>`<circle cx="${X(x)}" cy="${Y(F(x))}" r="6" fill="${t==='最大'?'#b4322c':'#2f5fa7'}"/><text x="${X(x)}" y="${Y(F(x))+(up?-13:0)}" text-anchor="middle" style="font-weight:700;fill:${t==='最大'?'#b4322c':'#2f5fa7'}">${up?t:''}</text>`;
  const v=(x,t,dash)=>`<line x1="${X(x)}" x2="${X(x)}" y1="${dash==='a'?26:Y(F(x))}" y2="234" stroke="#6b655c" stroke-dasharray="${dash==='a'?'7 5':'2 4'}"/>`+(t?`<text x="${X(x)}" y="252" text-anchor="middle">${t}</text>`:'');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="放物線と定義域の図"><defs><clipPath id="mvc"><rect width="${W}" height="${H}"/></clipPath></defs><g clip-path="url(#mvc)">
   <line x1="8" x2="${W-8}" y1="234" y2="234" stroke="#22201c"/>
   <path d="${path(p-lim,p+lim)}" fill="none" stroke="#b9b1a0" stroke-width="1.8"/>
   <path d="${path(l,r)}" fill="none" stroke="#22201c" stroke-width="4" stroke-linecap="round"/>
   ${v(p,'','a')}<text x="${X(p)}" y="18" text-anchor="middle">軸</text>
   ${v(l,lab[0])}${v(r,lab[1])}
   <path d="M${X(c)} 234l-5 9h10z" fill="#6b655c"/><text x="${X(c)}" y="272" text-anchor="middle">中央</text>
   ${dot(mn,'最小',true)}${mx.map(x=>dot(x,'最大',true)).join('')}</g></svg>`;
}
// 軸の位置だけを変えた小さい図を3つ並べる（最小をとる場所）
function minis(){
  const one=(p,cap)=>{const l=1,r=3,X=x=>x*30+5,Y=y=>104-y*15,F=x=>(x-p)**2,mn=p<l?l:p>r?r:p;
    const path=(a,b)=>{let d='';for(let i=0;i<=40;i++){const x=a+(b-a)*i/40;d+=(i?'L':'M')+X(x).toFixed(1)+' '+Y(F(x)).toFixed(1)}return d};
    return `<figure><svg viewBox="0 0 130 142" role="img" aria-label="${cap}"><line x1="2" x2="128" y1="112" y2="112" stroke="#22201c"/><line x1="${X(p)}" x2="${X(p)}" y1="18" y2="112" stroke="#6b655c" stroke-dasharray="5 4"/><text x="${X(p)}" y="13" text-anchor="middle">軸</text>
    <path d="${path(Math.max(-.1,p-2.3),Math.min(4.1,p+2.3))}" fill="none" stroke="#b9b1a0" stroke-width="1.5"/><path d="${path(l,r)}" fill="none" stroke="#22201c" stroke-width="3" stroke-linecap="round"/>
    <line x1="${X(l)}" x2="${X(l)}" y1="${Y(F(l))}" y2="112" stroke="#6b655c" stroke-dasharray="2 3"/><line x1="${X(r)}" x2="${X(r)}" y1="${Y(F(r))}" y2="112" stroke="#6b655c" stroke-dasharray="2 3"/>
    <text x="${X(l)}" y="128" text-anchor="middle">α</text><text x="${X(r)}" y="128" text-anchor="middle">β</text>
    <circle cx="${X(mn)}" cy="${Y(F(mn))}" r="4.5" fill="#2f5fa7"/><text x="${X(mn)+(p<l?16:p>r?-16:0)}" y="${Y(F(mn))+(p<l||p>r?-6:-12)}" text-anchor="middle" style="font-weight:700;fill:#2f5fa7">最小</text></svg><figcaption>${cap}</figcaption></figure>`};
  const d=document.createElement('div');d.className='minis';
  d.innerHTML=one(.3,'軸が左なら左端')+one(2.2,'区間内なら頂点')+one(3.7,'軸が右なら右端');return d;
}
function mover(o){
  const d=document.createElement('div');d.className='mv';
  d.innerHTML=`<div></div><label><span>$a$</span><input type="range" min="${o.min}" max="${o.max}" step="0.1" value="${o.v}" aria-label="aの値"><output></output></label><p></p>`;
  const i=d.querySelector('input'),up=()=>{const a=+i.value;d.firstChild.innerHTML=draw(...o.g(a));d.querySelector('output').textContent='＝ '+f1(a);const p=d.querySelector('p');p.textContent=o.t(a);if(d.isConnected&&window.renderMathInElement)renderMathInElement(p,{delimiters:[{left:'$',right:'$',display:false}],throwOnError:false})};
  i.addEventListener('input',up);up();return d;
}
// 入試定石の参考書：先頭の広い表を，番号と題名の一覧にかえる（スマホで読めるように）
function refList(sheet){
  const tb=sheet.querySelector('table');if(!tb||!tb.rows[0]||!/命題DB/.test(tb.rows[0].textContent))return;
  const heads=[...sheet.querySelectorAll('h3')],ul=document.createElement('ul');ul.className='inlist';
  [...tb.rows].slice(1).forEach(r=>{
    const c=[...r.cells].map(x=>x.textContent.trim()),h=heads.find(x=>x.textContent.replace(/\s+/g,' ').startsWith(c[0]+' '));
    const li=document.createElement('li'),b=document.createElement('b'),a=document.createElement(h?'a':'span');b.textContent=c[0];a.textContent=c[1];
    if(h){a.href='#';a.addEventListener('click',e=>{e.preventDefault();h.scrollIntoView({block:'start'})})}
    li.append(b,a);ul.append(li);
  });
  const w=tb.closest('.tbl')||tb,pre=w.previousElementSibling;w.replaceWith(ul);
  if(pre&&pre.tagName==='UL'){const d=document.createElement('details'),s=document.createElement('summary');s.textContent='先に確かめておく教科書の命題';pre.before(d);d.append(s,pre)}
}
const eq=(a,b)=>Math.abs(a-b)<.001;
return function(sheet,d){
  sheet.classList.add('v2');
  const box=[...sheet.querySelectorAll('.prop[data-p]')];
  box.forEach(b=>{
    const ph=b.querySelector('.ph');if(!ph)return;const pf=document.createElement('div');pf.className='pf';
    ph.querySelectorAll('.tomap,.mk,.tosum').forEach(e=>pf.appendChild(e));b.appendChild(pf);
  });
  sheet.querySelectorAll('p').forEach(p=>{if(/^[①-⑨]/.test(p.textContent)){p.classList.add('step');p.innerHTML=p.innerHTML.replace(/^([①-⑨])\s*/,'$1&nbsp;')}});
  sheet.querySelectorAll('.ex>p:first-child>b:first-child').forEach(b=>{b.classList.add('no');const n=b.nextSibling;if(n&&n.nodeType===3){const m=n.data.match(/^（発展）/);if(m){b.append('　発展');n.data=n.data.slice(4)}n.data=n.data.replace(/^[\s　]+/,'')}});
  // Notion 側の前後リンクは，下の前後リンクと同じ内容なので出さない
  sheet.querySelectorAll('p').forEach(p=>{if(/^← 前/.test(p.textContent))p.remove()});
  // この節で学ぶ命題
  const ul=document.createElement('ul');ul.className='inlist';
  ul.innerHTML=box.filter(b=>b.querySelector('.ph')&&!b.classList.contains('sub')).map(b=>{const m=b.querySelector('.ph').innerHTML.replace(/<\/?b>/g,'').replace(/（発展）/g,'').trim().match(/^(\S+?[\d.]+[a-z]?)[\s　]*([\s\S]*)$/),on=b.querySelector('.mk .on');return m?`<li><b>${m[1]}</b><a href="#/p/${b.dataset.p}">${b.dataset.t||m[2]}</a><i>${on?on.textContent:''}</i></li>`:''}).join('');
  const first=sheet.querySelector('h2');if(first&&d.id&&ul.children.length>1)first.before(ul);
  if(d.id&&window.KyozaiMoves)window.KyozaiMoves(sheet,d.id);
  refList(sheet);wide(sheet);
  if(d.id!==SAMPLE)return;
  // 文字が曲線に重なっていた図を描き直したものに替える
  const old=[...sheet.querySelectorAll('.prop figure')].find(f=>/最小値をとる場所/.test(f.textContent));if(old)old.replaceWith(minis());
  // 文章だけだった場合分けに，動かせる図を付ける
  const h3=t=>[...sheet.querySelectorAll('h3')].find(h=>h.textContent.startsWith(t));
  const after=(h,el)=>{if(h&&h.nextElementSibling)h.nextElementSibling.after(el)};
  after(h3('片方変化'),mover({min:.4,max:6,v:1.2,g:a=>[2,0,a,['0','a']],
    t:a=>`$y=x^2-4x+5$（$0\\leqq x\\leqq a$）。最小は${a<2&&!eq(a,2)?'右端 $x=a$':'頂点 $x=2$'}，最大は${eq(a,4)?'両端 $x=0,\\ 4$':a<4?'左端 $x=0$':'右端 $x=a$'}でとる。`}));
  after(h3('両方変化'),mover({min:-1,max:5,v:1,g:a=>[a,0,4,['0','4']],
    t:a=>`$y=(x-a)^2+1$（$0\\leqq x\\leqq 4$）。最小は${a<-.001?'左端 $x=0$':a>4.001?'右端 $x=4$':'頂点 $x=a$'}，最大は${eq(a,2)?'両端 $x=0,\\ 4$':a<2?'右端 $x=4$':'左端 $x=0$'}でとる。`}));
};
})();
