'use strict';
// 確認テストの問題の追加：数学Ⅲ・数学C（書き方は ktest-4.js の頭）
(function(){const M=KTest.more,R=String.raw,L=String.raw`\displaystyle\lim`;
M('数学Ⅲ',R`
3.1.6|関数 $f'(x)$ を，もとの関数 $f(x)$ の何というか。|導関数
3.1.6|導関数を表す記号を，$f'(x)$ のほかに2つ答えよ。|$y'$，$\dfrac{dy}{dx}$（$\dfrac d{dx}f(x)$ でもよい）
4.3.11|$y=\sqrt x\ (0\leqq x\leqq2)$ と $x$ 軸，$x=2$ の部分を $x$ 軸のまわりに回した体積は？|$\pi\displaystyle\int_0^2x\,dx=2\pi$
4.3.11|$y=x^2\ (0\leqq y\leqq2)$ と $y$ 軸の部分を $y$ 軸のまわりに回した体積は？|$\pi\displaystyle\int_0^2y\,dy=2\pi$
2.2.1|$\displaystyle\lim_{x\to3}(2x-1)$ を求めよ。|$5$
2.2.1|$\displaystyle\lim_{x\to1}\dfrac{x^2-1}{x-1}$ を求めよ。|$2$
2.2.1a|$\varepsilon$-$\delta$ 論法で，先に与えられるのは $\varepsilon$ と $\delta$ のどちらか。|$\varepsilon$
2.2.16|はさみうちの原理で，外側の2つの極限につける条件は？|同じ値に収束すること
2.2.16|$1-\dfrac{x^2}2\leqq f(x)\leqq1$ のとき，$\displaystyle\lim_{x\to0}f(x)$ を求めよ。|$1$
2.2.24|$x\geqq0$ で $x+1$，$x<0$ で $ax+b$ の関数が $x=0$ で連続になる条件は？|$b=1$
2.2.24|$[x]$ が連続でない $x$ は？|整数の $x$
4.3.10a|極方程式の図形を回転した体積の公式 $V=\dfrac23\pi\displaystyle\int_\alpha^\beta r^3\sin\theta\,d\theta$ は，どんな考えから導けるか。|細い三角形を回した立体の体積を，パップス・ギュルダンの定理で出してたし合わせる
1.1.1|項が限りなく続く数列を何というか。|無限数列
1.1.1|数列 $\left\{\dfrac1n\right\}$ は，$n$ を大きくするとどんな値に近づくか。|$0$
1.1.1|数列 $\{(-1)^n\}$ は，1つの値に近づくか。|近づかない（$-1$ と $1$ をくり返す）
1.1.2|$a_n=3-\dfrac1n$ の極限値は？|$3$
1.1.2|$a_n=\dfrac{(-1)^n}n$ の極限値は？|$0$
1.1.2a|$\varepsilon$-$N$ 論法で「$a_n\to\alpha$」とは？|どんな正の数 $\varepsilon$ に対しても，ある $N$ があって，$n\geqq N$ のすべての $n$ で $\abs{a_n-\alpha}<\varepsilon$
1.1.2a|$a_n=\dfrac1n,\ \varepsilon=0.01$ のとき，$N$ はいくつにとれるか。|$N=101$（それより大きくてもよい）
1.1.2a|$\varepsilon$-$N$ 論法で，$N$ は $\varepsilon$ に応じて変えてよいか。|変えてよい
1.1.3|$a_n=-n^2$ の極限は？|負の無限大に発散する（$-\infty$）
1.1.3|$a_n=(-2)^n$ の極限は？|振動する（極限はない）
1.1.4|$a_n\to2,\ b_n\to-3$ のとき，$2a_n+b_n$ の極限値は？|$1$
1.1.4|$a_n\to2,\ b_n\to-3$ のとき，$a_nb_n$ の極限値は？|$-6$
1.1.5|$a_n\to\infty,\ b_n\to\infty$ のとき $a_n-b_n$ の極限は決まるか。|決まらない（不定形）
1.1.5|$a_n\to\infty,\ b_n\to3$ のとき，$a_nb_n$ の極限は？|$\infty$
1.1.8|$a_n\leqq b_n$ で $a_n\to\infty$ のとき，$b_n$ の極限は？|$\infty$
1.1.8|すべての $n$ で $a_n<b_n$，$a_n\to\alpha,\ b_n\to\beta$ のとき，$\alpha<\beta$ といえるか。|いえない（$\alpha\leqq\beta$ まで）
1.1.9|$\displaystyle\lim_{n\to\infty}\dfrac{\sin n\theta}n$ を求めよ。|$0$
1.1.9|$\displaystyle\lim_{n\to\infty}\dfrac{(-1)^n}{n^2}$ を求めよ。|$0$
1.1.9|$\dfrac{\cos n\theta}n$ をはさむ不等式は？|$-\dfrac1n\leqq\dfrac{\cos n\theta}n\leqq\dfrac1n$
1.1.14|$\abs{a_{n+1}-2}\leqq\dfrac13\abs{a_n-2}$ から，$\abs{a_n-2}$ を上からおさえると？|$\abs{a_n-2}\leqq\left(\dfrac13\right)^{n-1}\abs{a_1-2}$
1.1.14|極限の候補 $\alpha$ は，どう見つけるか。|漸化式の $a_{n+1},\ a_n$ をともに $\alpha$ とおいて解く
1.2.1|無限級数が収束するとは？|部分和 $S_n$ の数列が収束すること
1.2.1|無限級数 $\displaystyle\sum a_n$ が収束するならば，$\displaystyle\lim_{n\to\infty}a_n$ を求めよ。|$0$
1.2.1|$a_n\to0$ ならば，級数 $\displaystyle\sum a_n$ は必ず収束するか。|必ずしも収束しない（$\displaystyle\sum\dfrac1n$ は発散）
1.2.5|正方形の各辺の中点を結ぶ操作をくり返すとき，面積は1回ごとに何倍か。|$\dfrac12$ 倍
1.2.5|正三角形の各辺の中点を結ぶ操作をくり返すとき，面積は1回ごとに何倍か。|$\dfrac14$ 倍
1.2.5|落としたボールが，毎回 $\dfrac12$ の高さまではね返る。高さ $1$ m から落としたとき，動いた距離の総和は？|$1+2\left(\dfrac12+\dfrac14+\cdots\right)=3$ m
1.2.8|$1-1+1-1+\cdots$ は収束するか。|発散する（$S_{2n}=0,\ S_{2n-1}=1$）
1.2.8|$S_{2n}$ と $S_{2n-1}$ がともに $S$ に近づくとき，いえることは？|級数は収束し，和は $S$
1.2.9|$\displaystyle\lim_{n\to\infty}\dfrac n{2^n}$ を求めよ。|$0$
1.2.9|$\abs{r}<1$ のとき，$\displaystyle\lim_{n\to\infty}nr^n$ を求めよ。|$0$
2.1.1|$x$ の分数式で表された関数を何というか。定義域は？|分数関数。分母を $0$ にしない実数全体
2.1.1|$y=\dfrac3{x-2}$ の定義域は？|$x\neq2$
2.1.1|$y=\dfrac kx$ のグラフを何というか。|直角双曲線
2.1.2|$y=\dfrac2{x-1}+3$ の漸近線は？|$x=1,\ y=3$
2.1.2|$y=\dfrac{-1}{x+2}-4$ の漸近線は？|$x=-2,\ y=-4$
2.1.5|根号の中に文字を含む式を何というか。|無理式
2.1.5|$y=\sqrt{2x-4}$ の定義域は？|$x\geqq2$
2.1.5|$y=\sqrt{3-x}$ の定義域は？|$x\leqq3$
2.1.6|$y=\sqrt{2x-6}$ は，$y=\sqrt{2x}$ をどう平行移動したものか。|$x$ 軸方向に $3$
2.1.6|$y=-\sqrt x$ の値域は？|$y\leqq0$
2.1.8|$y=\sqrt x$ と $y=x+k$ が接する $k$ は？|$\dfrac14$
2.1.8|$y=\sqrt x$ と $y=x+k$ の共有点が2個になる $k$ の範囲は？|$0\leqq k<\dfrac14$
2.1.8|$y=\sqrt x$ と $y=x+k$ の共有点の個数を調べるとき，境目になる直線を2つ答えよ。|接する直線と，グラフの端点を通る直線
2.1.9|$y=2x-6$ の逆関数は？|$y=\dfrac12x+3$
2.1.9|$y=x^2\ (x\geqq0)$ の逆関数は？|$y=\sqrt x$
2.1.9|関数とその逆関数のグラフの関係は？|直線 $y=x$ に関して対称
2.1.11a|$\sin^{-1}\dfrac12$ を計算せよ。|$\dfrac\pi6$
2.1.11a|$\tan^{-1}1$ を計算せよ。|$\dfrac\pi4$
2.1.11a|$\sin^{-1}x$ の値域は？|$-\dfrac\pi2$ 以上 $\dfrac\pi2$ 以下
2.1.11a|$\tan^{-1}x$ の値域は？|$-\dfrac\pi2$ より大きく $\dfrac\pi2$ より小さい
2.1.13|$(g\circ f)(x)$ と $(f\circ g)(x)$ は，いつも等しいか。|いつも等しいとは限らない
2.1.13|$(g\circ f)^{-1}$ を $f^{-1},\ g^{-1}$ で表せ。|$f^{-1}\circ g^{-1}$
2.1.14|増加関数と逆関数のグラフの共有点は，どの直線上にあるか。|$y=x$
2.1.14|$f(x)=x^2-2\ (x\geqq0)$ と逆関数のグラフの共有点は？|$x^2-2=x$ より $(2,\ 2)$
2.1.14|減少関数でも，共有点はすべて $y=x$ 上にあるか。|$y=x$ 上にないこともある
2.2.1|$\displaystyle\lim_{x\to a}f(x)=\alpha$ の，$x\to a$ で，$x$ は $a$ に等しくなるか。|等しくならない（$a$ と異なる値をとりながら近づく）
2.2.1|$f(a)$ が定義されていなくても，$\displaystyle\lim_{x\to a}f(x)$ は考えられるか。|考えられる
2.2.1a|$\varepsilon$-$\delta$ 論法で「$x\to a$ のとき $f(x)\to\alpha$」とは？|どんな正の数 $\varepsilon$ にも正の数 $\delta$ があって，$0<\abs{x-a}<\delta$ のすべての $x$ で $\abs{f(x)-\alpha}<\varepsilon$
2.2.1a|$f(x)=2x,\ a=1$ のとき，$\varepsilon$ に対して $\delta$ はどうとれるか。|$\delta=\dfrac\varepsilon2$
2.2.2|$f(x)\to3,\ g(x)\to-1$ のとき，$f(x)-2g(x)$ の極限値は？|$5$
2.2.2|$f(x)\to3,\ g(x)\to-1$ のとき，$\dfrac{f(x)}{g(x)}$ の極限値は？|$-3$
2.2.2|商の極限の公式が使えないのは？|分母の極限が $0$ のとき
2.2.3|$\displaystyle\lim_{x\to2}\sqrt{x+7}$ を求めよ。|$3$
2.2.3|$\displaystyle\lim_{x\to\pi}\cos x$ を求めよ。|$-1$
2.2.3|$\displaystyle\lim_{x\to1}\log(x+e-1)$ を求めよ。|$1$
2.2.6|（分母）$\to0$ で極限値が有限のとき，分子は？|$0$ に近づく
2.2.6|$\displaystyle\lim_{x\to1}\dfrac{x+a}{x-1}$ が有限の値になる $a$ は？|$-1$
2.2.8|$\displaystyle\lim_{x\to0}\dfrac1{x^2}$ を求めよ。|$\infty$
2.2.8|$\displaystyle\lim_{x\to1-0}\dfrac1{x-1}$ を求めよ。|$-\infty$
2.2.10|右側極限と左側極限が異なるとき，$x\to a$ の極限は？|ない
2.2.10|$\displaystyle\lim_{x\to0}\dfrac{\abs x}x$ は存在するか。|存在しない（右側 $1$，左側 $-1$）
2.2.11|$\displaystyle\lim_{x\to\infty}\dfrac1x$ を求めよ。|$0$
2.2.11|$\displaystyle\lim_{x\to-\infty}x^3$ を求めよ。|$-\infty$
2.2.11|$\displaystyle\lim_{x\to-\infty}(x^2+x)$ を求めよ。|$\infty$
2.2.13|$\displaystyle\lim_{x\to-\infty}\dfrac{\sqrt{x^2+1}}x$ を求めよ。|$-1$
2.2.13|$x=-t$ とおくと，$\sqrt{x^2+x}+x$ は？|$\sqrt{t^2-t}-t$
2.2.14|$\displaystyle\lim_{x\to\infty}\left(\dfrac12\right)^x$ を求めよ。|$0$
2.2.14|$\displaystyle\lim_{x\to+0}\log x$ を求めよ。|$-\infty$
2.2.14|$\displaystyle\lim_{x\to-\infty}e^x$ を求めよ。|$0$
2.2.15|$\displaystyle\lim_{x\to\infty}\dfrac{3^x}{3^x+2^x}$ を求めよ。|$1$
2.2.15|$\displaystyle\lim_{x\to-\infty}\dfrac{3^x}{3^x+2^x}$ を求めよ。|$0$（$2^x$ で割る）
2.2.15|$x\to-\infty$ で，$3^x$ と $2^x$ のどちらが大きいか。|$2^x$
2.2.16|$f(x)\leqq h(x)\leqq g(x)$ で，$f(x),\ g(x)\to\alpha$ のとき，$h(x)$ の極限値は？|$\alpha$（はさみうちの原理）
2.2.16|$x$ が十分大きいとき $f(x)\geqq x$ なら，$\displaystyle\lim_{x\to\infty}f(x)$ を求めよ。|$\infty$
2.2.17|$\displaystyle\lim_{x\to0}x\sin\dfrac1x$ を求めよ。|$0$
2.2.17|$\displaystyle\lim_{x\to\infty}\dfrac{\cos x}x$ を求めよ。|$0$
2.2.17|$x\sin\dfrac1x$ をはさむとき，$x$ の符号の場合分けをさける方法は？|絶対値をつけて $0\leqq\left|x\sin\dfrac1x\right|\leqq\abs x$ とする
2.2.18|$\displaystyle\lim_{x\to0}\dfrac{\sin3x}x$ を求めよ。|$3$
2.2.18|$\displaystyle\lim_{x\to0}\dfrac{\sin x}x=1$ が成り立つのは，角 $x$ の単位が何のときか。|弧度法（ラジアン）
2.2.21|半径 $1$，中心角 $\theta$ の弦の長さは？|$2\sin\dfrac\theta2$
2.2.21|半径 $1$，中心角 $\theta$ の（弦の長さ）÷（弧の長さ）の $\theta\to+0$ の極限は？|$1$
2.2.21|$\displaystyle\lim_{\theta\to0}\dfrac{1-\cos\theta}{\theta^2}$ を求めよ。|$\dfrac12$
2.2.22|$f(x)=[x]$ は $x=1$ で連続か。|不連続
2.2.22|$f(x)$ が $x=a$ で微分可能なら，$x=a$ で連続か。|連続
2.2.23|ガウス記号で，$[3.7]$ と $[-1.2]$ の値は？|$3$，$-2$
2.2.23|$[x]=2$ となる $x$ の範囲は？|$2\leqq x<3$
2.2.24|$x\neq1$ で $f(x)=\dfrac{x^2-1}{x-1}$，$f(1)=a$ が連続になる $a$ は？|$2$
2.2.24|連続かどうかを調べるとき，比べる3つの値は？|右側極限，左側極限，$f(a)$
2.2.25|$a<x<b,\ a\leqq x\leqq b$ をそれぞれ何区間というか。記号は？|開区間 $(a,\ b)$，閉区間 $[a,\ b]$
2.2.25|定義域のすべての $x$ で連続な関数を何というか。|連続関数
2.2.25|$x\geqq3$ を区間の記号で表すと？|$[3,\ \infty)$
2.2.26|$f(x),\ g(x)$ が連続のとき，$f(x)+g(x),\ f(x)g(x)$ は？|連続
2.2.26|$\dfrac{f(x)}{g(x)}$ が $x=a$ で連続であるための条件は？（$f,\ g$ は連続）|$g(a)\neq0$
2.2.26|$e^{\sin x}$ は連続関数か。|連続関数（連続関数の合成）
2.2.27|$\displaystyle\lim_{n\to\infty}\dfrac{x^{2n}}{x^{2n}+1}$ は，$\abs x<1,\ \abs x=1,\ \abs x>1$ で？|$0,\ \dfrac12,\ 1$
2.2.27|$\displaystyle\lim_{n\to\infty}x^{2n+1}$ は，$x=-1$ のとき？|$-1$
2.2.28|開区間で連続な関数は，必ず最大値をもつか。|必ずしももたない
2.2.28|$y=\dfrac1x$ は，$0<x\leqq1$ で最大値をもつか。|もたない
2.2.29|$f(x)$ が $[a,\ b]$ で連続，$f(a)=1,\ f(b)=5$ のとき，$f(c)=3$ となる $c$ は？|$a<c<b$ に少なくとも1つある
2.2.29|中間値の定理で，関数につける条件は？|閉区間で連続
2.2.30|$x^3+x-1=0$ が $0<x<1$ に解をもつことを示すには？|$f(0)=-1<0,\ f(1)=1>0$ で連続
2.2.30|$f(a)f(b)<0$ のとき，解は1つだけといえるか。|いえない（少なくとも1つ）
2.2.31|$\cos x=x$ の解の存在を示すとき，$f(x)$ をどうおくか。|$f(x)=\cos x-x$
2.2.31|$f(x)=\cos x-x$ で，$f(0),\ f\left(\dfrac\pi2\right)$ の符号は？|$f(0)=1>0,\ f\left(\dfrac\pi2\right)=-\dfrac\pi2<0$
2.2.31|解が「ただ1つ」であることは，何を加えて示すか。|単調に増加（減少）すること
3.1.1|$f'(a)$ を，$h$ を使わずに $x\to a$ の形で表すと？|$\displaystyle\lim_{x\to a}\dfrac{f(x)-f(a)}{x-a}$
3.1.1|$\displaystyle\lim_{h\to0}\dfrac{f(a+3h)-f(a)}h$ を求めよ。|$3f'(a)$
3.1.2|$y=\abs x$ は $x=0$ で連続か，微分可能か。|連続だが微分可能ではない
3.1.3|$y=x\abs x$ は $x=0$ で微分可能か。|微分可能（微分係数 $0$）
3.1.3|$y=\abs{x-2}$ の，$x=2$ での右側と左側の微分係数は？|$1$ と $-1$
3.1.4|$f'(a)$ が存在するとき，$\displaystyle\lim_{h\to0}\dfrac{f(a+h)-f(a-h)}h$ を求めよ。|$2f'(a)$
3.1.4|$\displaystyle\lim_{x\to a}\dfrac{xf(a)-af(x)}{x-a}$ を求めよ。|$f(a)-af'(a)$
3.1.4|式の形を作るとき，分子に何を足し引きするか。|$f(a)$ など，微分係数の定義に出てくる項
3.1.5|$x\leqq1$ で $x^2$，$x>1$ で $ax+b$ の関数が $x=1$ で微分可能となる $a,\ b$ は？|$a=2,\ b=-1$
3.1.5|区間ごとに式が変わる関数が，つなぎ目で微分可能となる条件を2つ答えよ。|連続であることと，左右の微分係数の一致
3.1.5|傾きだけが一致し，連続でないとき，微分可能か。|微分可能ではない
3.1.6|$f'(x)$ を定義で求めるとき，計算する式は？|$\displaystyle\lim_{h\to0}\dfrac{f(x+h)-f(x)}h$
3.1.7|$f(x)=\dfrac1x$ のとき，$f(x+h)-f(x)$ を通分すると？|$\dfrac{-h}{x(x+h)}$
3.1.7|$f(x)=\sqrt x$ のとき，$\dfrac{\sqrt{x+h}-\sqrt x}h$ を有理化すると？|$\dfrac1{\sqrt{x+h}+\sqrt x}$
3.1.7|$h$ を約分する前に $h=0$ としてはいけないのはなぜか。|$\dfrac00$ になるから
3.1.8|$(x^5)'$ を求めよ。|$5x^4$
3.1.8|$(x^{10})'$ を求めよ。|$10x^9$
3.1.8|$(x)'$ を求めよ。|$1$
3.1.9|$(3x^4-2x^2+5)'$ を求めよ。|$12x^3-4x$
3.1.9|$\{2f(x)-3g(x)\}'$ を $f'(x),\ g'(x)$ で表せ。|$2f'(x)-3g'(x)$
3.1.9|$(x^6+x^3)'$ を求めよ。|$6x^5+3x^2$
3.1.12|$\left(\dfrac1{x^2}\right)'$ を求めよ。|$-\dfrac2{x^3}$
3.1.12|$\left(\dfrac3x\right)'$ を求めよ。|$-\dfrac3{x^2}$
3.1.13|$y=(x^2+1)^3$ で，内側と外側の関数は？|内側 $u=x^2+1$，外側 $y=u^3$
3.1.16|$\left(\sqrt[3]{x^2}\right)'$ を求めよ。|$\dfrac23x^{-\frac13}=\dfrac2{3\sqrt[3]x}$
3.1.16|$(x\sqrt x)'$ を求めよ。|$\dfrac32\sqrt x$
3.1.18|$y=x^2(3x+1)^4$ は，はじめにどの公式を使うか。|積の微分（そのあと合成関数の微分）
3.1.18|$y=\sqrt{\dfrac{x}{x+1}}$ は，はじめにどの公式を使うか。|合成関数の微分（根号が外側）
3.1.18|$\{x(x+1)^3\}'$ を求め，因数分解した形で答えよ。|$(x+1)^2(4x+1)$
3.2.5|$y=x^x\ (x>0)$ の導関数は？|$x^x(\log x+1)$
3.2.5|$\log\abs y$ を $x$ で微分すると？|$\dfrac{y'}y$
3.2.6|$x>0$ のとき，$(x^\pi)'$ を求めよ。|$\pi x^{\pi-1}$
3.2.6|$x>0$ のとき，$(x^{\sqrt2})'$ を求めよ。|$\sqrt2x^{\sqrt2-1}$
3.2.7a|$(\sin^{-1}x)'$ を求めよ。|$\dfrac1{\sqrt{1-x^2}}$
3.2.7a|$(\tan^{-1}x)'$ を求めよ。|$\dfrac1{1+x^2}$
3.2.7a|$\displaystyle\int_0^1\dfrac{dx}{1+x^2}$ を求めよ。|$\dfrac\pi4$
3.2.7b|オイラーの公式で，$e^{ix}$ を三角関数で表せ。|$\cos x+i\sin x$
3.2.7b|$e^{i\pi}$ の値は？|$-1$
3.2.7b|$\cos x$ を $e^{ix},\ e^{-ix}$ で表すと？|$\dfrac{e^{ix}+e^{-ix}}2$
3.2.7c|$\sinh x$ を $e^x,\ e^{-x}$ で表せ。|$\dfrac{e^x-e^{-x}}2$
3.2.7c|$\cosh x$ を $e^x,\ e^{-x}$ で表せ。|$\dfrac{e^x+e^{-x}}2$
3.2.7c|$\cosh^2x-\sinh^2x$ の値は？|$1$
3.2.7d|$\sinh x$ と $\cosh x$ の導関数は？|$\cosh x$，$\sinh x$
3.2.7d|$\sinh(x+y)$ を $\sinh x,\ \cosh x,\ \sinh y,\ \cosh y$ で表せ。|$\sinh x\cosh y+\cosh x\sinh y$
3.2.7d|$\displaystyle\int\dfrac{dx}{\sqrt{x^2+1}}$ を求めよ。|$\log(x+\sqrt{x^2+1})+C$
3.2.8|$\displaystyle\lim_{x\to0}\dfrac{2^x-1}x$ を求めよ。|$\log2$
3.2.8|$\displaystyle\lim_{x\to1}\dfrac{\log x}{x-1}$ を求めよ。|$1$
3.2.12|$y=e^{2x}$ の第 $n$ 次導関数は？|$2^ne^{2x}$
3.2.12|$y=\sin x$ の第 $n$ 次導関数は？|$\sin\left(x+\dfrac{n\pi}2\right)$
3.2.12|$y=xe^x$ の第 $n$ 次導関数は？|$(x+n)e^x$
3.3.2|$y=x^2$ の $x=1$ の点における法線の傾きは？|$-\dfrac12$
3.3.2|$f'(a)=0$ のとき，法線は？|直線 $x=a$
3.3.3|$y=e^x$ に原点から引いた接線は？|$y=ex$（接点 $(1,\ e)$）
3.3.3|$y=\log x$ に原点から引いた接線は？|$y=\dfrac1ex$（接点 $(e,\ 1)$）
3.3.3|接点がわからない接線は，はじめに何をおくか。|接点を $(a,\ f(a))$ とおく
3.3.4|円 $x^2+y^2=25$ 上の点 $(3,\ 4)$ における接線の傾きは？|$-\dfrac34$
3.3.4|$x^2-y^2=1$ の両辺を $x$ で微分すると，$\dfrac{dy}{dx}$ は？|$\dfrac xy$
3.3.6|$\log b-\log a\ (0<a<b)$ を平均値の定理で書くと？|$\dfrac{b-a}c\ (a<c<b)$
3.3.6|$\abs{\sin a-\sin b}\leqq\abs{a-b}$ を示すのに使うのは？|平均値の定理と $\abs{\cos c}\leqq1$
3.3.6|平均値の定理を使う前に確かめることは？|$[a,\ b]$ で連続，$(a,\ b)$ で微分可能
3.3.7|$f(x)=x-\sin x$ は，増加関数か減少関数か。|増加関数（$f'(x)=1-\cos x\geqq0$）
3.3.7|$f'(x)=\dfrac{1-\log x}{x^2}$ のとき，増加する範囲は？|$0<x\leqq e$
3.3.9|$x=a$ の近くで $f(x)<f(a)\ (x\neq a)$ のとき，$f(a)$ を何というか。|極大値
3.3.9|微分可能でない点で極値をとることはあるか。|ある（$y=\abs x$ の $x=0$）
3.3.9|極大値が極小値より小さいことはあるか。|ある
3.3.10|$f'(a)=0$ ならば，$x=a$ で極値をとるといえるか。|いえない（$y=x^3$ の $x=0$）
3.3.10|$f(x)=e^x-ax$ が $x=1$ で極値をとるための $a$ は？|$e$
3.3.11|$y=\abs xe^x$ で，微分可能でない点は？|$x=0$
3.3.11|$y=\abs{x^2-1}$ の極小値と，そのときの $x$ は？|$0$（$x=\pm1$）
3.3.12|極値の条件から定数を決めたあと，必ずすることは？|増減表で，本当に極値になるか確かめる
3.3.12|$f(x)=\dfrac{x+a}{x^2+1}$ が $x=1$ で極値をとるための必要条件は？|$f'(1)=0$ より $a=0$
3.3.12|「$f'(a)=0$」は，極値をとるための何条件か。（微分可能なとき）|必要条件
3.3.13|$f(x)=(x^2+a)e^x$ の $f'(x)$ の符号を決める因数は？|$x^2+2x+a$
3.3.13|$f(x)=(x^2+a)e^x$ が極値をもつ $a$ の範囲は？|$a<1$
3.3.13|$D=0$ のとき，極値をもつか。|もたない（符号が変わらない）
3.3.15|$y=x^4$ で，$x=0$ は変曲点か。|変曲点ではない（$y''=12x^2$ の符号が変わらない）
3.3.15|$y=\sin x\ (0<x<2\pi)$ の変曲点は？|$(\pi,\ 0)$
3.3.16a|斜めの漸近線 $y=ax+b$ の $a$ は？|$\displaystyle\lim_{x\to\infty}\dfrac{f(x)}x$
3.3.16a|斜めの漸近線 $y=ax+b$ の $b$ は？|$\displaystyle\lim_{x\to\infty}\{f(x)-ax\}$
3.3.16a|$y=\sqrt{x^2+1}$ の $x\to\infty$ での漸近線は？|$y=x$
3.3.16a|$y=x+\dfrac1x$ の漸近線は？|$y=x$ と $x=0$
3.3.17|$y=xe^{-x}$ の $x\to\infty$ での漸近線は？|$x$ 軸
3.3.17|$f(-x)=f(x)$ のとき，グラフをかく手間をどう減らせるか。|$x\geqq0$ だけ調べて，$y$ 軸に関して折り返す
3.3.19|$f'(a)=0,\ f''(a)=0$ のとき，極値かどうかわかるか。|わからない（増減表で調べる）
3.4.1|$y=xe^{-x}\ (x\geqq0)$ の最大値は？|$\dfrac1e$（$x=1$）
3.4.1|$y=x+\dfrac4x\ (x>0)$ の最小値は？|$4$（$x=2$）
3.4.2|文章題の最大・最小で，変数を決めたらすぐ書くものは？|変数のとりうる範囲
3.4.2|半径 $1$ の半円に内接する長方形の面積を，角 $\theta$ で表すと？|$2\sin\theta\cos\theta=\sin2\theta$
3.4.2|変数を長さと角のどちらにするか，どう決めるか。|量の式と微分が簡単になるほう
3.4.3|$0\leqq x\leqq a$ での $y=xe^{-x}$ の最大値で，$a$ の境目は？|$a=1$
3.4.3|$0\leqq x\leqq a$ での $y=xe^{-x}$ の最大値は？|$0<a<1$ で $ae^{-a}$，$a\geqq1$ で $\dfrac1e$
3.4.3|場合分けは，何と何の位置関係でするか。|極値をとる点と区間
3.4.4|$x>0$ で $e^x>1+x$ を示すとき，$F(x)$ と $F'(x)$ は？|$F(x)=e^x-1-x,\ F'(x)=e^x-1>0$
3.4.4|$F'(x)$ の符号がわからないとき，どうするか。|もう一度微分して，$F'(x)$ の増減を調べる
3.4.5|$\displaystyle\lim_{x\to\infty}\dfrac{x^2}{e^x}$ を求めよ。|$0$
3.4.5|$\displaystyle\lim_{x\to\infty}\dfrac{\log x}x$ を求めよ。|$0$
3.4.5|$\log x,\ x^n,\ e^x$ を，$x\to\infty$ での増え方が遅い順に並べよ。|$\log x,\ x^n,\ e^x$
3.4.7|すべての $x>0$ で $\log x\leqq kx$ となる $k$ の範囲は？|$k\geqq\dfrac1e$
3.4.7|すべての $x$ で $e^x\geqq kx$ となる $k$ の範囲は？|$0\leqq k\leqq e$
3.4.8|点 $(0,\ a)$ から $y=e^x$ に引いた接線の，接点 $t$ の方程式は？|$a=(1-t)e^t$
3.4.8|「解の個数＝接線の本数」といえるために確かめることは？|異なる接点で，同じ接線にならないこと
3.4.9|$y=e^x$ と $y=ax$ が接する $a$ と接点は？|$a=e$，$(1,\ e)$
3.4.9|$y=\log x$ と $y=ax^2$ が $x=t$ の点で接する条件の式を2つ書け。|$\log t=at^2,\ \dfrac1t=2at$
3.4.10|$x=f(t),\ y=g(t)$ の形で曲線を表すことを何というか。$t$ は？|媒介変数表示。$t$ は媒介変数（パラメータ）
3.4.10|$x=\cos t,\ y=\sin t$ の表す曲線は？|原点を中心とする半径 $1$ の円
3.4.10|$x=t+1,\ y=t^2$ から $t$ を消去すると？|$y=(x-1)^2$
3.4.14|球の半径 $r$ が増えるとき，$\dfrac{dV}{dt}$ を $\dfrac{dr}{dt}$ で表すと？|$4\pi r^2\dfrac{dr}{dt}$
3.4.14|円の面積 $S=\pi r^2$ で，$\dfrac{dS}{dt}$ は？|$2\pi r\dfrac{dr}{dt}$
3.4.14|半径 $5$ cm の球の半径が毎秒 $2$ cm で増えるとき，体積の増える速さは？|$4\pi\cdot25\cdot2=200\pi$ cm³/s
3.4.15a|$x\fallingdotseq0$ のときの $\cos x$ の2次の近似式は？|$1-\dfrac{x^2}2$
3.4.15a|$x\fallingdotseq0$ のときの $e^x$ の2次の近似式は？|$1+x+\dfrac{x^2}2$
3.4.15a|$x\fallingdotseq0$ のときの2次の近似式 $f(x)\fallingdotseq f(0)+f'(0)x+\ ?$ の ? に入る項を答えよ。|$\dfrac12f''(0)x^2$
4.1.1|$F'(x)=f(x)$ のとき，$f(x)$ の不定積分は？|$F(x)+C$（$C$ は積分定数）
4.1.1|同じ関数の2つの原始関数の差は？|定数
4.1.1|$\displaystyle\int f(x)\,dx$ の $f(x)$ を何というか。|被積分関数
4.1.3|$\displaystyle\int(2e^x-3\cos x)\,dx$ を求めよ。|$2e^x-3\sin x+C$
4.1.3|$\displaystyle\int\left(x+\dfrac1x\right)dx$ を求めよ。|$\dfrac12x^2+\log\abs x+C$
4.1.3|$\displaystyle\int kf(x)\,dx$ の $k$ を積分の外に出せ。|$k\displaystyle\int f(x)\,dx$
4.1.4|$\displaystyle\int\dfrac{(x+1)^2}x\,dx$ は，まずどう直すか。|$x+2+\dfrac1x$
4.1.4|$\displaystyle\int\tan^2x\,dx$ を求めよ。|$\tan x-x+C$
4.1.6|$\displaystyle\int2x(x^2+1)^3\,dx$ を求めよ。|$\dfrac14(x^2+1)^4+C$
4.1.7|$\displaystyle\int\dfrac{2x}{x^2+1}\,dx$ を求めよ。|$\log(x^2+1)+C$
4.1.7|$\displaystyle\int\dfrac{e^x}{e^x+1}\,dx$ を求めよ。|$\log(e^x+1)+C$
4.1.9|$x=g(t)$ とおくと，$\displaystyle\int f(x)\,dx$ を $t$ の積分で表せ。|$\displaystyle\int f(g(t))g'(t)\,dt$
4.1.9|$x=t^2$ とおくと，$dx$ を $t$ と $dt$ で表せ。|$2t\,dt$
4.1.9|$x=\sin\theta$ とおくと，$dx$ を $\theta$ と $d\theta$ で表せ。|$\cos\theta\,d\theta$
4.1.10|$\sqrt{x+1}=t$ とおくと，$x$ と $dx$ は？|$x=t^2-1,\ dx=2t\,dt$
4.1.10|$\displaystyle\int x\sqrt{x+1}\,dx$ を $t=\sqrt{x+1}$ で表すと？|$\displaystyle\int2t^2(t^2-1)\,dt$
4.1.10|$\sqrt{2x-3}=t$ とおくと，$x$ と $dx$ は？|$x=\dfrac{t^2+3}2,\ dx=t\,dt$
4.1.11|$\displaystyle\int xe^x\,dx$ を求めよ。|$(x-1)e^x+C$
4.1.16|$\displaystyle\int\cos^3x\,dx$ を求めよ。|$\sin x-\dfrac13\sin^3x+C$
4.1.16|$\displaystyle\int\sin^3x\,dx$ を求めよ。|$-\cos x+\dfrac13\cos^3x+C$
4.2.2|$\displaystyle\int_b^af(x)\,dx$ を，$a$ から $b$ までの定積分で表せ。|$-\displaystyle\int_a^bf(x)\,dx$
4.2.2|$\displaystyle\int_a^cf(x)\,dx+\int_c^bf(x)\,dx$ を1つの定積分で表せ。|$\displaystyle\int_a^bf(x)\,dx$
4.2.2|$\displaystyle\int_a^af(x)\,dx$ を求めよ。|$0$
4.2.3|$x=g(t)$，$a=g(\alpha),\ b=g(\beta)$ のとき，$\displaystyle\int_a^bf(x)\,dx$ を $t$ の定積分で表せ。|$\displaystyle\int_\alpha^\beta f(g(t))g'(t)\,dt$
4.2.3|$\displaystyle\int_0^1x(x^2+1)^2\,dx$ で $t=x^2+1$ とおくと？|$\dfrac12\displaystyle\int_1^2t^2\,dt=\dfrac76$
4.2.3|$\displaystyle\int_0^2\sqrt{4-x^2}\,dx$ で $x=2\sin\theta$ とおくと，$\theta$ の区間は？|$0$ から $\dfrac\pi2$
4.2.4|$x$ が $0\to3$ のとき，$t=\sqrt{x+1}$ の区間は？|$1\to2$
4.2.4|$x$ が $1\to e$ のとき，$t=\log x$ の区間は？|$0\to1$
4.2.6|$x\cos x$ は偶関数か奇関数か。|奇関数
4.2.6|$x\sin x$ は偶関数か奇関数か。|偶関数
4.2.9|$\displaystyle\int e^x\sin x\,dx$ を求めよ。|$\dfrac12e^x(\sin x-\cos x)+C$
4.2.9|$\displaystyle\int e^x\cos x\,dx$ を求めよ。|$\dfrac12e^x(\sin x+\cos x)+C$
4.2.11|$\dfrac d{dx}\displaystyle\int_0^x(x-t)f(t)\,dt$ を求めよ。|$\displaystyle\int_0^xf(t)\,dt$
4.2.11|$\dfrac d{dx}\displaystyle\int_0^{2x}f(t)\,dt$ を求めよ。|$2f(2x)$
4.2.12|$\displaystyle\lim_{n\to\infty}\dfrac1n\sum_{k=1}^n\left(\dfrac kn\right)^2$ を求めよ。|$\displaystyle\int_0^1x^2\,dx=\dfrac13$
4.2.14|$0\leqq x\leqq1$ で $1\leqq e^{x^2}\leqq e$ のとき，$\displaystyle\int_0^1e^{x^2}\,dx$ の範囲は？|$1$ より大きく $e$ より小さい
4.2.14|連続関数で，$a\leqq x\leqq b$ でつねに $f(x)\geqq g(x)$ のとき，$\displaystyle\int_a^bf(x)\,dx\geqq\int_a^bg(x)\,dx$ の等号が成り立つのは，どんなときか。|区間でつねに $f(x)=g(x)$ のときだけ
4.2.15|$f(x)$ が減少するとき，$f(k)$ と $\displaystyle\int_k^{k+1}f(x)\,dx$ の大小は？|$f(k)>\displaystyle\int_k^{k+1}f(x)\,dx$
4.2.15|$\displaystyle\sum_{k=1}^n\dfrac1k$ を，定積分を使って下から評価せよ。|$\displaystyle\int_1^{n+1}\dfrac{dx}x=\log(n+1)$
4.2.15|$\displaystyle\sum_{k=1}^n\dfrac1k$ を上から評価するとき，$k=1$ を別にするのはなぜか。|$\displaystyle\int_0^1\dfrac{dx}x$ が求められないから
4.3.2|2曲線の面積で，区間ごとに積分する式は？|（上の曲線）−（下の曲線）
4.3.2|$y=\sin x,\ y=\cos x$ の交点の $x$ 座標は？（$0\leqq x\leqq\pi$）|$\dfrac\pi4$
4.3.2|$y=\sin x\ (0\leqq x\leqq\pi)$ と $x$ 軸で囲まれた面積は？|$2$
4.3.3|$x=y^2$ と $y$ 軸，$y=0,\ y=3$ で囲まれた面積は？|$\displaystyle\int_0^3y^2\,dy=9$
4.3.3|$x=g(y)$ が負のとき，$y$ 軸との間の面積は？|$-\displaystyle\int_c^dg(y)\,dy$
4.3.4|$y=\log x$ と $x$ 軸，$y$ 軸，$y=1$ で囲まれた面積は？|$\displaystyle\int_0^1e^y\,dy=e-1$
4.3.4|$y=\log x$ を $x$ について解くと？|$x=e^y$
4.3.4|$x=y^2$ と $x=y+2$ で囲まれた面積の式は？|$\displaystyle\int_{-1}^2(y+2-y^2)\,dy$
4.3.5|$x^2+4y^2=4$ で囲まれた面積は？|$2\pi$
4.3.5|$y^2=x^2(1-x^2)$ の囲む面積は，どこを求めて何倍するか。|$x\geqq0,\ y\geqq0$ の部分の $4$ 倍
4.3.6|$x=\cos t$ と置換するとき，$dx$ を $t$ と $dt$ で表せ。|$-\sin t\,dt$
4.3.6|$x=\cos t,\ y=\sin t\ \left(0\leqq t\leqq\dfrac\pi2\right)$ の曲線と両軸で囲まれた面積を，$t$ の定積分で表して求めよ。|$\displaystyle\int_{\frac\pi2}^0\sin t\,(-\sin t)\,dt=\dfrac\pi4$
4.3.7|媒介変数の面積で，はじめに書く式は？|$S=\displaystyle\int y\,dx$（$x$ での式）
4.3.7|サイクロイド $x=\theta-\sin\theta,\ y=1-\cos\theta\ (0\leqq\theta\leqq2\pi)$ と $x$ 軸で囲まれた面積の式は？|$\displaystyle\int_0^{2\pi}(1-\cos\theta)^2\,d\theta=3\pi$
4.3.7|媒介変数の面積で，$x$ が減っていくとき注意することは？|対応表をつくり，積分区間の向きを合わせる
4.3.7a|極方程式 $r=f(\theta)\ (\alpha\leqq\theta\leqq\beta)$ で表された図形の面積の公式を書け。|$S=\dfrac12\displaystyle\int_\alpha^\beta r^2\,d\theta$
4.3.7a|$r=2\ \left(0\leqq\theta\leqq\dfrac\pi2\right)$ の面積は？|$\pi$
4.3.7a|$r=2\cos\theta\ \left(-\dfrac\pi2\leqq\theta\leqq\dfrac\pi2\right)$ の面積は？|$\pi$（半径 $1$ の円）
4.3.8|$x$ 軸に垂直な切り口が1辺 $x$ の正方形の立体（$0\leqq x\leqq3$）の体積は？|$\displaystyle\int_0^3x^2\,dx=9$
4.3.8|錐の体積が $\dfrac13Sh$ になることは，どんな断面積の積分からわかるか。|頂点からの距離 $x$ での断面積 $S\left(\dfrac xh\right)^2$
4.3.9|立体の体積を求める手順は？|軸を決める→軸に垂直に切る→切り口の面積 $S(x)$→積分
4.3.9|半径 $1$ の円柱を，底面の直径を含み，底面と $45^\circ$ の角をなす平面で切った立体の切り口を直角三角形にするには，どんな平面で切ればよいか。|直径に垂直な平面で切る
4.3.9|半径 $1$ の円柱を，底面の直径を含み，底面と $45^\circ$ の角をなす平面で切ったときの，小さいほうの立体の体積は？|$\displaystyle\int_{-1}^1\dfrac12(1-x^2)\,dx=\dfrac23$
4.3.10a|極方程式 $r=f(\theta)$ の図形を $x$ 軸のまわりに1回転した立体の体積の公式を書け。|$V=\dfrac23\pi\displaystyle\int_\alpha^\beta r^3\sin\theta\,d\theta$
4.3.10a|体積の公式 $V=\dfrac23\pi\displaystyle\int_\alpha^\beta r^3\sin\theta\,d\theta$ を使って，$r=1\ (0\leqq\theta\leqq\pi)$ の図形を $x$ 軸のまわりに1回転した立体の体積を求めよ。|$\dfrac23\pi\cdot2=\dfrac43\pi$（球の体積）
4.3.10b|パップス・ギュルダンの定理で，回転体の体積を，図形の面積 $S$ と，重心と軸の距離 $d$ で表せ。|体積 $=$（面積）$\times$（重心が動いた距離）$=2\pi d\cdot S$
4.3.10b|半径 $1$ の円を，中心から $3$ はなれた直線のまわりに回した体積は？|$2\pi\cdot3\cdot\pi=6\pi^2$
4.3.10b|パップス・ギュルダンの定理が使えないのは，図形と回転軸がどんなときか。|図形が回転軸と交わるとき
4.3.12|$x=f(t),\ y=g(t)$ の曲線を $x$ 軸のまわりに回す体積で，はじめに書く式は？|$V=\pi\displaystyle\int y^2\,dx$
4.3.12|サイクロイド $x=\theta-\sin\theta,\ y=1-\cos\theta$ の回転体の体積の式は？|$\pi\displaystyle\int_0^{2\pi}(1-\cos\theta)^3\,d\theta$
4.3.12|$t$ の積分に直すときに書いておくものは？|$x$ と $t$ の対応表と $dx=f'(t)\,dt$
4.3.13|点 $(x,\ x^2)$ と直線 $y=x$ の距離は？（$0\leqq x\leqq1$）|$\dfrac{x-x^2}{\sqrt2}$
4.3.13|斜めの回転軸で，積分する変数 $t$ は何か。|軸に沿った長さ
4.3.13|点 $(x,\ x^2)$ から $y=x$ に下ろした垂線の足までの，原点からの長さ $t$ は？|$\dfrac{x+x^2}{\sqrt2}$
4.3.15|$y=\dfrac23x^{\frac32}\ (0\leqq x\leqq3)$ の長さは？|$\displaystyle\int_0^3\sqrt{1+x}\,dx=\dfrac{14}3$
4.3.15|曲線の長さの式は，何の定理をもとにしているか。|三平方の定理
4.3.16|$\sqrt{2-2\cos t}$ を簡単にすると？|$2\left|\sin\dfrac t2\right|$
4.3.16|$1+\left(\dfrac{e^x-e^{-x}}2\right)^2$ を平方の形にすると？|$\left(\dfrac{e^x+e^{-x}}2\right)^2$
4.3.16a|極方程式 $r=f(\theta)\ (\alpha\leqq\theta\leqq\beta)$ で表された曲線の長さの公式を書け。|$L=\displaystyle\int_\alpha^\beta\sqrt{r^2+\left(\dfrac{dr}{d\theta}\right)^2}\,d\theta$
4.3.16a|$r=2\cos\theta\ \left(-\dfrac\pi2\leqq\theta\leqq\dfrac\pi2\right)$ の長さは？|$2\pi$
4.3.16a|$r=e^\theta\ (0\leqq\theta\leqq1)$ の長さは？|$\sqrt2(e-1)$
4.3.18|$x=3t,\ y=4t$ の，$t=0$ から $t=2$ までの道のりは？|$10$
4.3.18|道のりの式で積分するのは何か。|速さ（速度の大きさ）
4.3.19|未知の関数の導関数を含む等式を何というか。|微分方程式
4.3.19|微分方程式の解に含まれる定数を決める条件を何というか。|初期条件
4.3.19|$\dfrac{dy}{dx}=2x,\ y(0)=1$ の解は？|$y=x^2+1$
4.3.20a|$y''+ay'+by=0$ を解くとき，はじめに解く方程式は？|$t^2+at+b=0$
4.3.20a|$y''-3y'+2y=0$ の解は？|$y=Ae^x+Be^{2x}$
4.3.20a|$y''-2y'+y=0$ の解は？|$y=(Ax+B)e^x$
4.3.20a|$y''+4y=0$ の解は？|$y=A\cos2x+B\sin2x$
`,`
1.1.4 < 1.1.6
1.1.10 < 1.1.12
1.2.4 < 1.2.3
1.2.1 < 1.2.2
2.1.2 < 2.1.3
2.1.6 < 2.1.7
2.1.9 < 2.1.10
2.1.11 < 2.1.10
2.2.2 < 2.2.4
2.2.6 < 2.2.7
2.2.8 < 2.2.9
2.2.10 < 2.2.9
2.2.11 < 2.2.12
2.2.13 < 2.2.12
2.2.18 < 2.2.20
2.2.19 < 2.2.20
3.1.8 < Ⅱ5.1.7
3.1.9 < Ⅱ5.1.7
3.1.13 < 3.1.14
3.1.16 < 3.1.17
3.1.18 < 3.1.10
3.2.2 < 3.2.1
3.2.3 < 3.2.4
3.2.8 < 3.2.9
3.3.2 < 3.3.1
3.3.4 < 3.2.10
3.3.7 < 3.3.8
3.3.9 < 3.3.8
3.3.16 < 3.3.18
4.1.2 < 4.1.5
4.1.6 < 4.1.8
4.1.11 < 4.1.12
4.1.14 < 4.1.15
4.1.7 < 4.1.8
4.2.2 < 4.2.1
4.2.4 < 4.2.5
4.2.6 < 4.2.7
4.2.12 < 4.2.13
4.2.11 < 4.2.10
4.3.18 < 3.4.13
4.3.19 < 4.3.20
`);
M('数学C',R`
1.2.1|基準の点 $\mathrm O$ の位置ベクトルは？|$\vec0$
1.2.1|点 $\mathrm P$ と点 $\mathrm Q$ の位置ベクトルが等しいとき，2点は？|一致する
1.2.12|正三角形の内心の位置ベクトルは，何と一致するか。|重心の位置ベクトル $\dfrac{\vec a+\vec b+\vec c}3$
1.2.12|内心は，どの線の交点か。|3つの内角の二等分線
1.2.15|点 $\mathrm A(\vec a)$ を通り $\vec d$ に平行な直線のベクトル方程式は？|$\vec p=\vec a+t\vec d$
1.2.15|$x=2-t,\ y=3+2t$ の表す直線の方向ベクトルは？|$(-1,\ 2)$
1.2.16|2点 $\mathrm A(\vec a),\ \mathrm B(\vec b)$ を通る直線のベクトル方程式は？|$\vec p=(1-t)\vec a+t\vec b$
1.2.16|2点 $(1,\ 2),\ (4,\ 0)$ を通る直線の媒介変数表示は？|$x=1+3t,\ y=2-2t$
1.2.23|$(\vec p-\vec a)\cdot(\vec p-\vec b)=0$ の表す図形は？|線分 $\mathrm{AB}$ を直径とする円
1.2.23|$(1,\ 0),\ (5,\ 0)$ を直径の両端とする円の方程式は？|$(x-1)(x-5)+y^2=0$
1.2.24|中心 $\mathrm C(\vec c)$，半径 $r$ の円の，点 $\mathrm A(\vec a)$ における接線は？|$(\vec a-\vec c)\cdot(\vec p-\vec c)=r^2$
1.2.24|円 $x^2+y^2=25$ 上の点 $(3,\ 4)$ における接線は？|$3x+4y=25$
1.3.1|点 $(1,\ 2,\ 3)$ と $xy$ 平面に関して対称な点は？|$(1,\ 2,\ -3)$
1.3.1|点 $(1,\ 2,\ 3)$ と $x$ 軸に関して対称な点は？|$(1,\ -2,\ -3)$
1.3.1|点 $(1,\ 2,\ 3)$ から $yz$ 平面に下ろした垂線の足は？|$(0,\ 2,\ 3)$
1.3.6|空間のベクトルを3つのベクトルで1通りに表せるのは，その3つがどんなときか。|1次独立のとき
1.3.6|$(2,\ 3,\ 4)=s(1,\ 0,\ 0)+t(1,\ 1,\ 0)+u(1,\ 1,\ 1)$ のとき，$s,\ t,\ u$ は？|$s=-1,\ t=-1,\ u=4$
1.1.1|向きと大きさだけで定まる量を何というか。|ベクトル
1.1.1|ベクトル $\ora{AB}$ の $\mathrm A,\ \mathrm B$ をそれぞれ何というか。|始点，終点
1.1.1|向きをつけた線分を何というか。|有向線分
1.1.2|2つのベクトルが等しいとは？|向きが同じで，大きさも等しいこと
1.1.2|$\ora{AB}=\ora{DC}$ のとき，四角形 $\mathrm{ABCD}$ は？（一直線上にない）|平行四辺形
1.1.2|位置がちがっても，ベクトルが等しいことはあるか。|ある（平行移動して重なればよい）
1.1.3|大きさが $0$ のベクトルを何というか。|零ベクトル $\vec0$
1.1.3|$\vec a+(-\vec a)$ を簡単にせよ。|$\vec0$
1.1.4|$\ora{OA}+\ora{AB}$ を1つのベクトルで表せ。|$\ora{OB}$
1.1.4|平行四辺形 $\mathrm{OACB}$ で $\ora{OA}+\ora{OB}$ を1つのベクトルで表せ。|$\ora{OC}$
1.1.4|$\ora{AB}+\ora{BC}+\ora{CA}$ を簡単にせよ。|$\vec0$
1.1.5|$\vec a+\vec b=\vec b+\vec a$ を何法則というか。|交換法則
1.1.5|$(\vec a+\vec b)+\vec c=\vec a+(\vec b+\vec c)$ を何法則というか。|結合法則
1.1.5|$\vec a+\vec0$ を簡単にせよ。|$\vec a$
1.1.6|$\ora{AP}+\ora{PQ}+\ora{QB}$ を1つのベクトルで表せ。|$\ora{AB}$
1.1.6|$\ora{AB}$ を，点 $\mathrm P$ を経由して分けると？|$\ora{AP}+\ora{PB}$
1.1.7|$\vec b+\vec x=\vec a$ を満たす $\vec x$ は？|$\vec a-\vec b$
1.1.7|$\vec a-\vec b$ を，和の形で表すと？|$\vec a+(-\vec b)$
1.1.7|$\ora{OA}=\vec a,\ \ora{OB}=\vec b$ のとき，$\vec a-\vec b$ はどの矢印か。|$\ora{BA}$
1.1.8|$\ora{CA}-\ora{CB}$ を1つのベクトルで表せ。|$\ora{BA}$
1.1.9|$-2\vec a$ の向きと大きさは？|$\vec a$ と反対向きで，大きさは $2$ 倍
1.1.9|$0\vec a$ を簡単にせよ。|$\vec0$
1.1.9|$\dfrac13\vec a$ の大きさは，$\vec a$ の大きさの何倍か。|$\dfrac13$ 倍
1.1.10|$2(\vec a-3\vec b)+3(\vec a+\vec b)$ を簡単にせよ。|$5\vec a-3\vec b$
1.1.10|$3\vec x-\vec a=\vec x+3\vec b$ を満たす $\vec x$ は？|$\dfrac12\vec a+\dfrac32\vec b$
1.1.10|$k(l\vec a)$ を，$\vec a$ の1つの実数倍の形で表せ。|$(kl)\vec a$
1.1.11|$\vec0$ でない2つのベクトルが平行であるとは？|向きが同じか，反対であること
1.1.11|$\vec a$ と $-3\vec a$ は平行か。（$\vec a\neq\vec0$）|平行
1.1.11|平行を記号で書くと？|$\vec a\parallel\vec b$
1.1.12|$\ora{AB}=2\ora{CD}$ のとき，$\mathrm{AB}$ と $\mathrm{CD}$ の関係は？|平行で，$\mathrm{AB}=2\mathrm{CD}$
1.1.12|$\vec a+2\vec b$ と $2\vec a+k\vec b$ が平行になる $k$ は？（$\vec a,\ \vec b$ は1次独立）|$4$
1.1.13|大きさが $1$ のベクトルを何というか。|単位ベクトル
1.1.13|$\left(\dfrac35,\ \dfrac45\right)$ は単位ベクトルか。|単位ベクトル
1.1.13|$\vec e$ が単位ベクトルのとき，$5\vec e$ の大きさは？|$5$
1.1.14|$\vec a=(3,\ -4)$ と同じ向きの単位ベクトルは？|$\left(\dfrac35,\ -\dfrac45\right)$
1.1.14|$\vec a$ と平行な単位ベクトルは？|$\pm\dfrac{\vec a}{\abs{\vec a}}$
1.1.15|平面上の $\vec a,\ \vec b$ が1次独立であるとは？|ともに $\vec0$ でなく，平行でないこと
1.1.15|$\vec a,\ \vec b$ が1次独立で $s\vec a+t\vec b=\vec0$ のとき，$s,\ t$ は？|$s=t=0$
1.1.15|$(1,\ 2)$ と $(2,\ 4)$ は1次独立か。|1次独立ではない（平行）
1.1.16|$\vec p=s\vec a+t\vec b$ の表し方は，何通りあるか。（$\vec a,\ \vec b$ は1次独立）|ただ1通り
1.1.16|$(7,\ 4)$ を $s(1,\ 0)+t(1,\ 1)$ の形で表すと？|$3(1,\ 0)+4(1,\ 1)$
1.1.17|$\vec a,\ \vec b$ が1次独立で $(s-1)\vec a+(t+2)\vec b=\vec0$ のとき，$s,\ t$ は？|$s=1,\ t=-2$
1.1.17|係数を比べてよいと言う前に，答案に書くことは？|$\vec a\neq\vec0,\ \vec b\neq\vec0$ で，$\vec a$ と $\vec b$ は平行でない
1.1.18|$\vec e_1=(1,\ 0),\ \vec e_2=(0,\ 1)$ を何というか。|基本ベクトル
1.1.18|$3\vec e_1-2\vec e_2$ の成分は？|$(3,\ -2)$
1.1.18|$\ora{OA}$ の成分は，何の座標と一致するか。|点 $\mathrm A$ の座標
1.1.19|$(x,\ 3)=(2,\ y)$ のとき，$x,\ y$ は？|$x=2,\ y=3$
1.1.19|$(5,\ -12)$ の大きさは？|$13$
1.1.21|$\mathrm A(1,\ 2),\ \mathrm B(4,\ 6)$ のとき，$\ora{AB}$ とその大きさは？|$(3,\ 4)$，$5$
1.1.21|$\mathrm A(3,\ 0),\ \mathrm B(1,\ 5)$ のとき，$\ora{AB}$ は？|$(-2,\ 5)$
1.1.22|$(2,\ 3)$ と $(x,\ 6)$ が平行のとき $x$ は？|$4$
1.1.22|$(2,\ -1)$ と $(-6,\ 3)$ は平行か。|平行（$-3$ 倍）
1.1.25|$(2,\ 3)$ と $(4,\ -1)$ の内積は？|$5$
1.1.25|$(3,\ -2)$ と $(2,\ 3)$ の内積は？ 位置関係は？|$0$，垂直
1.1.27|$(\vec a+\vec b)\cdot(\vec a-\vec b)$ を展開せよ。|$\abs{\vec a}^2-\abs{\vec b}^2$
1.1.27|$\vec a\cdot(\vec b+\vec c)$ を展開せよ。|$\vec a\cdot\vec b+\vec a\cdot\vec c$
1.1.28|$\abs{\vec a+\vec b}^2$ を展開せよ。|$\abs{\vec a}^2+2\vec a\cdot\vec b+\abs{\vec b}^2$
1.1.28|$\abs{\vec a-\vec b}^2$ を展開せよ。|$\abs{\vec a}^2-2\vec a\cdot\vec b+\abs{\vec b}^2$
1.1.30|$\abs{\vec a}=2,\ \abs{\vec b}=5$ のとき，$\vec a\cdot\vec b$ の範囲は？|$-10$ 以上 $10$ 以下
1.1.30|$\vec a\cdot\vec b=\abs{\vec a}\abs{\vec b}$ となるのは？（ともに $\vec0$ でない）|同じ向きのとき
1.1.32|$\vec a=(1,\ 0),\ \vec b=(3,\ 4)$ のとき，$\vec b$ の $\vec a$ への正射影ベクトルは？|$(3,\ 0)$
1.1.32|$\vec a\cdot\vec b=6,\ \abs{\vec a}=3$ のとき，$\vec b$ の $\vec a$ への正射影ベクトルは？|$\dfrac23\vec a$
1.2.1|点 $\mathrm O$ を基準にして，点 $\mathrm P$ の位置を表す $\ora{OP}$ を何というか。|点 $\mathrm P$ の位置ベクトル
1.2.1|位置ベクトルが $\vec p$ である点 $\mathrm P$ を，どう書くか。|$\mathrm P(\vec p)$
1.2.2|$\mathrm A(\vec a),\ \mathrm B(\vec b)$ のとき，$\ora{AB}$ を $\vec a,\ \vec b$ で表せ。|$\vec b-\vec a$
1.2.2|$\mathrm A(\vec a),\ \mathrm B(\vec b)$ のとき，$\ora{BA}$ を $\vec a,\ \vec b$ で表せ。|$\vec a-\vec b$
1.2.2|基準の点を変えると，$\ora{AB}=\vec b-\vec a$ の式は変わるか。|変わらない
1.2.4|$\triangle\mathrm{ABC}$ の重心 $\mathrm G$ で $\ora{GA}+\ora{GB}+\ora{GC}$ は何か。|$\vec0$
1.2.4|$\ora{AB}=\vec b,\ \ora{AC}=\vec c$ のとき，重心の $\ora{AG}$ は？|$\dfrac{\vec b+\vec c}3$
1.2.5|三角形の問題で，始点をどこにとるとよいか。|1つの頂点（そこから出る2辺をベクトルにとる）
1.2.5|$\ora{AB}=\vec b,\ \ora{AC}=\vec c$ のとき $\ora{BC}$ は？|$\vec c-\vec b$
1.2.5|平行四辺形 $\mathrm{ABCD}$ で $\ora{AB}=\vec b,\ \ora{AD}=\vec d$ のとき，$\ora{AC},\ \ora{BD}$ は？|$\vec b+\vec d,\ \vec d-\vec b$
1.2.6|$\ora{AC}=3\ora{AB}$ のとき，3点 $\mathrm A,\ \mathrm B,\ \mathrm C$ の位置は？|一直線上にあり，$\mathrm{AB}:\mathrm{BC}=1:2$
1.2.6|$\ora{AB}=(2,\ 1),\ \ora{AC}=(6,\ 3)$ のとき，3点は一直線上にあるか。|ある（$\ora{AC}=3\ora{AB}$）
1.2.7|$\ora{OP}=\dfrac13\ora{OA}+k\ora{OB}$ の $\mathrm P$ が直線 $\mathrm{AB}$ 上にある $k$ は？|$\dfrac23$
1.2.7|$\ora{OP}=2\ora{OA}-\ora{OB}$ の点 $\mathrm P$ は，直線 $\mathrm{AB}$ 上にあるか。|ある（係数の和が $1$）
1.2.8|$\ora{OP}=\dfrac14\ora{OA}+\dfrac34\ora{OB}$ のとき $\mathrm{AP}:\mathrm{PB}$ は？|$3:1$
1.2.8|$\ora{OP}=\dfrac25\ora{OA}+\dfrac35\ora{OB}$ のとき $\mathrm{AP}:\mathrm{PB}$ は？|$3:2$
1.2.8|$\ora{OP}=s\ora{OA}+t\ora{OB},\ s+t=1$ で $\mathrm P$ が線分 $\mathrm{AB}$ 上にある条件は？|$s\geqq0,\ t\geqq0$
1.2.10|$\ora{OP}=k(2\vec a+3\vec b)$ が直線 $\mathrm{AB}$ 上にあるとき $k$ は？|$\dfrac15$
1.2.10|$\ora{OP}=\dfrac14\vec a+\dfrac12\vec b$ で，直線 $\mathrm{OP}$ と $\mathrm{AB}$ の交点 $\mathrm Q$ の $\ora{OQ}$ は？|$\dfrac13\vec a+\dfrac23\vec b$
1.2.10|$\ora{OP}=\dfrac14\vec a+\dfrac12\vec b$ で，直線 $\mathrm{OP}$ と $\mathrm{AB}$ の交点を $\mathrm Q$ とするとき，$\mathrm{OP}:\mathrm{OQ}$ は？|$3:4$
1.2.11|$\mathrm{OA}=2,\ \mathrm{OB}=3$ で，$\angle\mathrm{AOB}$ の二等分線と $\mathrm{AB}$ の交点 $\mathrm D$ の $\ora{OD}$ は？|$\dfrac{3\vec a+2\vec b}5$
1.2.11|$(3,\ 4)$ と $(1,\ 0)$ のなす角を二等分するベクトルを1つ答えよ。|$\left(\dfrac35,\ \dfrac45\right)+(1,\ 0)$，つまり $(2,\ 1)$ に平行
1.2.12|内心の位置ベクトルの公式で，$\vec a$ の係数は何の長さか。|頂点 $\mathrm A$ の対辺 $\mathrm{BC}$
1.2.12|$\mathrm{BC}=5,\ \mathrm{CA}=6,\ \mathrm{AB}=7$ のとき，内心の位置ベクトルは？|$\dfrac{5\vec a+6\vec b+7\vec c}{18}$
1.2.14|曲線上の点 $\mathrm P(\vec p)$ の満たす関係式を何というか。|ベクトル方程式
1.2.14|$\vec p=\vec a+t\vec d$ の $t$ を何というか。|媒介変数
1.2.14|$\abs{\vec p-\vec c}=2$ の表す図形は？|中心 $\mathrm C(\vec c)$，半径 $2$ の円
1.2.15|点 $(1,\ 2)$ を通り $(3,\ -1)$ に平行な直線の媒介変数表示は？|$x=1+3t,\ y=2-t$
1.2.16|$\vec p=(1-t)\vec a+t\vec b\ (0\leqq t\leqq1)$ の表す図形は？|線分 $\mathrm{AB}$
1.2.19|直線 $2x-3y+1=0$ の法線ベクトルを1つ答えよ。|$(2,\ -3)$
1.2.19|直線 $2x-3y+1=0$ の方向ベクトルを1つ答えよ。|$(3,\ 2)$
1.2.21|2直線のなす角は，何のなす角から求められるか。|法線ベクトル
1.2.21|$x+y=0$ と $x=0$ のなす鋭角は？|$45^\circ$
1.2.21|$2x+y=1$ と $x-2y=3$ のなす角は？|$90^\circ$
1.2.22|$\abs{\vec p}=5$ の表す図形は？|中心 $\mathrm O$，半径 $5$ の円
1.2.22|$\abs{2\vec p-\vec a}=4$ の表す図形は？|中心 $\dfrac{\vec a}2$，半径 $2$ の円
1.2.23|$\vec p\cdot(\vec p-\vec a)=0$ の表す図形は？|$\mathrm{OA}$ を直径とする円
1.2.24|円 $\abs{\vec p}=r$ 上の点 $\mathrm A(\vec a)$ における接線は？|$\vec a\cdot\vec p=r^2$
1.3.2|平面 $z=0$ は何平面か。|$xy$ 平面
1.3.2|点 $(1,\ 2,\ 3)$ を通り $x$ 軸に垂直な平面は？|$x=1$
1.3.3|$(1,\ 0,\ 2)$ と $(3,\ 1,\ 4)$ の距離は？|$3$
1.3.3|原点と $(2,\ 3,\ 6)$ の距離は？|$7$
1.3.4|平行六面体で，1つの頂点から出る3辺 $\vec a,\ \vec b,\ \vec c$ のとき，向かいの頂点は？|$\vec a+\vec b+\vec c$
1.3.4|空間でも，$\ora{AB}+\ora{BC}=\ora{AC}$ は成り立つか。|成り立つ
1.3.4|四面体 $\mathrm{OABC}$ で $\ora{AB}$ を $\vec a,\ \vec b,\ \vec c$ で表すと？|$\vec b-\vec a$
1.3.5|空間の $\vec a,\ \vec b,\ \vec c$ が1次独立であるとは？|$\vec a=\ora{OA}$ などとしたとき，4点 $\mathrm O,\ \mathrm A,\ \mathrm B,\ \mathrm C$ が同じ平面上にないこと
1.3.5|四面体 $\mathrm{OABC}$ の $\ora{OA},\ \ora{OB},\ \ora{OC}$ は1次独立か。|1次独立
1.3.5|1次独立な $\vec a,\ \vec b,\ \vec c$ で $s\vec a+t\vec b+u\vec c=\vec0$ のとき？|$s=t=u=0$
1.3.6|1次独立な $\vec a,\ \vec b,\ \vec c$ で $s\vec a+2\vec b+3\vec c=\vec a+t\vec b+u\vec c$ のとき？|$s=1,\ t=2,\ u=3$
1.3.7|$(1,\ -2,\ 2)$ の大きさは？|$3$
1.3.7|$\mathrm A(1,\ 2,\ 3),\ \mathrm B(4,\ 0,\ 3)$ のとき $\ora{AB}$ は？|$(3,\ -2,\ 0)$
1.3.11|空間で，$\mathrm A(\vec a),\ \mathrm B(\vec b)$ を $m:n$ に内分する点は？|$\dfrac{n\vec a+m\vec b}{m+n}$
1.3.11|四面体 $\mathrm{OABC}$ で，$\triangle\mathrm{ABC}$ の重心 $\mathrm G$ の $\ora{OG}$ は？|$\dfrac{\vec a+\vec b+\vec c}3$
1.3.11|$(1,\ 2,\ 3)$ と $(3,\ 0,\ 5)$ の中点は？|$(2,\ 1,\ 4)$
1.3.12|4点が同じ平面上にあることを示すには？|$\ora{AP}=s\ora{AB}+t\ora{AC}$ と表せることを示す
1.3.12|3点 $\mathrm A,\ \mathrm B,\ \mathrm C$ につける条件は？|一直線上にないこと
1.3.13|$\ora{OP}=\dfrac12\ora{OA}+\dfrac13\ora{OB}+k\ora{OC}$ の $\mathrm P$ が平面 $\mathrm{ABC}$ 上にある $k$ は？|$\dfrac16$
1.3.13|$\ora{OP}=2\ora{OA}-\ora{OB}+\ora{OC}$ の $\mathrm P$ は平面 $\mathrm{ABC}$ 上にあるか。|ない（係数の和が $2$）
1.3.14|$\ora{OP}=k(\vec a+\vec b+2\vec c)$ が平面 $\mathrm{ABC}$ 上にあるとき $k$ は？|$\dfrac14$
1.3.14|$\ora{OP}=k\left(\dfrac12\vec a+\dfrac12\vec b+\vec c\right)$ が平面 $\mathrm{ABC}$ 上にあるとき $k$ は？|$\dfrac12$
1.3.14|直線と平面の交点は，どうおくか。|直線上の点として $k$ でおき，平面上にある条件（係数の和が $1$）で $k$ を決める
1.3.15|直線 $\mathrm{AB}$ に下ろした垂線の足 $\mathrm H$ は，どうおくか。|$\ora{OH}=\ora{OA}+t\ora{AB}$
1.3.15|垂線の足を決める式は？|$\ora{OH}\cdot\ora{AB}=0$
1.3.15|原点から，点 $(0,\ 0,\ 2)$ を通り $(1,\ 1,\ 0)$ に平行な直線に下ろした垂線の足は？|$(0,\ 0,\ 2)$
1.3.16|平面に垂直な直線を示すとき，内積を $0$ とする相手は何本必要か。|平行でない $2$ 本
1.3.16|$xy$ 平面に垂直なベクトルを1つ答えよ。|$(0,\ 0,\ 1)$
1.3.17|平面 $\mathrm{ABC}$ に下ろした垂線の足 $\mathrm H$ は，どうおくか。|$\ora{AH}=s\ora{AB}+t\ora{AC}$
1.3.17|垂線の足 $\mathrm H$ を決める2つの式は？|$\ora{OH}\cdot\ora{AB}=0,\ \ora{OH}\cdot\ora{AC}=0$
1.3.17|$\mathrm{OA}=\mathrm{OB}=\mathrm{OC}$ のとき，垂線の足は $\triangle\mathrm{ABC}$ の何か。|外心
1.3.18|空間で，定点からの距離が一定の点の集合を何というか。|球面
1.3.18|中心が原点，半径 $r$ の球面の方程式は？|$x^2+y^2+z^2=r^2$
1.3.18|中心 $(1,\ -2,\ 3)$，半径 $4$ の球面の方程式は？|$(x-1)^2+(y+2)^2+(z-3)^2=16$
1.3.20|半径 $5$ の球面を，中心からの距離 $3$ の平面で切った円の半径は？|$4$
1.3.20|球面が平面に接するのは？|中心と平面の距離が半径に等しいとき
1.3.21|$(1,\ 0,\ 0)\times(0,\ 1,\ 0)$ を計算せよ。|$(0,\ 0,\ 1)$
1.3.21|$(1,\ 2,\ 3)\times(4,\ 5,\ 6)$ を計算せよ。|$(-3,\ 6,\ -3)$
1.3.22|$\vec a\times\vec a$ は何か。|$\vec0$
1.3.22|$\vec b\times\vec a$ を $\vec a\times\vec b$ で表せ。|$-\vec a\times\vec b$
1.3.23|$\abs{\vec a}=2,\ \abs{\vec b}=3$，なす角 $30^\circ$ のとき $\abs{\vec a\times\vec b}$ は？|$3$
1.3.23|$\vec a\times\vec b=\vec0$ となるのは？（ともに $\vec0$ でない）|平行のとき
1.3.24|$\triangle\mathrm{OAB}$ の面積を外積で表すと？|$\dfrac12\abs{\ora{OA}\times\ora{OB}}$
1.3.24|$\ora{OA}\times\ora{OB}=(2,\ -1,\ 2)$ のとき，$\triangle\mathrm{OAB}$ の面積は？|$\dfrac32$
1.3.24|$\ora{OA}=\vec a,\ \ora{OB}=\vec b$ のとき，$\triangle\mathrm{OAB}$ の面積を，外積を使わずに，大きさと内積で表せ。|$\dfrac12\sqrt{\abs{\vec a}^2\abs{\vec b}^2-(\vec a\cdot\vec b)^2}$
1.3.25|$(1,\ 0,\ 0),\ (0,\ 2,\ 0),\ (0,\ 0,\ 3)$ と原点を頂点とする四面体の体積は？|$1$
1.3.25|$(\vec a\times\vec b)\cdot\vec c=0$ のとき，4点は？|同じ平面上にある
1.3.26|平面 $2x-y+3z=5$ の法線ベクトルを1つ答えよ。|$(2,\ -1,\ 3)$
1.3.29|点 $(1,\ 2,\ 3)$ を通り $(2,\ -1,\ 4)$ に平行な直線の方程式は？|$\dfrac{x-1}2=\dfrac{y-2}{-1}=\dfrac{z-3}4$
1.3.29|直線 $\dfrac{x-1}2=\dfrac y3=z+1$ の方向ベクトルと，通る点を1つずつ答えよ。|$(2,\ 3,\ 1)$，点 $(1,\ 0,\ -1)$
1.3.30|直線 $x=1+t,\ y=2t,\ z=-t$ と平面 $x+y+z=5$ の交点は？|$t=2$ より $(3,\ 4,\ -2)$
1.3.30|直線と平面の交点を求める手順は？|直線を媒介変数 $t$ で表し，平面の方程式に代入して $t$ を求める
1.3.30|代入して「$0=3$」となったとき，直線と平面は？|平行で交わらない
2.1.1|複素数 $a+bi$ を点 $(a,\ b)$ で表した平面を何というか。|複素数平面
2.1.1|複素数平面で，実数を表す点はどの軸の上か。|実軸
2.1.1|$2-3i$ を表す点の座標は？|$(2,\ -3)$
2.1.2|点 $z$ と実軸に関して対称な点は？|$\overline z$
2.1.2|点 $z$ と原点に関して対称な点は？|$-z$
2.1.2|点 $z$ と虚軸に関して対称な点は？|$-\overline z$
2.1.3|$\overline{z+w}$ を $\overline z$ と $\overline w$ で表せ。|$\overline z+\overline w$
2.1.3|$\overline{zw}$ を $\overline z$ と $\overline w$ で表せ。|$\overline z\,\overline w$
2.1.4|$z$ が実数である条件は？|$\overline z=z$
2.1.4|$z$ が純虚数である条件は？|$\overline z=-z,\ z\neq0$
2.1.6|$z=3+4i$ のとき $z\overline z$ は？|$25$
2.1.7|$2+i$ と $6+ki$ と原点が一直線上にある $k$ は？|$3$
2.1.7|$\beta=k\alpha$ の $k$ が何のとき，原点と2点が一直線上にあるか。|実数
2.1.8|点 $z$ を $z+(2+i)$ に移す移動は？|実軸方向に $2$，虚軸方向に $1$ の平行移動
2.1.8|$4$ 点 $0,\ \alpha,\ \alpha+\beta,\ \beta$ を頂点とする四角形は？|平行四辺形（$\alpha,\ \beta$ と原点が一直線上にないとき）
2.1.8|点 $z-w$ は，どう作図するか。|点 $z$ を $-w$ だけ平行移動する
2.1.9|$1+2i$ と $4-2i$ の距離は？|$5$
2.1.9|$\abs{z-2}$ は，何と何の距離か。|点 $z$ と点 $2$
2.1.10|$\abs z=3,\ \abs w=1$ のとき $\abs{z+w}$ の範囲は？|$2$ 以上 $4$ 以下
2.1.10|$\abs{z+w}=\abs z+\abs w$ となるのは？（ともに $0$ でない）|偏角が等しいとき
2.1.12|$\abs{z_1}=2,\ \abs{z_2}=3$，偏角が $\dfrac\pi6,\ \dfrac\pi3$ のとき，$z_1z_2$ は？|$6i$
2.1.12|積の絶対値と，商の絶対値は？|積は絶対値の積，商は絶対値の商
2.1.13|$z=2\left(\cos\dfrac\pi3+i\sin\dfrac\pi3\right)$ のとき $\dfrac1z$ の絶対値と偏角は？|$\dfrac12,\ -\dfrac\pi3$
2.1.13|$\overline z$ の偏角は，$z$ の偏角 $\theta$ で表すと？|$-\theta$
2.1.15|$z$ に $1+i$ を掛けると，点はどう動くか。|原点のまわりに $\dfrac\pi4$ 回転し，原点からの距離が $\sqrt2$ 倍
2.1.15|$z$ を $i$ で割ると，点はどう動くか。|原点のまわりに $-\dfrac\pi2$ 回転
2.1.16|$\left(\cos\dfrac\pi6+i\sin\dfrac\pi6\right)^3$ を計算せよ。|$i$
2.1.16|$(\cos\theta+i\sin\theta)^{-1}$ を $a+bi$ の形で表せ。|$\cos\theta-i\sin\theta$
2.1.18|1の3乗根を3つ答えよ。|$1,\ \dfrac{-1\pm\sqrt3i}2$
2.1.18|1の虚数の3乗根を $\omega$ とするとき，$\omega^2+\omega+1$ の値は？|$0$
2.1.18|1の3乗根は，複素数平面上でどう並ぶか。|単位円に内接する正三角形の頂点
2.1.19|1の4乗根は？|$\pm1,\ \pm i$
2.1.19|1の6乗根を極形式で表すと，偏角は？|$0,\ \dfrac\pi3,\ \dfrac{2\pi}3,\ \pi,\ \dfrac{4\pi}3,\ \dfrac{5\pi}3$
2.2.1|$1+i$ と $4-2i$ を $1:2$ に内分する点は？|$2$
2.2.1|$2+3i$ と $-4+i$ の中点は？|$-1+2i$
2.2.2|$1,\ 2+3i,\ 3-6i$ を頂点とする三角形の重心は？|$2-i$
2.2.2|$\alpha+\beta+\gamma=0$ のとき，重心は？|原点
2.2.4|正三角形 $\mathrm{OAB}$ で $\mathrm A(\alpha)$ のとき，$\mathrm B$ は？|$\left(\dfrac12\pm\dfrac{\sqrt3}2i\right)\alpha$
2.2.4|$\mathrm{OA}=\mathrm{OB}$ の直角二等辺三角形 $\mathrm{OAB}$ で，$\mathrm A(2+i)$ のとき $\mathrm B$ は？|$\pm i(2+i)$，つまり $-1+2i$ と $1-2i$
2.2.4|正三角形の2つの頂点から残りの頂点を求めると，答えが2つ出るのは，なぜか。|左回りと右回りの2通りの回転があるから
2.2.5|$\alpha=0,\ \beta=1,\ \gamma=1+i$ のとき，$\angle\beta\alpha\gamma$ は？|$\dfrac\pi4$
2.2.5|$\arg\dfrac{\gamma-\alpha}{\beta-\alpha}$ は，何から何への回転角か。|半直線 $\alpha\beta$ から半直線 $\alpha\gamma$
2.2.6|$\dfrac{\gamma-\alpha}{\beta-\alpha}=2i$ のとき，いえることは？|$\mathrm{AB}\perp\mathrm{AC},\ \mathrm{AC}=2\mathrm{AB}$
2.2.8|証明で，原点にとるとよい点は？|回転の中心になる点や，辺が集まる点
2.2.8|正方形の頂点が左回りに $0,\ \alpha,\ ?,\ ?$ のとき，残りの頂点は？|$\alpha+i\alpha,\ i\alpha$
2.2.8|長さが等しく垂直であることを，複素数でどう書くか。|$\gamma-\alpha=\pm i(\beta-\alpha)$
2.2.9|$\alpha=0$ のとき，正三角形の条件式は？|$\beta^2-\beta\gamma+\gamma^2=0$
2.2.9|$1,\ \omega,\ \omega^2$ は正三角形の頂点か。|正三角形の頂点
2.2.10|原点と点 $\alpha$ を通る直線に関して，点 $\beta$ と対称な点は？|$\dfrac\alpha{\overline\alpha}\overline\beta$
2.2.10|直線 $y=x$ に関して，点 $z$ と対称な点は？|$i\overline z$
2.2.10|対称点を求める考え方は？|直線が実軸に重なるように回転→共役をとる→もとに回転
2.2.11|$\abs{z-1}=\abs{z+1}$ の表す図形は？|虚軸
2.2.11|$\abs{z}=\abs{z-2i}$ の表す図形は？|点 $i$ を通り実軸に平行な直線
2.2.14|$2\abs{z}=\abs{z-3}$ の両辺を2乗すると？|$4z\overline z=(z-3)(\overline z-3)$
2.2.14|$z\overline z+z+\overline z=3$ を，円の形に直すと？|$\abs{z+1}=2$
2.2.14|$z\overline z-\overline\alpha z-\alpha\overline z=k$ は，どう変形するか。|$\abs{z-\alpha}^2=k+\abs\alpha^2$
2.2.16|2点 $\alpha,\ \beta$ を直径の両端とする円上の点 $z$ で，$\dfrac{z-\beta}{z-\alpha}$ は？（$z\neq\alpha,\ \beta$）|純虚数
2.2.16|$2$ と $-2$ を直径の両端とする円は？|$\abs z=2$
2.2.16|2点 $\alpha,\ \beta$ を直径の両端とする円の中心と半径は？|中心 $\dfrac{\alpha+\beta}2$，半径 $\dfrac{\abs{\alpha-\beta}}2$
2.2.18|単位円 $\abs z=1$ は，$w=\dfrac1z$ で何に移るか。|単位円
3.1.1|放物線の定義に出てくる定点と定直線を何というか。|焦点，準線
3.1.1|放物線上の点から焦点までの距離が $5$ のとき，準線までの距離は？|$5$
3.1.2|$y^2=8x$ の焦点と準線は？|$(2,\ 0)$，$x=-2$
3.1.4|楕円の定義で，距離の和は何の長さに等しいか。|長軸の長さ
3.1.4|2つの焦点が一致すると，楕円は何になるか。|円
3.1.7|円 $x^2+y^2=9$ を $y$ 軸方向に $\dfrac23$ 倍した曲線は？|$\dfrac{x^2}9+\dfrac{y^2}4=1$
3.1.7|楕円 $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ は，円 $x^2+y^2=a^2$ を $y$ 軸方向に何倍したものか。|$\dfrac ba$ 倍
3.1.7|円 $x^2+y^2=a^2$ を $y$ 軸方向に $\dfrac ba$ 倍すると，楕円になる。この楕円の面積は？|$\pi a^2\times\dfrac ba=\pi ab$
3.1.8|双曲線の定義で，距離の差は何の長さに等しいか。|2つの頂点の間の長さ
3.1.8|双曲線 $\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=1$ の焦点を $(\pm c,\ 0)$ とするとき，$c^2$ を $a,\ b$ で表せ。|$a^2+b^2$
3.1.10|$\dfrac{x^2}9-\dfrac{y^2}4=1$ の漸近線は？|$y=\pm\dfrac23x$
3.1.10|$x^2-y^2=-1$ の漸近線は？|$y=\pm x$
3.1.12|$x^2-y^2=4$ は直角双曲線か。|直角双曲線（漸近線 $y=\pm x$）
3.1.12|双曲線 $\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=1$ が直角双曲線になる条件は？|$a=b$
3.1.13|2次曲線の種類を3つ答えよ。|放物線，楕円（円を含む），双曲線
3.1.13|2次曲線を円錐曲線ともいうのはなぜか。|円錐を，頂点を通らない平面で切った切り口に現れるから
3.1.13|$3x^2-2y^2=6$ は，どの2次曲線か。|双曲線
3.1.13|$x^2+4y=0$ は，どの2次曲線か。|放物線
3.1.14|曲線 $F(x,\ y)=0$ を原点のまわりに $\theta$ 回転した曲線は，$x,\ y$ に何を代入するか。|$x\cos\theta+y\sin\theta,\ -x\sin\theta+y\cos\theta$
3.1.14|直線 $x=1$ を原点のまわりに $\dfrac\pi2$ 回転した図形は？|直線 $y=1$
3.1.14|回転後の点から考えるとき，もとの点はどちら向きに回せばよいか。|$-\theta$ 回転
3.1.15|$xy=1$ は，何を $\dfrac\pi4$ 回転したものか。|直角双曲線 $x^2-y^2=2$
3.1.15|$xy=1$ の焦点は？|$(\sqrt2,\ \sqrt2),\ (-\sqrt2,\ -\sqrt2)$
3.1.15|$xy=1$ の漸近線は？|$x$ 軸と $y$ 軸
3.1.16|$y^2=4x$ を $x$ 軸方向に $1$，$y$ 軸方向に $-2$ 平行移動した曲線は？|$(y+2)^2=4(x-1)$
3.1.16|$\dfrac{(x-3)^2}4+(y+1)^2=1$ の中心は？|$(3,\ -1)$
3.1.18|直線 $y=1$ と放物線 $y^2=4x$ の共有点は何個か。|$1$ 個（接してはいない）
3.1.18|双曲線と，漸近線に平行な直線（漸近線以外）の共有点は何個か。|$1$ 個
3.1.19|2次曲線と直線の方程式が重解をもつとき，直線を何というか。|接線
3.1.19|放物線の軸に平行な直線は，1点で交わるが接線か。|接線ではない
3.1.19|$y^2=4x$ の頂点における接線は？|直線 $x=0$
3.1.21|傾き $m$ の，楕円 $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ の接線は？|$y=mx\pm\sqrt{a^2m^2+b^2}$
3.1.21|接点を $(x_1,\ y_1)$ とおくとき，立てる2つの式は？|接点が曲線上にある式と，接線が外の点を通る式
3.1.21|傾きをおく方法で，別に調べるのは？|$y$ 軸に平行な接線
3.1.22|弦の中点の $x$ 座標は，2交点の $x$ 座標 $\alpha,\ \beta$ でどう表すか。|$\dfrac{\alpha+\beta}2$
3.1.22|$y^2=4x$ と $y=x-1$ の2交点の中点は？|$(3,\ 2)$
3.1.22|中点を求めるとき，交点の座標は必要か。|必要ない（解と係数の関係で和だけ出す）
3.1.23|離心率 $e=\dfrac12$ の2次曲線は？|楕円
3.1.23|離心率 $e=2$ の2次曲線は？|双曲線
3.1.24|$\dfrac{x^2}{25}+\dfrac{y^2}{16}=1$ の離心率は？|$\dfrac35$
3.1.24|$\dfrac{x^2}{16}-\dfrac{y^2}9=1$ の離心率は？|$\dfrac54$
3.1.24|焦点 $(c,\ 0)$ に対する準線は？|$x=\dfrac{a^2}c$
3.2.1|曲線上の点の座標を，1つの変数 $t$ で $x=f(t),\ y=g(t)$ と表すことを何というか。|媒介変数表示
3.2.1|$x=t,\ y=t^2$ の表す曲線は？|放物線 $y=x^2$
3.2.1|1つの曲線の媒介変数表示は，1通りか。|1通りとは限らない
3.2.2|$x=\sqrt t,\ y=t+1$ の表す曲線は？|$y=x^2+1\ (x\geqq0)$
3.2.2|$x=\cos\theta,\ y=\cos^2\theta$ の表す曲線は？|$y=x^2\ (-1\leqq x\leqq1)$
3.2.3|$x=3\cos\theta,\ y=3\sin\theta$ の表す曲線は？|円 $x^2+y^2=9$
3.2.3|中心 $(1,\ 2)$，半径 $3$ の円の媒介変数表示は？|$x=1+3\cos\theta,\ y=2+3\sin\theta$
3.2.4|$\dfrac{x^2}9+\dfrac{y^2}4=1$ の媒介変数表示は？|$x=3\cos\theta,\ y=2\sin\theta$
3.2.5|双曲線の媒介変数表示で使う相互関係は？|$1+\tan^2\theta=\dfrac1{\cos^2\theta}$
3.2.7|楕円 $\dfrac{x^2}{16}+\dfrac{y^2}9=1$ 上の点は，どうおくか。|$(4\cos\theta,\ 3\sin\theta)$
3.2.7|点 $(x,\ y)$ が楕円 $\dfrac{x^2}{16}+\dfrac{y^2}9=1$ 上を動くとき，$x+y$ の最大値は？|$5$
3.2.7|$x^2+\dfrac{y^2}4=1$ 上で $xy$ の最大値は？|$2\sin\theta\cos\theta=\sin2\theta$ より $1$
3.2.8|サイクロイドとは，何の動く跡か。|定直線上を滑らずに転がる円の周上の1点
3.2.8|半径 $a$ の円が $\theta$ だけ回転したとき，進んだ距離は？|$a\theta$
3.2.9|$x=\dfrac{1-t^2}{1+t^2},\ y=\dfrac{2t}{1+t^2}$ が表さない単位円上の点は？|$(-1,\ 0)$
3.2.9|単位円の媒介変数表示 $x=\dfrac{1-t^2}{1+t^2},\ y=\dfrac{2t}{1+t^2}$ の $t$ は，角 $\theta$ を使うと何と表せるか。|$\tan\dfrac\theta2$
3.2.10|点 $\mathrm O$ からの距離 $r$ と，半直線 $\mathrm{OX}$ からの角 $\theta$ の組 $(r,\ \theta)$ を何というか。|極座標
3.2.10|極座標で，点 $\mathrm O$ と半直線 $\mathrm{OX}$ を何というか。|極，始線
3.2.10|極座標 $\left(2,\ \dfrac\pi3\right)$ と $\left(2,\ \dfrac{7\pi}3\right)$ は同じ点か。|同じ点
3.2.13|曲線を $r$ と $\theta$ の方程式で表したものを何というか。|極方程式
3.2.13|極方程式 $r=3$ の表す図形は？|極を中心とする半径 $3$ の円
3.2.13|極方程式 $\theta=\dfrac\pi4$ の表す図形は？|極を通り，始線と $\dfrac\pi4$ の角をなす直線
3.2.14|極方程式 $r=2a\cos\theta$ の表す図形は？|中心 $(a,\ 0)$，半径 $a$ の円
3.2.14|極方程式 $r\cos\theta=2$ の表す図形は？|直線 $x=2$
3.2.16|極方程式 $r=\dfrac2{1+\cos\theta}$ の表す曲線は？|放物線（$e=1$）
3.2.16|極方程式 $r=\dfrac3{2+\cos\theta}$ の離心率は？|$\dfrac12$（楕円）
3.2.17|焦点を通る弦の両端の偏角は，$\theta$ と？|$\theta+\pi$
3.2.17|$r=\dfrac{ea}{1+e\cos\theta}$ のとき，反対側の端までの長さは？|$\dfrac{ea}{1-e\cos\theta}$
3.2.17|焦点を通る弦 $\mathrm{AB}$ で，$\dfrac1{\mathrm{FA}}+\dfrac1{\mathrm{FB}}$ は？|$\dfrac2{ea}$（向きによらず一定）
4.1.1|数を長方形に並べてかっこでくくったものを何というか。|行列
4.1.1|2つの行列が等しいとは？|型が同じで，対応する成分がすべて等しいこと
4.1.1|$\begin{pmatrix}1&2\\3&4\end{pmatrix}$ の $(2,\ 1)$ 成分は？|$3$
4.1.2|$\begin{pmatrix}1&2\\3&4\end{pmatrix}\begin{pmatrix}1\\1\end{pmatrix}$ を計算せよ。|$\begin{pmatrix}3\\7\end{pmatrix}$
4.1.2|$\begin{pmatrix}1&2\\0&1\end{pmatrix}\begin{pmatrix}1&3\\0&1\end{pmatrix}$ を計算せよ。|$\begin{pmatrix}1&5\\0&1\end{pmatrix}$
4.1.2|$2\begin{pmatrix}1&0\\-1&3\end{pmatrix}$ を計算せよ。|$\begin{pmatrix}2&0\\-2&6\end{pmatrix}$
4.1.3|行列の積で，$AB=BA$ はいつも成り立つか。|いつもは成り立たない
4.1.3|行列の積で，$(AB)C=A(BC)$ は成り立つか。|成り立つ
4.1.3|$(A+B)^2$ を展開すると？|$A^2+AB+BA+B^2$
4.1.3|$AB=O$ ならば $A=O$ または $B=O$ といえるか。|いえない
4.1.4|$\begin{pmatrix}a&b\\c&d\end{pmatrix}$ の行列式は？|$ad-bc$
4.1.4|$\begin{pmatrix}2&1\\5&3\end{pmatrix}$ の逆行列は？|$\begin{pmatrix}3&-1\\-5&2\end{pmatrix}$
4.1.4|逆行列が存在する条件は？|$ad-bc\neq0$
4.1.4|$AE$ を簡単にせよ。|$A$
4.1.5|ケーリー・ハミルトンの定理は？|$A^2-(a+d)A+(ad-bc)E=O$
4.1.5|$A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$ の満たす式は？|$A^2-5A-2E=O$
4.1.5|$A=\begin{pmatrix}1&1\\-1&0\end{pmatrix}$ のとき $A^3$ は？|$A^2-A+E=O$ より $A^3=-E$
4.1.6|$A\vec x=k\vec x\ (\vec x\neq\vec0)$ の $k$ と $\vec x$ を何というか。|固有値，固有ベクトル
4.1.6|固有値を求める方程式は？|$k^2-(a+d)k+(ad-bc)=0$
4.1.6|$\begin{pmatrix}2&0\\0&3\end{pmatrix}$ の固有値は？|$2,\ 3$
4.1.7|$A^2=pA+qE$ で $A^n=a_nA+b_nE$ とおくと，$a_{n+1},\ b_{n+1}$ は？|$a_{n+1}=pa_n+b_n,\ b_{n+1}=qa_n$
4.1.7|$x^n$ を $x^2-px-q$ で割った余りが $a_nx+b_n$ のとき，$A^n$ は？|$a_nA+b_nE$
4.1.7|$A^2=3A-2E$ のとき $A^3$ を $A,\ E$ で表すと？|$7A-6E$
4.1.8|$P$ の列には何を並べるか。|固有ベクトル
4.1.8|$\begin{pmatrix}2&0\\0&3\end{pmatrix}^n$ を計算せよ。|$\begin{pmatrix}2^n&0\\0&3^n\end{pmatrix}$
4.1.8|$P^{-1}AP=D$ のとき，$A^n$ を $P,\ D$ で表せ。|$PD^nP^{-1}$
4.2.1|$x'=ax+by,\ y'=cx+dy$ の移動を表す行列は？|$\begin{pmatrix}a&b\\c&d\end{pmatrix}$
4.2.1|1次変換の行列の第1列は，どの点の像か。|$(1,\ 0)$
4.2.1|$x$ 軸に関する対称移動を表す行列は？|$\begin{pmatrix}1&0\\0&-1\end{pmatrix}$
4.2.1|直線 $y=x$ に関する対称移動を表す行列は？|$\begin{pmatrix}0&1\\1&0\end{pmatrix}$
4.2.2|原点のまわりの角 $\theta$ の回転を表す行列は？|$\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$
4.2.2|$\dfrac\pi2$ 回転を表す行列は？|$\begin{pmatrix}0&-1\\1&0\end{pmatrix}$
4.2.2|角 $\theta$ の回転の行列を $n$ 乗すると，どんな移動か。|角 $n\theta$ の回転
4.2.3|行列式が $0$ でない1次変換で，直線は何に移るか。|直線
4.2.3|行列式が $0$ の1次変換で，直線は何に移るか。|直線または1点
4.2.3|直線が自分自身に移るとき，方向ベクトルは行列の何か。|固有ベクトル
`,`
1.1.13 < 1.1.20
1.1.19 < 1.1.20
1.1.21 < 1.1.20
1.1.22 < 1.1.24
1.1.25 < 1.1.26
1.1.28 < 1.1.29
1.1.9 < 1.1.20
1.2.4 < 1.2.3
1.2.8 < 1.2.3
1.2.17 < 1.2.18
1.2.19 < 1.2.20
1.3.3 < 1.3.8
1.3.7 < 1.3.8
1.3.16 < 1.3.10
1.3.18 < 1.3.19
1.3.20 < 1.3.19
1.3.21 < 1.3.10
1.3.26 < 1.3.27
2.1.9 < 2.1.5
2.1.15 < 2.1.14
2.1.16 < 2.1.17
2.1.18 < Ⅱ1.4.9
2.1.19 < 2.1.20
2.2.4 < 2.2.3
2.2.5 < 2.2.7
2.2.11 < 2.2.12
2.2.14 < 2.2.15
3.1.2 < 3.1.3
3.1.4 < 3.1.6
3.1.8 < 3.1.11
3.1.9 < 3.1.11
3.1.10 < 3.1.11
3.1.16 < 3.1.17
3.1.19 < 3.1.20
3.2.2 < 3.2.6
3.2.4 < 3.2.6
3.2.5 < 3.2.6
3.2.10 < 3.2.11
3.2.13 < 3.2.15
3.2.14 < 3.2.15
`);
})();
