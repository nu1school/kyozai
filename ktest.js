'use strict';
// 確認テスト。問題は ktest-1.js〜 にあり，KTest.add(科目,章,節,暗記,計算) で登録する。
//  決まった問題：1行1問「命題番号|問|答」。問は，それだけ読んで何を答えるかが分かる文にする（枚の中で順番が変わる）。
//  数字が変わる問題：[命題番号,'題名',r=>[問,答]]。r で乱数を取るので，開くたびに数字が変わる。
//  テストは命題ごとに作る。中心は，その命題の例題と類題（ctx.load で受け取る）。マップの○△×は例題・類題の結果で決める。
//  上の問題は「数字を変えて練習」（W：紙に書いて解くもの）と「口頭で確認」に使う。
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
  for(const k in IX){const s=new Set();IX[k].fix=IX[k].fix.filter(m=>!s.has(m.q)&&s.add(m.q));const t=IX[k],P=(fix,w)=>plan({fix,dr:t.dr},w);t.sh=[...P([],true),...P(t.fix,false)]}
  return IX;
}
// 枚に分ける。書いて解くもの（w）は1枚5問，口頭でするものは1枚10問くらい
function plan(t,w){
  const u=t.fix.map((_,i)=>({i})),q=t.dr.filter(d=>!d.w).length,per=w?5:q<2?20:q<4?15:10;
  t.dr.forEach((d,j)=>{if(!!d.w===w)for(let c=0;c<per;c++)u.push({j})});
  if(!u.length)return [];
  const n=Math.max(1,Math.round(u.length/(w?5:10))),out=Array.from({length:n},()=>({fix:[],dr:{},w}));
  u.forEach((x,a)=>{const s=out[Math.floor(a*n/u.length)];if(x.i!=null)s.fix.push(x.i);else s.dr[x.j]=(s.dr[x.j]||0)+1});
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
// st[命題id]={枚の番号:[○の数,問題数], p:[○になった数,○に必要な数]}。例題・類題の1問ごとの○△×は ctx.get / ctx.mark（e:命題id，q:類題id）
const KEY='kyozai-ktest3';let st={};try{st=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
const done=p=>(st[p.id]&&st[p.id].p)||null;
const base=L=>L.filter(x=>!x.adv);
// 類題がない命題は，例題のほかに練習と口頭の枚も○の条件にする
const need=(p,L)=>base(L).length<2?index()[p.key].sh.map((_,i)=>i):[];
function judge(p,L,ctx){
  const s=st[p.id]=st[p.id]||{},v=[...base(L).map(x=>{const m=ctx.get(x.key);return m?{o:1,t:.5,x:0}[m]:null}),...need(p,L).map(i=>s[i]?(s[i][0]===s[i][1]?1:s[i][0]*2>=s[i][1]?.5:0):null)];
  const d=v.filter(x=>x!==null),o=v.filter(x=>x===1).length;s.p=[o,v.length];save();
  const m=ctx.get('e:'+p.id)==='x'?'x':o===v.length?'o':d.some(x=>x<1)?(d.reduce((a,b)=>a+b,0)*2>=d.length?'t':'x'):null;
  if(m)ctx.mark(p.id,m);return m;
}

// ---- 画面 ----
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const tx=s=>esc(mac(s)).replace(/\\br/g,'<br>');
const S={o:'○',t:'△',x:'×'},SAY={o:'○',t:'△',x:'×'};
// 1枚を表示する。o={name,items,back,again,set(i,v),end(res,items)=>{top,next}}。例題・類題（html）は○△×，ほかは○×
function sheet(el,o,ctx){
  const its=o.items,res=its.map(()=>null),Q=x=>x.html?x.q:tx(x.q),A=x=>x.html?x.a:tx(x.a),pb=its.some(x=>x.html);
  el.innerHTML=`<div class="kt-top"><button type="button" class="kt-back">一覧へ</button><b>${esc(o.name)}</b><span class="kt-s">0/${its.length}</span></div>
  <ol class="kt-l${pb?' pb':''}">${its.map((x,i)=>`<li data-i="${i}">${x.html?`<p class="kn">${esc(x.name)}${x.adv?'<span class="qadv">発展</span>':''}</p>`:''}<div class="kq">${Q(x)}</div><button type="button" class="ka-b">${x.html?'解答':'答え'}</button><div class="ka" hidden><div>${A(x)}</div><div class="kr">${(x.html?'otx':'ox').split('').map(v=>`<button type="button" data-r="${v}" aria-label="${S[v]}">${S[v]}</button>`).join('')}${o.one?'':`<a href="#/q/${x.id}">命題を見る</a>`}</div></div></li>`).join('')}</ol>
  <div class="kt-end"></div><div class="kt-g kt-pr"><button type="button" class="kt-b" data-p="1"><b>印刷する</b><span>問題と答え</span></button></div>
  <div class="kt-ans${pb?' pb':''}"><h2>答え</h2><ol>${its.map(x=>`<li>${A(x)}</li>`).join('')}</ol></div>`;
  ctx.typeset(el);if(ctx.tidy)ctx.tidy(el);scrollTo(0,0);
  const end=()=>{
    const d=res.filter(x=>x).length,e=el.querySelector('.kt-end');el.querySelector('.kt-s').textContent=`${d}/${its.length}`;
    if(d<its.length){e.innerHTML='';return}
    const c=v=>res.filter(x=>x===v).length,y=c('o'),ok=y===its.length,more=o.end?o.end(res,its):{};
    e.innerHTML=`<p class="kt-r">${ok?`${its.length}問すべて○でした。`:`○${y}　${pb?`△${c('t')}　`:''}×${c('x')}`}</p>${more.top||''}<div class="kt-g">${more.next||''}${ok?'':`<button type="button" class="kt-b bad" data-x="1"><b>${pb?'△と×':'×'}だけもう一度</b><span>${its.length-y}問</span></button>`}${o.again?`<button type="button" class="kt-b" data-n="1"><b>${o.renew?'もう1枚':'もう一度'}</b><span>${o.renew||'はじめから'}</span></button>`:''}<button type="button" class="kt-b" data-back="1"><b>一覧へ</b><span>ほかの枚を選ぶ</span></button></div>`;
  };
  el.onclick=e=>{
    const t=e.target.closest('button');if(!t)return;const li=t.closest('li[data-i]');
    if(t.classList.contains('ka-b')){t.hidden=true;li.querySelector('.ka').hidden=false;if(ctx.tidy)ctx.tidy(li);return}
    if(t.dataset.r&&li){const i=+li.dataset.i;res[i]=t.dataset.r;li.dataset.v=res[i];if(o.set)o.set(its[i],res[i]);end();return}
    if(t.dataset.p){window.print();return}
    if(t.dataset.x){sheet(el,{...o,items:its.filter((_,i)=>res[i]!=='o'),end:pb?o.end:null},ctx);return}
    if(t.dataset.n){o.again();return}
    if(t.dataset.s&&o.go){o.go(t.dataset.s);return}
    if(t.dataset.back||t.classList.contains('kt-back')){o.back();scrollTo(0,0)}
  };
}
const chunk=(L,k)=>{const n=Math.ceil(L.length/k),o=[];for(let i=0;i<n;i++)o.push(L.slice(Math.floor(L.length*i/n),Math.floor(L.length*(i+1)/n)));return o};
// 命題1つのテスト。ctx.load(id)=>[{key,name,adv,q,a,html:true}]（先頭が例題），ctx.next は同じ節の次の命題 {id,b,t}
async function prop(el,p,ctx){
  el.innerHTML='<p>読み込み中…</p>';el.onclick=null;
  const L=await ctx.load(p.id);if(!el.isConnected)return;
  const t=index()[p.key],s=st[p.id]=st[p.id]||{},nd=need(p,L),sheets=[...chunk(base(L),5),...chunk(L.filter(x=>x.adv),5)],W=t.sh.map((x,i)=>i).filter(i=>t.sh[i].w),K=t.sh.map((x,i)=>i).filter(i=>!t.sh[i].w);
  const home=()=>prop(el,p,ctx),say=m=>m?`<p>この命題は，マップで${SAY[m]}になりました。</p>`:'';
  const nextB=()=>ctx.get(p.id)==='o'&&ctx.next?`<a class="kt-b" href="#/c/${ctx.next.id}"><b>次の命題へ</b><span>${esc(ctx.next.b)}</span></a>`:'';
  const name=i=>t.sh[i].w?`数字を変えて練習${W.length>1?` ${W.indexOf(i)+1}枚目`:''}`:`口頭で確認${K.length>1?` ${K.indexOf(i)+1}枚目`:''}`;
  const pg=(items,nm,i)=>sheet(el,{name:nm,items,one:true,back:home,go,again:()=>pg(items,nm,i),set:(x,v)=>ctx.mark(x.key,v),
    end(){const m=judge(p,L,ctx),j=sheets.findIndex((c,k)=>k!==i&&c.some(x=>!x.adv&&ctx.get(x.key)!=='o'));
      return {top:say(m),next:nextB()||(j>=0?`<button type="button" class="kt-b" data-s="p${j}"><b>例題・類題の${j+1}枚目へ</b><span>${sheets[j].length}問</span></button>`:nd.length&&m!=='o'?`<button type="button" class="kt-b" data-s="${nd.find(k=>!(s[k]&&s[k][0]===s[k][1]))??nd[0]}"><b>短い問題へ</b><span>この命題は類題がないので，ここまでで○になります</span></button>`:'')}}},ctx);
  function go(k){
    if(k[0]==='p'){const i=+k.slice(1);return pg(sheets[i],`例題・類題${sheets.length>1?` ${i+1}枚目`:''}`,i)}
    if(k==='bad')return pg(L.filter(x=>/[tx]/.test(ctx.get(x.key)||'-')),'△と×だけ',-1);
    const i=+k;sheet(el,{name:name(i),items:sheetItems(p.key,i),one:true,renew:Object.keys(t.sh[i].dr).length?'数字を変えて':'',back:home,again:()=>go(k),go,
      end(res){s[i]=[res.filter(x=>x==='o').length,res.length];save();return {top:nd.length?say(judge(p,L,ctx)):'',next:nextB()}}},ctx);
  }
  const bad=L.filter(x=>/[tx]/.test(ctx.get(x.key)||'-')).length;
  const B=(k,nm,sub,c)=>`<button type="button" class="kt-b${c}" data-s="${k}"><b>${nm}</b><span>${sub}</span></button>`;
  const pB=(c,i)=>{const m=c.map(x=>ctx.get(x.key)),o=m.filter(x=>x==='o').length,n=m.filter(Boolean).length;return B('p'+i,c[0].adv?'発展':`${i+1}枚目`,n?m.map(x=>S[x]||'・').join(''):`${c[0].key[0]==='e'?'例題'+(c.length>1?`と類題${c.length-1}問`:''):`類題${c.length}問`}`,o===c.length?' ok':n&&m.some(x=>x&&x!=='o')?' bad':'')};
  const sB=(i,k)=>{const r=s[i],x=t.sh[i],n=x.fix.length+Object.values(x.dr).reduce((a,b)=>a+b,0),ok=r&&r[0]===r[1];return B(i,`${k+1}枚目`,ok?'全問○':r?`前回 ○${r[0]}/${r[1]}`:n+'問',ok?' ok':r?' bad':'')};
  el.innerHTML=`<p>解いてから解答を開き，自分で○△×をつけます。${nd.length?'この命題には類題がないので，例題と下の短い問題がすべて○になると，命題マップで○になります。':'例題と類題がすべて○になると，命題マップでこの命題が○になります。'}</p>
  <h2>例題・類題</h2><div class="kt-g">${sheets.map(pB).join('')}${bad&&bad<L.length?B('bad','△と×だけ',bad+'問',' bad'):''}</div>
  ${W.length?`<h2>数字を変えて練習</h2><div class="kt-g">${W.map(sB).join('')}</div>`:''}
  <h2>口頭で確認</h2><div class="kt-g">${K.map(sB).join('')}</div>${ctx.foot||''}`;
  el.onclick=e=>{const b=e.target.closest('button[data-s]');if(b)go(b.dataset.s)};
}
// 節：命題の一覧と，まぜたテスト。ps は [{id,key,b,t}]
function section(el,ps,ctx){
  ps=ps.filter(p=>has(p.key));
  const row=p=>{const d=done(p),m=ctx.get(p.id);return `<li><a href="#/c/${p.id}"><i data-v="${m||''}">${S[m]||''}</i><span><b>${esc(p.b)}</b>${esc(p.t)}</span><em>${d?`${d[0]}/${d[1]}`:''}</em></a></li>`};
  const home=()=>section(el,ps,ctx),at=id=>ps.find(p=>p.id===id);
  // 例題・類題から10問。△×がついた問題，まだの問題の順に選ぶ
  const probs=async(list,name)=>{
    el.innerHTML='<p>読み込み中…</p>';const all={};await Promise.all(list.map(async p=>{all[p.id]=(await ctx.load(p.id)).map(x=>({...x,id:p.id}))}));if(!el.isConnected)return;
    const rk=x=>({t:0,x:0,o:2}[ctx.get(x.key)]??1),items=any().sh(list.flatMap(p=>base(all[p.id]))).sort((a,b)=>rk(a)-rk(b)).slice(0,10).map(x=>({...x,name:at(x.id).b+'　'+x.name}));
    sheet(el,{name,items,back:home,again:()=>probs(list,name),renew:'問題を変えて',set:(x,v)=>ctx.mark(x.key,v),
      end(res,its){const ids=[...new Set(its.map(x=>x.id))];ids.forEach(id=>judge(at(id),all[id],ctx));return {top:`<p>解いた問題の命題です。</p><ul class="kt-p">${ids.map(id=>row(at(id))).join('')}</ul>`}}},ctx);
  };
  const oral=()=>{
    const items=[],seen=new Set(),L=any().sh(ps);
    for(let c=0;c<400&&items.length<20;c++){const p=L[c%L.length],t=index()[p.key],r=any(),q=t.dr.filter(d=>!d.w),d=q.length&&(!t.fix.length||r(0,1))?r.of(q):null,x=d?make(d,1)[0]:t.fix.length?r.of(t.fix):null;if(!x||seen.has(x.q))continue;seen.add(x.q);items.push({...x,id:p.id})}
    sheet(el,{name:'口頭で20問',items,back:home,again:oral,renew:'問題を変えて',
      end(res,its){const b=[...new Set(its.filter((_,i)=>res[i]==='x').map(x=>x.id))];return {top:b.length?`<p>×があった命題です。</p><ul class="kt-p">${b.map(id=>row(at(id))).join('')}</ul>`:''}}},ctx);
  };
  const weak=ps.filter(p=>/[tx]/.test(ctx.get(p.id)||'-'));
  el.innerHTML=`<p>命題を選ぶと，その例題と類題のテストが開きます。結果は，命題マップの○△×に入ります。</p>
  <ul class="kt-p">${ps.map(row).join('')}</ul>
  <h2>この節をまぜて</h2><div class="kt-g"><button type="button" class="kt-b" data-w="all"><b>例題・類題を10問</b><span>△×とまだの問題から</span></button>${weak.length?`<button type="button" class="kt-b bad" data-w="weak"><b>△と×の命題を10問</b><span>${weak.length}命題</span></button>`:''}<button type="button" class="kt-b" data-w="oral"><b>口頭で20問</b><span>この節の全部から</span></button></div>`;
  ctx.typeset(el);el.onclick=e=>{const b=e.target.closest('button[data-w]');if(!b)return;const w=b.dataset.w;w==='oral'?oral():probs(w==='all'?ps:weak,w==='all'?'例題・類題を10問':'△と×の命題')};
}
return {add,more,has,count,done,prop,section,sheetItems,index,h,D,drillItems,mac};
})();
