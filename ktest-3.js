'use strict';
// 確認テストの問題：数学Ⅲ・数学C
(function(){
const BS='\\';
const A=KTest.add,R=String.raw,{gcd,s,c,p,pn,fr,frv,sf,sfv,rt,rtf,sq,poly,lin,C,P,F,trig,vec,uniq,pi}=KTest.h;
const cx=(a,b)=>b===0?''+a:a===0?c(b,'i'):`${a}${p(b,'i')}`;
const L=R`\displaystyle\lim`,I=R`\displaystyle\int`+' ';
const red=(n,d)=>{const g=gcd(n,d)||1;return [n/g,d/g]};

A('数学Ⅲ',1,1,R`
1.1.2|$\{a_n\}$ が $\alpha$ に収束することを記号で書け。|$\displaystyle\lim_{n\to\infty}a_n=\alpha$
1.1.3|数列の発散のしかたを3つ答えよ。|正の無限大に発散，負の無限大に発散，振動
1.1.5|数列の極限で出てくる不定形を4つ答えよ。|$\infty-\infty,\ \infty\times0,\ \dfrac\infty\infty,\ \dfrac00$
1.1.5|$a_n\to\infty$ のとき，$\dfrac1{a_n}$ の極限値は？|$0$
1.1.4|$a_n\to\alpha,\ b_n\to\beta$ のとき，$a_nb_n$ の極限値は？|$\alpha\beta$
1.1.4|$a_n\to\alpha,\ b_n\to\beta\ (\beta\neq0)$ のとき，$\dfrac{a_n}{b_n}$ の極限値は？|$\dfrac\alpha\beta$（$\beta\neq0$）
1.1.6|分数式の極限（$n\to\infty$）は，まずどうするか。|分母の最高次の項で，分母・分子を割る
1.1.6|多項式の極限（$n\to\infty$）は，まずどうするか。|最高次の項でくくる
1.1.7|$\sqrt{\ \ }$ を含む $\infty-\infty$ は，まずどうするか。|有理化する
1.1.8|数列のはさみうちの原理を書け。|$a_n\leqq c_n\leqq b_n$ で $a_n\to\alpha,\ b_n\to\alpha$ ならば $c_n\to\alpha$
1.1.10|$r>1$ のとき，$\displaystyle\lim_{n\to\infty}r^n$ を求めよ。|$\infty$
1.1.10|$r=1$ のとき，$\displaystyle\lim_{n\to\infty}r^n$ を求めよ。|$1$
1.1.10|$\abs{r}<1$ のとき，$\displaystyle\lim_{n\to\infty}r^n$ を求めよ。|$0$
1.1.10|$r\leqq-1$ のとき，数列 $\{r^n\}$ の極限はどうなるか。|振動する（極限はない）
1.1.11|$\{r^n\}$ が収束する条件は？|$-1<r\leqq1$
1.1.11|$\{ar^{n-1}\}$ が収束する条件は？|$a=0$ または $-1<r\leqq1$
1.1.12|$r^n$ を含む分数式の極限を求めるとき，分母・分子を何で割るか。|底の絶対値が最も大きい累乗
1.1.14|$\abs{a_{n+1}-\alpha}\leqq k\abs{a_n-\alpha}$（$0<k<1$）から何がいえるか。|$\abs{a_n-\alpha}\leqq k^{n-1}\abs{a_1-\alpha}$ なので $a_n\to\alpha$
`,[
['1.1.6','分数式の極限',r=>{const a=r.nz(-5,5),k=r(1,5),v=r(0,2),b=r(-5,5),d=r(-5,5),e=r.nz(-5,5);const T=[[poly([a,b,d],'n'),poly([k,e,1],'n'),fr(a,k)],[lin(a,b,'n'),poly([k,e,d],'n'),'0'],[poly([a,b,d],'n'),lin(k,e,'n'),a>0?R`\infty`:R`-\infty`]][v];return [`$${L}_{n\\to\\infty}\\dfrac{${T[0]}}{${T[1]}}$`,`$${T[2]}$`]}],
['1.1.7','有理化する極限',r=>{const a=r.nz(-9,9),b=r(-5,5),v=r(0,1);return v?[`$${L}_{n\\to\\infty}(\\sqrt{${poly([1,a,b],'n')}}-n)$`,`$${fr(a,2)}$`]:[`$${L}_{n\\to\\infty}\\sqrt n(\\sqrt{n${s(Math.abs(a)+1)}}-\\sqrt n)$`,`$${fr(Math.abs(a)+1,2)}$`]}],
['1.1.12','$r^n$ を含む極限',r=>{const [x,y]=r.two(2,7),a=r.nz(-4,4),b=r.nz(-4,4),k=r(1,4),d=r.nz(-4,4);const M=Math.max(x,y),m=Math.min(x,y),e=r(0,1);return (()=>{const T=(q,b0,ex)=>`${q===1?'':q===-1?'-':q+'\\cdot '}${b0}^{${ex}}`;const S=(q,b0,ex)=>(q>0?'+':'')+T(q,b0,ex);return [`$${L}_{n\\to\\infty}\\dfrac{${T(a,M,e?'n+1':'n')}${S(b,m,'n')}}{${T(k,M,'n')}${S(d,m,'n')}}$`,`$${fr(a*(e?M:1),k)}$`]})()}],
['1.1.11','収束する $x$ の範囲',r=>{const a=r(1,4),b=r(-4,4),v=r(0,1);if(!b&&a===1)return null;const q=b?`\\left(\\dfrac{x${s(b)}}{${a===1?2:a}}\\right)`:`\\left(\\dfrac{x}{${a}}\\right)`,A2=a===1?2:a;return [`数列 $\\left\\{${q}^n\\right\\}$ が収束する $x$ の範囲`,`$${-A2-b}<x\\leqq${A2-b}$`]}],
['1.1.13','漸化式と極限',r=>{const [n,d]=r.of([[1,2],[1,3],[2,3],[1,4],[3,4],[-1,2],[-1,3]]),al=r(-5,5),a=al+r.nz(-4,4),q=al*(d-n);return [`$a_1=${a},\\ a_{n+1}=${frv(n,d,'a_n')}${sf(q,d)}$ のとき $${L}_{n\\to\\infty}a_n$`,`$${al}$`]}]
]);

A('数学Ⅲ',1,2,R`
1.2.1|無限級数の和とは？|部分和 $S_n$ の極限値
1.2.3|無限等比級数 $\displaystyle\sum_{n=1}^\infty ar^{n-1}$ の和は？（$\abs{r}<1$）|$\dfrac a{1-r}$
1.2.3|無限等比級数 $\displaystyle\sum_{n=1}^\infty ar^{n-1}$ が収束する条件は？|$a=0$ または $\abs{r}<1$
1.2.3|$a\neq0,\ \abs{r}\geqq1$ のとき，無限等比級数 $\displaystyle\sum_{n=1}^\infty ar^{n-1}$ は収束するか，発散するか。|発散する
1.2.7|$\displaystyle\sum a_n$ が収束するとき，$\displaystyle\lim_{n\to\infty}a_n$ を求めよ。|$0$
1.2.7|$\{a_n\}$ が $0$ に収束しないとき，無限級数 $\displaystyle\sum a_n$ は収束するか，発散するか。|発散する
1.2.7|$\displaystyle\lim_{n\to\infty}a_n=0$ ならば $\displaystyle\sum a_n$ は収束するか。|収束するとは限らない（例 $\displaystyle\sum\dfrac1n$）
1.2.2|無限級数の和を求める手順は？|部分和 $S_n$ を求め，$n\to\infty$ とする
1.2.6|$\displaystyle\sum a_n=S,\ \sum b_n=T$ のとき，$\displaystyle\sum(ka_n+lb_n)$ を $S,\ T$ で表せ。|$kS+lT$
1.2.8|無限級数の部分和で，$S_{2n}$ と $S_{2n-1}$ の極限が一致しないとき，級数は収束するか，発散するか。|発散する
1.2.9|$r>1$ のとき，$\displaystyle\lim_{n\to\infty}\dfrac n{r^n}$ を求めよ。|$0$
`,[
['1.2.3','無限等比級数の和',r=>{const a=r.nz(-6,6),[n,d]=r.of([[1,2],[1,3],[2,3],[1,4],[3,4],[-1,2],[-1,3],[-2,3],[2,5],[-3,4],[3,2],[-4,3]]);const conv=Math.abs(n)<d;return [`初項 $${a}$，公比 $${fr(n,d)}$ の無限等比級数`,conv?`収束し，和は $${fr(a*d,d-n)}$`:'発散する']}],
['1.2.2','部分和を求めて極限',r=>{const a=r(1,4),d=r(1,3);return [`$\\displaystyle\\sum_{n=1}^\\infty\\dfrac1{(${lin(d,a-d,'n')})(${lin(d,a,'n')})}$`.replace(/\(n\)/g,'n'),`$${fr(1,a*d)}$`]}],
['1.2.6','等比級数の和・差',r=>{const [b,k]=r.two(3,7),x=r(1,b-1>3?3:b-1),y=r(1,2),e=r.of([1,-1]);return [`$\\displaystyle\\sum_{n=1}^\\infty\\left(\\dfrac{${x}}{${b}^n}${e>0?'+':'-'}\\dfrac{${y}}{${k}^n}\\right)$`,`$${fr(x*(k-1)+e*y*(b-1),(b-1)*(k-1))}$`]}],
['1.2.3','収束する $x$ の範囲',r=>{const a=r.nz(-5,5),v=r(0,1);return v?[`無限等比級数 $1+(x${s(a)})+(x${s(a)})^2+\\cdots$ が収束する $x$ の範囲と和`,`$${-1-a}<x<${1-a}$，和 $\\dfrac1{${lin(-1,1-a)}}$`]:[`無限等比級数 $x+x(${lin(1,a)})+x(${lin(1,a)})^2+\\cdots$ が収束する $x$ の範囲`,a===-1?'$0\\leqq x<2$':a===1?'$-2<x\\leqq0$':(-1-a<0&&0<1-a)?`$${-1-a}<x<${1-a}$`:`$x=0,\\ ${-1-a}<x<${1-a}$`]}],
['1.2.7','収束か発散か',r=>{const a=r(1,5),b=r(1,5),k=r(1,5),v=r(0,2);if(v===0)return [`$\\displaystyle\\sum_{n=1}^\\infty\\dfrac{${c(a,'n')}}{${lin(b,k,'n')}}$`,`第 $n$ 項が $${fr(a,b)}$ に近づき，$0$ にならないので発散する`];if(v===1)return [`$\\displaystyle\\sum_{n=1}^\\infty(\\sqrt{n${s(k)}}-\\sqrt{n${s(k-1)}})$`,`部分和が $\\sqrt{n${s(k)}}-${rt(k)}$ なので発散する`];return [`$\\displaystyle\\sum_{n=1}^\\infty${a+1}\\left(-\\dfrac1{${b+1}}\\right)^{n-1}$`,`収束し，和は $${fr((a+1)*(b+1),b+2)}$`]}]
]);

A('数学Ⅲ',2,1,R`
2.1.2|$y=\dfrac k{x-p}+q$ の漸近線は？|$x=p$ と $y=q$
2.1.2|$y=\dfrac kx$ で $k>0$ のとき，グラフがある象限は？|第1，第3象限
2.1.3|$y=\dfrac{ax+b}{cx+d}$ のグラフをかくとき，まずどう変形するか。|分子を分母で割って $\dfrac k{x-p}+q$ の形にする
2.1.6|$y=\sqrt{ax}$（$a>0$）の定義域と値域は？|$x\geqq0,\ y\geqq0$
2.1.6|$y=\sqrt{ax+b}$ は $y=\sqrt{ax}$ をどう移動したものか。|$x$ 軸方向に $-\dfrac ba$ だけ平行移動
2.1.7|無理方程式を2乗して解いたあと，必要なことは？|もとの方程式に代入して確かめる
2.1.10|逆関数を求める手順は？|値域を確かめる → $x$ について解く → $x$ と $y$ を入れかえる
2.1.11|$y=f(x)$ と $y=f^{-1}(x)$ のグラフの関係は？|直線 $y=x$ に関して対称
2.1.11|逆関数の定義域と値域は，もとの関数の何か。|定義域はもとの値域，値域はもとの定義域
2.1.11|$b=f(a)$ のとき，$f^{-1}(b)$ の値は？|$a$
2.1.12|合成関数 $(g\circ f)(x)$ を，$f$ と $g$ を使って表せ。|$g(f(x))$
2.1.13|$(f^{-1}\circ f)(x)$ を簡単にせよ。|$x$
2.1.12|$g\circ f$ と $f\circ g$ は等しいか。|一般には等しくない
2.1.9|逆関数をもつのは，どんな関数か。|値域のどの $y$ にも，$x$ がただ1つ対応する関数
`,[
['2.1.3','分数関数を変形して漸近線',r=>{const q=r(-4,4),p0=r.nz(-4,4),k=r.nz(-6,6);if(!q&&0)return null;return [`$y=\\dfrac{${lin(q,k-p0*q)}}{x${s(-p0)}}$ の漸近線`,`$y=\\dfrac{${k}}{x${s(-p0)}}${s(q)}$ より $x=${p0},\\ y=${q}$`]}],
['2.1.10','逆関数',r=>{const v=r(0,2);if(v===0){const a=r.nz(-5,5),b=r(-6,6);if(Math.abs(a)===1)return null;return [`$y=${lin(a,b)}$ の逆関数`,`$y=${frv(1,a,'x')}${sf(-b,a)}$`]}if(v===1){const a=r.nz(-4,4),b=r(-4,4),d=r.nz(-4,4),k=r(1,3);if(a*d-b*k===0)return null;return [`$y=\\dfrac{${lin(a,b)}}{${lin(k,d)}}$ の逆関数`,`$y=\\dfrac{${lin(-d,b)}}{${lin(k,-a)}}$`]}const b=r(-5,5);return [`$y=x^2${s(b)}\\ (x\\geqq0)$ の逆関数`,`$y=\\sqrt{x${s(-b)}}$`]}],
['2.1.12','合成関数',r=>{const [a,b,k,d]=[r.nz(-3,3),r(-4,4),r(1,2),r(-4,4)],e=r(0,1);return e?[`$f(x)=${lin(a,b)},\\ g(x)=${poly([k,0,d])}$ のとき $(g\\circ f)(x)$`,`$${poly([k*a*a,2*k*a*b,k*b*b+d])}$`]:[`$f(x)=${lin(a,b)},\\ g(x)=${poly([k,0,d])}$ のとき $(f\\circ g)(x)$`,`$${poly([a*k,0,a*d+b])}$`]}],
['2.1.7','無理方程式',r=>{const x=r(-4,6),m=r(1,2),y=r(0,5),a=r.nz(-4,4);const n=y-m*x,b=y*y-a*x;/* sqrt(ax+b)=mx+n */const B=2*m*n-a,D=B*B-4*m*m*(n*n-b),q=Math.sqrt(D);if(D<0||!Number.isInteger(q))return null;const S=uniq([(-B+q)/(2*m*m),(-B-q)/(2*m*m)]).filter(t=>m*t+n>=-1e-9);if(S.some(t=>!Number.isInteger(t)))return null;return [`$\\sqrt{${lin(a,b)}}=${lin(m,n)}$`,`$x=${S.sort((u,w)=>u-w).join(',\\ ')}$`]}],
['2.1.4','分数不等式',r=>{const p0=r(-4,4),k=r(1,6),m=r(1,3);if(k%m)return null;const x=p0+k/m;return r(0,1)?[`$\\dfrac{${k}}{${p0?`x${s(-p0)}`:'x'}}>${m}$`,`$${p0}<x<${x}$`]:[`$\\dfrac{${k}}{${p0?`x${s(-p0)}`:'x'}}<${m}$`,`$x<${p0},\\ ${x}<x$`]}]
]);

A('数学Ⅲ',2,2,R`
2.2.18|$\displaystyle\lim_{x\to0}\dfrac{\sin x}x$ を求めよ。|$1$
2.2.18|$\displaystyle\lim_{x\to0}\dfrac x{\sin x}$ を求めよ。|$1$
2.2.19|$\displaystyle\lim_{x\to0}\dfrac{\tan x}x$ を求めよ。|$1$
2.2.19|$\displaystyle\lim_{x\to0}\dfrac{1-\cos x}{x^2}$ を求めよ。|$\dfrac12$
2.2.19|$\displaystyle\lim_{x\to0}\dfrac{1-\cos x}x$ を求めよ。|$0$
2.2.10|$\displaystyle\lim_{x\to a}f(x)=\alpha$ となる条件を，片側極限でいうと？|右側極限と左側極限がともに $\alpha$
2.2.14|$a>1$ のとき $\displaystyle\lim_{x\to\infty}a^x,\ \lim_{x\to-\infty}a^x$ は？|順に $\infty,\ 0$
2.2.14|$0<a<1$ のとき $\displaystyle\lim_{x\to\infty}a^x,\ \lim_{x\to-\infty}a^x$ は？|順に $0,\ \infty$
2.2.14|$a>1$ のとき $\displaystyle\lim_{x\to\infty}\log_ax,\ \lim_{x\to+0}\log_ax$ は？|順に $\infty,\ -\infty$
2.2.8|$\displaystyle\lim_{x\to+0}\dfrac1x,\ \lim_{x\to-0}\dfrac1x$ は？|順に $\infty,\ -\infty$
2.2.6|$\displaystyle\lim_{x\to a}\dfrac{f(x)}{g(x)}=\alpha$ で $g(x)\to0$ のとき，必要な条件は？|$\displaystyle\lim_{x\to a}f(x)=0$
2.2.13|$x\to-\infty$ の極限で，まちがいを防ぐ置き換えは？|$x=-t$ とおき，$t\to\infty$ にする
2.2.13|$x<0$ のとき，$\sqrt{x^2}$ を，根号を使わずに表せ。|$-x$
2.2.22|$f(x)$ が $x=a$ で連続である条件は？|$\displaystyle\lim_{x\to a}f(x)=f(a)$
2.2.23|ガウス記号 $[x]$ の意味は？|$x$ を超えない最大の整数
2.2.23|$[x]$ と $x$ の大小関係を不等式で表せ。|$x-1<[x]\leqq x$
2.2.29|中間値の定理は？|閉区間 $[a,\ b]$ で連続で $f(a)\neq f(b)$ ならば，$f(a)$ と $f(b)$ の間の任意の値 $k$ に対し $f(c)=k$ となる $c$ が $a<c<b$ にある
2.2.30|方程式 $f(x)=0$ が $a<x<b$ に解をもつことを中間値の定理で示すとき，確かめる条件は？|$[a,\ b]$ で連続で，$f(a)$ と $f(b)$ が異符号
2.2.27|$n\to\infty$ のときの $x^{2n}$ の極限で，$x$ の場合分けの境目は？|$\abs{x}<1,\ \abs{x}=1,\ \abs{x}>1$
2.2.28|閉区間で連続な関数について，必ずいえることは？|最大値と最小値をもつ
`,[
['2.2.4','因数分解する $\\dfrac00$',r=>{const [a,b]=r.two(-5,5),k=r(-5,5);if(k===a||k===b)return null;return [`$${L}_{x\\to${a}}\\dfrac{${poly([1,-a-b,a*b])}}{${poly([1,-a-k,a*k])}}$`,`$${fr(a-b,a-k)}$`]}],
['2.2.5','有理化する $\\dfrac00$',r=>{const k=r(1,5),a=r(-3,5),b=k*k-a;if(r(0,1))return [`$${L}_{x\\to${a}}\\dfrac{\\sqrt{x${s(b)}}-${k}}{${a?`x${s(-a)}`:'x'}}$`,`$${fr(1,2*k)}$`];return [`$${L}_{x\\to${a}}\\dfrac{${a?`x${s(-a)}`:'x'}}{\\sqrt{x${s(b)}}-${k}}$`,`$${2*k}$`]}],
['2.2.20','三角関数の極限',r=>{const [a,b]=r.two(1,7),v=r(0,4);const q=[[R`\dfrac{\sin ${c(a,'x')}}{${c(b,'x')}}`,fr(a,b)],[R`\dfrac{\sin ${c(a,'x')}}{\sin ${c(b,'x')}}`,fr(a,b)],[R`\dfrac{\tan ${c(a,'x')}}{\sin ${c(b,'x')}}`,fr(a,b)],[R`\dfrac{1-\cos ${c(a,'x')}}{${c(b===1?1:b,'x^2')}}`,fr(a*a,2*b)],[R`\dfrac{x\sin ${c(a,'x')}}{1-\cos ${c(b,'x')}}`,fr(2*a,b*b)]][v];return [`$${L}_{x\\to0}${q[0]}$`,`$${q[1]}$`]}],
['2.2.12','$x\\to\\pm\\infty$ の極限',r=>{const a=r.nz(-5,5),k=r(1,5),b=r(-5,5),d=r.nz(-5,5),v=r(0,2);if(v===0)return [`$${L}_{x\\to-\\infty}\\dfrac{${poly([a,b,1])}}{${poly([k,d,0])}}$`,`$${fr(a,k)}$`];if(v===1)return [`$${L}_{x\\to\\infty}(\\sqrt{${poly([1,2*a,b])}}-x)$`,`$${a}$`];return [`$${L}_{x\\to-\\infty}(\\sqrt{${poly([1,2*a,b])}}+x)$`,`$${-a}$`]}],
['2.2.7','極限値をもつ条件',r=>{const a=r.nz(-3,3),al=r.nz(-5,5);/* x^2+px+q=(x-a)(x-b), limit a-b=al */const b=a-al;return [`$${L}_{x\\to${a}}\\dfrac{x^2+px+q}{x${s(-a)}}=${al}$ を満たす $p,\\ q$`,`$p=${-a-b},\\ q=${a*b}$`]}],
['2.2.9','右側極限・左側極限',r=>{const a=r(-4,4),k=r.nz(-3,3),v=r(0,2),D=a?`x${s(-a)}`:'x';if(v===0)return [`$${L}_{x\\to${a||''}+0}\\dfrac{${k}}{${D}}$ と $${L}_{x\\to${a||''}-0}\\dfrac{${k}}{${D}}$`,k>0?R`順に $\infty,\ -\infty$`:R`順に $-\infty,\ \infty$`];if(v===1)return [`$${L}_{x\\to${a||''}+0}[x]$ と $${L}_{x\\to${a||''}-0}[x]$`,`順に $${a},\\ ${a-1}$`];return [`$${L}_{x\\to${a||''}+0}\\dfrac{|${D}|}{${D}}$ と $${L}_{x\\to${a||''}-0}\\dfrac{|${D}|}{${D}}$`,'順に $1,\\ -1$']}]
]);

A('数学Ⅲ',3,1,R`
3.1.1|微分係数 $f'(a)$ の定義は？|$\displaystyle\lim_{h\to0}\dfrac{f(a+h)-f(a)}h$
3.1.6|導関数 $f'(x)$ の定義は？|$\displaystyle\lim_{h\to0}\dfrac{f(x+h)-f(x)}h$
3.1.2|$f(x)$ が $x=a$ で微分可能ならば，$x=a$ で何がいえるか。|連続である
3.1.2|連続ならば微分可能といえるか。|いえない（例 $y=\abs{x}$ の $x=0$）
3.1.10|$\{f(x)g(x)\}'$ を求めよ。|$f'(x)g(x)+f(x)g'(x)$
3.1.11|$\left\{\dfrac{f(x)}{g(x)}\right\}'$ を求めよ。|$\dfrac{f'(x)g(x)-f(x)g'(x)}{\{g(x)\}^2}$
3.1.11|$\left\{\dfrac1{g(x)}\right\}'$ を求めよ。|$-\dfrac{g'(x)}{\{g(x)\}^2}$
3.1.13|合成関数 $f(g(x))$ の導関数を書け。|$f'(g(x))\,g'(x)$
3.1.13|$y=f(u),\ u=g(x)$ のとき，$\dfrac{dy}{dx}$ を $\dfrac{dy}{du}$ と $\dfrac{du}{dx}$ で表せ。|$\dfrac{dy}{du}\cdot\dfrac{du}{dx}$
3.1.15|逆関数の微分で，$\dfrac{dy}{dx}$ を $\dfrac{dx}{dy}$ で表せ。|$\dfrac1{\ \frac{dx}{dy}\ }$
3.1.16|$r$ が有理数のとき，$(x^r)'$ を求めよ。|$rx^{r-1}$
3.1.16|$(\sqrt x)'$ を求めよ。|$\dfrac1{2\sqrt x}$
3.1.12|$\left(\dfrac1x\right)'$ を求めよ。|$-\dfrac1{x^2}$
3.1.12|$\left(\dfrac1{x^n}\right)'$ を求めよ。|$-\dfrac n{x^{n+1}}$
3.1.14|$[\{f(x)\}^n]'$ を計算せよ。|$n\{f(x)\}^{n-1}f'(x)$
3.1.14|$\{f(ax+b)\}'$ を求めよ。|$af'(ax+b)$
3.1.14|$(\sqrt{f(x)})'$ を求めよ。|$\dfrac{f'(x)}{2\sqrt{f(x)}}$
3.1.3|$f(x)$ が $x=a$ で微分可能かどうかは，何を比べて調べるか。|$h\to+0$ と $h\to-0$ のときの平均変化率の極限が一致するか比べる
`,[
['3.1.10','積の微分',r=>{const [a,b,k,d]=[r(1,4),r.nz(-4,4),r(1,3),r.nz(-4,4)];return [`$y=(${lin(a,b)})(${poly([k,0,d])})$`,`$y'=${poly([3*a*k,2*b*k,a*d])}$`]}],
['3.1.11','商の微分',r=>{const [a,b,k,d]=[r(-4,4),r(-4,4),r(1,3),r.nz(-4,4)];if(!a&&!b||a*d-b*k===0)return null;if(r(0,1))return [`$y=\\dfrac{${lin(a,b)}}{${lin(k,d)}}$`,`$y'=${a*d-b*k<0?'-':''}\\dfrac{${Math.abs(a*d-b*k)}}{(${lin(k,d)})^2}$`];const e=r(1,5);if(!a)return null;return [`$y=\\dfrac{${c(a,'x')}}{x^2+${e}}$`,`$y'=\\dfrac{${poly([-a,0,a*e])}}{(x^2+${e})^2}$`]}],
['3.1.14','合成関数の微分（累乗）',r=>{const a=r.nz(-4,4),b=r.nz(-5,5),n=r(3,6);if(r(0,1))return [`$y=(${lin(a,b)})^{${n}}$`,`$y'=${n*a}(${lin(a,b)})^{${n-1}}$`];const m=r(1,3);return [`$y=(${poly([m,0,b])})^{${n}}$`,`$y'=${2*m*n}x(${poly([m,0,b])})^{${n-1}}$`]}],
['3.1.17','根号・負の指数の微分',r=>{const a=r(1,5),b=r.nz(-5,5),v=r(0,3);if(v===0)return [`$y=\\sqrt{${lin(a,b)}}$`,`$y'=\\dfrac{${a}}{2\\sqrt{${lin(a,b)}}}$`.replace(/\\dfrac\{(\d*[02468])\}\{2(.*)\}\$/,(m,x,t)=>`\\dfrac{${x/2}}{${t}}$`)];if(v===1)return [`$y=\\sqrt{x^2${s(b)}}$`,`$y'=\\dfrac x{\\sqrt{x^2${s(b)}}}$`];if(v===2){const n=r(2,4);return [`$y=\\dfrac1{(${lin(a,b)})^${n}}$`,`$y'=-\\dfrac{${n*a}}{(${lin(a,b)})^${n+1}}$`]}const n=r(3,5),m=r(1,n-1);if(gcd(m,n)>1)return null;return [`$y=\\sqrt[${n}]{x${m===1?'':'^'+m}}$`,`$y'=\\dfrac{${m}}{${n}\\sqrt[${n}]{x${n-m===1?'':'^'+(n-m)}}}$`]}],
['3.1.15','逆関数の微分',r=>{const v=r(0,1),n=r(2,5),k=r(1,5);return v?[`$x=y^${n}${s(k)}$ のとき $\\dfrac{dy}{dx}$ を $y$ で表せ。`,`$\\dfrac1{${n}y${n===2?'':'^'+(n-1)}}$`]:[`$x=y^${n+1}+${c(k,'y')}$ のとき $\\dfrac{dy}{dx}$ を $y$ で表せ。`,`$\\dfrac1{${n+1}y^${n}+${k}}$`.replace(/y\^1(?!\d)/,'y')]}]
]);

A('数学Ⅲ',3,2,R`
3.2.1|$(\sin x)'$ を求めよ。|$\cos x$
3.2.1|$(\cos x)'$ を求めよ。|$-\sin x$
3.2.1|$(\tan x)'$ を求めよ。|$\dfrac1{\cos^2x}$
3.2.3|$(\log x)'$ を求めよ。|$\dfrac1x$
3.2.3|$(\log_ax)'$ を求めよ。|$\dfrac1{x\log a}$
3.2.7|$(e^x)'$ を求めよ。|$e^x$
3.2.7|$(a^x)'$ を求めよ。|$a^x\log a$
3.2.4|$(\log\abs{x})'$ を求めよ。|$\dfrac1x$
3.2.4|$\{\log\abs{f(x)}\}'$ を求めよ。|$\dfrac{f'(x)}{f(x)}$
3.2.6|$\alpha$ が実数のとき，$(x^\alpha)'$ を求めよ。|$\alpha x^{\alpha-1}$
3.2.2|$e$ の定義（$h\to0$ の形）は？|$e=\displaystyle\lim_{h\to0}(1+h)^{\frac1h}$
3.2.2|$\displaystyle\lim_{n\to\infty}\left(1+\dfrac1n\right)^n$ を求めよ。|$e$
3.2.8|$\displaystyle\lim_{x\to0}\dfrac{e^x-1}x$ を求めよ。|$1$
3.2.8|$\displaystyle\lim_{x\to0}\dfrac{\log(1+x)}x$ を求めよ。|$1$
3.2.2|$e$ の値はおよそいくつか。|$2.718$
3.2.5|$y=x^x$ のような関数は，どう微分するか。|両辺の自然対数をとって微分する（対数微分法）
3.2.10|$x^2+y^2=r^2$ から，$\dfrac{dy}{dx}$ を $x,\ y$ で表せ。|$-\dfrac xy$（$y\neq0$）
3.2.10|$y$ が $x$ の関数のとき，$y^2$ を $x$ で微分せよ。|$2y\dfrac{dy}{dx}$
3.2.11|$y=\sin x$ の第 $n$ 次導関数は？|$\sin\left(x+\dfrac{n\pi}2\right)$
3.2.11|$y=\cos x$ の第 $n$ 次導関数は？|$\cos\left(x+\dfrac{n\pi}2\right)$
3.2.11|$y=e^{ax}$ の第 $n$ 次導関数は？|$a^ne^{ax}$
3.2.11|$y=\log x$ の第2次導関数は？|$-\dfrac1{x^2}$
`,[
['3.2.1','三角関数の微分',r=>{const a=r(2,6),n=r(2,4),v=r(0,4);const X=c(a,'x');return [[`$y=\\sin${X}$`,`$y'=${a}\\cos${X}$`],[`$y=\\cos${X}$`,`$y'=-${a}\\sin${X}$`],[`$y=\\tan${X}$`,`$y'=\\dfrac{${a}}{\\cos^2${X}}$`],[`$y=\\sin^${n}x$`,`$y'=${n}\\sin${n===2?'':'^'+(n-1)} x\\cos x$`],[`$y=\\cos^${n}${X}$`,`$y'=-${n*a}\\cos${n===2?'':'^'+(n-1)}${X}\\sin${X}$`]][v]}],
['3.2.7','指数関数の微分',r=>{const a=r.nz(-5,5),b=r(-4,4),v=r(0,3);if(a===1)return null;return [[`$y=e^{${lin(a,b)}}$`,`$y'=${c(a,'')||''}e^{${lin(a,b)}}$`.replace(/=-1e/,'=-e')],[`$y=e^{${poly([a,0,b])}}$`,`$y'=${c(2*a,'x')}e^{${poly([a,0,b])}}$`],[`$y=xe^{${c(a,'x')}}$`,`$y'=(${lin(a,1)})e^{${c(a,'x')}}$`],[`$y=${Math.abs(a)+1}^x$`,`$y'=${Math.abs(a)+1}^x\\log${Math.abs(a)+1}$`]][v]}],
['3.2.4','対数関数の微分',r=>{const a=r(1,5),b=r.nz(-5,5),n=r(2,4),v=r(0,3);return [[`$y=\\log(${lin(a,b)})$`,`$y'=\\dfrac{${a}}{${lin(a,b)}}$`],[`$y=\\log(x^2+${Math.abs(b)})$`,`$y'=\\dfrac{2x}{x^2+${Math.abs(b)}}$`],[`$y=x^${n}\\log x$`,`$y'=${c(n,n===2?'x':'x^'+(n-1))}\\log x+${n===2?'x':'x^'+(n-1)}$`],[`$y=(\\log x)^${n}$`,`$y'=\\dfrac{${n}(\\log x)${n===2?'':'^'+(n-1)}}x$`]][v]}],
['3.2.9','$e$ に関する極限',r=>{const a=r(2,7),b=r(2,7),v=r(0,3);return [[`$${L}_{x\\to0}(1+${a}x)^{\\frac1x}$`,`$e^${a}$`],[`$${L}_{n\\to\\infty}\\left(1+\\dfrac{${a}}n\\right)^n$`,`$e^${a}$`],[`$${L}_{x\\to0}\\dfrac{e^{${a}x}-1}{${b}x}$`,`$${fr(a,b)}$`],[`$${L}_{x\\to0}\\dfrac{\\log(1+${a}x)}{${b}x}$`,`$${fr(a,b)}$`]][v]}],
['3.2.10','陰関数の微分',r=>{const a=r(1,5),b=r(1,5),v=r(0,2);if(v===0){const [m,n]=red(a,b);return [`$${c(a,'x^2')}+${c(b,'y^2')}=${a*b}$ のとき $\\dfrac{dy}{dx}$`,`$-\\dfrac{${c(m,'x')}}{${c(n,'y')}}$`]}if(v===1)return [`$y^2=${4*a}x$ のとき $\\dfrac{dy}{dx}$`,`$\\dfrac{${2*a}}y$`];return [`$xy=${a}$ のとき $\\dfrac{dy}{dx}$ を $x,\\ y$ で`,`$-\\dfrac yx$`]}],
['3.2.11','第2次導関数',r=>{const a=r(2,5),v=r(0,4);return [[`$y=\\sin${a}x$`,`$y''=-${a*a}\\sin${a}x$`],[`$y=e^{${a}x}$`,`$y''=${a*a}e^{${a}x}$`],[`$y=xe^{${a}x}$`,`$y''=(${a*a}x+${2*a})e^{${a}x}$`],[`$y=x^${a+1}$`,`$y''=${c((a+1)*a,a===2?'x':'x^'+(a-1))}$`],[`$y=x\\log${a}x$`,`$y''=\\dfrac1x$`]][v]}]
]);

A('数学Ⅲ',3,3,R`
3.3.1|曲線 $y=f(x)$ 上の点 $(a,\ f(a))$ における接線の方程式を書け。|$y-f(a)=f'(a)(x-a)$
3.3.2|曲線 $y=f(x)$ 上の点 $(a,\ f(a))$ における法線の方程式を書け。（$f'(a)\neq0$）|$y-f(a)=-\dfrac1{f'(a)}(x-a)$
3.3.5|平均値の定理で，$a<c<b$ の $c$ について成り立つ式を書け。|$\dfrac{f(b)-f(a)}{b-a}=f'(c),\ a<c<b$ を満たす $c$ がある
3.3.5|平均値の定理が使えるための，$f(x)$ の条件を答えよ。|$[a,\ b]$ で連続，$(a,\ b)$ で微分可能
3.3.14|$f''(x)>0$ の区間で，$y=f(x)$ のグラフは上に凸か，下に凸か。|下に凸
3.3.14|$f''(x)<0$ の区間で，$y=f(x)$ のグラフは上に凸か，下に凸か。|上に凸
3.3.15|変曲点とは？|凹凸が入れかわる境目の点
3.3.15|$f''(a)=0$ ならば必ず変曲点か。|限らない。前後で $f''(x)$ の符号が変わることが必要
3.3.19|$f'(a)=0,\ f''(a)>0$ のとき，$f(a)$ は極大値か，極小値か。|極小値
3.3.19|$f'(a)=0,\ f''(a)<0$ のとき，$f(a)$ は極大値か，極小値か。|極大値
3.3.10|$x=a$ で微分可能で極値をとるとき，$f'(a)$ を求めよ。|$0$
3.3.11|関数が極値をとる $x$ の候補は，$f'(x)=0$ となる点のほかに，どんな点か。|微分可能でない点
3.3.16|直線 $x=p$ が曲線 $y=f(x)$ の漸近線になる条件は？|$x\to p+0$ または $x\to p-0$ で $f(x)\to\infty$ か $-\infty$
3.3.16|直線 $y=ax+b$ が曲線 $y=f(x)$ の漸近線になる条件は？|$x\to\infty$ または $x\to-\infty$ で $f(x)-(ax+b)\to0$
3.3.16|$x\to\infty$ での漸近線 $y=ax+b$ の $a,\ b$ を求める式を書け。|$a=\displaystyle\lim\dfrac{f(x)}x,\ b=\lim\{f(x)-ax\}$
3.3.17|グラフの概形をかくとき，調べることを答えよ。|定義域，対称性，増減と極値，凹凸と変曲点，漸近線，座標軸との交点
3.3.7|つねに $f'(x)=0$ の区間で，$f(x)$ はどんな関数か。|定数
3.3.4|楕円 $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ 上の点 $(x_1,\ y_1)$ における接線は？|$\dfrac{x_1x}{a^2}+\dfrac{y_1y}{b^2}=1$
`,[
['3.3.1','接線と法線',r=>{const v=r(0,3),k=r(1,4);const T=[[`$y=e^{x}$ の $x=${k}$ の点における接線`,`$y=e${k===1?'':'^'+k}x${k===1?'':`-${k-1===1?'':k-1}e^${k}`}$`],[`$y=\\log x$ の $x=e${k===1?'':'^'+k}$ の点における接線`,`$y=\\dfrac x{e${k===1?'':'^'+k}}${s(k-1)}$`],[`$y=\\sqrt x$ の $x=${k*k}$ の点における接線`,`$y=\\dfrac1{${2*k}}x+${fr(k,2)}$`],[`$y=\\dfrac1x$ の $x=${k}$ の点における法線`,`$y=${c(k*k,'x')}${sf(1-k**4,k)}$`]];return T[v]}],
['3.3.8','極値を求める',r=>{const a=r(1,4),v=r(0,4);const E=(n)=>n===1?'e':'e^{'+n+'}';return [[`$y=(x-${a})e^x$`,`$x=${a-1}$ で極小値 $-${a===1?'1':E(a-1)}$`],[`$y=xe^{-${a===1?'':a}x}$`,`$x=${fr(1,a)}$ で極大値 $\\dfrac1{${a===1?'':a}e}$`],[`$y=x+\\dfrac{${a*a}}x$`,`$x=-${a}$ で極大値 $-${2*a}$，$x=${a}$ で極小値 $${2*a}$`],[`$y=x-${a}\\log x$`.replace('-1\\log','-\\log'),a===1?'$x=1$ で極小値 $1$':`$x=${a}$ で極小値 $${a}-${a}\\log${a}$`],[`$y=\\dfrac x{x^2+${a*a}}$`,`$x=${a}$ で極大値 $${fr(1,2*a)}$，$x=-${a}$ で極小値 $${fr(-1,2*a)}$`]][v]}],
['3.3.14','変曲点',r=>{const a=r.nz(-3,3),b=r(-4,4),k=r(-5,5),v=r(0,1);if(v)return [`$y=${poly([1,-3*a,b,k])}$ の変曲点`,`$${vec(a,-2*a**3+a*b+k)}$`];const m=r(1,4);return [`$y=xe^{${m===1?'-':'-'+m}x}$ の変曲点`,`$\\left(${fr(2,m)},\\ ${m===1?'\\dfrac2{e^2}':m===2?'\\dfrac1{e^2}':`\\dfrac2{${m}e^2}`}\\right)$`]}],
['3.3.18','漸近線',r=>{const a=r(1,3),b=r(-4,4),p0=r.nz(-4,4),k=r.nz(-5,5);return [`$y=\\dfrac{${poly([a,b-a*p0,k-b*p0])}}{x${s(-p0)}}$ の漸近線`,`$x=${p0},\\ y=${lin(a,b)}$`]}],
['3.3.5','平均値の定理の $c$',r=>{const a=r(-2,2),h=r(1,4),v=r(0,1);if(v){const b=a+h;return [`$f(x)=x^2$，区間 $[${a},\\ ${b}]$ で平均値の定理を満たす $c$`,`$c=${fr(a+b,2)}$`]}const [m,n]=[r(1,3)**2,r(4,6)**2];return [`$f(x)=\\sqrt x$，区間 $[${m},\\ ${n}]$ で平均値の定理を満たす $c$`,`$c=${fr((Math.sqrt(m)+Math.sqrt(n))**2,4)}$`]}]
]);

A('数学Ⅲ',3,4,R`
3.4.1|開区間や無限区間での最大・最小では，端の値のかわりに何を調べるか。|端での極限
3.4.4|$x>0$ で $f(x)>g(x)$ を示す基本の手順は？|$F(x)=f(x)-g(x)$ とおき，増減を調べて $F(x)>0$ を示す
3.4.5|$\displaystyle\lim_{x\to\infty}\dfrac{x^n}{e^x}$ を求めよ。|$0$
3.4.5|$\displaystyle\lim_{x\to\infty}\dfrac{\log x}x$ を求めよ。|$0$
3.4.5|$\displaystyle\lim_{x\to+0}x\log x$ を求めよ。|$0$
3.4.5|$\log x,\ x^n,\ e^x$ を，$x\to\infty$ で大きくなるのが遅い順に並べよ。|$\log x,\ x^n,\ e^x$
3.4.11|$x=f(t),\ y=g(t)$ のとき，$\dfrac{dy}{dx}$ を $t$ についての導関数で表せ。|$\dfrac{\ \frac{dy}{dt}\ }{\frac{dx}{dt}}=\dfrac{g'(t)}{f'(t)}$
3.4.12|直線上の点 $x=f(t)$ の速度と加速度は？|$v=\dfrac{dx}{dt},\ \alpha=\dfrac{d^2x}{dt^2}$
3.4.13|平面上の点 $(x,\ y)$ の速さは？|$\sqrt{\left(\dfrac{dx}{dt}\right)^2+\left(\dfrac{dy}{dt}\right)^2}$
3.4.13|平面上の点の加速度の大きさは？|$\sqrt{\left(\dfrac{d^2x}{dt^2}\right)^2+\left(\dfrac{d^2y}{dt^2}\right)^2}$
3.4.15|$h\fallingdotseq0$ のとき，$f(a+h)$ の1次の近似式を書け。|$f(a)+f'(a)h$
3.4.15|$x\fallingdotseq0$ のとき，$(1+x)^r$ の1次の近似式を書け。|$1+rx$
3.4.15|$x\fallingdotseq0$ のとき，$e^x,\ \log(1+x),\ \sin x$ の1次の近似式を，それぞれ書け。|順に $1+x,\ x,\ x$
3.4.9|2曲線 $y=f(x),\ y=g(x)$ が $x=t$ の点で接する条件は？|$f(t)=g(t)$ かつ $f'(t)=g'(t)$
3.4.8|曲線外の点から引ける接線の本数は，何を数えるか。|接点の $x$ 座標 $t$ の方程式の実数解の個数
3.4.7|すべての $x$ で $f(x)\geqq k$ となる $k$ の条件は？（$f$ が最小値 $m$ をもつ）|$k\leqq m$
`,[
['3.4.11','媒介変数表示の微分',r=>{const a=r(1,5),b=r(1,5),v=r(0,2);if(v===0){const [m,n]=red(b,a);return [`$x=${c(a,'\\cos t')},\\ y=${c(b,'\\sin t')}$ のとき $\\dfrac{dy}{dx}$`,`$-\\dfrac{${c(m,'\\cos t')}}{${c(n,'\\sin t')}}$`]}if(v===1)return [`$x=t^2+${a},\\ y=t^3-${c(b,'t')}$ のとき $\\dfrac{dy}{dx}$`,`$\\dfrac{3t^2-${b}}{2t}$`];return [`$x=${c(a,'(t-\\sin t)')},\\ y=${c(a,'(1-\\cos t)')}$ のとき $\\dfrac{dy}{dx}$`,`$\\dfrac{\\sin t}{1-\\cos t}$`]}],
['3.4.12','直線上の点の速度・加速度',r=>{const a=r(1,3),b=r(-6,6),k=r(-6,6),t=r(1,4);return [`$x=${poly([a,b,k,0],'t')}$ のとき，$t=${t}$ における速度と加速度`,`速度 $${3*a*t*t+2*b*t+k}$，加速度 $${6*a*t+2*b}$`]}],
['3.4.13','平面上の点の速さ',r=>{const a=r(1,5),w=r(1,4),v=r(0,1);if(v)return [`$x=${c(a,`\\cos ${c(w,'t')}`)},\\ y=${c(a,`\\sin ${c(w,'t')}`)}$ の速さと加速度の大きさ`,`速さ $${a*w}$，加速度の大きさ $${a*w*w}$`];const [x,y]=r.of([[3,4],[4,3],[1,1],[1,2],[2,3]]),t=r(1,3);/* x=xt, y=(y/2t) t^2 => 2t0*? */return [`$x=${c(x,'t')},\\ y=${c(y,'t^2')}$ の，$t=${t}$ における速さ`,`$${rt(x*x+4*y*y*t*t)}$`]}],
['3.4.15','近似値',r=>{const v=r(0,2),k=r(1,4),d=r(1,9);if(v===0){const a=r(2,10);return [`$\\sqrt{${a*a}.${'0'.repeat(1)}${d}}$ の近似値（1次の近似式）`.replace('.0','.0'),`$${a}\\left(1+\\dfrac12\\cdot\\dfrac{${d/100}}{${a*a}}\\right)\\fallingdotseq${(a+d/200/a).toFixed(5)}$`]}if(v===1)return [`$(1.00${d})^{${10*k}}$ の近似値（1次の近似式）`,`$1+${10*k}\\times0.00${d}=${(1+10*k*d/1000).toFixed(3).replace(/0+$/,'')}$`];return [`$\\log1.0${d}$ の近似値（1次の近似式）`,`$0.0${d}$`]}],
['3.4.6','定数を分離して解の個数',r=>{const v=r(0,2),a=r(1,3);return [[`$xe^{-${a===1?'':a}x}=k$ が異なる2つの実数解をもつ $k$ の範囲`,`$0<k<\\dfrac1{${a===1?'':a}e}$`],[`$e^x-${a===1?'':a}x=k$ が異なる2つの実数解をもつ $k$ の範囲`,a===1?'$k>1$':`$k>${a}-${a}\\log${a}$`],[`$\\dfrac{\\log x}{${c(a,'x')}}=k$ が異なる2つの実数解をもつ $k$ の範囲`,`$0<k<\\dfrac1{${a===1?'':a}e}$`]][v]}]
]);

A('数学Ⅲ',4,1,R`
4.1.2|$\alpha\neq-1$ のとき，$\displaystyle\int x^\alpha\,dx$ を求めよ。|$\dfrac1{\alpha+1}x^{\alpha+1}+C$
4.1.2|$\displaystyle\int\dfrac1x\,dx$ を求めよ。|$\log\abs{x}+C$
4.1.2|$\displaystyle\int\sin x\,dx$ を求めよ。|$-\cos x+C$
4.1.2|$\displaystyle\int\cos x\,dx$ を求めよ。|$\sin x+C$
4.1.2|$\displaystyle\int\dfrac1{\cos^2x}\,dx$ を求めよ。|$\tan x+C$
4.1.2|$\displaystyle\int\dfrac1{\sin^2x}\,dx$ を求めよ。|$-\dfrac1{\tan x}+C$
4.1.2|$\displaystyle\int e^x\,dx$ を求めよ。|$e^x+C$
4.1.2|$\displaystyle\int a^x\,dx$ を求めよ。|$\dfrac{a^x}{\log a}+C$
4.1.2|$\displaystyle\int\dfrac1{\sqrt x}\,dx$ を求めよ。|$2\sqrt x+C$
4.1.2|$\displaystyle\int\sqrt x\,dx$ を求めよ。|$\dfrac23x\sqrt x+C$
4.1.5|$F'(x)=f(x)$ のとき，$\displaystyle\int f(ax+b)\,dx$ を $F$ で表せ。|$\dfrac1aF(ax+b)+C$
4.1.7|$\displaystyle\int\dfrac{g'(x)}{g(x)}\,dx$ を求めよ。|$\log\abs{g(x)}+C$
4.1.7|$\displaystyle\int\tan x\,dx$ を求めよ。|$-\log\abs{\cos x}+C$
4.1.6|$\displaystyle\int f(g(x))g'(x)\,dx$ を，$u=g(x)$ とおいた積分で表せ。|$\displaystyle\int f(u)\,du$（$u=g(x)$）
4.1.11|部分積分法の公式を書け。|$\displaystyle\int f(x)g'(x)\,dx=f(x)g(x)-\int f'(x)g(x)\,dx$
4.1.11|$\displaystyle\int\log x\,dx$ を求めよ。|$x\log x-x+C$
4.1.15|$\displaystyle\int\sin^2x\,dx$ を求めよ。|$\dfrac x2-\dfrac{\sin2x}4+C$
4.1.15|$\displaystyle\int\cos^2x\,dx$ を求めよ。|$\dfrac x2+\dfrac{\sin2x}4+C$
4.1.15|$\sin^2x,\ \cos^2x$ を積分するために，どう直すか。|$\dfrac{1-\cos2x}2,\ \dfrac{1+\cos2x}2$
4.1.4|$\displaystyle\int\tan^2x\,dx$ では，$\tan^2x$ をどう直すか。|$\dfrac1{\cos^2x}-1$
4.1.12|部分積分で，微分する側に優先して選ぶのは？|まず対数関数，なければ多項式
4.1.14|$\sin\alpha\cos\beta$ を，和または差の形に直せ。|$\dfrac12\{\sin(\alpha+\beta)+\sin(\alpha-\beta)\}$
4.1.14|$\dfrac12\{\sin(\alpha+\beta)+\sin(\alpha-\beta)\}$ を積の形に直せ。|$\sin\alpha\cos\beta$
4.1.14|$\cos\alpha\cos\beta$ を，和または差の形に直せ。|$\dfrac12\{\cos(\alpha+\beta)+\cos(\alpha-\beta)\}$
4.1.14|$\dfrac12\{\cos(\alpha+\beta)+\cos(\alpha-\beta)\}$ を積の形に直せ。|$\cos\alpha\cos\beta$
4.1.14|$\sin\alpha\sin\beta$ を，和または差の形に直せ。|$-\dfrac12\{\cos(\alpha+\beta)-\cos(\alpha-\beta)\}$
4.1.14|$-\dfrac12\{\cos(\alpha+\beta)-\cos(\alpha-\beta)\}$ を積の形に直せ。|$\sin\alpha\sin\beta$
4.1.16|$\displaystyle\int\sin^3x\,dx$ を求めるとき，$\sin^3x$ をどう変形してから置換するか。|$\sin^3x=(1-\cos^2x)\sin x$ とし，$\cos x=t$ とおく
`,[
['4.1.5','$f(ax+b)$ の不定積分',r=>{const a=r.nz(-5,5),b=r.nz(-5,5),v=r(0,5),X=lin(a,b);if(a===1)return null;const n=r(2,4);return [[`$${I}(${X})^${n}\\,dx$`,`$${frv(1,a*(n+1),`(${X})^${n+1}`)}+C$`],[`$${I}\\dfrac1{${X}}\\,dx$`,`$${frv(1,a,`\\log|${X}|`)}+C$`],[`$${I}e^{${X}}\\,dx$`,`$${frv(1,a,`e^{${X}}`)}+C$`],[`$${I}\\sin(${X})\\,dx$`,`$${frv(-1,a,`\\cos(${X})`)}+C$`],[`$${I}\\cos(${X})\\,dx$`,`$${frv(1,a,`\\sin(${X})`)}+C$`],[`$${I}\\dfrac1{(${X})^2}\\,dx$`,`$${frv(-1,a,`\\cdot\\dfrac1{${X}}`).replace(/^(-?)\\cdot/,'$1')}+C$`]][v]}],
['4.1.8','置換積分（$u\'$ を見つける）',r=>{const k=r(1,5),n=r(2,5),v=r(0,6);return [[`$${I}x(x^2+${k})^${n}\\,dx$`,`$\\dfrac1{${2*(n+1)}}(x^2+${k})^${n+1}+C$`],[`$${I}\\dfrac{${k===1?'':k}x}{x^2+${n}}\\,dx$`,`$${frv(k,2,`\\log(x^2+${n})`)}+C$`],[`$${I}\\sin^${n}x\\cos x\\,dx$`,`$\\dfrac1{${n+1}}\\sin^${n+1}x+C$`],[`$${I}\\dfrac{(\\log x)^${n}}x\\,dx$`,`$\\dfrac1{${n+1}}(\\log x)^${n+1}+C$`],[`$${I}xe^{${k===1?'':k}x^2}\\,dx$`,`$\\dfrac1{${2*k}}e^{${k===1?'':k}x^2}+C$`],[`$${I}\\dfrac{e^x}{e^x+${k}}\\,dx$`,`$\\log(e^x+${k})+C$`],[`$${I}\\cos^${n}x\\sin x\\,dx$`,`$-\\dfrac1{${n+1}}\\cos^${n+1}x+C$`]][v]}],
['4.1.12','部分積分',r=>{const a=r(1,5),v=r(0,4),X=c(a,'x'),n=r(1,4);return [[`$${I}xe^{${X}}\\,dx$`,a===1?'$(x-1)e^x+C$':`$\\dfrac1{${a*a}}(${a}x-1)e^{${X}}+C$`],[`$${I}x\\sin ${X}\\,dx$`,a===1?'$-x\\cos x+\\sin x+C$':`$-\\dfrac x{${a}}\\cos${X}+\\dfrac1{${a*a}}\\sin${X}+C$`],[`$${I}x\\cos ${X}\\,dx$`,a===1?'$x\\sin x+\\cos x+C$':`$\\dfrac x{${a}}\\sin${X}+\\dfrac1{${a*a}}\\cos${X}+C$`],[`$${I}x${n===1?'':'^'+n}\\log x\\,dx$`,`$\\dfrac{x^${n+1}}{${n+1}}\\log x-\\dfrac{x^${n+1}}{${(n+1)**2}}+C$`],[`$${I}\\log(x+${a})\\,dx$`,`$(x+${a})\\log(x+${a})-x+C$`]][v]}],
['4.1.13','部分分数に分ける積分',r=>{const [a,b]=r.two(-4,4);const f=x=>x?`(x${s(-x)})`:'x',g=x=>x?`x${s(-x)}`:'x';const M=Math.max(a,b),m=Math.min(a,b);return [`$${I}\\dfrac1{${a===0?f(a)+f(b):b===0?f(b)+f(a):f(a)+f(b)}}\\,dx$`,`$${M-m===1?'':`\\dfrac1{${M-m}}`}\\log\\left|\\dfrac{${g(M)}}{${g(m)}}\\right|+C$`]}],
['4.1.15','三角関数の2乗・積',r=>{const a=r(1,4),[x,y]=r.two(1,5),v=r(0,2),M=Math.max(x,y),m=Math.min(x,y),T=n=>c(n,'x');return [[`$${I}\\sin^2${T(a)}\\,dx$`,`$\\dfrac x2-\\dfrac1{${4*a}}\\sin${2*a}x+C$`],[`$${I}\\cos^2${T(a)}\\,dx$`,`$\\dfrac x2+\\dfrac1{${4*a}}\\sin${2*a}x+C$`],[`$${I}\\cos ${T(M)}\\cos ${T(m)}\\,dx$`,`$\\dfrac1{${2*(M+m)}}\\sin ${T(M+m)}+\\dfrac1{${2*(M-m)}}\\sin ${T(M-m)}+C$`]][v]}]
]);

A('数学Ⅲ',4,2,R`
4.2.5|$\sqrt{a^2-x^2}$ を含む定積分は，どう置換するか。|$x=a\sin\theta$
4.2.5|$\dfrac1{x^2+a^2}$ を含む定積分は，どう置換するか。|$x=a\tan\theta$
4.2.5|$\displaystyle\int_0^a\sqrt{a^2-x^2}\,dx$ を求めよ。|$\dfrac{\pi a^2}4$（四分円の面積）
4.2.5|$\displaystyle\int_0^a\dfrac{dx}{x^2+a^2}$ を求めよ。|$\dfrac\pi{4a}$
4.2.7|$f(x)$ が偶関数のとき，$\displaystyle\int_{-a}^af(x)\,dx$ を，$0$ から $a$ までの定積分で表せ。|$2\displaystyle\int_0^af(x)\,dx$
4.2.7|$f(x)$ が奇関数のとき，$\displaystyle\int_{-a}^af(x)\,dx$ を求めよ。|$0$
4.2.6|偶関数と奇関数の定義は？|$f(-x)=f(x)$ が偶関数，$f(-x)=-f(x)$ が奇関数
4.2.8|定積分の部分積分法の公式を書け。|$\displaystyle\int_a^bf(x)g'(x)\,dx=\Bigl[f(x)g(x)\Bigr]_a^b-\int_a^bf'(x)g(x)\,dx$
4.2.10|$\dfrac d{dx}\displaystyle\int_a^xf(t)\,dt$ を求めよ。|$f(x)$
4.2.10|$\dfrac d{dx}\displaystyle\int_{h(x)}^{g(x)}f(t)\,dt$ を求めよ。|$f(g(x))g'(x)-f(h(x))h'(x)$
4.2.11|$\dfrac d{dx}\displaystyle\int_0^xxf(t)\,dt$ を求めるとき，はじめにどうするか。|$x$ を積分の外に出し，積の微分をする
4.2.12|$\displaystyle\lim_{n\to\infty}\dfrac1n\sum_{k=1}^nf\left(\dfrac kn\right)$ を定積分で表せ。|$\displaystyle\lim_{n\to\infty}\dfrac1n\sum_{k=1}^nf\left(\dfrac kn\right)=\int_0^1f(x)\,dx$
4.2.13|和の極限を定積分に直すとき，まず何をくくり出すか。|$\dfrac1n$
4.2.14|$[a,\ b]$ で $f(x)\geqq g(x)$ のとき，定積分の大小は？|$\displaystyle\int_a^bf(x)\,dx\geqq\int_a^bg(x)\,dx$
4.2.16|$I_n=\displaystyle\int_0^{\frac\pi2}\sin^nx\,dx$ とするとき，$I_n$ を $I_{n-2}$ で表せ。（$n\geqq2$）|$I_n=\dfrac{n-1}nI_{n-2}$
4.2.16|$\displaystyle\int_0^{\frac\pi2}\sin^nx\,dx$ と $\displaystyle\int_0^{\frac\pi2}\cos^nx\,dx$ の関係は？|等しい
4.2.4|定積分で $x=g(t)$ と置換したとき，忘れてはいけないことは？|積分区間を $t$ の区間に取り替える
4.2.9|$\displaystyle\int e^x\sin x\,dx$ の求め方は？|部分積分を2回行い，現れたもとの積分を $I$ とおいて解く
`,[
['4.2.1','定積分（基本）',r=>{const a=r(1,4),v=r(0,5);return [[`$${I.trim()}_1^{e^${a}}\\dfrac1x\\,dx$`.replace('e^1','e'),`$${a}$`],[`$${I.trim()}_0^{${a}}e^x\\,dx$`,`$e${a===1?'':'^'+a}-1$`],[`$${I.trim()}_0^{\\frac\\pi${2*a}}\\cos${c(a,'x')}\\,dx$`.replace(R`\frac\pi2`,R`\frac{\pi}2`).replace(/\\frac\\pi(\d+)/,'\\frac{\\pi}{$1}'),`$${fr(1,a)}$`],[`$${I.trim()}_0^{\\pi}\\sin${c(a,'x')}\\,dx$`,`$${a%2?fr(2,a):'0'}$`],[`$${I.trim()}_0^{${a*a}}\\sqrt x\\,dx$`,`$${fr(2*a**3,3)}$`],[`$${I.trim()}_1^{${(a+1)**2}}\\dfrac1{\\sqrt x}\\,dx$`,`$${2*a}$`]][v]}],
['4.2.5','三角関数でおく定積分',r=>{const a=r(1,6),v=r(0,3);return [[`$${I.trim()}_0^{${a}}\\sqrt{${a*a}-x^2}\\,dx$`,`$${pi(a*a,4)}$`],[`$${I.trim()}_0^{${a}}\\dfrac{dx}{x^2+${a*a}}$`,`$${pi(1,4*a)}$`],[`$${I.trim()}_0^{${rt(3,a)}}\\dfrac{dx}{x^2+${a*a}}$`,`$${pi(1,3*a)}$`],[`$${I.trim()}_0^{${fr(a,2).replace('dfrac','frac')}}\\dfrac{dx}{\\sqrt{${a*a}-x^2}}$`,`$${pi(1,6)}$`]][v]}],
['4.2.8','部分積分の定積分',r=>{const a=r(1,3),v=r(0,3);return [[`$${I.trim()}_0^1xe^{${c(a,'x')}}\\,dx$`,a===1?'$1$':`$\\dfrac{${a-1===1?'':a-1}e^${a}+1}{${a*a}}$`],[`$${I.trim()}_1^{e}x${a===1?'':'^'+a}\\log x\\,dx$`,`$\\dfrac{${a===1?'':a}e^${a+1}+1}{${(a+1)**2}}$`],[`$${I.trim()}_0^{\\pi}x\\sin ${c(a,'x')}\\,dx$`,`$${a%2?pi(1,a):pi(-1,a)}$`],[`$${I.trim()}_1^{e}\\log x\\,dx$`,'$1$']][v]}],
['4.2.7','偶関数・奇関数',r=>{const a=r(1,3),k=r(1,4),v=r(0,2);return [[`$${I.trim()}_{-${a}}^{${a}}(x^3${s(k)}x^2+x)\\,dx$`.replace('+1x','+x'),`$${fr(2*k*a**3,3)}$`],[`$${I.trim()}_{-\\pi}^{\\pi}x^${2*k}\\sin x\\,dx$`,'$0$'],[`$${I.trim()}_{-\\frac{\\pi}2}^{\\frac{\\pi}2}(${k===1?'':k}\\cos x+\\sin^${2*a+1}x)\\,dx$`,`$${2*k}$`]][v]}],
['4.2.13','区分求積法',r=>{const m=r(1,4),v=r(0,3);return [[`$${L}_{n\\to\\infty}\\dfrac1{n^${m+1}}(1^${m}+2^${m}+\\cdots+n^${m})$`.replace(/\^1(?=[+)])/g,''),`$${fr(1,m+1)}$`],[`$${L}_{n\\to\\infty}\\left(\\dfrac1{n+1}+\\dfrac1{n+2}+\\cdots+\\dfrac1{n+${m===1?'':m}n}\\right)$`,`$\\log${m+1}$`],[`$${L}_{n\\to\\infty}\\dfrac1n\\displaystyle\\sum_{k=1}^n\\sin\\dfrac{k\\pi}{${m===1?'':m}n}$`,m===1?'$\\dfrac2\\pi$':m===2?'$\\dfrac2\\pi$':m===3?'$\\dfrac3{2\\pi}$':'$\\dfrac{4}{\\pi}\\left(1-\\dfrac1{\\sqrt2}\\right)$'],[`$${L}_{n\\to\\infty}\\dfrac1n\\displaystyle\\sum_{k=1}^ne^{\\frac{${m===1?'':m}k}n}$`,m===1?'$e-1$':`$\\dfrac{e^${m}-1}${m}$`]][v]}],
['4.2.10','定積分で表された関数の微分',r=>{const a=r(1,4),v=r(0,2);return [[`$\\dfrac d{dx}${I.trim()}_0^x\\sin ${c(a,'t')}\\,dt$`,`$\\sin${c(a,'x')}$`],[`$\\dfrac d{dx}${I.trim()}_0^{x^2}e^{${c(a,'t')}}\\,dt$`,`$2xe^{${c(a,'x^2')}}$`],[`$\\dfrac d{dx}${I.trim()}_x^{${a+1}x}\\log t\\,dt\\ (x>0)$`,`$${a+1}\\log${a+1}x-\\log x$`]][v]}],
['4.2.16','$\\sin^nx$ の定積分',r=>{const n=r(2,8);let a=1,b=1;for(let i=n;i>1;i-=2){a*=i-1;b*=i}return [`$${I.trim()}_0^{\\frac{\\pi}2}\\${'sincos'.slice(n%3?0:3,n%3?3:6)}^${n}x\\,dx$`,n%2?`$${fr(a,b)}$`:`$${pi(a,2*b)}$`]}]
]);

A('数学Ⅲ',4,3,R`
4.3.1|$a\leqq x\leqq b$ で $f(x)\geqq g(x)$ のとき，この範囲で2曲線 $y=f(x),\ y=g(x)$ の間の面積を定積分で表せ。|$\displaystyle\int_a^b\{f(x)-g(x)\}\,dx$
4.3.3|曲線 $x=g(y)$（$g(y)\geqq0$）と $y$ 軸の間の，$c\leqq y\leqq d$ の部分の面積を定積分で表せ。|$\displaystyle\int_c^dg(y)\,dy$
4.3.6|$x=f(t),\ y=g(t)$ で表された曲線の面積 $\displaystyle\int_a^by\,dx$ を $t$ で表せ。|$\displaystyle\int_\alpha^\beta g(t)f'(t)\,dt$（$a=f(\alpha),\ b=f(\beta)$）
4.3.8|$x$ 軸に垂直な切り口の面積が $S(x)$ の立体の，$x=a$ から $x=b$ までの体積を定積分で表せ。|$\displaystyle\int_a^bS(x)\,dx$
4.3.10|$y=f(x)$ と $x$ 軸の間の $a\leqq x\leqq b$ の部分を，$x$ 軸のまわりに1回転した立体の体積を定積分で表せ。|$\pi\displaystyle\int_a^b\{f(x)\}^2\,dx$
4.3.10|$x=g(y)$ と $y$ 軸の間の $c\leqq y\leqq d$ の部分を，$y$ 軸のまわりに1回転した立体の体積を定積分で表せ。|$\pi\displaystyle\int_c^d\{g(y)\}^2\,dy$
4.3.11|$a\leqq x\leqq b$ で $f(x)\geqq g(x)\geqq0$ のとき，2曲線で挟まれた部分を $x$ 軸のまわりに1回転した立体の体積を定積分で表せ。|$\pi\displaystyle\int_a^b\bigl[\{f(x)\}^2-\{g(x)\}^2\bigr]\,dx$
4.3.11|回転軸をまたぐ図形を回転させるとき，体積を求める前に何をするか。|片側の部分を軸で折り返して，重なりを考える
4.3.14|曲線 $x=f(t),\ y=g(t)\ (\alpha\leqq t\leqq\beta)$ の長さを定積分で表せ。|$\displaystyle\int_\alpha^\beta\sqrt{\left(\dfrac{dx}{dt}\right)^2+\left(\dfrac{dy}{dt}\right)^2}\,dt$
4.3.15|曲線 $y=f(x)\ (a\leqq x\leqq b)$ の長さを定積分で表せ。|$\displaystyle\int_a^b\sqrt{1+\{f'(x)\}^2}\,dx$
4.3.17|数直線上を速度 $v$ で動く点の，$t=t_1$ から $t=t_2$ までの位置の変化量を定積分で表せ。|$\displaystyle\int_{t_1}^{t_2}v\,dt$
4.3.17|数直線上を速度 $v$ で動く点の，$t=t_1$ から $t=t_2$ までの道のりを定積分で表せ。|$\displaystyle\int_{t_1}^{t_2}\abs{v}\,dt$
4.3.18|平面上を動く点 $(x,\ y)$ の，$t=t_1$ から $t=t_2$ までの道のりを定積分で表せ。|$\displaystyle\int_{t_1}^{t_2}\sqrt{\left(\dfrac{dx}{dt}\right)^2+\left(\dfrac{dy}{dt}\right)^2}\,dt$
4.3.5|楕円 $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ の面積は？|$\pi ab$
4.3.20|微分方程式 $\dfrac{dy}{dx}=f(x)g(y)$ は，どう変形して解くか。|$\dfrac1{g(y)}\,dy=f(x)\,dx$ と分けて両辺を積分する
4.3.20|微分方程式 $\dfrac{dy}{dx}=ky$ の解は？|$y=Ce^{kx}$（$C$ は任意の定数）
4.3.16|曲線の長さで $\sqrt{(\ \ )^2}$ を外すとき，確かめることは？|中身の符号（絶対値がつく）
`,[
['4.3.1','面積',r=>{const a=r(1,4),v=r(0,4);return [[`$y=e^x$，$x$ 軸，$y$ 軸，$x=${a}$ で囲まれた部分の面積`,`$e${a===1?'':'^'+a}-1$`],[`$y=\\sin ${c(a,'x')}\\ (0\\leqq x\\leqq${pi(1,a)})$ と $x$ 軸で囲まれた部分の面積`,`$${fr(2,a)}$`],[`$y=\\dfrac{${a}}x$，$x$ 軸，$x=1,\\ x=e$ で囲まれた部分の面積`,`$${a}$`],[`$y=\\sqrt x$ と $y=\\dfrac x{${a+1}}$ で囲まれた部分の面積`,`$${fr((a+1)**3,6)}$`],[`楕円 $\\dfrac{x^2}{${(a+1)**2}}+\\dfrac{y^2}{${a*a}}=1$ で囲まれた部分の面積`.replace('\\dfrac{y^2}{1}','y^2'),`$${a*(a+1)}\\pi$`]][v]}],
['4.3.10','回転体の体積（$x$ 軸）',r=>{const a=r(1,4),v=r(0,4);return [[`$y=\\sqrt{${c(a,'x')}}\\ (0\\leqq x\\leqq2)$ と $x$ 軸，$x=2$ で囲まれた部分`,`$${pi(2*a,1)}$`],[`$y=e^{x}\\ (0\\leqq x\\leqq${a})$ と両軸，$x=${a}$ で囲まれた部分`,`$\\dfrac\\pi2(e^{${2*a}}-1)$`],[`$y=${c(a,'\\sin x')}\\ (0\\leqq x\\leqq\\pi)$ と $x$ 軸で囲まれた部分`,(()=>{const [m,n]=red(a*a,2);return `$${n===1?c(m,'\\pi^2'):`\\dfrac{${c(m,'\\pi^2')}}{${n}}`}$`})()],[`$y=${a}x-x^2$ と $x$ 軸で囲まれた部分`.replace('=1x','=x'),`$${pi(a**5,30)}$`],[`$y=\\dfrac1x\\ (1\\leqq x\\leqq${a+1})$ と $x$ 軸，$x=1,\\ x=${a+1}$ で囲まれた部分`,`$${pi(a,a+1)}$`]][v]}],
['4.3.10','回転体の体積（$y$ 軸）',r=>{const a=r(1,6),v=r(0,1);return v?[`$y=x^2$ と $y=${a}$ で囲まれた部分`,`$${pi(a*a,2)}$`]:[`$y=\\log x$，$x$ 軸，$y$ 軸，$y=${a}$ で囲まれた部分`,`$\\dfrac\\pi2(e^{${2*a}}-1)$`]}],
['4.3.14','曲線の長さ',r=>{const a=r(1,5),v=r(0,3);return [[`$x=${c(a,'(t-\\sin t)')},\\ y=${c(a,'(1-\\cos t)')}\\ (0\\leqq t\\leqq2\\pi)$`,`$${8*a}$`],[`$x=${c(a,'\\cos^3t')},\\ y=${c(a,'\\sin^3t')}\\ (0\\leqq t\\leqq2\\pi)$`,`$${6*a}$`],[`$y=\\dfrac{e^x+e^{-x}}2\\ (0\\leqq x\\leqq${a})$`,`$\\dfrac{e${a===1?'':'^'+a}-e^{-${a}}}2$`],[`$y=\\dfrac23x\\sqrt x\\ (0\\leqq x\\leqq${(a+1)**2-1})$`,`$${fr(2*((a+1)**3-1),3)}$`]][v]}],
['4.3.17','位置の変化量と道のり',r=>{const a=r(1,4),T=a+r(1,4);return [`$v=${2}t-${2*a}$ のとき，$t=0$ から $t=${T}$ までの位置の変化量と道のり`,`変化量 $${T*T-2*a*T}$，道のり $${a*a+(T-a)**2}$`]}],
['4.3.20','微分方程式',r=>{const a=r.nz(-4,4),v=r(0,2);return [[`$\\dfrac{dy}{dx}=${c(a,'y')}$`,`$y=Ce^{${c(a,'x')}}$`],[`$\\dfrac{dy}{dx}=${c(2*a,'xy')}$`,`$y=Ce^{${c(a,'x^2')}}$`],[`$y\\dfrac{dy}{dx}=${c(a,'x')}$`,`$y^2${p(-a,'x^2')}=C$`]][v]}]
]);

A('数学C',1,1,R`
1.1.6|$\ora{AB}+\ora{BC}$ を1つのベクトルで表せ。|$\ora{AC}$
1.1.8|$\ora{AB}$ を始点 $\mathrm O$ のベクトルで表せ。|$\ora{OB}-\ora{OA}$
1.1.8|$\ora{OA}-\ora{OB}$ を1つのベクトルで表せ。|$\ora{BA}$
1.1.3|$\ora{BA}$ を $\ora{AB}$ で表せ。|$-\ora{AB}$
1.1.12|$\vec a\neq\vec0,\ \vec b\neq\vec0$ が平行である条件は？|$\vec b=k\vec a$ となる実数 $k$ がある
1.1.14|$\vec a$ と同じ向きの単位ベクトルは？|$\dfrac{\vec a}{\abs{\vec a}}$
1.1.16|$\vec a,\ \vec b$ が1次独立のとき，平面上のベクトル $\vec p$ はどう表せるか。|$\vec p=s\vec a+t\vec b$ の形に，ただ1通りに表せる
1.1.17|$\vec a,\ \vec b$ が1次独立で $s\vec a+t\vec b=s'\vec a+t'\vec b$ のとき，係数の間に成り立つ関係は？|$s=s',\ t=t'$
1.1.19|$\vec a=(a_1,\ a_2)$ の大きさは？|$\sqrt{a_1^2+a_2^2}$
1.1.21|$\mathrm A(a_1,\ a_2),\ \mathrm B(b_1,\ b_2)$ のとき $\ora{AB}$ の成分は？|$(b_1-a_1,\ b_2-a_2)$
1.1.22|$\vec0$ でない $\vec a=(a_1,\ a_2),\ \vec b=(b_1,\ b_2)$ が平行である条件を，成分で書け。|$a_1b_2-a_2b_1=0$
1.1.23|$\vec a,\ \vec b$ のなす角を $\theta$ とするとき，内積 $\vec a\cdot\vec b$ の定義の式を書け。|$\abs{\vec a}\abs{\vec b}\cos\theta$
1.1.25|$\vec a=(a_1,\ a_2),\ \vec b=(b_1,\ b_2)$ のとき，内積 $\vec a\cdot\vec b$ を成分で表せ。|$a_1b_1+a_2b_2$
1.1.24|$\vec0$ でない $\vec a,\ \vec b$ が垂直である条件を，内積で書け。|$\vec a\cdot\vec b=0$
1.1.26|$\vec0$ でない $\vec a,\ \vec b$ のなす角を $\theta$ とするとき，$\cos\theta$ を内積で表せ。|$\dfrac{\vec a\cdot\vec b}{\abs{\vec a}\abs{\vec b}}$
1.1.27|$\vec a\cdot\vec a$ を $\abs{\vec a}$ で表せ。|$\abs{\vec a}^2$
1.1.28|$\abs{\vec a+\vec b}^2$ を展開せよ。|$\abs{\vec a}^2+2\vec a\cdot\vec b+\abs{\vec b}^2$
1.1.28|$\abs{\vec a-\vec b}^2$ を展開せよ。|$\abs{\vec a}^2-2\vec a\cdot\vec b+\abs{\vec b}^2$
1.1.28|$(\vec a+\vec b)\cdot(\vec a-\vec b)$ を展開せよ。|$\abs{\vec a}^2-\abs{\vec b}^2$
1.1.30|内積 $\vec a\cdot\vec b$ のとりうる値の範囲を，$\abs{\vec a},\ \abs{\vec b}$ で表せ。|$-\abs{\vec a}\abs{\vec b}\leqq\vec a\cdot\vec b\leqq\abs{\vec a}\abs{\vec b}$
1.1.31|$\ora{OA}=\vec a,\ \ora{OB}=\vec b$ のとき，$\triangle\mathrm{OAB}$ の面積を，大きさと内積で表せ。|$\dfrac12\sqrt{\abs{\vec a}^2\abs{\vec b}^2-(\vec a\cdot\vec b)^2}$
1.1.31|$\ora{OA}=(a_1,\ a_2),\ \ora{OB}=(b_1,\ b_2)$ のとき，$\triangle\mathrm{OAB}$ の面積を成分で表せ。|$\dfrac12\abs{a_1b_2-a_2b_1}$
1.1.32|$\vec b$ の $\vec a$ への正射影ベクトルは？|$\dfrac{\vec a\cdot\vec b}{\abs{\vec a}^2}\vec a$
`,[
['1.1.20','成分の計算と大きさ',r=>{const a=[r(-5,5),r(-5,5)],b=[r(-5,5),r(-5,5)],k=r.nz(-3,3),m=r.nz(-3,3),x=k*a[0]+m*b[0],y=k*a[1]+m*b[1];return [`$\\vec a=${vec(...a)},\\ \\vec b=${vec(...b)}$ のとき $${c(k,'\\vec a')}${p(m,'\\vec b')}$ と，その大きさ`,`$${vec(x,y)}$，大きさ $${rt(x*x+y*y)}$`]}],
['1.1.26','内積となす角',r=>{const T=r.of([[[1,2],[3,1],45],[[1,2],[-1,3],45],[[3,1],[-1,2],90-0+0],[[2,1],[-3,1],135],[[1,3],[2,1],45],[[2,-1],[1,2],90],[[3,1],[-2,1],135],[[1,-2],[3,-1],45],[[4,2],[1,-2],90],[[1,2],[-3,-1],135],[[2,4],[3,1],45],[[3,-1],[1,-2],45]]);const [a,b]=T,d=a[0]*b[0]+a[1]*b[1],n=(a[0]**2+a[1]**2)*(b[0]**2+b[1]**2),t=Math.round(Math.acos(d/Math.sqrt(n))*180/Math.PI);return [`$\\vec a=${vec(...a)},\\ \\vec b=${vec(...b)}$ の内積となす角`,`内積 $${d}$，なす角 $${[45,60,90,120,135].includes(t)&&Math.abs(Math.cos(t*Math.PI/180)-d/Math.sqrt(n))<1e-9?t+'^\\circ':`\\cos\\theta=${fr(d,1)}/\\sqrt{${n}}`}$`]}],
['1.1.23','内積（大きさと角から）',r=>{const a=r(1,6),b=r(1,6),d=r.of([30,45,60,90,120,135,150]),v={30:[3,1],45:[2,1],60:[1,1],90:[0,1],120:[1,-1],135:[2,-1],150:[3,-1]}[d];return [`$|\\vec a|=${a},\\ |\\vec b|=${b}$，なす角 $${d}^\\circ$ のとき $\\vec a\\cdot\\vec b$`,v[0]===0?'$0$':`$${rtf(v[1]*a*b,v[0],2)}$`]}],
['1.1.29','大きさを2乗して求める',r=>{const a=r(2,5),b=r(1,5),d=r.nz(-a*b+1,a*b-1),k=r(1,3),m=r.nz(-3,3),x=k*k*a*a+2*k*m*d+m*m*b*b;if(a*b===1)return null;return [`$|\\vec a|=${a},\\ |\\vec b|=${b},\\ \\vec a\\cdot\\vec b=${d}$ のとき $|${c(k,'\\vec a')}${p(m,'\\vec b')}|$`,`$${rt(x)}$`]}],
['1.1.24','垂直・平行になる定数',r=>{const a=[r.nz(-5,5),r.nz(-5,5)],y=r.nz(-5,5);return r(0,1)?[`$\\vec a=${vec(...a)},\\ \\vec b=(x,\\ ${y})$ が垂直になる $x$`,`$x=${fr(-a[1]*y,a[0])}$`]:[`$\\vec a=${vec(...a)},\\ \\vec b=(x,\\ ${y})$ が平行になる $x$`,`$x=${fr(a[0]*y,a[1])}$`]}],
['1.1.31','三角形の面積',r=>{const P0=[0,1,2].map(()=>[r(-4,5),r(-4,5)]),u=[P0[1][0]-P0[0][0],P0[1][1]-P0[0][1]],w=[P0[2][0]-P0[0][0],P0[2][1]-P0[0][1]],S=Math.abs(u[0]*w[1]-u[1]*w[0]);if(!S)return null;return [`3点 $${P0.map(q=>vec(...q)).join(',\\ ')}$ を頂点とする三角形の面積`,`$${fr(S,2)}$`]}]
]);

A('数学C',1,2,R`
1.2.3|2点 $\mathrm A(\vec a),\ \mathrm B(\vec b)$ を結ぶ線分を $m:n$ に内分する点の位置ベクトルは？|$\dfrac{n\vec a+m\vec b}{m+n}$
1.2.3|2点 $\mathrm A(\vec a),\ \mathrm B(\vec b)$ を結ぶ線分を $m:n$ に外分する点の位置ベクトルは？|$\dfrac{-n\vec a+m\vec b}{m-n}$
1.2.3|2点 $\mathrm A(\vec a),\ \mathrm B(\vec b)$ を結ぶ線分の中点の位置ベクトルは？|$\dfrac{\vec a+\vec b}2$
1.2.4|3点 $\mathrm A(\vec a),\ \mathrm B(\vec b),\ \mathrm C(\vec c)$ を頂点とする三角形の重心の位置ベクトルは？|$\dfrac{\vec a+\vec b+\vec c}3$
1.2.6|3点 $\mathrm A,\ \mathrm B,\ \mathrm C$ が一直線上にある条件は？|$\ora{AC}=k\ora{AB}$ となる実数 $k$ がある
1.2.7|$\ora{OP}=s\ora{OA}+t\ora{OB}$ の点 $\mathrm P$ が直線 $\mathrm{AB}$ 上にあるための，$s,\ t$ の条件は？|$s+t=1$
1.2.17|$\ora{OP}=s\ora{OA}+t\ora{OB}$，$s+t=1,\ s\geqq0,\ t\geqq0$ の点 $\mathrm P$ の存在範囲は？|線分 $\mathrm{AB}$
1.2.17|$\ora{OP}=s\ora{OA}+t\ora{OB}$，$s+t\leqq1,\ s\geqq0,\ t\geqq0$ の点 $\mathrm P$ の存在範囲は？|$\triangle\mathrm{OAB}$ の周と内部
1.2.17|$\ora{OP}=s\ora{OA}+t\ora{OB}$，$0\leqq s\leqq1,\ 0\leqq t\leqq1$ の点 $\mathrm P$ の存在範囲は？|$\mathrm{OA},\ \mathrm{OB}$ を隣り合う2辺とする平行四辺形の周と内部
1.2.15|点 $\mathrm A(\vec a)$ を通り $\vec d$ に平行な直線のベクトル方程式は？|$\vec p=\vec a+t\vec d$
1.2.16|2点 $\mathrm A(\vec a),\ \mathrm B(\vec b)$ を通る直線のベクトル方程式は？|$\vec p=(1-t)\vec a+t\vec b$
1.2.20|点 $\mathrm A(\vec a)$ を通り $\vec n$ に垂直な直線のベクトル方程式は？|$\vec n\cdot(\vec p-\vec a)=0$
1.2.19|直線 $ax+by+c=0$ の法線ベクトルは？|$(a,\ b)$
1.2.22|中心 $\mathrm C(\vec c)$，半径 $r$ の円のベクトル方程式は？|$\abs{\vec p-\vec c}=r$
1.2.23|$\mathrm A(\vec a),\ \mathrm B(\vec b)$ を直径の両端とする円のベクトル方程式は？|$(\vec p-\vec a)\cdot(\vec p-\vec b)=0$
1.2.24|中心 $\mathrm C(\vec c)$，半径 $r$ の円上の点 $\mathrm P_0(\vec{p_0})$ における接線のベクトル方程式は？|$(\vec{p_0}-\vec c)\cdot(\vec p-\vec{p_0})=0$
1.2.11|$\angle\mathrm{AOB}$ の二等分線の方向は，どう表せるか。|$\dfrac{\vec a}{\abs{\vec a}}+\dfrac{\vec b}{\abs{\vec b}}$
1.2.9|2直線の交点の位置ベクトルは，どう求めるか。|2通りに表し，1次独立を使って係数を比べる
1.2.13|$l\ora{PA}+m\ora{PB}+n\ora{PC}=\vec0$ の点 $\mathrm P$ について，面積比 $\triangle\mathrm{PBC}:\triangle\mathrm{PCA}:\triangle\mathrm{PAB}$ は？（$l,\ m,\ n$ は正）|$l:m:n$
`,[
['1.2.3','内分点・外分点・重心',r=>{const [m,n]=r.two(1,5);if(gcd(m,n)>1)return null;const T=(x,d,v,f)=>{const [a,b]=red(x,d);const t=b<0?[-a,-b]:[a,b];const w=t[1]===1?c(t[0],v):`${t[0]<0?'-':''}\\dfrac{${Math.abs(t[0])}}{${t[1]}}${v}`;return (!f&&t[0]>0?'+':'')+w};const e=r(0,1);return e?[`$\\mathrm{AB}$ を $${m}:${n}$ に内分する点`,`$${T(n,m+n,'\\vec a',1)}${T(m,m+n,'\\vec b')}$`]:[`$\\mathrm{AB}$ を $${m}:${n}$ に外分する点`,`$${T(-n,m-n,'\\vec a',1)}${T(m,m-n,'\\vec b')}$`]}],
['1.2.9','2直線の交点',r=>{const [a,b,k,d]=[r(1,4),r(1,4),r(1,4),r(1,4)];if(gcd(a,b)>1||gcd(k,d)>1)return null;/* C on OA OC:CA=a:b ; D on OB OD:DB=k:d ; P=AD∩BC. u=a/(a+b), w=k/(k+d): P=(1-w)u/(1-uw) a +(1-u)w/(1-uw) b */const D=(a+b)*(k+d)-a*k;const T=x=>frv(x[0],x[1],x[2]);return [`$\\triangle\\mathrm{OAB}$ で $\\mathrm{OA}$ を $${a}:${b}$ に内分する点を $\\mathrm C$，$\\mathrm{OB}$ を $${k}:${d}$ に内分する点を $\\mathrm D$。$\\mathrm{AD}$ と $\\mathrm{BC}$ の交点 $\\mathrm P$ の $\\overrightarrow{\\mathrm{OP}}$`,`$${frv(a*d,D,'\\vec a')}+${frv(b*k,D,'\\vec b')}$`]}],
['1.2.13','等式から点の位置と面積比',r=>{const [l,m,n]=[r(1,5),r(1,5),r(1,5)];const g=gcd(m,n);return [`$${c(l,'\\overrightarrow{\\mathrm{PA}}')}+${c(m,'\\overrightarrow{\\mathrm{PB}}')}+${c(n,'\\overrightarrow{\\mathrm{PC}}')}=\\vec0$。$\\mathrm{AP}$ と $\\mathrm{BC}$ の交点を $\\mathrm D$ とする。$\\mathrm{BD}:\\mathrm{DC}$ と $\\mathrm{AP}:\\mathrm{PD}$`,`$${n/g}:${m/g}$ と $${(m+n)/gcd(m+n,l)}:${l/gcd(m+n,l)}$`]}],
['1.2.20','直線の方程式（方向・法線）',r=>{const a=[r(-5,5),r(-5,5)],n=[r.nz(-4,4),r.nz(-4,4)];if(gcd(...n)>1)return null;const F2=(x,y,k)=>{if(x<0){x=-x;y=-y;k=-k}return `${c(x,'x')}${p(y,'y')}${s(k)}=0`};return r(0,1)?[`点 $${vec(...a)}$ を通り，$\\vec n=${vec(...n)}$ に垂直な直線`,`$${F2(n[0],n[1],-n[0]*a[0]-n[1]*a[1])}$`]:[`点 $${vec(...a)}$ を通り，$\\vec d=${vec(...n)}$ に平行な直線`,`$${F2(n[1],-n[0],-n[1]*a[0]+n[0]*a[1])}$`]}],
['1.2.18','存在範囲（係数の和）',r=>{const k=r(2,6),v=r(0,1);return v?[`$\\overrightarrow{\\mathrm{OP}}=s\\overrightarrow{\\mathrm{OA}}+t\\overrightarrow{\\mathrm{OB}}$，$s+t=${k},\\ s\\geqq0,\\ t\\geqq0$ の点 $\\mathrm P$ の存在範囲`,`$\\overrightarrow{\\mathrm{OA'}}=${k}\\overrightarrow{\\mathrm{OA}},\\ \\overrightarrow{\\mathrm{OB'}}=${k}\\overrightarrow{\\mathrm{OB}}$ とすると，線分 $\\mathrm{A'B'}$`]:[`$\\overrightarrow{\\mathrm{OP}}=s\\overrightarrow{\\mathrm{OA}}+t\\overrightarrow{\\mathrm{OB}}$，$${k}s+t=1,\\ s\\geqq0,\\ t\\geqq0$ の点 $\\mathrm P$ の存在範囲`,`$\\overrightarrow{\\mathrm{OA'}}=\\dfrac1{${k}}\\overrightarrow{\\mathrm{OA}}$ とすると，線分 $\\mathrm{A'B}$`]}]
]);

const cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((x,y,i)=>x+y*b[i],0),v3=(r,k)=>[r(-k,k),r(-k,k),r(-k,k)];
const plane=(n,k)=>{let g=gcd(gcd(gcd(n[0],n[1]),n[2]),k)||1;const f=n.find(x=>x);if(f<0)g=-g;const q=n.map(x=>x/g);let t='';['x','y','z'].forEach((w,i)=>{if(q[i])t+=t?p(q[i],w):c(q[i],w)});return t+s(k/g)+'=0'};
A('数学C',1,3,R`
1.3.3|空間の2点 $(x_1,\ y_1,\ z_1),\ (x_2,\ y_2,\ z_2)$ の距離は？|$\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}$
1.3.2|点 $(a,\ b,\ c)$ を通り，$xy$ 平面に平行な平面の方程式は？|$z=c$
1.3.1|点 $(a,\ b,\ c)$ と $xy$ 平面に関して対称な点は？|$(a,\ b,\ -c)$
1.3.1|点 $(a,\ b,\ c)$ と $z$ 軸に関して対称な点は？|$(-a,\ -b,\ c)$
1.3.7|$\vec a=(a_1,\ a_2,\ a_3)$ の大きさは？|$\sqrt{a_1^2+a_2^2+a_3^2}$
1.3.9|$\vec a=(a_1,\ a_2,\ a_3),\ \vec b=(b_1,\ b_2,\ b_3)$ の内積を成分で表せ。|$a_1b_1+a_2b_2+a_3b_3$
1.3.6|空間のベクトル $\vec p$ は，1次独立な $\vec a,\ \vec b,\ \vec c$ でどう表せるか。|$\vec p=s\vec a+t\vec b+u\vec c$ の形に，ただ1通りに表せる
1.3.12|点 $\mathrm P$ が平面 $\mathrm{ABC}$ 上にある条件を，$\ora{AP},\ \ora{AB},\ \ora{AC}$ で書け。|$\ora{AP}=s\ora{AB}+t\ora{AC}$ となる実数 $s,\ t$ がある
1.3.13|$\ora{OP}=s\ora{OA}+t\ora{OB}+u\ora{OC}$ の点 $\mathrm P$ が平面 $\mathrm{ABC}$ 上にある条件は？|$s+t+u=1$
1.3.16|$\vec n$ が平面 $\mathrm{ABC}$ に垂直である条件は？|$\vec n\cdot\ora{AB}=0$ かつ $\vec n\cdot\ora{AC}=0$
1.3.19|中心 $(a,\ b,\ c)$，半径 $r$ の球面の方程式は？|$(x-a)^2+(y-b)^2+(z-c)^2=r^2$
1.3.20|半径 $R$ の球面を，中心からの距離 $d$ の平面で切った円の半径は？|$\sqrt{R^2-d^2}$
1.3.21|$\vec a=(a_1,\ a_2,\ a_3),\ \vec b=(b_1,\ b_2,\ b_3)$ のとき，外積 $\vec a\times\vec b$ の成分を書け。|$(a_2b_3-a_3b_2,\ a_3b_1-a_1b_3,\ a_1b_2-a_2b_1)$
1.3.22|外積 $\vec a\times\vec b$ は，$\vec a,\ \vec b$ とどんな位置関係にあるか。|$\vec a$ にも $\vec b$ にも垂直
1.3.23|$\abs{\vec a\times\vec b}$ は，どんな図形の面積に等しいか。|$\vec a,\ \vec b$ を隣り合う2辺とする平行四辺形の面積
1.3.25|$\vec a,\ \vec b,\ \vec c$ を3辺とする四面体の体積を，外積と内積で表せ。|$\dfrac16\abs{(\vec a\times\vec b)\cdot\vec c}$
1.3.26|点 $(x_1,\ y_1,\ z_1)$ を通り，$(a,\ b,\ c)$ を法線ベクトルとする平面の方程式は？|$a(x-x_1)+b(y-y_1)+c(z-z_1)=0$
1.3.28|点 $(x_1,\ y_1,\ z_1)$ と平面 $ax+by+cz+d=0$ の距離は？|$\dfrac{\abs{ax_1+by_1+cz_1+d}}{\sqrt{a^2+b^2+c^2}}$
1.3.29|点 $(x_1,\ y_1,\ z_1)$ を通り，$(l,\ m,\ n)$ を方向ベクトルとする直線の方程式は？（$lmn\neq0$）|$\dfrac{x-x_1}l=\dfrac{y-y_1}m=\dfrac{z-z_1}n$
1.3.26|座標軸と3点 $(a,\ 0,\ 0),\ (0,\ b,\ 0),\ (0,\ 0,\ c)$ で交わる平面の方程式は？|$\dfrac xa+\dfrac yb+\dfrac zc=1$
`,[
['1.3.8','大きさと2点間の距離',r=>{const a=v3(r,5),b=v3(r,5),d=a.map((x,i)=>b[i]-x);if(!dot(d,d))return null;return [`$\\mathrm A${vec(...a)},\\ \\mathrm B${vec(...b)}$ のとき $\\overrightarrow{\\mathrm{AB}}$ と，その大きさ`,`$${vec(...d)}$，大きさ $${rt(dot(d,d))}$`]}],
['1.3.9','内積とcosθ',r=>{const a=v3(r,3),b=v3(r,3),A2=dot(a,a),B2=dot(b,b),d=dot(a,b);if(!A2||!B2)return null;const [m,n]=sq(A2*B2);return [`$\\vec a=${vec(...a)},\\ \\vec b=${vec(...b)}$ の内積と $\\cos\\theta$`,`内積 $${d}$，$\\cos\\theta=${d===0?0:rtf(d,A2*B2,A2*B2)}$`]}],
['1.3.10','2つのベクトルに垂直なベクトル',r=>{const a=v3(r,3),b=v3(r,3),n=cr(a,b);if(!dot(n,n))return null;let g=gcd(gcd(n[0],n[1]),n[2]);if(n.find(x=>x)<0)g=-g;return [`$\\vec a=${vec(...a)},\\ \\vec b=${vec(...b)}$ の両方に垂直なベクトルを1つ`,`$${vec(...n.map(x=>x/g))}$（その実数倍）`]}],
['1.3.27','3点を通る平面の方程式',r=>{const a=v3(r,3),b=v3(r,3),d=v3(r,3),u=b.map((x,i)=>x-a[i]),w=d.map((x,i)=>x-a[i]),n=cr(u,w);if(!dot(n,n))return null;return [`3点 $${[a,b,d].map(q=>vec(...q)).join(',\\ ')}$ を通る平面`,`$${plane(n,-dot(n,a))}$`]}],
['1.3.28','点と平面の距離',r=>{const n=r.of([[1,2,2],[2,-1,2],[1,1,1],[2,3,6],[1,-1,1],[1,2,-1],[3,0,4],[2,2,-1]]),k=r(-9,9),q=v3(r,4),v=Math.abs(dot(n,q)+k),N=dot(n,n);if(!v)return null;return [`点 $${vec(...q)}$ と平面 $${plane(n,k)}$ の距離`,`$${rtf(v,N,N)}$`]}],
['1.3.19','球面の中心と半径・切り口',r=>{const a=v3(r,4),R0=r(2,6),d=r(0,R0-1);if(!dot(a,a))return null;return r(0,1)?[`$x^2+y^2+z^2${p(-2*a[0],'x')}${p(-2*a[1],'y')}${p(-2*a[2],'z')}${s(dot(a,a)-R0*R0)}=0$ の中心と半径`,`中心 $${vec(...a)}$，半径 $${R0}$`]:[`中心 $${vec(...a)}$，半径 $${R0}$ の球面を平面 $z=${a[2]+d}$ で切った円の中心と半径`,`中心 $${vec(a[0],a[1],a[2]+d)}$，半径 $${rt(R0*R0-d*d)}$`]}]
]);

const pol=(d)=>pi(...red(d,180));
A('数学C',2,1,R`
2.1.2|$z$ と $\overline z$ は，どの直線に関して対称か。|実軸
2.1.2|$z$ と $-\overline z$ は，どの直線に関して対称か。|虚軸
2.1.2|$z$ と $-z$ の位置関係は？|原点に関して対称
2.1.3|$\overline{\alpha+\beta}$ を $\overline\alpha$ と $\overline\beta$ で表せ。|$\overline\alpha+\overline\beta$
2.1.3|$\overline{\alpha\beta}$ を $\overline\alpha$ と $\overline\beta$ で表せ。|$\overline\alpha\,\overline\beta$
2.1.4|複素数 $z$ が実数である条件を，$\overline z$ を使って書け。|$\overline z=z$
2.1.4|複素数 $z$ が純虚数である条件を，$\overline z$ を使って書け。|$\overline z=-z$ かつ $z\neq0$
2.1.4|$z=a+bi$ のとき，$z+\overline z$ を $a,\ b$ で表せ。|$2a$
2.1.5|$\abs{a+bi}$ を $a,\ b$ で表せ。|$\sqrt{a^2+b^2}$
2.1.6|$z\overline z$ を $\abs{z}$ で表せ。|$\abs{z}^2$
2.1.6|$\abs{z}=1$ のとき，$\overline z$ を $z$ で表せ。|$\dfrac1z$
2.1.9|2点 $\alpha,\ \beta$ の距離は？|$\abs{\beta-\alpha}$
2.1.11|$0$ でない複素数 $z$ の絶対値を $r$，偏角を $\theta$ とするとき，$z$ の極形式を書け。|$z=r(\cos\theta+i\sin\theta)$（$r=\abs{z}$，$\theta=\arg z$）
2.1.12|$z_1z_2$ の絶対値と偏角を，$z_1,\ z_2$ の絶対値と偏角で表せ。|$\abs{z_1}\abs{z_2}$，$\arg z_1+\arg z_2$
2.1.12|$\dfrac{z_1}{z_2}$ の絶対値と偏角を，$z_1,\ z_2$ の絶対値と偏角で表せ。|$\dfrac{\abs{z_1}}{\abs{z_2}}$，$\arg z_1-\arg z_2$
2.1.13|$z=r(\cos\theta+i\sin\theta)$ のとき，$\overline z$ を極形式で表せ。|$r\{\cos(-\theta)+i\sin(-\theta)\}$
2.1.14|点 $z$ を原点のまわりに $\theta$ 回転した点を表す複素数は？|$(\cos\theta+i\sin\theta)z$
2.1.15|$z$ に $i$ を掛けると，点はどう動くか。|原点のまわりに $\dfrac\pi2$ 回転する
2.1.16|ド・モアブルの定理を書け。|$(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta$（$n$ は整数）
2.1.19|1の $n$ 乗根を，極形式で書け。|$\cos\dfrac{2k\pi}n+i\sin\dfrac{2k\pi}n$（$k=0,\ 1,\ \cdots,\ n-1$）
2.1.19|1の $n$ 乗根は，複素数平面上でどう並ぶか。|点 $1$ を1つの頂点とし，単位円に内接する正 $n$ 角形の頂点
2.1.7|原点と2点 $\alpha,\ \beta$（$\alpha\neq0$）が一直線上にある条件は？|$\beta=k\alpha$ となる実数 $k$ がある
2.1.10|複素数 $\alpha,\ \beta$ について，$\abs{\alpha+\beta}$ と $\abs{\alpha}+\abs{\beta}$ の大小関係を書け。|$\abs{\alpha+\beta}\leqq\abs{\alpha}+\abs{\beta}$
`,[
['2.1.11','極形式に直す',r=>{const T=[['1+i','\\sqrt2',45],['1-i','\\sqrt2',315],['-1+i','\\sqrt2',135],['-1-i','\\sqrt2',225],[R`1+\sqrt3i`,'2',60],[R`\sqrt3+i`,'2',30],[R`-1+\sqrt3i`,'2',120],[R`-\sqrt3+i`,'2',150],[R`1-\sqrt3i`,'2',300],[R`\sqrt3-i`,'2',330],[R`-1-\sqrt3i`,'2',240],['2i','2',90],['-3','3',180],['-4i','4',270],['3+3i','3\\sqrt2',45],['2-2i','2\\sqrt2',315],[R`2+2\sqrt3i`,'4',60]];const t=r.of(T);return [`$${t[0]}$（偏角は $0\\leqq\\theta<2\\pi$）`,`$${t[1]}\\left(\\cos${pol(t[2])}+i\\sin${pol(t[2])}\\right)$`]}],
['2.1.17','ド・モアブルの定理で累乗',r=>{const T=[['1+i',2,45],['1-i',2,-45],[R`1+\sqrt3i`,4,60],[R`\sqrt3+i`,4,30],[R`-1+\sqrt3i`,4,120],[R`\sqrt3-i`,4,-30]];const t=r.of(T),n=r(3,10),d=((t[2]*n)%360+360)%360;if(t[1]===2&&n%2)return null;const m=t[1]===2?2**(n/2):2**n;const f=(g)=>{const v={0:[2,1],30:[1,3],60:[1,1],90:[0,0]};const S=(x)=>{x=((x%360)+360)%360;const b=x%180>90?180-x%180:x%180,sg=x>180?-1:1;return b===0?[0,1]:b===30?[sg,1]:b===60?[sg,3]:b===90?[2*sg,1]:null};return g==='s'?S(d):S(d+90)};const a=f('c'),b=f('s');if(!a||!b)return null;const A2=a[0]?rt(a[1],m/2*a[0]):'',B2=b[0]?(()=>{const [k,q]=sq(b[1]);const z=m/2*b[0]*k;return q===1?c(z,'i'):c(z,`\\sqrt{${q}}\\,i`)})():'';return [`$(${t[0]})^{${n}}$`,`$${A2}${A2&&B2&&B2[0]!=='-'?'+':''}${B2||''}$`]}],
['2.1.14','原点のまわりの回転',r=>{const a=r.nz(-5,5),b=r.nz(-5,5),v=r(0,3);if(v===0)return [`$${cx(a,b)}$ を原点のまわりに $\\dfrac\\pi2$ 回転した点`,`$${cx(-b,a)}$`];if(v===1)return [`$${cx(a,b)}$ を原点のまわりに $-\\dfrac\\pi2$ 回転した点`,`$${cx(b,-a)}$`];const X=a-b,Y=a+b;const q=(x)=>rtf(x,2,2);if(v===2)return [`$${cx(a,b)}$ を原点のまわりに $\\dfrac\\pi4$ 回転し，原点からの距離を $\\sqrt2$ 倍した点`,`$${cx(a-b,a+b)}$`];return [`$${cx(2*a,2*b)}$ を原点のまわりに $\\dfrac\\pi3$ 回転した点`,`$(${a}${b>0?'-':'+'}${rt(3,Math.abs(b))})+(${b}${a>0?'+':'-'}${rt(3,Math.abs(a))})i$`]}],
['2.1.20','$z^n=\\alpha$ を解く',r=>{const T=[['$z^2=i$',R`$z=\pm\dfrac{1+i}{\sqrt2}$`],['$z^2=-i$',R`$z=\pm\dfrac{1-i}{\sqrt2}$`],['$z^3=1$',R`$z=1,\ \dfrac{-1\pm\sqrt3i}2$`],['$z^3=-1$',R`$z=-1,\ \dfrac{1\pm\sqrt3i}2$`],['$z^3=8$',R`$z=2,\ -1\pm\sqrt3i$`],['$z^3=-8$',R`$z=-2,\ 1\pm\sqrt3i$`],['$z^4=1$',R`$z=\pm1,\ \pm i$`],['$z^4=-1$',R`$z=\dfrac{\pm1\pm i}{\sqrt2}$（複号任意）`],['$z^3=i$',R`$z=-i,\ \dfrac{\pm\sqrt3+i}2$`],['$z^3=-i$',R`$z=i,\ \dfrac{\pm\sqrt3-i}2$`],['$z^4=-4$',R`$z=\pm1\pm i$（複号任意）`],['$z^4=16$',R`$z=\pm2,\ \pm2i$`]];return r.of(T)}],
['2.1.5','絶対値と距離',r=>{const [a,b,k,d]=[r(-6,6),r.nz(-6,6),r(-6,6),r.nz(-6,6)];if(a===k&&b===d)return null;return r(0,1)?[`$|${cx(a,b)}|$`,`$${rt(a*a+b*b)}$`]:[`2点 $${cx(a,b)},\\ ${cx(k,d)}$ の距離`,`$${rt((a-k)**2+(b-d)**2)}$`]}]
]);

A('数学C',2,2,R`
2.2.1|2点 $\alpha,\ \beta$ を結ぶ線分を $m:n$ に内分する点を表す複素数は？|$\dfrac{n\alpha+m\beta}{m+n}$
2.2.2|3点 $\alpha,\ \beta,\ \gamma$ を頂点とする三角形の重心を表す複素数は？|$\dfrac{\alpha+\beta+\gamma}3$
2.2.3|点 $\beta$ を点 $\alpha$ のまわりに $\theta$ 回転した点 $\gamma$ を，$\alpha,\ \beta,\ \theta$ で表せ。|$\gamma=(\cos\theta+i\sin\theta)(\beta-\alpha)+\alpha$
2.2.5|3点 $\alpha,\ \beta,\ \gamma$ について，$\alpha$ を中心に $\beta$ から $\gamma$ へはかった角 $\angle\beta\alpha\gamma$ を，偏角の記号で表せ。|$\arg\dfrac{\gamma-\alpha}{\beta-\alpha}$
2.2.6|異なる3点 $\alpha,\ \beta,\ \gamma$ が一直線上にある条件を，$\dfrac{\gamma-\alpha}{\beta-\alpha}$ で書け。|$\dfrac{\gamma-\alpha}{\beta-\alpha}$ が実数
2.2.6|3点 $\mathrm A(\alpha),\ \mathrm B(\beta),\ \mathrm C(\gamma)$ で，$\mathrm{AB}\perp\mathrm{AC}$ となる条件を，$\dfrac{\gamma-\alpha}{\beta-\alpha}$ で書け。|$\dfrac{\gamma-\alpha}{\beta-\alpha}$ が純虚数
2.2.7|3点 $\mathrm A(\alpha),\ \mathrm B(\beta),\ \mathrm C(\gamma)$ で $\dfrac{\gamma-\alpha}{\beta-\alpha}=\pm i$ のとき，$\triangle\mathrm{ABC}$ はどんな三角形か。|$\mathrm{AB}=\mathrm{AC}$ の直角二等辺三角形
2.2.7|3点 $\mathrm A(\alpha),\ \mathrm B(\beta),\ \mathrm C(\gamma)$ で $\dfrac{\gamma-\alpha}{\beta-\alpha}=\dfrac{1\pm\sqrt3i}2$ のとき，$\triangle\mathrm{ABC}$ はどんな三角形か。|正三角形
2.2.9|異なる3点 $\alpha,\ \beta,\ \gamma$ が正三角形の頂点である条件を，$\alpha,\ \beta,\ \gamma$ の等式で書け。|$\alpha^2+\beta^2+\gamma^2-\alpha\beta-\beta\gamma-\gamma\alpha=0$（3点は異なる）
2.2.11|$\abs{z-\alpha}=\abs{z-\beta}$ の表す図形は？|2点 $\alpha,\ \beta$ を結ぶ線分の垂直二等分線
2.2.12|$\abs{z-\alpha}=r$ の表す図形は？|中心 $\alpha$，半径 $r$ の円
2.2.12|$z\overline z-\overline\alpha z-\alpha\overline z+\abs{\alpha}^2=r^2$ の表す図形は？|中心 $\alpha$，半径 $r$ の円
2.2.15|$n\abs{z-\alpha}=m\abs{z-\beta}$（$m\neq n$）の表す図形は？|$\alpha,\ \beta$ を結ぶ線分を $m:n$ に内分する点と外分する点を直径の両端とする円
2.2.17|$z$ が図形上を動くとき，$w=f(z)$ の描く図形は，どう求めるか。|$z$ を $w$ で表し，$z$ の条件式に代入する
2.2.13|円 $\abs{z-\alpha}=r$ 上の点と，円外の点 $\beta$ の距離の最大・最小は？|$\abs{\beta-\alpha}+r$ と $\abs{\beta-\alpha}-r$
2.2.18|原点を通る円は，$w=\dfrac1z$ によって何に移るか。|原点を通らない直線
2.2.18|原点を通らない円は，$w=\dfrac1z$ によって何に移るか。|原点を通らない円
`,[
['2.2.3','点のまわりの回転',r=>{const [a,b,k,d]=[r(-4,4),r(-4,4),r(-4,4),r(-4,4)],x=k-a,y=d-b;if(!x&&!y)return null;const e=r.of([1,-1]);return [`点 $${cx(k,d)}$ を点 $${cx(a,b)}$ のまわりに $${e>0?'':'-'}\\dfrac\\pi2$ 回転した点`,`$${cx(a-e*y,b+e*x)}$`]}],
['2.2.12','方程式の表す図形',r=>{const a=r(-5,5),b=r.nz(-5,5),R0=r(1,6),v=r(0,2);const M=(x,y)=>x===0?`z${p(-y,'i')}`:`z${s(-x)}${p(-y,'i')}`;if(v===0)return [`$|${M(a,b)}|=${R0}$`,`中心 $${cx(a,b)}$，半径 $${R0}$ の円`];if(v===1){const k=r(-5,5),d=r.nz(-5,5);if(k===a&&d===b)return null;return [`$|${M(a,b)}|=|${M(k,d)}|$`,`2点 $${cx(a,b)},\\ ${cx(k,d)}$ を結ぶ線分の垂直二等分線`]}const k=r(2,3),t=r(1,3);return [`$|${c(k,'z')}${p(-k*b,'i')}|=${k*t}$`,`中心 $${cx(0,b)}$，半径 $${t}$ の円`]}],
['2.2.15','アポロニウスの円',r=>{const a=r(-4,4),t=r(1,3),v=r(0,1);/* |z-a|=2|z-b|, b=a+3t: center a+4t, radius 2t */const Z=x=>x?`z${s(-x)}`:'z';return v?[`$|${Z(a)}|=2|${Z(a+3*t)}|$`,`中心 $${a+4*t}$，半径 $${2*t}$ の円`]:[`$2|${Z(a)}|=|${Z(a+3*t)}|$`,`中心 $${a-t}$，半径 $${2*t}$ の円`]}],
['2.2.7','三角形の形を読む',r=>{const T=[[R`i`,'$\\mathrm{AB}=\\mathrm{AC}$，$\\angle\\mathrm A=90^\\circ$ の直角二等辺三角形'],[R`-i`,'$\\mathrm{AB}=\\mathrm{AC}$，$\\angle\\mathrm A=90^\\circ$ の直角二等辺三角形'],[R`\dfrac{1+\sqrt3i}2`,'正三角形'],[R`1+i`,'$\\mathrm{AB}=\\mathrm{BC}$，$\\angle\\mathrm B=90^\\circ$ の直角二等辺三角形'],[R`1+\sqrt3i`,'$\\angle\\mathrm A=60^\\circ,\\ \\angle\\mathrm B=90^\\circ,\\ \\angle\\mathrm C=30^\\circ$ の直角三角形'],[R`2i`,'$\\angle\\mathrm A=90^\\circ$，$\\mathrm{AB}:\\mathrm{AC}=1:2$ の直角三角形'],[R`\dfrac{1+i}2`,'$\\mathrm{AC}=\\mathrm{BC}$，$\\angle\\mathrm C=90^\\circ$ の直角二等辺三角形'],[R`\dfrac{1-\sqrt3i}2`,'正三角形'],[R`\sqrt3i`,'$\\angle\\mathrm A=90^\\circ,\\ \\angle\\mathrm B=60^\\circ,\\ \\angle\\mathrm C=30^\\circ$ の直角三角形'],[R`\dfrac{\sqrt3+i}2`,'$\\mathrm{AB}=\\mathrm{AC}$，$\\angle\\mathrm A=30^\\circ$ の二等辺三角形']];const t=r.of(T);return [`$\\dfrac{\\gamma-\\alpha}{\\beta-\\alpha}=${t[0]}$`,t[1]]}],
['2.2.17','$w=f(z)$ の像',r=>{const a=r(2,4),b=r(-4,4),d=r.nz(-4,4),R0=r(1,4);return [`$z$ が $|z|=${R0}$ を動くとき，$w=${a}z${s(b)}${p(d,'i')}$ の描く図形`,`中心 $${cx(b,d)}$，半径 $${a*R0}$ の円`]}],
['2.2.13','円周上の点との距離の最大・最小',r=>{const [x,y,z]=r.of([[3,4,5],[4,3,5],[5,12,13],[6,8,10],[8,6,10]]),R0=r(1,4),e=r.of([1,-1]),f=r.of([1,-1]);return [`$|z${s(-e*x)}${p(-f*y,'i')}|=${R0}$ のとき $|z|$ の最大値と最小値`,`最大値 $${z+R0}$，最小値 $${z-R0}$`]}]
]);

A('数学C',3,1,R`
3.1.1|放物線の定義は？|定点（焦点）と定直線（準線）からの距離が等しい点の軌跡
3.1.2|放物線 $y^2=4px$ の焦点と準線は？|焦点 $(p,\ 0)$，準線 $x=-p$
3.1.2|放物線 $x^2=4py$ の焦点と準線は？|焦点 $(0,\ p)$，準線 $y=-p$
3.1.4|楕円の定義は？|2つの焦点からの距離の和が一定である点の軌跡
3.1.5|楕円 $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$（$a>b>0$）の焦点は？|$(\pm\sqrt{a^2-b^2},\ 0)$
3.1.5|楕円 $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$（$a>b>0$）の，焦点からの距離の和は？|$2a$
3.1.5|楕円 $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$（$b>a>0$）の焦点は？|$(0,\ \pm\sqrt{b^2-a^2})$
3.1.5|楕円 $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$（$a>b>0$）の長軸と短軸の長さは？|$2a$ と $2b$
3.1.8|双曲線の定義は？|2つの焦点からの距離の差が一定である点の軌跡
3.1.9|双曲線 $\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=1$ の焦点は？|$(\pm\sqrt{a^2+b^2},\ 0)$
3.1.9|双曲線 $\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=1$ の頂点は？|$(\pm a,\ 0)$
3.1.9|双曲線 $\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=-1$ の焦点は？|$(0,\ \pm\sqrt{a^2+b^2})$
3.1.10|双曲線 $\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=\pm1$ の漸近線は？|$y=\pm\dfrac bax$
3.1.12|直角双曲線とは？|2つの漸近線が直交する双曲線
3.1.20|放物線 $y^2=4px$ 上の点 $(x_1,\ y_1)$ における接線は？|$y_1y=2p(x+x_1)$
3.1.20|楕円 $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ 上の点 $(x_1,\ y_1)$ における接線は？|$\dfrac{x_1x}{a^2}+\dfrac{y_1y}{b^2}=1$
3.1.20|双曲線 $\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=1$ 上の点 $(x_1,\ y_1)$ における接線は？|$\dfrac{x_1x}{a^2}-\dfrac{y_1y}{b^2}=1$
3.1.16|曲線 $f(x,\ y)=0$ を $x$ 軸方向に $p$，$y$ 軸方向に $q$ 平行移動した曲線の方程式は？|$f(x-p,\ y-q)=0$
3.1.23|2次曲線の種類を，離心率 $e$ の値で分けて答えよ。|$0<e<1$ 楕円，$e=1$ 放物線，$e>1$ 双曲線
3.1.24|焦点が $(\pm c,\ 0)$，頂点が $(\pm a,\ 0)$ の楕円・双曲線の離心率 $e$ は？|$e=\dfrac ca$
3.1.18|2次曲線と直線の方程式から1文字を消去した式で，2次の係数が $0$ になるときは，どう扱うか。|1次方程式になる場合として，別に調べる
`,[
['3.1.3','放物線の焦点と準線',r=>{const p0=r.nz(-5,5),v=r(0,2);if(v===0)return [`$y^2=${4*p0}x$ の焦点と準線`,`焦点 $${vec(p0,0)}$，準線 $x=${-p0}$`];if(v===1)return [`$x^2=${4*p0}y$ の焦点と準線`,`焦点 $${vec(0,p0)}$，準線 $y=${-p0}$`];return [`焦点 $${vec(p0,0)}$，準線 $x=${-p0}$ の放物線`,`$y^2=${4*p0}x$`]}],
['3.1.6','楕円の焦点・軸の長さ',r=>{const [a,b]=r.two(1,7),X=a===1?'x^2':`\\dfrac{x^2}{${a*a}}`,Y=b===1?'y^2':`\\dfrac{y^2}{${b*b}}`,f=rt(Math.abs(a*a-b*b));return [`$${X}+${Y}=1$ の焦点と，焦点からの距離の和`,`焦点 $${a>b?`(\\pm ${f},\\ 0)`:`(0,\\ \\pm ${f})`}$，和 $${2*Math.max(a,b)}$`]}],
['3.1.11','双曲線の焦点・漸近線',r=>{const a=r(1,6),b=r(1,6),e=r.of([1,-1]),X=a===1?'x^2':`\\dfrac{x^2}{${a*a}}`,Y=b===1?'y^2':`\\dfrac{y^2}{${b*b}}`,f=rt(a*a+b*b);return [`$${X}-${Y}=${e}$ の焦点と漸近線`,`焦点 $${e>0?`(\\pm ${f},\\ 0)`:`(0,\\ \\pm ${f})`}$，漸近線 $y=\\pm ${frv(b,a,'x')}$`]}],
['3.1.5','条件から楕円・双曲線',r=>{if(r(0,1)){const a=r(3,7),k=r(1,a-1),b2=a*a-k*k;return [`焦点 $(\\pm${k},\\ 0)$，焦点からの距離の和が $${2*a}$ の楕円`,`$\\dfrac{x^2}{${a*a}}+\\dfrac{y^2}{${b2}}=1$`]}const a=r(1,4),k=a+r(1,3),b2=k*k-a*a;return [`焦点 $(\\pm${k},\\ 0)$，焦点からの距離の差が $${2*a}$ の双曲線`,`$${a===1?'x^2':`\\dfrac{x^2}{${a*a}}`}-\\dfrac{y^2}{${b2}}=1$`]}],
['3.1.17','平行移動した2次曲線',r=>{const p0=r.nz(-3,3),q=r.nz(-3,3),[a,b]=r.of([[2,1],[3,2],[1,2],[2,3],[3,1]]),e=r.of([1,-1]);/* b²(x-p)²+e a²(y-q)²=a²b² */const A2=b*b,B2=e*a*a,D=A2*p0*p0+B2*q*q-a*a*b*b;const cc=Math.abs(a*a-(e>0?b*b:-b*b)),f=rt(cc);const hor=e<0||a>b;const F=(x,y)=>hor?`(${x}\\pm ${f},\\ ${y})`:`(${x},\\ ${y}\\pm ${f})`;return [`$${c(A2,'x^2')}${p(B2,'y^2')}${p(-2*A2*p0,'x')}${p(-2*B2*q,'y')}${s(D)}=0$ の種類と中心`,`${e>0?'楕円':'双曲線'} $\\dfrac{(x${s(-p0)})^2}{${a*a}}${e>0?'+':'-'}\\dfrac{(y${s(-q)})^2}{${b*b}}=1$，中心 $${vec(p0,q)}$`.replace(/\\dfrac\{([^{}]*)\}\{1\}/g,'$1')]}],
['3.1.20','2次曲線の接線',r=>{const v=r(0,2);if(v===0){const p0=r.nz(-3,3),t=r.nz(-3,3);return [`$y^2=${4*p0}x$ 上の点 $${vec(p0*t*t,2*p0*t)}$ における接線`,`$${(()=>{let a=1,b=-t,k=p0*t*t;return `x${p(b,'y')}${s(k)}=0`})()}$`]}const T=r.of([[1,1,3,1,2],[2,1,6,1,4]]);/* x²+2y²=k etc. */const m=r(1,3),n=r(1,3),x=r.nz(-3,3),y=r.nz(-3,3),e=v===1?1:-1,k=m*x*x+e*n*y*y;if(!k||m===n&&e>0)return null;let a=m*x,b=e*n*y,K=k,g=gcd(gcd(a,b),K);if(a<0)g=-g;return [`$${c(m,'x^2')}${p(e*n,'y^2')}=${k}$ 上の点 $${vec(x,y)}$ における接線`,`$${c(a/g,'x')}${p(b/g,'y')}=${K/g}$`]}]
]);

A('数学C',3,2,R`
3.2.3|円 $x^2+y^2=a^2$ の媒介変数表示は？|$x=a\cos\theta,\ y=a\sin\theta$
3.2.4|楕円 $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ の媒介変数表示は？|$x=a\cos\theta,\ y=b\sin\theta$
3.2.5|双曲線 $\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=1$ の媒介変数表示は？|$x=\dfrac a{\cos\theta},\ y=b\tan\theta$
3.2.8|サイクロイドの媒介変数表示は？|$x=a(\theta-\sin\theta),\ y=a(1-\cos\theta)$
3.2.9|単位円の，分数式による媒介変数表示は？|$x=\dfrac{1-t^2}{1+t^2},\ y=\dfrac{2t}{1+t^2}$（点 $(-1,\ 0)$ を除く）
3.2.2|媒介変数 $t$ を消去したあと，必ず確かめることは？|$x,\ y$ のとりうる範囲
3.2.6|$x=\dfrac1{\cos\theta},\ y=\tan\theta$ から $\theta$ を消す公式は？|$1+\tan^2\theta=\dfrac1{\cos^2\theta}$
3.2.11|極座標が $(r,\ \theta)$ の点の直交座標 $(x,\ y)$ を，$r,\ \theta$ で表せ。|$x=r\cos\theta,\ y=r\sin\theta$
3.2.11|直交座標 $(x,\ y)$ の点の極座標の $r$ を，$x,\ y$ で表せ。|$r=\sqrt{x^2+y^2}$
3.2.14|極を中心とする半径 $a$ の円の極方程式は？|$r=a$
3.2.14|極を通り，始線とのなす角が $\alpha$ の直線の極方程式は？|$\theta=\alpha$
3.2.14|中心 $(a,\ 0)$，半径 $a$ の円の極方程式は？|$r=2a\cos\theta$
3.2.14|点 $\mathrm A(a,\ \alpha)$ を通り，$\mathrm{OA}$ に垂直な直線の極方程式は？|$r\cos(\theta-\alpha)=a$
3.2.16|焦点を極とする，離心率 $e$ の2次曲線の極方程式は？（準線は極の左，距離 $a$）|$r=\dfrac{ea}{1-e\cos\theta}$
3.2.12|極座標が $(r_1,\ \theta_1),\ (r_2,\ \theta_2)$ の2点間の距離は？|$\sqrt{r_1^2+r_2^2-2r_1r_2\cos(\theta_2-\theta_1)}$
3.2.12|極 $\mathrm O$ と $(r_1,\ \theta_1),\ (r_2,\ \theta_2)$ を頂点とする三角形の面積は？|$\dfrac12r_1r_2\abs{\sin(\theta_2-\theta_1)}$
3.2.18|$r=a\theta$ の曲線の名前は？|アルキメデスの渦巻線
3.2.18|アステロイドを，媒介変数 $\theta$ で表せ。|$x=a\cos^3\theta,\ y=a\sin^3\theta$
3.2.18|カージオイドの極方程式を1つ書け。|$r=a(1+\cos\theta)$
`,[
['3.2.6','媒介変数を消去する',r=>{const a=r(1,5),b=r(1,5),h=r(-3,3),k=r(-3,3),v=r(0,2);const S=(w,d,m)=>{const N=d?`(${w}${s(-d)})^2`:`${w}^2`;return m===1?N:`\\dfrac{${N}}{${m*m}}`};if(v===0){const [x,y]=r.two(1,5);return [`$x=${c(x,'\\cos\\theta')}${s(h)},\\ y=${c(y,'\\sin\\theta')}${s(k)}$`,`$${S('x',h,x)}+${S('y',k,y)}=1$`]}if(v===1)return [`$x=\\dfrac{${a}}{\\cos\\theta},\\ y=${c(b,'\\tan\\theta')}$`,`$${S('x',0,a)}-${S('y',0,b)}=1$`];return [`$x=t${s(h)},\\ y=${c(a,'t^2')}${s(k)}$`,`$y=${poly([a,-2*a*h,a*h*h+k])}$`]}],
['3.2.11','極座標と直交座標',r=>{const T=[['2','60','1','\\sqrt3'],['2','30','\\sqrt3','1'],['\\sqrt2','45','1','1'],['2\\sqrt2','135','-2','2'],['4','120','-2','2\\sqrt3'],['2','150','-\\sqrt3','1'],['3','90','0','3'],['5','180','-5','0'],['2','300','1','-\\sqrt3'],['\\sqrt2','225','-1','-1'],['4','330','2\\sqrt3','-2'],['3\\sqrt2','315','3','-3']],t=r.of(T);return r(0,1)?[`極座標 $\\left(${t[0]},\\ ${pol(+t[1])}\\right)$ を直交座標で`,`$(${t[2]},\\ ${t[3]})$`]:[`直交座標 $(${t[2]},\\ ${t[3]})$ を極座標で（$0\\leqq\\theta<2\\pi$）`,`$\\left(${t[0]},\\ ${pol(+t[1])}\\right)$`]}],
['3.2.15','極方程式を直交座標の方程式に',r=>{const a=r(1,6),v=r(0,4);return [[`$r=${2*a}\\cos\\theta$`,`$(x-${a})^2+y^2=${a*a}$`],[`$r=${2*a}\\sin\\theta$`,`$x^2+(y-${a})^2=${a*a}$`],[`$r\\cos\\left(\\theta-\\dfrac\\pi3\\right)=${a}$`,`$x+\\sqrt3y=${2*a}$`],[`$r=${a}$`,`$x^2+y^2=${a*a}$`],[`$r\\sin\\theta=${a}$`,`$y=${a}$`]][v]}],
['3.2.15','直交座標の方程式を極方程式に',r=>{const a=r(1,6),v=r(0,4);return [[`$x^2+y^2-${2*a}x=0$`,`$r=${2*a}\\cos\\theta$`],[`$x^2+y^2+${2*a}y=0$`,`$r=-${2*a}\\sin\\theta$`],[`$x=${a}$`,`$r\\cos\\theta=${a}$`],[`$x^2-y^2=${a}$`,`$r^2\\cos2\\theta=${a}$`],[`$xy=${a}$`,`$r^2\\sin2\\theta=${2*a}$`]][v]}],
['3.2.12','極座標の2点と三角形',r=>{const a=r(1,6),b=r(1,6),d=r.of([30,60,90,120,150]),t=r.of([0,30,60]),q=`極座標で $\\mathrm A\\left(${a},\\ ${pol(t)}\\right),\\ \\mathrm B\\left(${b},\\ ${pol(t+d)}\\right)$。`;if(d===60||d===90||d===120)if(r(0,1))return [q+'$\\mathrm{AB}$ の長さ',`$${rt(a*a+b*b-(d===60?1:d===120?-1:0)*a*b)}$`];const n={30:1,60:3,90:4,120:3,150:1}[d];return [q+'$\\triangle\\mathrm{OAB}$ の面積',`$${rtf(a*b,n,4)}$`]}]
]);
})();
