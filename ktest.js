'use strict';
// 確認テスト。問題は ktest-1.js〜 にあり，KTest.add(科目,章,節,暗記,計算) で登録する。
//  決まった問題：1行1問「命題番号|問|答」。問は，それだけ読んで何を答えるかが分かる文にする（枚の中で順番が変わる）。
//  数字が変わる問題：[命題番号,'題名',r=>[問,答]]。r で乱数を取るので，開くたびに数字が変わる。
//  テストは命題ごとに作る（問題の種類で分けて見せない）。W は紙に書いて解くもので，1枚の問題数を減らす。
window.KTest=(function(){
const D={};
const mac=s=>String(s).replace(/\\abs(?:\s+([a-z])|(\\[a-z]+))/g,(m,a,b)=>'\\abs{'+(a||b)+'}').replace(/\\(sin|cos|tan|log)(?=[xt])/g,'\\$1 ').replace(/\\abs\{((?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*)\}/g,'\\lvert $1\\rvert ').replace(/\\ora\{([^{}]*)\}/g,'\\overrightarrow{\\mathrm{$1}}').replace(/\\([CPH])\{([^{}]*)\}\{([^{}]*)\}/g,(m,k,a,b)=>`{}_{${a}}\\mathrm{${k==='H'?'H':k}}_{${b}}`);
function lines(memo){
  const m=[];
  memo.trim().split('\n').forEach(l=>{l=l.trim();if(!l)return;
    const p=l.split('|').map(x=>x.trim());
    if(p.length<3)throw new Error('確認テストの行がおかしい '+l);
    m.push({n:p[0],q:p[1],a:p.slice(2).join('|')});
  });
  return m;
}
// ---- 数字が変わる問題に，何を答えるかの指示をつける ----
//  「節#番号 …|文」。文の中の @ が式の入る所。無いものは下の決まりで「を求めよ。」などをつける
const ASK={};String.raw`
Ⅰ1-1#0 Ⅱ4-1#2|@ を簡単にせよ。
Ⅰ1-1#1 Ⅰ1-1#2 Ⅰ1-1#3 Ⅱ1-1#0|@ を展開せよ。
Ⅰ1-1#4 Ⅰ1-1#5 Ⅰ1-1#6 Ⅱ1-1#1 Ⅱ1-4#1|@ を因数分解せよ。
Ⅰ1-2#0|@ を分数で表せ。
Ⅰ1-2#2|@ の根号の中を，できるだけ小さい自然数にせよ。
Ⅰ1-2#3 Ⅰ1-2#4 Ⅱ1-1#5 Ⅱ1-3#0 Ⅱ1-3#1 Ⅱ1-3#2 Ⅱ4-1#1 Ⅱ4-2#1 Ⅱ4-2#2 C2-1#1|@ を計算せよ。
Ⅰ1-2#5|@ の分母を有理化せよ。
Ⅰ1-2#7|@ の二重根号をはずせ。
Ⅰ1-3#0 Ⅰ1-3#1 Ⅰ2-3#4 Ⅰ2-3#5|不等式 @ を解け。
Ⅰ1-3#2|連立不等式 @ を解け。
Ⅰ2-3#0 Ⅰ2-3#1 Ⅱ1-3#3 Ⅱ1-4#2 Ⅱ4-1#4 Ⅱ4-2#4 Ⅲ2-1#3 C2-1#3|方程式 @ を解け。
Ⅰ1-3#3 Ⅰ1-3#4 Ⅱ4-1#3 Ⅱ4-2#3 Ⅲ2-1#4|@ を解け。
Ⅰ2-1#0 Ⅰ2-1#1|@ を平方完成せよ。
Ⅰ2-1#5|@放物線の式を求めよ。
Ⅰ2-2#0 Ⅰ2-2#1 Ⅱ5-2#1|関数 @ の最大値と最小値を求めよ。
Ⅰ4-1#0 Ⅰ4-1#1 Ⅰ4-2#0 Ⅱ3-1#0 Ⅱ3-2#0 Ⅱ4-1#0 Ⅱ4-2#0 A1-2#0 A1-2#1|@ の値を求めよ。
Ⅰ4-1#2|$A$ が鋭角で @ のとき，$A$ の残りの2つの三角比を求めよ。
Ⅰ4-2#2|$\theta$ が鈍角で @ のとき，$\theta$ の残りの2つの三角比を求めよ。
Ⅰ4-2#1|$0^\circ\leqq\theta\leqq180^\circ$ のとき，@ となる $\theta$ を求めよ。
Ⅰ4-2#3|$0^\circ\leqq\theta\leqq180^\circ$ のとき，@ となる $\theta$ の範囲を求めよ。
Ⅰ4-3#5|@は，鋭角三角形，直角三角形，鈍角三角形のどれか。
Ⅰ4-3#0 Ⅰ4-3#1 Ⅰ4-3#2 Ⅰ4-3#3 Ⅰ4-3#4|$\triangle\mathrm{ABC}$ で，@ を求めよ。
A2-1#2|$\triangle\mathrm{ABC}$ の辺 $\mathrm{BC},\ \mathrm{CA},\ \mathrm{AB}$ 上に点 $\mathrm P,\ \mathrm Q,\ \mathrm R$ があり，@ を求めよ。
A2-1#0 A2-1#3|$\triangle\mathrm{ABC}$ で，@ を求めよ。
A2-1#1|$\triangle\mathrm{ABC}$ が @ を求めよ。
C1-2#2|$\triangle\mathrm{ABC}$ と点 $\mathrm P$ があり，@ を求めよ。
C1-3#1|2つのベクトルのなす角を $\theta$ とする。@ を求めよ。
B1-2#2|初項から第 $n$ 項までの和が @ を求めよ。
B1-2#3|数列 @ を求めよ。
B2-1#0 B2-2#2|二項分布 @ を求めよ。
B2-2#1|正規分布 @ を求めよ。
C2-1#2|点 @を表す複素数を求めよ。
C3-1#1|楕円 @ を求めよ。
C3-1#2|双曲線 @ を求めよ。
Ⅲ3-4#1|数直線上を動く点の座標が @ を求めよ。
Ⅲ3-4#2|平面上を動く点 @ を求めよ。
Ⅲ4-3#4|数直線上を動く点の速度が @ を求めよ。
Ⅰ5-1#0|データ @ の平均値と中央値を求めよ。
Ⅰ5-1#1|データ @ の四分位数 $Q_1,\ Q_2,\ Q_3$ と四分位範囲を求めよ。
Ⅰ5-1#2|データ @ の平均値，分散，標準偏差を求めよ。
Ⅰ2-2#2 A0-1#1 A0-1#2|@を答えよ。
A3-1#0 A3-1#1 Ⅱ3-1#1|@表せ。
A3-2#0|@は，先手必勝か，後手必勝か。先手必勝なら，最初の手も1つ答えよ。
Ⅱ1-2#0|@となる定数 $a,\ b,\ c$ を求めよ。
Ⅱ1-2#1|@ が $x$ の恒等式となる定数 $a,\ b$ を求めよ。
Ⅱ1-4#4|1の虚数の3乗根を $\omega$ とするとき，@ の値を求めよ。
Ⅱ2-2#1|円 @ の中心と半径を求めよ。
Ⅱ3-1#3|@ のとき，$\theta$ の残りの2つの三角関数の値を求めよ。
Ⅱ3-1#4|$0\leqq\theta<2\pi$ のとき，方程式 @ を解け。
Ⅱ3-1#5|$0\leqq\theta<2\pi$ のとき，不等式 @ を解け。
Ⅱ3-2#3|@せよ。
Ⅱ3-2#5|@直せ。
Ⅱ5-1#0 Ⅱ5-1#1 Ⅲ3-1#0 Ⅲ3-1#1 Ⅲ3-1#2 Ⅲ3-1#3 Ⅲ3-2#0 Ⅲ3-2#1 Ⅲ3-2#2|関数 @ を微分せよ。
Ⅱ5-2#0 Ⅲ3-3#1|関数 @ の極値を求めよ。
Ⅱ5-2#4|@とき，定数 $a,\ b$ の値を求めよ。
B1-3#0 B1-3#1 B1-3#2 B1-3#3|@ で定められる数列 $\{a_n\}$ の一般項を求めよ。
B2-3#2|@ のとき，有意水準5％の両側検定で，仮説を棄却できるかどうかを判定せよ。
Ⅲ1-2#0|@は収束するか。収束するときは和も求めよ。
Ⅲ1-2#4|@ は収束するか。収束するときは和も求めよ。
Ⅲ1-2#1 Ⅲ1-2#2|無限級数 @ の和を求めよ。
Ⅲ3-2#5|@ の第2次導関数を求めよ。
Ⅲ4-3#1|@を，$x$ 軸のまわりに1回転してできる立体の体積を求めよ。
Ⅲ4-3#2|@を，$y$ 軸のまわりに1回転してできる立体の体積を求めよ。
Ⅲ4-3#3|曲線 @ の長さを求めよ。
Ⅲ4-3#5|微分方程式 @ を解け。
C1-2#0|$\mathrm A(\vec a),\ \mathrm B(\vec b),\ \mathrm C(\vec c)$ とするとき，@の位置ベクトルを求めよ。
C1-2#1|@ を，$\vec a=\ora{OA},\ \vec b=\ora{OB}$ で表せ。
C1-3#2|@求めよ。
C2-2#0|@を表す複素数を求めよ。
C2-2#1 C2-2#2|複素数平面で，@ の表す図形を答えよ。
C2-2#3|3点 $\mathrm A(\alpha),\ \mathrm B(\beta),\ \mathrm C(\gamma)$ で @ のとき，$\triangle\mathrm{ABC}$ はどんな三角形か。
C3-2#0|@ から媒介変数を消去して，$x$ と $y$ の方程式で表せ。
C3-2#2|極方程式 @ を，直交座標の $x,\ y$ の方程式で表せ。
C3-2#3|方程式 @ を，極方程式で表せ。
`.trim().split('\n').forEach(l=>{const [k,t]=l.split('|');k.split(' ').forEach(x=>ASK[x]=t)});
const SPECIAL={
  'Ⅰ1-1#7':q=>/因数分解$/.test(q)?q+'せよ。':q+' を展開せよ。',
  'Ⅰ1-2#1':q=>/のとき/.test(q)?q+' の絶対値をはずせ。':q+' を計算せよ。',
  'A1-2#6':q=>q.replace(/。組の個数$/,'のとき，組 $(x,\\ y,\\ z)$ の個数を求めよ。'),
  'Ⅰ5-1#5':q=>'2つの変量 $x,\\ y$ の標準偏差と共分散が '+q.replace(/ \$r\$$/,'，相関係数 $r$ を求めよ。'),
  'Ⅰ4-4#0':q=>q.replace(' の三角形の面積',' である $\\triangle\\mathrm{ABC}$ の面積を求めよ。'),
  'A2-2#2':q=>q.replace('。',' の2つの円の')+'を答えよ。',
  'A2-2#3':q=>q.replace('。',' の2つの円の')+'を求めよ。',
  'A1-2#3':q=>/方法/.test(q)?q.replace(/(（.*）)?$/,(m,a)=>'は何通りか。'+(a||'')):q+'を求めよ。',
  'A1-2#5':q=>q.replace(/(（.*）)?$/,(m,a)=>'方法は何通りか。'+(a||'')),
  'A1-3#1':q=>q+'である確率を求めよ。',
  'A1-4#1':q=>q+(/異なる$/.test(q)?'':'である')+'確率を求めよ。',
  'B2-2#0':q=>q.replace('。　表：',' を求めよ。　表：'),
  'C2-1#0':q=>q.replace('（',' を極形式で表せ。（'),
  'C3-2#1':q=>q.replace(/で(（.*）)?$/,(m,a)=>'で表せ。'+(a||'')),
  'Ⅲ3-2#4':q=>/で$/.test(q)?q+'表せ。':q+' を $x,\\ y$ で表せ。'
};
function ask(k,q){
  if(/(。|？)(（[^（）]*）)?$/.test(q)&&!SPECIAL[k])return q;
  if(SPECIAL[k])return SPECIAL[k](q);
  if(ASK[k]){if(k==='Ⅰ4-1#2'||k==='Ⅰ4-2#2')q=q.replace(/（..）$/,'');return ASK[k].replace(/ ?@ ?/,m=>(m[0]===' '&&q[0]==='$'?' ':'')+q+(m.slice(-1)===' '&&/\$$/.test(q)?' ':''))}
  if(/(直線|円|接線|法線|放物線|楕円|双曲線|平面)$/.test(q))return q+'の方程式を求めよ。';
  if(/(方法|並び方|最短経路)$/.test(q))return q+'は何通りか。';
  return q+(/\$$/.test(q)?' ':'')+'を求めよ。';
}
const X=[];let IX=null;
function add(subj,ch,sec,memo,drill){
  const k=subj+ch+'-'+sec;
  D[k]={subj,memo:lines(memo),drill:(drill||[]).map(([n,t,f],i)=>[n,t,r=>{const x=f(r);return x&&[ask(k.slice(2)+'#'+i,x[0]),x[1]]}])};IX=null;
}
// 命題ごとに足りない問題を足す。al の1行「1.1.4 < 1.1.5#0」は，1.1.5 の（0番目の）数字が変わる問題を 1.1.4 でも使う
function more(subj,memo,al){X.push({subj,memo:lines(memo),al:(al||'').trim().split('\n').map(l=>l.trim()).filter(Boolean).map(l=>{const m=l.match(/^(\S+) < ([ⅠⅡⅢABC]?)([\d.]+[a-z]?)(?:#(\d+))?$/);if(!m)throw new Error('借りる行がおかしい '+l);return {n:m[1],s:m[2]?'数学'+m[2]:subj,m:m[3],i:m[4]==null?null:+m[4]}})});IX=null}
// ---- 乱数 ----
function rng(seed){
  let s=seed%2147483647||1;const f=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<5;i++)f();
  const r=(a,b)=>a+Math.floor(f()*(b-a+1));
  r.nz=(a,b)=>{if(!a&&!b)throw new Error('nz');let x;do x=r(a,b);while(!x);return x};
  r.of=a=>a[r(0,a.length-1)];
  r.two=(a,b)=>{const x=r(a,b);let y;do y=r(a,b);while(y===x);return [x,y]};
  r.sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=r(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
  return r;
}
// ---- 式を書く道具 ----
const g=(a,b)=>b?g(b,a%b):Math.abs(a);
const h={
  gcd:g,
  s:n=>n>0?'+'+n:n<0?''+n:'',
  c:(a,v)=>!v?''+a:a===1?v:a===-1?'-'+v:a===0?'0':a+v,          // 係数つきの項
  p:(a,v)=>a===0?'':(a>0?'+':'')+h.c(a,v),                        // 符号つきの項
  pn:n=>n<0?`(${n})`:''+n,
  fr:(a,b)=>{const k=g(a,b)||1;a/=k;b/=k;if(b<0){a=-a;b=-b}return b===1?''+a:`${a<0?'-':''}\\dfrac{${Math.abs(a)}}{${b}}`},
  frv:(a,b,v)=>{const k=g(a,b)||1;a/=k;b/=k;if(b<0){a=-a;b=-b}return b===1?h.c(a,v):`${a<0?'-':''}\\dfrac{${Math.abs(a)}}{${b}}${v}`},
  sf:(a,b)=>{const t=h.fr(a,b);return a===0?'':t[0]==='-'?t:'+'+t},
  sfv:(a,b,v)=>{if(a===0)return '';const t=h.frv(a,b,v);return t[0]==='-'?t:'+'+t},
  sq:n=>{let k=1;for(let i=2;i*i<=n;i++)while(n%(i*i)===0){n/=i*i;k*=i}return [k,n]},
  rt:(n,m=1)=>{const [k,q]=h.sq(n),a=k*m;return q===1?''+a:h.c(a,`\\sqrt{${q}}`)},   // m√n
  // m√n / d
  rtf:(m,n,d)=>{let [k,q]=h.sq(n);let a=k*m;const w=g(a,d)||1;a/=w;d/=w;if(d<0){a=-a;d=-d}const t=q===1?''+Math.abs(a):h.c(Math.abs(a),`\\sqrt{${q}}`);return (a<0?'-':'')+(d===1?t:`\\dfrac{${t}}{${d}}`)},
  poly:(cs,v='x')=>{let t='';const d=cs.length-1;cs.forEach((a,i)=>{if(!a)return;const e=d-i,w=e===0?'':e===1?v:`${v}^{${e}}`;t+=t?h.p(a,w)||'':h.c(a,w)});return (t||'0').replace(/\^\{(\d)\}/g,'^$1')},
  lin:(a,b,v='x')=>h.poly([a,b],v),
  fac:(a,v='x')=>a===0?v:`(${v}${h.s(-a)})`,                       // (x−a)
  C:(n,k)=>{let x=1;for(let i=1;i<=k;i++)x=x*(n-k+i)/i;return Math.round(x)},
  P:(n,k)=>{let x=1;for(let i=0;i<k;i++)x*=n-i;return x},
  F:n=>n<2?1:n*h.F(n-1),
  pi:(a,b)=>{const k=g(a,b)||1;a/=k;b/=k;return a===0?'0':b===1?h.c(a,'\\pi'):`${a<0?'-':''}\\dfrac{${h.c(Math.abs(a),'\\pi')}}{${b}}`},
  vec:(...v)=>`(${v.join(',\\ ')})`,
  uniq:a=>[...new Set(a)]
};
// 度数法の三角比（15の倍数でない代表角）
h.trig=(f,d)=>{
  d=((d%360)+360)%360;const S={0:'0',30:'\\dfrac12',45:'\\dfrac1{\\sqrt2}',60:'\\dfrac{\\sqrt3}2',90:'1'};
  const sg=(v,m)=>v==='0'?'0':(m<0?'-':'')+v;
  if(f==='sin'){const r=d%180,b=r>90?180-r:r;return sg(S[b],d>180?-1:1)}
  if(f==='cos')return h.trig('sin',d+90);
  const r=d%180;if(r===90)return null;const b=r>90?180-r:r;return sg({0:'0',30:'\\dfrac1{\\sqrt3}',45:'1',60:'\\sqrt3'}[b],r>90?-1:1);
};

const W={};`Ⅰ1-2#0;Ⅰ1-3#1,2,4;Ⅰ2-1#1,2,3,5;Ⅰ2-2#0,1,2,3;Ⅰ2-3#6,7;Ⅰ4-2#5;Ⅰ4-3#0,1,2,3,4;Ⅰ4-4#1,2;Ⅰ5-1#1,2;A1-1#0;A1-2#2;A1-3#1;A1-4#0,4;A2-1#3;A3-1#0,3,5;A3-2#0;Ⅱ1-1#4,5;Ⅱ1-2#0,1;Ⅱ1-3#2;Ⅱ1-4#1,2,3,5,6;Ⅱ2-1#5;Ⅱ2-2#4,5;Ⅱ2-3#0,1,2,3;Ⅱ3-2#0,1,6;Ⅱ4-1#4;Ⅱ4-2#3,4,5;Ⅱ5-1#1,3,5;Ⅱ5-2;Ⅱ5-3#1,2,4,5,6;B1-1#1,2,3,4;B1-2;B1-3#0,1,3;B2-1#2;B2-2#0,3;B2-3#0,2,3;Ⅲ1-1#1;Ⅲ1-2#1,2,3;Ⅲ2-1#1,3,4;Ⅲ2-2#0,1,3,4;Ⅲ3-1#0,1;Ⅲ3-2#5;Ⅲ3-3#0,1,2,3;Ⅲ3-4#4;Ⅲ4-1#2,3,4;Ⅲ4-2#1,2,3;Ⅲ4-3;C1-1#1;C1-2#1,2;C1-3#1,2,3;C2-1#1,3;C2-2#0,2,4;C3-1#3,4;C3-2#0,2,3,4`.split(';').forEach(x=>{const [k,a]=x.split('#');W['数学'+k]=a?a.split(',').map(Number):'all'});

// ---- 命題ごとの問題 ----
function index(){
  if(IX)return IX;IX={};const at=k=>IX[k]=IX[k]||{fix:[],dr:[]},own={};
  for(const k in D){const t=D[k];t.memo.forEach(m=>at(t.subj+m.n).fix.push(m));
    t.drill.forEach((d,i)=>{const o={n:d[0],t:d[1],f:d[2],w:W[k]==='all'||!!(W[k]&&W[k].includes(i))};at(t.subj+d[0]).dr.push(o)})}
  for(const k in IX)own[k]=IX[k].dr.slice();
  X.forEach(x=>{x.memo.forEach(m=>at(x.subj+m.n).fix.push(m));
    x.al.forEach(a=>{const o=own[a.s+a.m]||[],p=a.i==null?o:o.slice(a.i,a.i+1);if(!p.length)console.warn('借りる先がない',x.subj,a.n,a.m,a.i);p.forEach(d=>at(x.subj+a.n).dr.push({...d,n:a.n}))})});
  // 同じ問いが重なったら1つにする。書いて解くものは後ろにまわす
  for(const k in IX){const s=new Set();IX[k].fix=IX[k].fix.filter(m=>!s.has(m.q)&&s.add(m.q));IX[k].dr.sort((a,b)=>a.w-b.w);IX[k].sh=plan(IX[k])}
  return IX;
}
// 枚に分ける。暗算でするものは1枚10問くらい，書いて解くものは1枚5問くらい
function plan(t){
  const u=t.fix.map((_,i)=>({i})),q=t.dr.filter(d=>!d.w).length,per=q<2?20:q<4?15:10;
  t.dr.forEach((d,j)=>{for(let c=0;c<(d.w?5:per);c++)u.push({j,w:d.w})});
  const tot=u.reduce((a,x)=>a+(x.w?2:1),0),n=Math.max(1,Math.round(tot/10)),out=Array.from({length:n},()=>({fix:[],dr:{}}));
  let a=0;u.forEach(x=>{const s=out[Math.min(n-1,Math.floor(a*n/tot))];a+=x.w?2:1;if(x.i!=null)s.fix.push(x.i);else s.dr[x.j]=(s.dr[x.j]||0)+1});
  return out;
}
const has=k=>!!index()[k];
const any=()=>rng(Math.floor(Math.random()*2e9)+1);
function make(d,n){
  const r=any(),out=[],seen=new Set();
  for(let c=0;c<n*40&&out.length<n;c++){r.i=out.length;const x=d.f(r);if(!x||seen.has(x[0]))continue;seen.add(x[0]);out.push({n:d.n,q:x[0],a:x[1]})}
  return out;
}
const drillItems=(k,i,n)=>{const d=D[k].drill[i];return make({n:d[0],f:d[2]},n)};
function sheetItems(k,i){
  const t=index()[k],s=t.sh[i];
  return [...any().sh(s.fix).map(x=>t.fix[x]),...Object.keys(s.dr).flatMap(j=>make(t.dr[j],s.dr[j]))];
}
const count=k=>{const t=index()[k];return t?t.sh.reduce((a,s)=>a+s.fix.length+Object.values(s.dr).reduce((x,y)=>x+y,0),0):0};

// ---- 結果 ----
const KEY='kyozai-ktest2';let st={};try{st=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
// p は {id,key}。合格した枚数／全部の枚数
function done(p){const t=index()[p.key];if(!t)return null;const s=st[p.id]||{};return {a:t.sh.filter((_,i)=>s[i]&&s[i][0]===s[i][1]).length,b:t.sh.length,n:t.sh.filter((_,i)=>s[i]).length}}
function mark(p){
  const s=st[p.id]||{},d=done(p);if(d.a===d.b)return 'o';
  let o=0,n=0,bad=false;index()[p.key].sh.forEach((_,i)=>{if(s[i]){o+=s[i][0];n+=s[i][1];if(s[i][0]<s[i][1])bad=true}});
  return bad?(o*2>=n?'t':'x'):null;
}

// ---- 画面 ----
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const tx=s=>esc(mac(s)).replace(/\\br/g,'<br>');
// 1枚を表示する。o={name,items,back,again,end(res)=>HTML}
function sheet(el,o,ctx){
  const its=o.items,res=its.map(()=>null);let sent=false;
  el.innerHTML=`<div class="kt-top"><button type="button" class="kt-back">一覧へ</button><b>${esc(o.name)}</b><span class="kt-s">0/${its.length}</span></div>
  <ol class="kt-l">${its.map((x,i)=>`<li data-i="${i}"><div class="kq">${tx(x.q)}</div><button type="button" class="ka-b">答え</button><div class="ka" hidden><div>${tx(x.a)}</div><div class="kr"><button type="button" data-r="1" aria-label="○">○</button><button type="button" data-r="0" aria-label="×">×</button>${o.one?'':`<a href="#/q/${x.id}">命題を見る</a>`}</div></div></li>`).join('')}</ol>
  <div class="kt-end"></div><div class="kt-g kt-pr"><button type="button" class="kt-b" data-p="1"><b>印刷する</b><span>問題と答え</span></button></div>
  <div class="kt-ans"><h2>答え</h2><ol>${its.map(x=>`<li>${tx(x.a)}</li>`).join('')}</ol></div>`;
  ctx.typeset(el);scrollTo(0,0);
  const end=()=>{
    const y=res.filter(x=>x===1).length,d=res.filter(x=>x!==null).length,e=el.querySelector('.kt-end');el.querySelector('.kt-s').textContent=`${d}/${its.length}`;
    if(d<its.length){e.innerHTML='';return}
    const ok=y===its.length,more=o.end?o.end(y,its.length,res,its,sent):{};sent=true;
    e.innerHTML=`<p class="kt-r">${ok?`${its.length}問すべて○でした。`:`○${y}　×${its.length-y}`}</p>${more.top||''}<div class="kt-g">${more.next||''}${ok?'':`<button type="button" class="kt-b bad" data-x="1"><b>×だけ見直す</b><span>${its.length-y}問</span></button>`}${o.again?`<button type="button" class="kt-b" data-n="1"><b>もう一度</b><span>${o.renew?'数字を変えて':'順番を変えて'}</span></button>`:''}<button type="button" class="kt-b" data-back="1"><b>一覧へ</b><span>ほかの枚を選ぶ</span></button></div>`;
  };
  el.onclick=e=>{
    const t=e.target.closest('button');if(!t)return;const li=t.closest('li[data-i]');
    if(t.classList.contains('ka-b')){t.hidden=true;li.querySelector('.ka').hidden=false;if(ctx.tidy)ctx.tidy(li);return}
    if(t.dataset.r!=null&&li){const i=+li.dataset.i;res[i]=+t.dataset.r;li.dataset.v=res[i];end();return}
    if(t.dataset.p){window.print();return}
    if(t.dataset.x){sheet(el,{name:o.name+'の×',items:its.filter((_,i)=>res[i]===0),back:o.back,one:o.one,again:o.again},ctx);return}
    if(t.dataset.n){o.again();return}
    if(t.dataset.s!=null&&o.go){o.go(+t.dataset.s);return}
    if(t.dataset.back||t.classList.contains('kt-back')){o.back();scrollTo(0,0)}
  };
}
// 命題1つのテスト。ctx.next は同じ節の次の命題 {id,b,t}
function prop(el,p,ctx){
  const t=index()[p.key];
  const go=i=>sheet(el,{name:t.sh.length>1?`${i+1}枚目`:'確認テスト',items:sheetItems(p.key,i),one:true,renew:Object.keys(t.sh[i].dr).length>0,back:()=>prop(el,p,ctx),again:()=>go(i),go,
    end(y,n){
      const s=st[p.id]=st[p.id]||{};s[i]=[y,n];save();const m=mark(p);if(m)ctx.mark(p.id,m);
      const d=done(p),j=t.sh.findIndex((_,x)=>x!==i&&!(s[x]&&s[x][0]===s[x][1]));
      return {top:d.a===d.b?'<p>この命題は，マップで○になりました。</p>':m&&y<n?`<p>この命題は，マップで${m==='t'?'△':'×'}になりました。すべての枚が全問○になると，○になります。</p>`:'',
        next:y===n&&j>=0?`<button type="button" class="kt-b" data-s="${j}"><b>${j+1}枚目へ</b><span>合格 ${d.a}/${d.b}枚</span></button>`:d.a===d.b&&ctx.next?`<a class="kt-b" href="#/c/${ctx.next.id}"><b>次の命題へ</b><span>${esc(ctx.next.b)}</span></a>`:''};
    }},ctx);
  const s=st[p.id]||{};
  el.innerHTML=`<p>答えを出してから「答え」を押し，自分で○×をつけます。全問○になった枚が合格です。全部の枚に合格すると，命題マップでこの命題が○になります。</p>
  <div class="kt-g">${t.sh.map((x,i)=>{const r=s[i],n=x.fix.length+Object.values(x.dr).reduce((a,b)=>a+b,0),ok=r&&r[0]===r[1];return `<button type="button" class="kt-b${ok?' ok':r?' bad':''}" data-s="${i}"><b>${i+1}枚目</b><span>${ok?'合格':r?`前回 ${r[0]}/${r[1]}`:n+'問'}</span></button>`}).join('')}</div>${ctx.foot||''}`;
  ctx.typeset(el);el.onclick=e=>{const b=e.target.closest('button[data-s]');if(b)go(+b.dataset.s)};
}
// 節：命題の一覧と，まぜたテスト。ps は [{id,key,b,t}]
function section(el,ps,ctx){
  ps=ps.filter(p=>has(p.key));
  const mix=(list,name)=>{
    const items=[],seen=new Set(),L=any().sh(list);
    for(let c=0;c<400&&items.length<20;c++){const p=L[c%L.length],t=index()[p.key],r=any(),d=t.dr.length&&(!t.fix.length||r(0,1))?r.of(t.dr):null,x=d?make(d,1)[0]:r.of(t.fix);if(!x||seen.has(x.q))continue;seen.add(x.q);items.push({...x,id:p.id})}
    sheet(el,{name,items,back:()=>section(el,ps,ctx),again:()=>mix(list,name),renew:true,
      end(y,n,res,its){
        const bad=[...new Set(its.filter((_,i)=>res[i]===0).map(x=>x.id))];
        bad.forEach(id=>{const m=ctx.get(id);if(!m||m==='o')ctx.mark(id,'t')});
        return {top:bad.length?`<p>×があった命題です。マップで△にしました。</p><ul class="kt-p">${bad.map(id=>row(ps.find(p=>p.id===id))).join('')}</ul>`:''};
      }},ctx);
  };
  const S={o:'○',t:'△',x:'×'};
  const row=p=>{const d=done(p),m=ctx.get(p.id);return `<li><a href="#/c/${p.id}"><i data-v="${m||''}">${S[m]||''}</i><span><b>${esc(p.b)}</b>${esc(p.t)}</span><em>${d.n?`${d.a}/${d.b}枚`:`${count(p.key)}問`}</em></a></li>`};
  const weak=ps.filter(p=>/[tx]/.test(ctx.get(p.id)||'-'));
  el.innerHTML=`<p>命題ごとのテストです。結果は，命題マップの○△×に入ります。</p>
  <ul class="kt-p">${ps.map(row).join('')}</ul>
  <div class="kt-g"><button type="button" class="kt-b" data-w="all"><b>まぜて20問</b><span>この節の全部から</span></button>${weak.length?`<button type="button" class="kt-b bad" data-w="weak"><b>△と×から20問</b><span>${weak.length}命題</span></button>`:''}</div>`;
  ctx.typeset(el);el.onclick=e=>{const b=e.target.closest('button[data-w]');if(b)b.dataset.w==='all'?mix(ps,'まぜて20問'):mix(weak,'△と×から20問')};
}
return {add,more,has,count,done,prop,section,sheetItems,index,h,D,drillItems,mac};
})();
