'use strict';
// 確認テストの問題：数学Ⅱ・数学B
(function(){
const BS='\\';
const A=KTest.add,R=String.raw,{gcd,s,c,p,pn,fr,frv,sf,sfv,rt,rtf,sq,poly,lin,C,P,F,trig,vec,uniq,pi}=KTest.h;
const cx=(a,b)=>b===0?''+a:a===0?c(b,'i'):`${a}${p(b,'i')}`;

A('数学Ⅱ',1,1,R`
1.1.1|$(a+b)^3$ を展開せよ。|$a^3+3a^2b+3ab^2+b^3$
1.1.1|$a^3+3a^2b+3ab^2+b^3$ を因数分解せよ。|$(a+b)^3$
1.1.1|$(a-b)^3$ を展開せよ。|$a^3-3a^2b+3ab^2-b^3$
1.1.1|$a^3-3a^2b+3ab^2-b^3$ を因数分解せよ。|$(a-b)^3$
1.1.2|$(a+b)(a^2-ab+b^2)$ を展開せよ。|$a^3+b^3$
1.1.2|$a^3+b^3$ を因数分解せよ。|$(a+b)(a^2-ab+b^2)$
1.1.2|$(a-b)(a^2+ab+b^2)$ を展開せよ。|$a^3-b^3$
1.1.2|$a^3-b^3$ を因数分解せよ。|$(a-b)(a^2+ab+b^2)$
1.1.3a|$a^n-b^n=(a-b)(\ ?\ )$ の ? に入る式を答えよ。|$a^{n-1}+a^{n-2}b+\cdots+ab^{n-2}+b^{n-1}$
1.1.3a|$x^n-1=(x-1)(\ ?\ )$ の ? に入る式を答えよ。|$x^{n-1}+x^{n-2}+\cdots+x+1$
1.1.4|二項定理を使って，$(a+b)^n$ を展開した式を書け。|$\C{n}{0}a^n+\C{n}{1}a^{n-1}b+\cdots+\C{n}{r}a^{n-r}b^r+\cdots+\C{n}{n}b^n$
1.1.5|$(a+b)^n$ の展開式の一般項は？|$\C{n}{r}a^{n-r}b^r$
1.1.7|$\C{n}{0}+\C{n}{1}+\cdots+\C{n}{n}$ を計算せよ。|$2^n$
1.1.7|$\C{n}{0}-\C{n}{1}+\C{n}{2}-\cdots+(-1)^n\C{n}{n}$ の値は？|$0$
1.1.8|$\C{n-1}{r-1}+\C{n-1}{r}$ を1つの組合せの記号で表せ。|$\C{n}{r}$
1.1.8|$k\,\C{n}{k}$ を，$n$ が前に出た形に変形せよ。|$n\,\C{n-1}{k-1}$
1.1.9|$(a+b+c)^n$ の展開式で $a^pb^qc^r$ の係数は？（$p+q+r=n$）|$\dfrac{n!}{p!\,q!\,r!}$
1.1.10|多項式 $A$ を $B$ で割った商 $Q$，余り $R$ の関係式は？|$A=BQ+R$（$R$ は $0$ か，$B$ より次数の低い多項式）
1.1.4|パスカルの三角形で，$(a+b)^4$ の係数が並ぶ段の数を順に答えよ。|$1,\ 4,\ 6,\ 4,\ 1$
1.1.4|パスカルの三角形で，$(a+b)^5$ の係数が並ぶ段の数を順に答えよ。|$1,\ 5,\ 10,\ 10,\ 5,\ 1$
1.1.13|$\dfrac AB\div\dfrac CD$ をかけ算に直せ。|$\dfrac AB\times\dfrac DC$
`,[
['1.1.1','3乗の展開',r=>{const a=r(1,3),b=r.nz(-4,4);return [`$(${c(a,'x')}${s(b)})^3$`,`$${poly([a**3,3*a*a*b,3*a*b*b,b**3])}$`]}],
['1.1.3','立方の和・差の因数分解',r=>{const a=r(1,4),b=r(1,5),e=r.of([1,-1]);if(gcd(a,b)>1)return null;const Y=c(b,'y');return r(0,1)?[`$${poly([a**3,0,0,e*b**3])}$`,`$(${c(a,'x')}${s(e*b)})(${poly([a*a,-e*a*b,b*b])})$`]:[`$${c(a**3,'x^3')}${e>0?'+':'-'}${c(b**3,'y^3')}$`,`$(${c(a,'x')}${e>0?'+':'-'}${Y})(${c(a*a,'x^2')}${e>0?'-':'+'}${c(a*b,'xy')}+${c(b*b,'y^2')})$`]}],
['1.1.6','二項定理で係数を求める',r=>{const n=r(4,7),k=r(1,n-1),a=r(1,2),b=r.of([-3,-2,-1,1,2,3]);return [`$(${c(a,'x')}${s(b)})^{${n}}$ の $${n-k===1?'x':`x^{${n-k}}`}$ の係数`,`$${C(n,k)*a**(n-k)*b**k}$`]}],
['1.1.9','3項の展開式の係数',r=>{const x=r(1,3),y=r(1,3),z=r(0,2),n=x+y+z;return [`$(a+b+c)^{${n}}$ の $${c(1,x===1?'a':`a^${x}`)}${y===1?'b':`b^${y}`}${z===0?'':z===1?'c':`c^${z}`}$ の係数`,`$${F(n)/F(x)/F(y)/F(z)}$`]}],
['1.1.10','多項式の割り算',r=>{const a=r.nz(-3,3),q=[r(1,2),r(-4,4),r(-4,4)],m=r(-5,5);const A3=[q[0],q[1]+a*q[0],q[2]+a*q[1],a*q[2]+m];return [`$${poly(A3)}$ を $x${s(a)}$ で割った商と余り`,`商 $${poly(q)}$，余り $${m}$`]}],
['1.1.13','分数式の計算',r=>{const [a,b]=r.two(-4,4);const L=x=>x?`x${s(x)}`:'x',B=x=>x?`(x${s(x)})`:'x';return r(0,1)?[R`$\dfrac1{${L(a)}}-\dfrac1{${L(b)}}$`,R`$${b-a<0?'-':''}\dfrac{${Math.abs(b-a)}}{${a===0?B(a)+B(b):b===0?B(b)+B(a):B(a)+B(b)}}$`]:[R`$\dfrac{x^2${s(-a*a)===''?'':s(-a*a)}}{x^2${p(a+b,'x')}${s(a*b)}}$`,a===0?R`$\dfrac{x}{${L(b)}}$`:R`$\dfrac{${L(-a)}}{${L(b)}}$`]}]
]);

A('数学Ⅱ',1,2,R`
1.2.1|恒等式とは？|文字にどんな値を代入しても成り立つ等式
1.2.2|$ax^2+bx+c=a'x^2+b'x+c'$ が $x$ の恒等式である条件は？|$a=a',\ b=b',\ c=c'$
1.2.2|$ax^2+bx+c=0$ が $x$ の恒等式である条件は？|$a=b=c=0$
1.2.4|恒等式の係数を決める2つの方法は？|係数比較法と数値代入法
1.2.4|数値代入法で係数を求めたあと，必要なことは？|求めた値で恒等式になることを確かめる
1.2.6|等式 $A=B$ を証明する方法を3つ答えよ。|一方を変形して他方にする，両辺を変形して同じ式にする，$A-B=0$ を示す
1.2.9|比例式 $\dfrac ab=\dfrac cd$ が条件のとき，文字をどうおくか。|$=k$ とおき，$a=bk,\ c=dk$ とする
1.2.7|$a^3+b^3+c^3-3abc$ を因数分解せよ。|$(a+b+c)(a^2+b^2+c^2-ab-bc-ca)$
1.2.7|$(a+b+c)(a^2+b^2+c^2-ab-bc-ca)$ を展開せよ。|$a^3+b^3+c^3-3abc$
1.2.12|$A>B$ を示すには，何を示せばよいか。|$A-B>0$
1.2.13|実数 $a$ について，$a^2$ と $0$ の大小は？　また，等号が成り立つのは？|$a^2\geqq0$。等号は $a=0$ のとき
1.2.14|実数 $a,\ b$ で $a^2+b^2=0$ となる条件は？|$a=b=0$
1.2.16|$a>0,\ b>0$ の相加平均と相乗平均は？|順に $\dfrac{a+b}2,\ \sqrt{ab}$
1.2.17|相加平均と相乗平均の大小関係を，条件と等号が成り立つ場合もふくめて書け。|$a>0,\ b>0$ のとき $\dfrac{a+b}2\geqq\sqrt{ab}$。等号は $a=b$ のとき
1.2.17|$a>0,\ b>0$ のとき，相加平均と相乗平均の関係から $a+b\geqq\ ?$ である。? に入る式を答えよ。|$2\sqrt{ab}$
1.2.17a|相加・相乗平均で最小値を答えるとき，必ず確かめることは？|等号が成り立つ値が実際にあること
1.2.18|$a>0,\ b>0$ のとき，$a>b$ と同値な，$a^2$ と $b^2$ の大小関係を書け。|$a^2>b^2$
1.2.20|$\abs{a+b}$ と $\abs{a}+\abs{b}$ の大小関係（三角不等式）を書け。|$\abs{a+b}\leqq\abs{a}+\abs{b}$
1.2.20|三角不等式 $\abs{a+b}\leqq\abs{a}+\abs{b}$ の等号が成り立つ条件は？|$ab\geqq0$
1.2.15|$a^2+ab+b^2$ を平方の和の形にせよ。|$\left(a+\dfrac b2\right)^2+\dfrac34b^2$
`,[
['1.2.4','恒等式の係数',r=>{const a=r.nz(-3,3),b=r.nz(-5,5),k=r(-5,5),m=r.nz(-3,3);return [`$${poly([a,b-2*a*m,k-b*m+a*m*m])}=a(x${s(-m)})^2+b(x${s(-m)})+c$ が恒等式`,`$a=${a},\\ b=${b},\\ c=${k}$`]}],
['1.2.5','部分分数に分ける',r=>{const [u,v]=r.two(-4,4),a=r.nz(-4,4),b=r.nz(-4,4);if(!u||!v)return null;return [R`$\dfrac{${lin(a+b,a*v+b*u)}}{(x${s(u)})(x${s(v)})}=\dfrac a{x${s(u)}}+\dfrac b{x${s(v)}}$`,`$a=${a},\\ b=${b}$`]}],
['1.2.9','比例式',r=>{const [a,b,k]=[r(2,5),r(2,6),r(2,7)];if(a*b+b*k+k*a===0)return null;return [`$x:y:z=${a}:${b}:${k}$ のとき $\\dfrac{xy+yz+zx}{x^2+y^2+z^2}$`,`$${fr(a*b+b*k+k*a,a*a+b*b+k*k)}$`]}],
['1.2.17a','相加・相乗平均で最小値',r=>{const a=r(1,4),k=r(1,4),m=a*k*k,t=r(0,3);const q=r.i>4&&t;return q?[R`$x>${t}$ のとき $x+\dfrac{${k*k}}{x-${t}}$ の最小値`,`$x=${t+k}$ で最小値 $${2*k+t}$`]:[R`$x>0$ のとき $${c(a,'x')}+\dfrac{${m}}x$ の最小値`,`$x=${k}$ で最小値 $${2*a*k}$`]}]
]);

A('数学Ⅱ',1,3,R`
1.3.1|虚数単位 $i$ の定義は？|2乗すると $-1$ になる数。$i^2=-1$
1.3.1|$i^3,\ i^4$ の値は？|$i^3=-i,\ i^4=1$
1.3.2|$a+bi$ の実部と虚部は？|実部 $a$，虚部 $b$
1.3.2|純虚数とは？|$bi$（$b\neq0$）の形の数
1.3.3|$a+bi=c+di$（$a,\ b,\ c,\ d$ は実数）となる条件は？|$a=c$ かつ $b=d$
1.3.5|$a+bi$ と共役な複素数は？|$a-bi$
1.3.6|$(a+bi)(a-bi)$ を展開せよ。|$a^2+b^2$
1.3.8|$a>0$ のとき，$\sqrt{-a}$ を $i$ を使って表せ。|$\sqrt a\,i$
1.3.4|複素数の割り算は，どう計算するか。|分母と共役な複素数を分母・分子に掛ける
1.3.11|実数係数の2次方程式の判別式が負のとき，解はどんな解か。|異なる2つの虚数解（互いに共役）
1.3.12|$ax^2+bx+c=0$ の解 $\alpha,\ \beta$ の和は？|$\alpha+\beta=-\dfrac ba$
1.3.12|$ax^2+bx+c=0$ の解 $\alpha,\ \beta$ の積は？|$\alpha\beta=\dfrac ca$
1.3.13|$\alpha^2+\beta^2$ を $\alpha+\beta$ と $\alpha\beta$ で表せ。|$(\alpha+\beta)^2-2\alpha\beta$
1.3.13|$\alpha^3+\beta^3$ を $\alpha+\beta$ と $\alpha\beta$ で表せ。|$(\alpha+\beta)^3-3\alpha\beta(\alpha+\beta)$
1.3.13|$(\alpha-\beta)^2$ を $\alpha+\beta$ と $\alpha\beta$ で表せ。|$(\alpha+\beta)^2-4\alpha\beta$
1.3.13|$\dfrac1\alpha+\dfrac1\beta$ を $\alpha+\beta$ と $\alpha\beta$ で表せ。|$\dfrac{\alpha+\beta}{\alpha\beta}$
1.3.14|$ax^2+bx+c=0$ の解が $\alpha,\ \beta$ のとき，$ax^2+bx+c$ の因数分解は？|$a(x-\alpha)(x-\beta)$
1.3.15|2数 $\alpha,\ \beta$ を解とする2次方程式は？（$x^2$ の係数は1）|$x^2-(\alpha+\beta)x+\alpha\beta=0$
1.3.16|2次方程式が異なる2つの正の解をもつ条件を，$D$ と $\alpha+\beta,\ \alpha\beta$ で書け。|$D>0,\ \alpha+\beta>0,\ \alpha\beta>0$
1.3.16|2次方程式が異なる2つの負の解をもつ条件を，$D$ と $\alpha+\beta,\ \alpha\beta$ で書け。|$D>0,\ \alpha+\beta<0,\ \alpha\beta>0$
1.3.16|2次方程式が符号の異なる2つの解をもつ条件を，$\alpha\beta$ で書け。|$\alpha\beta<0$
`,[
['1.3.1','$i$ の累乗と負の数の平方根',r=>{const n=r(3,30),v=r(0,2);if(v===0)return [`$i^{${n}}$`,`$${['1','i','-1','-i'][n%4]}$`];const a=r.of([2,3,5,6,7]),b=r.of([2,3,5,6]);return v===1?[R`$\sqrt{-${a}}\sqrt{-${b}}$`,`$${rt(a*b,-1)}$`]:[R`$\sqrt{-${a*4}}$`,R`$2\sqrt{${a}}\,i$`]}],
['1.3.4','複素数の積',r=>{const [a,b,k,d]=[r(-4,4),r.nz(-4,4),r(-4,4),r.nz(-4,4)];if(!a||!k)return null;return [`$(${cx(a,b)})(${cx(k,d)})$`,`$${cx(a*k-b*d,a*d+b*k)}$`]}],
['1.3.4','複素数の商',r=>{const [a,b,k,d]=[r(-4,4),r.nz(-4,4),r.nz(-3,3),r.nz(-3,3)],n=k*k+d*d,x=a*k+b*d,y=b*k-a*d;const X=fr(x,n),Y=y===0?'':x===0?frv(y,n,'i'):sfv(y,n,'i');return [R`$\dfrac{${cx(a,b)}}{${cx(k,d)}}$`,`$${x===0&&y?'':X}${Y}$`]}],
['1.3.9','虚数解の2次方程式',r=>{const a=r(1,2),b=r(-5,5),k=r(1,6),d=b*b-4*a*k;if(d>=0||gcd(gcd(a,b),k)>1)return null;const [m,n]=sq(-d),w=gcd(gcd(2*a,b),m),D=2*a/w,im=c(m/w,n===1?'i':`\\sqrt{${n}}\\,i`),t=b===0?`\\pm ${im}`:`${-b/w}\\pm ${im}`;return [`$${poly([a,b,k])}=0$`,D===1?`$x=${t}$`:R`$x=${b===0?'\\pm':''}\dfrac{${b===0?t.slice(4):t}}{${D}}$`]}],
['1.3.13','解と係数の関係',r=>{const a=r.i<5?1:r(1,3),b=r.nz(-6,6),k=r.nz(-6,6),v=r(0,3);const u=-b,w=k;const q=`$${poly([a,b,k])}=0$ の解を $\\alpha,\\ \\beta$ とするとき `;return v===0?[q+R`$\alpha^2+\beta^2$`,`$${fr(b*b-2*a*k,a*a)}$`]:v===1?[q+R`$\dfrac1\alpha+\dfrac1\beta$`,`$${fr(-b,k)}$`]:v===2?[q+R`$(\alpha-\beta)^2$`,`$${fr(b*b-4*a*k,a*a)}$`]:[q+R`$\alpha^3+\beta^3$`,`$${fr(-(b**3)+3*a*b*k,a**3)}$`]}],
['1.3.15','2数を解とする2次方程式',r=>{const m=r(-4,4),n=r.of([2,3,5]),e=r(0,1);return e?[R`$${m}\pm\sqrt{${n}}$ を解とする2次方程式`,`$${poly([1,-2*m,m*m-n])}=0$`]:[R`$${m}\pm\sqrt{${n}}\,i$ を解とする2次方程式`,`$${poly([1,-2*m,m*m+n])}=0$`]}]
]);

A('数学Ⅱ',1,4,R`
1.4.1|多項式 $P(x)$ を $x-a$ で割った余りは？|$P(a)$
1.4.2|多項式 $P(x)$ を $ax+b$ で割った余りは？|$P\left(-\dfrac ba\right)$
1.4.3|$x-a$ が $P(x)$ の因数である条件は？|$P(a)=0$
1.4.4|因数定理で整数係数の多項式の因数を見つけるとき，$x$ に代入する値の候補は？|$\pm\dfrac{\text{定数項の約数}}{\text{最高次の係数の約数}}$
1.4.5|多項式を2次式で割った余りは，どうおくか。|$ax+b$
1.4.8|1の3乗根は？|$1,\ \dfrac{-1+\sqrt3i}2,\ \dfrac{-1-\sqrt3i}2$
1.4.9|1の虚数の3乗根を $\omega$ とするとき，$\omega^3$ の値は？|$1$
1.4.9|1の虚数の3乗根を $\omega$ とするとき，$\omega^2+\omega+1$ の値は？|$0$
1.4.9|1の虚数の3乗根を $\omega$ とするとき，$\omega^2$ を $\omega$ の1次式で表せ。|$-\omega-1$
1.4.9|1の虚数の3乗根 $\omega$ と共役な複素数を，$\omega$ で表せ。|$\omega^2$
1.4.11|$n$ 次方程式の解は，重解を含めて何個か。|$n$ 個
1.4.12|実数係数の方程式が虚数解 $a+bi$ をもつとき，ほかに必ずもつ解は？|$a-bi$
1.4.13|$ax^3+bx^2+cx+d=0$ の解を $\alpha,\ \beta,\ \gamma$ とするとき，$\alpha+\beta+\gamma$ を係数で表せ。|$-\dfrac ba$
1.4.13|$ax^3+bx^2+cx+d=0$ の解を $\alpha,\ \beta,\ \gamma$ とするとき，$\alpha\beta+\beta\gamma+\gamma\alpha$ を係数で表せ。|$\dfrac ca$
1.4.13|$ax^3+bx^2+cx+d=0$ の解を $\alpha,\ \beta,\ \gamma$ とするとき，$\alpha\beta\gamma$ を係数で表せ。|$-\dfrac da$
1.4.13|$\alpha^2+\beta^2+\gamma^2$ を基本対称式で表せ。|$(\alpha+\beta+\gamma)^2-2(\alpha\beta+\beta\gamma+\gamma\alpha)$
`,[
['1.4.1','剰余の定理',r=>{const q=[r(1,2),r(-4,4),r(-4,4),r(-6,6)],a=r.nz(-3,3);return [`$${poly(q)}$ を $x${s(-a)}$ で割った余り`,`$${q.reduce((x,y)=>x*a+y,0)}$`]}],
['1.4.4','因数定理で因数分解',r=>{const [a,b]=r.two(-3,3),k=r(-4,4);if(!a||!b||!k)return null;const x=[a,b,k].sort((m,n)=>m-n),t={};x.forEach(m=>t[m]=(t[m]||0)+1);return [`$${poly([1,-(a+b+k),a*b+b*k+k*a,-a*b*k])}$`,`$${Object.keys(t).map(Number).sort((m,n)=>n-m).map(m=>`(x${s(-m)})${t[m]>1?'^'+t[m]:''}`).join('')}$`]}],
['1.4.7','3次方程式',r=>{const a=r.nz(-3,3),b=r(-4,4),k=r.nz(-5,5),d=b*b-4*k;const [m,n]=sq(Math.abs(d)||1);const im=d<0?(n===1?c(m,'i'):c(m,`\\sqrt{${n}}\\,i`)):(n===1?null:c(m,`\\sqrt{${n}}`));let ans;if(d===0)ans=null;else if(im===null){const u=[(-b+m)/2,(-b-m)/2,a];if(uniq(u).length<3)return null;ans=u.sort((x,y)=>x-y).join(',\\ ')}else{const w=gcd(b,m)%2===0&&b%2===0?2:1;if(w===2){const h2=m/2;const im2=d<0?(n===1?c(h2,'i'):c(h2,`\\sqrt{${n}}\\,i`)):c(h2,`\\sqrt{${n}}`);ans=`${a},\\ ${b===0?'':-b/2}\\pm ${im2}`}else ans=`${a},\\ \\dfrac{${b===0?'':-b}\\pm ${im}}2`}if(!ans)return null;return [`$${poly([1,b-a,k-a*b,-a*k])}=0$`,`$x=${ans}$`]}],
['1.4.5','2次式で割った余り',r=>{const [a,b]=r.two(-3,3),m=r.nz(-4,4),n=r(-5,5);return [`$P(x)$ を $x${s(-a)||''}$ で割った余りが $${m*a+n}$，$x${s(-b)||''}$ で割った余りが $${m*b+n}$。$P(x)$ を $${a?`(x${s(-a)})`:'x'}${b?`(x${s(-b)})`:'x'}$ で割った余り`,`$${lin(m,n)}$`]}],
['1.4.9','$\\omega$ の計算',r=>{const n=r(4,40),v=r(0,1);return v?[R`$\omega^{${n}}$`,`$${['1',R`\omega`,R`\omega^2`][n%3]}$`]:[R`$\omega^{${2*n}}+\omega^{${n}}+1$`,n%3?'$0$':'$3$']}],
['1.4.13','3次方程式の解と係数',r=>{const [a,b,d]=[r.nz(-5,5),r.nz(-5,5),r.nz(-5,5)],v=r(0,2),q=`$${poly([1,a,b,d])}=0$ の解 $\\alpha,\\ \\beta,\\ \\gamma$ について `;return [q+[R`$\alpha^2+\beta^2+\gamma^2$`,R`$(1-\alpha)(1-\beta)(1-\gamma)$`,R`$\dfrac1\alpha+\dfrac1\beta+\dfrac1\gamma$`][v],`$${[a*a-2*b,1+a+b+d,fr(-b,d)][v]}$`]}],
['1.4.12','虚数解から係数',r=>{const a=r(-3,3),b=r(1,3),k=r.nz(-3,3);return [`$${cx(a,b)}$ と $${k}$ を解にもつ実数係数の3次方程式（$x^3$ の係数は1）`,`$${poly([1,-2*a-k,a*a+b*b+2*a*k,-k*(a*a+b*b)])}=0$`]}]
]);

const ln=(a,b,k)=>{const g=gcd(gcd(a,b),k)||1;let S=(a<0||(a===0&&b<0))?-1:1;a=a/g*S;b=b/g*S;k=k/g*S;return `${a?c(a,'x'):''}${b?(a?p(b,'y'):c(b,'y')):''}${s(k)}=0`};
A('数学Ⅱ',2,1,R`
2.1.4|2点 $(x_1,\ y_1),\ (x_2,\ y_2)$ の距離は？|$\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$
2.1.5|2点 $\mathrm A(x_1,\ y_1),\ \mathrm B(x_2,\ y_2)$ を結ぶ線分を $m:n$ に内分する点の座標は？|$\left(\dfrac{nx_1+mx_2}{m+n},\ \dfrac{ny_1+my_2}{m+n}\right)$
2.1.5|2点 $\mathrm A(x_1,\ y_1),\ \mathrm B(x_2,\ y_2)$ を結ぶ線分を $m:n$ に外分する点の座標は？|$\left(\dfrac{-nx_1+mx_2}{m-n},\ \dfrac{-ny_1+my_2}{m-n}\right)$
2.1.5|2点 $\mathrm A(x_1,\ y_1),\ \mathrm B(x_2,\ y_2)$ を結ぶ線分の中点の座標は？|$\left(\dfrac{x_1+x_2}2,\ \dfrac{y_1+y_2}2\right)$
2.1.6|3点 $(x_1,\ y_1),\ (x_2,\ y_2),\ (x_3,\ y_3)$ を頂点とする三角形の重心の座標は？|$\left(\dfrac{x_1+x_2+x_3}3,\ \dfrac{y_1+y_2+y_3}3\right)$
2.1.9|点 $(x_1,\ y_1)$ を通り傾き $m$ の直線は？|$y-y_1=m(x-x_1)$
2.1.10|2点 $(x_1,\ y_1),\ (x_2,\ y_2)$ を通る直線は？（$x_1\neq x_2$）|$y-y_1=\dfrac{y_2-y_1}{x_2-x_1}(x-x_1)$
2.1.11|$x$ 切片 $a$，$y$ 切片 $b$ の直線は？|$\dfrac xa+\dfrac yb=1$
2.1.12|$y=m_1x+n_1$ と $y=m_2x+n_2$ が平行である条件は？|$m_1=m_2$
2.1.12|$y=m_1x+n_1$ と $y=m_2x+n_2$ が垂直である条件は？|$m_1m_2=-1$
2.1.13|$a_1x+b_1y+c_1=0$ と $a_2x+b_2y+c_2=0$ が平行である条件は？|$a_1b_2-a_2b_1=0$
2.1.13|$a_1x+b_1y+c_1=0$ と $a_2x+b_2y+c_2=0$ が垂直である条件は？|$a_1a_2+b_1b_2=0$
2.1.14|直線 $\ell$ に関して点 $\mathrm P$ と対称な点 $\mathrm Q$ を求めるとき，使う2つの条件を答えよ。|$\mathrm{PQ}\perp\ell$，$\mathrm{PQ}$ の中点が $\ell$ 上にある
2.1.16|点 $(x_1,\ y_1)$ と直線 $ax+by+c=0$ の距離は？|$\dfrac{\abs{ax_1+by_1+c}}{\sqrt{a^2+b^2}}$
2.1.16|原点と直線 $ax+by+c=0$ の距離は？|$\dfrac{\abs{c}}{\sqrt{a^2+b^2}}$
2.1.8|$x$ 軸に垂直で，点 $(a,\ b)$ を通る直線は？|$x=a$
`,[
['2.1.4','2点間の距離と中点',r=>{const [a,b,k,d]=[r(-6,6),r(-6,6),r(-6,6),r(-6,6)];if(a===k&&b===d)return null;return [`2点 $${vec(a,b)},\\ ${vec(k,d)}$ の距離と中点`,`距離 $${rt((a-k)**2+(b-d)**2)}$，中点 $\\left(${fr(a+k,2)},\\ ${fr(b+d,2)}\\right)$`]}],
['2.1.5','内分点・外分点',r=>{const [m,n]=r.two(1,4);if(gcd(m,n)>1)return null;const [a,b,k,d]=[r(-6,6),r(-6,6),r(-6,6),r(-6,6)],e=r(0,1);if(a===k&&b===d)return null;return e?[`2点 $\\mathrm A${vec(a,b)},\\ \\mathrm B${vec(k,d)}$ を結ぶ線分を $${m}:${n}$ に内分する点`,`$\\left(${fr(n*a+m*k,m+n)},\\ ${fr(n*b+m*d,m+n)}\\right)$`]:[`2点 $\\mathrm A${vec(a,b)},\\ \\mathrm B${vec(k,d)}$ を結ぶ線分を $${m}:${n}$ に外分する点`,`$\\left(${fr(-n*a+m*k,m-n)},\\ ${fr(-n*b+m*d,m-n)}\\right)$`]}],
['2.1.10','直線の方程式',r=>{const a=r(-5,5),b=r(-5,5),m=r.nz(-4,4);if(r(0,1))return [`点 $${vec(a,b)}$ を通り，傾き $${m}$ の直線`,`$y=${lin(m,b-m*a)}$`];const d=r.nz(-4,4);return [`2点 $${vec(a,b)},\\ ${vec(a+d,b+m*d)}$ を通る直線`,`$y=${lin(m,b-m*a)}$`]}],
['2.1.12','平行・垂直な直線',r=>{const [a,b]=[r.nz(-4,4),r.nz(-4,4)],k=r(-6,6),x=r(-4,4),y=r(-4,4);if(gcd(a,b)>1)return null;return r(0,1)?[`点 $${vec(x,y)}$ を通り，直線 $${ln(a,b,k)}$ に平行な直線`,`$${ln(a,b,-a*x-b*y)}$`]:[`点 $${vec(x,y)}$ を通り，直線 $${ln(a,b,k)}$ に垂直な直線`,`$${ln(b,-a,-b*x+a*y)}$`]}],
['2.1.16','点と直線の距離',r=>{const [a,b]=r.of([[3,4],[4,-3],[1,1],[1,-2],[2,1],[1,3],[5,12],[2,-3]]),k=r(-9,9),x=r(-4,4),y=r(-4,4),v=Math.abs(a*x+b*y+k);if(!v)return null;return [`点 $${vec(x,y)}$ と直線 $${ln(a,b,k)}$ の距離`,`$${rtf(v,a*a+b*b,a*a+b*b)}$`]}],
['2.1.14','直線に関して対称な点',r=>{const v=r(0,1),x=r(-5,5),y=r(-5,5),k=r(-4,4);if(v?y===x+k:y===-x+k)return null;return v?[`直線 $y=x${s(k)}$ に関して点 $${vec(x,y)}$ と対称な点`,`$${vec(y-k,x+k)}$`]:[`直線 $y=-x${s(k)}$ に関して点 $${vec(x,y)}$ と対称な点`,`$${vec(k-y,k-x)}$`]}]
]);

const ce=(a,b,q)=>`${a?`(x${s(-a)})^2`:'x^2'}+${b?`(y${s(-b)})^2`:'y^2'}=${q}`;
A('数学Ⅱ',2,2,R`
2.2.1|中心 $(a,\ b)$，半径 $r$ の円の方程式は？|$(x-a)^2+(y-b)^2=r^2$
2.2.1|原点を中心とする半径 $r$ の円の方程式は？|$x^2+y^2=r^2$
2.2.2|$x^2+y^2+lx+my+n=0$ が円を表す条件は？|$l^2+m^2-4n>0$
2.2.3|3点を通る円は，どうおくか。|$x^2+y^2+lx+my+n=0$
2.2.6|円（半径 $r$）と直線（中心からの距離 $d$）が2点で交わる条件は？|$d<r$
2.2.6|円（半径 $r$）と直線（中心からの距離 $d$）が接する条件は？|$d=r$
2.2.6|円（半径 $r$）と直線（中心からの距離 $d$）が共有点をもたない条件は？|$d>r$
2.2.7|半径 $r$ の円が，中心からの距離 $d$ の直線から切り取る弦の長さは？|$2\sqrt{r^2-d^2}$
2.2.8|円 $x^2+y^2=r^2$ 上の点 $(x_1,\ y_1)$ における接線は？|$x_1x+y_1y=r^2$
2.2.8|円 $(x-a)^2+(y-b)^2=r^2$ 上の点 $(x_1,\ y_1)$ における接線は？|$(x_1-a)(x-a)+(y_1-b)(y-b)=r^2$
2.2.9|円外の点から引いた接線を求める方法は？|接点を $(x_1,\ y_1)$ とおく，または（中心と直線の距離）$=$（半径）を使う
2.2.10|半径 $r,\ r'$，中心の距離 $d$ の2円が外接する条件は？|$d=r+r'$
2.2.10|半径 $r,\ r'$，中心の距離 $d$ の2円が内接する条件は？|$d=\abs{r-r'}$
2.2.10|半径 $r,\ r'$，中心の距離 $d$ の2円が2点で交わる条件は？|$\abs{r-r'}<d<r+r'$
2.2.12|2円 $f=0,\ g=0$ の交点を通る図形の方程式は？|$kf+g=0$（$k$ は定数。$f=0$ 自身は表せない）
2.2.12|$x^2+y^2$ の係数がともに1の2円 $f=0,\ g=0$ の，2つの交点を通る直線の方程式は？|$f-g=0$
`,[
['2.2.1','円の方程式を書く',r=>{const a=r(-5,5),b=r(-5,5),q=r(1,6),v=r(0,2);return v===0?[`中心 $${vec(a,b)}$，半径 $${q}$ の円`,`$${ce(a,b,q*q)}$`]:v===1?(b===0?null:[`中心 $${vec(a,b)}$ で $x$ 軸に接する円`,`$${ce(a,b,b*b)}$`]):(()=>{const u=r.nz(-3,3),w=r(-3,3);return [`2点 $${vec(a-u,b-w)},\\ ${vec(a+u,b+w)}$ を直径の両端とする円`,`$${ce(a,b,u*u+w*w)}$`]})()}],
['2.2.2','中心と半径を読む',r=>{const a=r(-5,5),b=r(-5,5),q=r(1,30);if(!a&&!b)return null;const n=a*a+b*b-q;return [`$x^2+y^2${p(-2*a,'x')}${p(-2*b,'y')}${s(n)}=0$`,`中心 $${vec(a,b)}$，半径 $${rt(q)}$`]}],
['2.2.8','円上の点における接線',r=>{const [x,y]=r.of([[3,4],[4,-3],[-3,4],[1,2],[2,-1],[1,1],[-1,3],[2,3],[-2,-1],[3,1],[5,12],[-4,-3],[1,-3]]);return [`円 $x^2+y^2=${x*x+y*y}$ 上の点 $${vec(x,y)}$ における接線`,`$${c(x,'x')}${p(y,'y')}=${x*x+y*y}$`]}],
['2.2.6','円と直線の位置関係',r=>{const [a,b]=r.of([[3,4],[4,3],[1,1],[1,2],[2,1]]),k=r(1,15),q=r(1,9),d=k*k-q*(a*a+b*b);return [`円 $x^2+y^2=${q}$ と直線 $${c(a,'x')}${p(b,'y')}=${k}$ の共有点の個数`,`$d=${rtf(k,a*a+b*b,a*a+b*b)}$，$r=${rt(q)}$ なので${d<0?'2個':d===0?'1個':'0個'}`]}],
['2.2.7','弦の長さ',r=>{const [a,b]=r.of([[3,4],[1,1],[1,2],[1,-1],[1,3]]),n=a*a+b*b,t=r(1,2),q=t*t*(n===25?1:n)+r(1,12),k=t*(n===25?5:n),d2=n===25?t*t:t*t*n;return [`円 $x^2+y^2=${q}$ が直線 $${c(a,'x')}${p(b,'y')}=${k}$ から切り取る線分の長さ`,`$${rt(q-d2,2)}$`]}],
['2.2.9','傾きの決まった接線',r=>{const m=r.nz(-3,3),n=m*m+1,k=r(1,3);const e=r(0,1);const q=e?k*k*n:k*k;const v=e?`${k*n}`:rt(n,k);return [`円 $x^2+y^2=${q}$ に接する傾き $${m}$ の直線`,`$y=${c(m,'x')}\\pm${v}$`]}]
]);

A('数学Ⅱ',2,3,R`
2.3.1|軌跡とは？|与えられた条件を満たす点の全体がつくる図形
2.3.2|軌跡を求める手順は？|点を $(x,\ y)$ とおく → 条件を式にして整理 → 逆に，その図形上の点が条件を満たすことを確かめる
2.3.3|2点からの距離の比が $m:n$（$m\neq n$）の点の軌跡は？|線分を $m:n$ に内分する点と外分する点を直径の両端とする円（アポロニウスの円）
2.3.3|2点からの距離の比が $1:1$ の点の軌跡は？|線分の垂直二等分線
2.3.4|動点 $\mathrm Q$ に連動する点 $\mathrm P$ の軌跡の求め方は？|$\mathrm Q(s,\ t),\ \mathrm P(x,\ y)$ とおき，$s,\ t$ を $x,\ y$ で表して $\mathrm Q$ の条件に代入する
2.3.6|$y>f(x)$ の表す領域は？|$y=f(x)$ のグラフの上側（境界を含まない）
2.3.6|$y\leqq f(x)$ の表す領域は？|$y=f(x)$ のグラフの下側（境界を含む）
2.3.6|$x>a$ の表す領域は？|直線 $x=a$ の右側
2.3.7|$(x-a)^2+(y-b)^2<r^2$ の表す領域は？|円の内部（境界を含まない）
2.3.7|$(x-a)^2+(y-b)^2>r^2$ の表す領域は？|円の外部（境界を含まない）
2.3.9|不等式 $AB>0$ の表す領域は，どんな連立不等式に分けて考えるか。|「$A>0$ かつ $B>0$」と「$A<0$ かつ $B<0$」を合わせた部分
2.3.9|不等式 $AB<0$ の表す領域は，どんな連立不等式に分けて考えるか。|「$A>0$ かつ $B<0$」と「$A<0$ かつ $B>0$」を合わせた部分
2.3.10|領域における $ax+by$ の最大・最小は，どう求めるか。|$ax+by=k$ とおき，この直線が領域と共有点をもつ $k$ の範囲を調べる
2.3.11|$p\Rightarrow q$ を領域で証明するには？|$p$ の表す領域が，$q$ の表す領域に含まれることを示す
`,[
['2.3.3','アポロニウスの円',r=>{const m=r(2,3),a=r(-3,3),d=m*m-1,k=r.of(m===2?[1,2]:[1])*(m===2?3:8);const b=a+k;const cX=(m*m*b-a)/d,R0=m*k/d;return [`2点 $\\mathrm A${vec(a,0)},\\ \\mathrm B${vec(b,0)}$ からの距離の比が $${m}:1$ である点の軌跡`,`中心 $${vec(cX,0)}$，半径 $${R0}$ の円`]}],
['2.3.4','中点の軌跡',r=>{const a=2*r.nz(-4,4),b=2*r(-3,3),q=2*r(1,4);return [`点 $\\mathrm A${vec(a,b)}$ と，円 $x^2+y^2=${q*q}$ 上を動く点 $\\mathrm Q$ を結ぶ線分の中点の軌跡`,`円 $${ce(a/2,b/2,q*q/4)}$`]}],
['2.3.2','等距離の点の軌跡',r=>{const [a,b,k,d]=[r(-4,4),r(-4,4),r(-4,4),r(-4,4)];if(a===k&&b===d)return null;const A2=2*(k-a),B2=2*(d-b),K=a*a+b*b-k*k-d*d;return [`2点 $${vec(a,b)},\\ ${vec(k,d)}$ から等距離にある点の軌跡`,`直線 $${ln(A2,B2,K)}$`]}],
['2.3.10','領域での最大',r=>{const a=r(1,3),b=r(1,3),X=r(2,5),Y=r(2,5),m=r(1,2),V=[[0,0],[X,0],[0,Y]];/* x/X+y/Y<=1 */const f=([x,y])=>a*x+b*y,M=Math.max(...V.map(f)),W=V.filter(v=>f(v)===M);if(W.length>1)return null;return [R`$x\geqq0,\ y\geqq0,\ ${c(Y/gcd(X,Y),'x')}${p(X/gcd(X,Y),'y')}\leqq${X*Y/gcd(X,Y)}$ のとき $${c(a,'x')}${p(b,'y')}$ の最大値`,`$(x,\\ y)=${vec(...W[0])}$ で最大値 $${M}$`]}]
]);

const RAD=[[0,1],[1,6],[1,4],[1,3],[1,2],[2,3],[3,4],[5,6],[1,1],[7,6],[5,4],[4,3],[3,2],[5,3],[7,4],[11,6]];
const rad=d=>pi(...(()=>{const g=gcd(d,180);return [d/g,180/g]})());
const VAL=['sin','cos','tan'].flatMap(f=>[120,135,150,210,225,240,300,315,330].map(d=>`3.1.5|$${BS}${f}${rad(d)}$ の値は？|$${trig(f,d)}$`)).join('\n');
const DEG=[30,45,60,90,120,135,150,180,210,225,240,270,300,315,330,360].map(d=>`3.1.2|$${d}^${BS}circ$ を弧度法で表せ。|$${rad(d)}$`).join('\n');
A('数学Ⅱ',3,1,DEG+'\n'+VAL+R`
3.1.2|1ラジアンとは？|弧の長さが半径と等しい扇形の中心角の大きさ
3.1.3|半径 $r$，中心角 $\theta$（ラジアン）の扇形の弧の長さは？|$l=r\theta$
3.1.3|半径 $r$，中心角 $\theta$（ラジアン）の扇形の面積は？|$S=\dfrac12r^2\theta=\dfrac12lr$
3.1.7|$\sin^2\theta+\cos^2\theta$ の値は？|$1$
3.1.7|$1+\tan^2\theta$ を $\cos\theta$ で表せ。|$\dfrac1{\cos^2\theta}$
3.1.6|$\sin\theta$ の符号を，$\theta$ が第1象限，第2象限，第3象限，第4象限の角の順に答えよ。|$+,\ +,\ -,\ -$
3.1.6|$\cos\theta$ の符号を，$\theta$ が第1象限，第2象限，第3象限，第4象限の角の順に答えよ。|$+,\ -,\ -,\ +$
3.1.6|$\tan\theta$ の符号を，$\theta$ が第1象限，第2象限，第3象限，第4象限の角の順に答えよ。|$+,\ -,\ +,\ -$
3.1.10|$\sin(-\theta)$ を $\theta$ の三角比で表せ。|$-\sin\theta$
3.1.10|$\cos(-\theta)$ を $\theta$ の三角比で表せ。|$\cos\theta$
3.1.10|$\tan(-\theta)$ を $\theta$ の三角比で表せ。|$-\tan\theta$
3.1.10|$\sin(\pi-\theta)$ を $\theta$ の三角比で表せ。|$\sin\theta$
3.1.10|$\cos(\pi-\theta)$ を $\theta$ の三角比で表せ。|$-\cos\theta$
3.1.10|$\tan(\pi-\theta)$ を $\theta$ の三角比で表せ。|$-\tan\theta$
3.1.10|$\sin(\pi+\theta)$ を $\theta$ の三角比で表せ。|$-\sin\theta$
3.1.10|$\cos(\pi+\theta)$ を $\theta$ の三角比で表せ。|$-\cos\theta$
3.1.10|$\tan(\pi+\theta)$ を $\theta$ の三角比で表せ。|$\tan\theta$
3.1.11|$\sin\left(\dfrac\pi2-\theta\right)$ を $\theta$ の三角比で表せ。|$\cos\theta$
3.1.11|$\cos\left(\dfrac\pi2-\theta\right)$ を $\theta$ の三角比で表せ。|$\sin\theta$
3.1.11|$\sin\left(\dfrac\pi2+\theta\right)$ を $\theta$ の三角比で表せ。|$\cos\theta$
3.1.11|$\cos\left(\dfrac\pi2+\theta\right)$ を $\theta$ の三角比で表せ。|$-\sin\theta$
3.1.11|$\tan\left(\dfrac\pi2+\theta\right)$ を $\theta$ の三角比で表せ。|$-\dfrac1{\tan\theta}$
3.1.13|$y=\sin\theta,\ y=\cos\theta,\ y=\tan\theta$ の周期は？|順に $2\pi,\ 2\pi,\ \pi$
3.1.15|$y=\sin k\theta$（$k>0$）の周期は？|$\dfrac{2\pi}k$
3.1.15|$y=\tan k\theta$（$k>0$）の周期は？|$\dfrac\pi k$
3.1.13|$\sin,\ \cos,\ \tan$ は，それぞれ奇関数か偶関数か。|$\sin$ と $\tan$ は奇関数，$\cos$ は偶関数
3.1.14|$y=\tan\theta$ の漸近線は？|$\theta=\dfrac\pi2+n\pi$（$n$ は整数）
3.1.16|$y=\sin(2\theta-\alpha)$ は $y=\sin2\theta$ を $\theta$ 軸方向にどれだけ平行移動したものか。|$\dfrac\alpha2$
3.1.8|$\sin\theta+\cos\theta=t$ のとき，$\sin\theta\cos\theta$ を $t$ で表せ。|$\dfrac{t^2-1}2$
`,[
['3.1.5','三角関数の値（はやく）',r=>{const f=r.of(['sin','cos','tan']),d=r.of([-150,-135,-120,-90,-60,-45,-30,0,30,45,60,90,120,135,150,180,210,225,240,270,300,315,330,390,405,420]),v=trig(f,d);return [`$${BS}${f}${d<0?`\\left(${rad(d)}\\right)`:rad(d)}$`,v===null?'定義されない':`$${v}$`]}],
['3.1.2','度と弧度の変換',r=>{const d=15*r(1,30),g=gcd(d,180);return r(0,1)?[`$${d}^\\circ$ を弧度法で`,`$${rad(d)}$`]:[`$${rad(d)}$ を度数法で`,`$${d}^\\circ$`]}],
['3.1.3','扇形の弧と面積',r=>{const q=r(2,9),d=r.of([30,45,60,90,120,135,150,210,240]),g=gcd(d,180),a=d/g,b=180/g;return [`半径 $${q}$，中心角 $${rad(d)}$ の扇形の弧の長さと面積`,`$l=${pi(q*a,b)},\\ S=${pi(q*q*a,2*b)}$`]}],
['3.1.7','1つから残りを求める',r=>{const [x,y,z]=r.of([[3,4,5],[4,3,5],[5,12,13],[12,5,13],[8,15,17]]),k=r(1,4),S=k<3?x:-x,K=k===1||k===4?y:-y;return r(0,1)?[R`$\theta$ が第${k}象限の角で $\sin\theta=${fr(S,z)}$`,R`$\cos\theta=${fr(K,z)},\ \tan\theta=${fr(S*Math.sign(K),Math.abs(K))}$`]:[R`$\theta$ が第${k}象限の角で $\cos\theta=${fr(K,z)}$`,R`$\sin\theta=${fr(S,z)},\ \tan\theta=${fr(S*Math.sign(K),Math.abs(K))}$`]}],
['3.1.17','三角方程式（$0\\leqq\\theta<2\\pi$）',r=>{const f=r.of(['sin','cos','tan']),d=r.of([30,45,60,120,135,150,210,225,240,300,315,330]),v=trig(f,d),A2=[];for(let x=0;x<360;x+=15){if(x%30===0||x%45===0)if(trig(f,x)===v)A2.push(x)}return [`$${BS}${f}\\theta=${v}$`,`$\\theta=${A2.map(rad).join(',\\ ')}$`]}],
['3.1.17','三角不等式（$0\\leqq\\theta<2\\pi$）',r=>{const f=r.of(['sin','cos']),d=r.of([30,45,60]),n=r(0,1),g=r(0,1),v=(n?'-':'')+trig(f,d);let a=d,b;const J=x=>rad(x);if(f==='sin'){const u=n?180+d:d,w=n?360-d:180-d;/* u<w: sin=v */const mid=n?'<':'>';if((g===1)===(n===0))return [`$\\sin\\theta${n?'<':'>'}${v}$`,`$${J(u)}<\\theta<${J(w)}$`];return [`$\\sin\\theta${n?R`\geqq`:R`\leqq`}${v}$`,R`$0\leqq\theta\leqq${J(u)},\ ${J(w)}\leqq\theta<2\pi$`]}const u=n?180-d:d,w=360-u;return g?[`$\\cos\\theta<${v}$`,`$${J(u)}<\\theta<${J(w)}$`]:[R`$\cos\theta\geqq${v}$`,R`$0\leqq\theta\leqq${J(u)},\ ${J(w)}\leqq\theta<2\pi$`]}],
['3.1.15','周期と値域',r=>{const a=r(1,4),k=r.of([[1,2],[2,1],[3,1],[1,3],[4,1],[3,2]]),b=r(-3,3),f=r.of(['sin','cos']);const K=k[1]===1?`${k[0]}\\theta`:k[0]===1?`\\dfrac\\theta${k[1]}`:`\\dfrac{${k[0]}}{${k[1]}}\\theta`;return [`$y=${c(a,`${BS}${f}`)}${K}${s(b)}$ の周期と値域`,R`周期 $${pi(2*k[1],k[0])}$，値域 $${b-a}\leqq y\leqq${b+a}$`]}]
]);

A('数学Ⅱ',3,2,R`
3.2.1|$\sin(\alpha+\beta)$ を $\alpha$ と $\beta$ の三角比で表せ。|$\sin\alpha\cos\beta+\cos\alpha\sin\beta$
3.2.1|$\sin\alpha\cos\beta+\cos\alpha\sin\beta$ を1つの三角関数で表せ。|$\sin(\alpha+\beta)$
3.2.1|$\sin(\alpha-\beta)$ を $\alpha$ と $\beta$ の三角比で表せ。|$\sin\alpha\cos\beta-\cos\alpha\sin\beta$
3.2.1|$\sin\alpha\cos\beta-\cos\alpha\sin\beta$ を1つの三角関数で表せ。|$\sin(\alpha-\beta)$
3.2.1|$\cos(\alpha+\beta)$ を $\alpha$ と $\beta$ の三角比で表せ。|$\cos\alpha\cos\beta-\sin\alpha\sin\beta$
3.2.1|$\cos\alpha\cos\beta-\sin\alpha\sin\beta$ を1つの三角関数で表せ。|$\cos(\alpha+\beta)$
3.2.1|$\cos(\alpha-\beta)$ を $\alpha$ と $\beta$ の三角比で表せ。|$\cos\alpha\cos\beta+\sin\alpha\sin\beta$
3.2.1|$\cos\alpha\cos\beta+\sin\alpha\sin\beta$ を1つの三角関数で表せ。|$\cos(\alpha-\beta)$
3.2.2|$\tan(\alpha+\beta)$ を $\tan\alpha$ と $\tan\beta$ で表せ。|$\dfrac{\tan\alpha+\tan\beta}{1-\tan\alpha\tan\beta}$
3.2.2|$\dfrac{\tan\alpha+\tan\beta}{1-\tan\alpha\tan\beta}$ を1つの $\tan$ で表せ。|$\tan(\alpha+\beta)$
3.2.2|$\tan(\alpha-\beta)$ を $\tan\alpha$ と $\tan\beta$ で表せ。|$\dfrac{\tan\alpha-\tan\beta}{1+\tan\alpha\tan\beta}$
3.2.2|$\dfrac{\tan\alpha-\tan\beta}{1+\tan\alpha\tan\beta}$ を1つの $\tan$ で表せ。|$\tan(\alpha-\beta)$
3.2.5|$\sin2\alpha$ を $\alpha$ の三角比で表せ。|$2\sin\alpha\cos\alpha$
3.2.5|$2\sin\alpha\cos\alpha$ を $2\alpha$ の三角比で表せ。|$\sin2\alpha$
3.2.5|$\cos2\alpha$ を $\cos\alpha$ と $\sin\alpha$ で表せ。|$\cos^2\alpha-\sin^2\alpha$
3.2.5|$\cos2\alpha$ を $\cos\alpha$ だけで表せ。|$2\cos^2\alpha-1$
3.2.5|$\cos2\alpha$ を $\sin\alpha$ だけで表せ。|$1-2\sin^2\alpha$
3.2.5|$\tan2\alpha$ を $\alpha$ の三角比で表せ。|$\dfrac{2\tan\alpha}{1-\tan^2\alpha}$
3.2.5|$\dfrac{2\tan\alpha}{1-\tan^2\alpha}$ を $2\alpha$ の三角比で表せ。|$\tan2\alpha$
3.2.6|$\sin3\alpha$ を $\sin\alpha$ だけで表せ。|$3\sin\alpha-4\sin^3\alpha$
3.2.6|$3\sin\alpha-4\sin^3\alpha$ を $3\alpha$ の三角比で表せ。|$\sin3\alpha$
3.2.6|$\cos3\alpha$ を $\cos\alpha$ だけで表せ。|$4\cos^3\alpha-3\cos\alpha$
3.2.6|$4\cos^3\alpha-3\cos\alpha$ を $3\alpha$ の三角比で表せ。|$\cos3\alpha$
3.2.7|$\sin^2\dfrac\alpha2$ を $\cos\alpha$ で表せ。|$\dfrac{1-\cos\alpha}2$
3.2.7|$\dfrac{1-\cos\alpha}2$ を $\dfrac\alpha2$ の三角比で表せ。|$\sin^2\dfrac\alpha2$
3.2.7|$\cos^2\dfrac\alpha2$ を $\cos\alpha$ で表せ。|$\dfrac{1+\cos\alpha}2$
3.2.7|$\dfrac{1+\cos\alpha}2$ を $\dfrac\alpha2$ の三角比で表せ。|$\cos^2\dfrac\alpha2$
3.2.7|$\tan^2\dfrac\alpha2$ を $\cos\alpha$ で表せ。|$\dfrac{1-\cos\alpha}{1+\cos\alpha}$
3.2.7|$\dfrac{1-\cos\alpha}{1+\cos\alpha}$ を $\dfrac\alpha2$ の三角比で表せ。|$\tan^2\dfrac\alpha2$
3.2.12|$\sin^2\theta,\ \cos^2\theta,\ \sin\theta\cos\theta$ を，それぞれ $2\theta$ の三角比で表せ。|順に $\dfrac{1-\cos2\theta}2,\ \dfrac{1+\cos2\theta}2,\ \dfrac{\sin2\theta}2$
3.2.9|$a\sin\theta+b\cos\theta$ を，$r\sin(\theta+\alpha)$ の形に合成せよ。|$\sqrt{a^2+b^2}\sin(\theta+\alpha)$。$\cos\alpha=\dfrac a{\sqrt{a^2+b^2}},\ \sin\alpha=\dfrac b{\sqrt{a^2+b^2}}$
3.2.9|$a\sin\theta+b\cos\theta$ の最大値と最小値は？（$\theta$ は実数全体）|$\sqrt{a^2+b^2}$ と $-\sqrt{a^2+b^2}$
3.2.11|$t=\sin\theta+\cos\theta$ のとりうる範囲は？（$\theta$ は実数全体）|$-\sqrt2\leqq t\leqq\sqrt2$
3.2.14|$\sin\alpha\cos\beta$ を，和または差の形に直せ。|$\dfrac12\{\sin(\alpha+\beta)+\sin(\alpha-\beta)\}$
3.2.14|$\dfrac12\{\sin(\alpha+\beta)+\sin(\alpha-\beta)\}$ を積の形に直せ。|$\sin\alpha\cos\beta$
3.2.14|$\cos\alpha\sin\beta$ を，和または差の形に直せ。|$\dfrac12\{\sin(\alpha+\beta)-\sin(\alpha-\beta)\}$
3.2.14|$\dfrac12\{\sin(\alpha+\beta)-\sin(\alpha-\beta)\}$ を積の形に直せ。|$\cos\alpha\sin\beta$
3.2.14|$\cos\alpha\cos\beta$ を，和または差の形に直せ。|$\dfrac12\{\cos(\alpha+\beta)+\cos(\alpha-\beta)\}$
3.2.14|$\dfrac12\{\cos(\alpha+\beta)+\cos(\alpha-\beta)\}$ を積の形に直せ。|$\cos\alpha\cos\beta$
3.2.14|$\sin\alpha\sin\beta$ を，和または差の形に直せ。|$-\dfrac12\{\cos(\alpha+\beta)-\cos(\alpha-\beta)\}$
3.2.14|$-\dfrac12\{\cos(\alpha+\beta)-\cos(\alpha-\beta)\}$ を積の形に直せ。|$\sin\alpha\sin\beta$
3.2.15|$\sin A+\sin B$ を積の形に直せ。|$2\sin\dfrac{A+B}2\cos\dfrac{A-B}2$
3.2.15|$2\sin\dfrac{A+B}2\cos\dfrac{A-B}2$ を，和または差の形に直せ。|$\sin A+\sin B$
3.2.15|$\sin A-\sin B$ を積の形に直せ。|$2\cos\dfrac{A+B}2\sin\dfrac{A-B}2$
3.2.15|$2\cos\dfrac{A+B}2\sin\dfrac{A-B}2$ を，和または差の形に直せ。|$\sin A-\sin B$
3.2.15|$\cos A+\cos B$ を積の形に直せ。|$2\cos\dfrac{A+B}2\cos\dfrac{A-B}2$
3.2.15|$2\cos\dfrac{A+B}2\cos\dfrac{A-B}2$ を，和または差の形に直せ。|$\cos A+\cos B$
3.2.15|$\cos A-\cos B$ を積の形に直せ。|$-2\sin\dfrac{A+B}2\sin\dfrac{A-B}2$
3.2.15|$-2\sin\dfrac{A+B}2\sin\dfrac{A-B}2$ を，和または差の形に直せ。|$\cos A-\cos B$
3.2.3|傾き $m_1,\ m_2$ の2直線のなす鋭角 $\theta$ の $\tan\theta$ は？|$\left\lvert\dfrac{m_1-m_2}{1+m_1m_2}\right\rvert$
3.2.4|点 $(x,\ y)$ を原点のまわりに $\theta$ 回転した点は？|$(x\cos\theta-y\sin\theta,\ x\sin\theta+y\cos\theta)$
`,[
['3.2.1','15°・75°などの値',r=>{const d=r.of([15,75,105,165,195,255,285,345]),f=r.of(['sin','cos','tan']);const rr=((d%180)>90)?180-d%180:d%180;const B={sin:{15:['6','-'],75:['6','+']},cos:{15:['6','+'],75:['6','-']}};const sgn={sin:d>180?-1:1,cos:d>90&&d<270?-1:1};if(f==='tan'){const g=(d%180)>90?-1:1;const b=rr===15?R`2-\sqrt3`:R`2+\sqrt3`;return [R`$\tan${d}^\circ$`,g>0?`$${b}$`:rr===15?R`$-2+\sqrt3$`:R`$-2-\sqrt3$`]}const e=B[f][rr][1],g=sgn[f];return [`$${BS}${f}${d}^\\circ$`,g>0?R`$\dfrac{\sqrt6${e}\sqrt2}4$`:R`$-\dfrac{\sqrt6${e}\sqrt2}4$`]}],
['3.2.1','加法定理で値を求める',r=>{const T=[[3,4,5],[4,3,5],[5,12,13],[12,5,13]],a=r.of(T),b=r.of(T),v=r(0,2),q=R`$\alpha,\ \beta$ が鋭角で $\sin\alpha=${fr(a[0],a[2])},\ \cos\beta=${fr(b[1],b[2])}$ のとき `,z=a[2]*b[2];return v===0?[q+R`$\sin(\alpha+\beta)$`,`$${fr(a[0]*b[1]+a[1]*b[0],z)}$`]:v===1?[q+R`$\cos(\alpha+\beta)$`,`$${fr(a[1]*b[1]-a[0]*b[0],z)}$`]:[q+R`$\cos(\alpha-\beta)$`,`$${fr(a[1]*b[1]+a[0]*b[0],z)}$`]}],
['3.2.5','2倍角・半角',r=>{const [x,y,z]=r.of([[3,4,5],[4,3,5],[5,12,13],[12,5,13],[1,null,3],[2,null,3],[1,null,4],[7,24,25]]),v=y?r(0,2):1;const q=R`$\alpha$ が鋭角で $\sin\alpha=${fr(x,z)}$ のとき `;return v===0?[q+R`$\sin2\alpha$`,`$${fr(2*x*y,z*z)}$`]:v===1?[q+R`$\cos2\alpha$`,`$${fr(z*z-2*x*x,z*z)}$`]:[R`$\alpha$ が鋭角で $\cos\alpha=${fr(y,z)}$ のとき $\sin^2\dfrac\alpha2$`,`$${fr(z-y,2*z)}$`]}],
['3.2.9','三角関数の合成',r=>{const v=r.of([[1,0,'1','\\sqrt3',2,60],[0,1,'\\sqrt3','1',2,30],[1,1,'1','1',R`\sqrt2`,45]]),k=r(1,3),q=r(1,4);const m=(t)=>t==='1'?(k===1?'':''+k):(k===1?t:k+t);const al=v[5],ang=q===1?al:q===2?180-al:q===3?al-180:-al;const S=q<3?1:-1,K=q===1||q===4?1:-1;const amp=v[4]===2?2*k:(k===1?'':k)+v[4];const a=ang/gcd(ang,180),b=180/gcd(ang,180),t=pi(a,b);return [`$${K<0?'-':''}${m(v[2])}\\sin\\theta${S>0?'+':'-'}${m(v[3])}\\cos\\theta$ を合成`,`$${amp}\\sin\\left(\\theta${ang>0?'+':''}${t}\\right)$`]}],
['3.2.9','合成して最大・最小',r=>{const a=r.nz(-5,5),b=r.nz(-5,5),k=r(-3,3);return [`$y=${c(a,'\\sin\\theta')}${p(b,'\\cos\\theta')}${s(k)}$ の最大値と最小値`,(()=>{const [m,n]=sq(a*a+b*b);if(n===1)return `$${k+m}$ と $${k-m}$`;const t=rt(a*a+b*b);return k?`$${k}+${t}$ と $${k}-${t}$`:`$${t}$ と $-${t}$`})()]}],
['3.2.14','積を和に，和を積に',r=>{const [a,b]=r.two(1,7);const x=Math.max(a,b),y=Math.min(a,b),T=n=>c(n,'\\theta');const v=r(0,3);if(v<2){const g=v?'cos':'sin';return v===0?[`$\\sin${T(x)}\\cos${T(y)}$ を和の形に`,`$\\dfrac12(\\sin${T(x+y)}+\\sin${T(x-y)})$`]:[`$\\cos${T(x)}\\cos${T(y)}$ を和の形に`,`$\\dfrac12(\\cos${T(x+y)}+\\cos${T(x-y)})$`]}const A2=x+y,B2=x-y;return v===2?[`$\\sin${T(A2)}+\\sin${T(B2)}$ を積の形に`,`$2\\sin${T(x)}\\cos${T(y)}$`]:[`$\\cos${T(A2)}-\\cos${T(B2)}$ を積の形に`,`$-2\\sin${T(x)}\\sin${T(y)}$`]}],
['3.2.3','2直線のなす角の tan',r=>{const [a,b]=r.two(-4,4);if(1+a*b===0||!a||!b)return null;return [`2直線 $y=${c(a,'x')},\\ y=${c(b,'x')}$ のなす鋭角 $\\theta$ について $\\tan\\theta$`,`$${fr(Math.abs(a-b),Math.abs(1+a*b))}$`]}]
]);

A('数学Ⅱ',4,1,R`
4.1.1|$a\neq0$ のとき，$a^0$ の値は？|$1$
4.1.1|$a\neq0$ のとき，$a^{-n}$ を分数の形で表せ。（$n$ は正の整数）|$\dfrac1{a^n}$
4.1.6|$a^p\times a^q$ を指数法則で変形せよ。|$a^{p+q}$
4.1.6|$a^p\div a^q$ を指数法則で変形せよ。|$a^{p-q}$
4.1.6|$(a^p)^q$ を指数法則で変形せよ。|$a^{pq}$
4.1.6|$(ab)^p$ を指数法則で変形せよ。|$a^pb^p$
4.1.6|$\left(\dfrac ab\right)^p$ を指数法則で変形せよ。|$\dfrac{a^p}{b^p}$
4.1.5|$a^{\frac mn}$ を，根号を使って表せ。|$\sqrt[n]{a^m}$
4.1.5|$\sqrt[n]{a^m}$ を $a$ の累乗の形で表せ。|$a^{\frac mn}$
4.1.5|$a^{\frac1n}$ を，根号を使って表せ。|$\sqrt[n]a$
4.1.5|$\sqrt[n]a$ を $a$ の累乗の形で表せ。|$a^{\frac1n}$
4.1.4|$\sqrt[n]a\sqrt[n]b$ を1つの根号で表せ。|$\sqrt[n]{ab}$
4.1.4|$\sqrt[m]{\sqrt[n]a}$ を1つの根号で表せ。|$\sqrt[mn]a$
4.1.4|$(\sqrt[n]a)^m$ を1つの根号で表せ。|$\sqrt[n]{a^m}$
4.1.10|$y=a^x$ の定義域と値域は？|定義域は実数全体，値域は $y>0$
4.1.10|$y=a^x$ のグラフが必ず通る点は？|$(0,\ 1)$ と $(1,\ a)$
4.1.10|$y=a^x$ の漸近線は？|$x$ 軸
4.1.10|$a>1$ のとき，$p<q$ ならば $a^p$ と $a^q$ の大小は？|$a^p<a^q$
4.1.10|$0<a<1$ のとき，$p<q$ ならば $a^p$ と $a^q$ の大小は？|$a^p>a^q$
4.1.12|$a^x=t$ とおいたときの $t$ の範囲は？|$t>0$
4.1.8|$2^x+2^{-x}=t$ のとき，$4^x+4^{-x}$ を $t$ で表せ。|$t^2-2$
4.1.8|$2^x+2^{-x}$ の最小値は？|$2$（$x=0$ のとき）
`,[
['4.1.5','有理数の指数の値',r=>{const [b,n]=r.of([[2,2],[2,3],[2,4],[2,5],[3,2],[3,3],[3,4],[5,2],[5,3],[10,2],[7,2]]),m=r.nz(-3,3);if(b**Math.abs(m)>1300)return null;return [`$${b**n}^{${m<0?'-':''}\\frac{${Math.abs(m)}}{${n}}}$`,`$${m>0?b**m:fr(1,b**-m)}$`]}],
['4.1.7','累乗根の計算',r=>{const b=r.of([2,3,5]),n=r.of([3,4,6]),x=r(1,n-1),y=n-x+n*r(0,1);if(b**Math.max(x,y)>700)return null;return [`$\\sqrt[${n}]{${b**x}}\\times\\sqrt[${n}]{${b**y}}$`,`$${b**((x+y)/n)}$`]}],
['4.1.6','指数法則で簡単に',r=>{const f=()=>{const d=r.of([2,3,4,6]),n=r(1,5);return gcd(n,d)>1?null:[n,d]};const u=f(),v=f(),e=r.of([1,-1]);if(!u||!v)return null;const n=u[0]*v[1]+e*v[0]*u[1],d=u[1]*v[1];if(!n)return null;const F2=(n,d)=>{const g=gcd(n,d);n/=g;d/=g;return d===1?''+n:`${n<0?'-':''}\\frac{${Math.abs(n)}}{${d}}`};return [`$a^{\\frac{${u[0]}}{${u[1]}}}${e>0?'\\times':'\\div'} a^{\\frac{${v[0]}}{${v[1]}}}$`,n===d?'$a$':`$a^{${F2(n,d)}}$`]}],
['4.1.11','指数方程式・不等式',r=>{const b=r.of([2,3,5]),k=r(1,2),a=r.nz(-3,3),x=r(-3,4),n=k*x+a;if(n<-3||n>5||b**Math.abs(n)>700)return null;const rh=n>=0?''+b**n:`\\dfrac1{${b**-n}}`,v=r(0,2);return v===0?[`$${b}^{${lin(k,a)}}=${rh}$`,`$x=${x}$`]:v===1?[`$${b}^{${lin(k,a)}}>${rh}$`,`$x>${x}$`]:[`$\\left(\\dfrac1${b}\\right)^{${lin(k,a)}}>${n>=0?`\\dfrac1{${b**n}}`:b**-n}$`,`$x<${x}$`]}],
['4.1.12','$a^x=t$ とおく方程式',r=>{const b=r.of([2,3]),[x,y]=r.two(0,3),u=b**x,w=b**y;return r(0,1)?[`$${b*b}^x-${u+w}\\cdot${b}^x+${u*w}=0$`,`$x=${Math.min(x,y)},\\ ${Math.max(x,y)}$`]:(()=>{const k=r(1,6),q=k-u;return [`$${b*b}^x${q?p(q,`\\cdot ${b}^x`).replace(/^([+-])\\cdot /,'$1'):''}-${k*u}=0$`,`$x=${x}$`]})()}]
]);

const plog=(b,n)=>`\\log_{${b}}${n}`;
A('数学Ⅱ',4,2,R`
4.2.1|$a^p=M$ を対数で表せ。|$p=\log_aM$
4.2.1|$\log_aM=p$ を指数で表せ。|$a^p=M$
4.2.1|対数 $\log_aM$ の底と真数の条件は？|底 $a>0,\ a\neq1$，真数 $M>0$
4.2.2|$\log_aa$ の値は？|$1$
4.2.2|$\log_a1$ の値は？|$0$
4.2.2|$\log_a\dfrac1a$ の値は？|$-1$
4.2.1|$a^{\log_aM}$ を簡単にせよ。|$M$
4.2.3|$\log_aMN$ を $\log_aM$ と $\log_aN$ で表せ。|$\log_aM+\log_aN$
4.2.3|$\log_aM+\log_aN$ を1つの対数で表せ。|$\log_aMN$
4.2.3|$\log_a\dfrac MN$ を $\log_aM$ と $\log_aN$ で表せ。|$\log_aM-\log_aN$
4.2.3|$\log_aM-\log_aN$ を1つの対数で表せ。|$\log_a\dfrac MN$
4.2.3|$\log_aM^k$ を $\log_aM$ で表せ。|$k\log_aM$
4.2.3|$k\log_aM$ を1つの対数で表せ。|$\log_aM^k$
4.2.4|$\log_ab$ の底を $c$ に変えよ。|$\dfrac{\log_cb}{\log_ca}$
4.2.4|$\dfrac{\log_cb}{\log_ca}$ を1つの対数で表せ。|$\log_ab$
4.2.4|$\log_ab$ を，底が $b$ の対数で表せ。|$\dfrac1{\log_ba}$
4.2.4|$\log_ab\cdot\log_bc$ を1つの対数で表せ。|$\log_ac$
4.2.4|$\log_{a^n}b$ を，底が $a$ の対数で表せ。|$\dfrac1n\log_ab$
4.2.7|$y=\log_ax$ の定義域と値域は？|定義域は $x>0$，値域は実数全体
4.2.7|$y=\log_ax$ のグラフが必ず通る点は？|$(1,\ 0)$ と $(a,\ 1)$
4.2.7|$y=\log_ax$ の漸近線は？|$y$ 軸
4.2.7|$y=\log_ax$ と $y=a^x$ のグラフの関係は？|直線 $y=x$ に関して対称
4.2.7|$a>1$ のとき，$\log_ap<\log_aq$ となるための $p,\ q$ の条件は？|$0<p<q$
4.2.7|$0<a<1$ のとき，$\log_ap<\log_aq$ となるための $p,\ q$ の条件は？|$p>q>0$
4.2.8|対数の方程式・不等式で，最初に確かめることは？|真数が正（底にも文字があれば底の条件も）
4.2.12|正の数 $N$ の整数部分が $n$ 桁である条件は？|$n-1\leqq\log_{10}N<n$
4.2.12|$0<N<1$ で，小数第 $n$ 位に初めて $0$ でない数字が現れる条件は？|$-n\leqq\log_{10}N<-n+1$
4.2.13|正の数 $N$ の最高位の数字は，$\log_{10}N$ のどの部分で決まるか。|$\log_{10}N$ の小数部分
4.2.11|$\log_{10}5$ を $\log_{10}2$ で表せ。|$1-\log_{10}2$
`,[
['4.2.1','対数の値',r=>{const b=r.of([2,3,5,10]),n=r(-3,5);if(b**Math.abs(n)>1100)return null;const v=r(0,2);if(v===0)return [`$${plog(b,n<0?`\\dfrac1{${b**-n}}`:b**n)}$`,`$${n}$`];if(v===1){if(n===0)return null;const m=r(1,3);return [`$${plog(b**m>100?b:b**m,n<0?`\\dfrac1{${b**-n}}`:b**n)}$`,`$${fr(n,b**m>100?1:m)}$`]}return [`$${plog(b,`\\sqrt{${b**(Math.abs(n)||1)}}`)}$`,`$${fr(Math.abs(n)||1,2)}$`]}],
['4.2.5','対数の足し算・引き算',r=>{const b=r.of([2,3,6,10]),n=r(1,3),T=b**n;const a=r(2,9),e=r(0,1);if(e){const m=T*a;return [`$${plog(b,m)}-${plog(b,a)}$`,`$${n}$`]}const d=[];for(let i=2;i<T;i++)if(T%i===0)d.push(i);if(!d.length)return null;const x=r.of(d),k=r(2,5);return r(0,1)?[`$${plog(b,x*k)}+${plog(b,fr(T/x,k))}$`,`$${n}$`]:[`$${plog(b,x)}+${plog(b,T/x)}$`,`$${n}$`]}],
['4.2.4','底の変換',r=>{const [a,b]=r.of([[2,3],[2,5],[3,5],[3,2],[5,2],[2,7]]),m=r(1,3),n=r(1,3),k=r(1,2);if(b**n>400||a**(m+k)>300)return null;return [`$${plog(a**m,b**n)}\\cdot${plog(b,a**k)}$`,`$${fr(n*k,m)}$`]}],
['4.2.8','対数方程式・不等式',r=>{const b=r.of([2,3]),n=r(1,3),a=r.nz(-5,5),x=b**n-a,v=r(0,2);if(v===0)return [`$${plog(b,`(x${s(a)})`)}=${n}$`,`$x=${x}$`];return v===1?[`$${plog(b,`(x${s(a)})`)}<${n}$`,`$${-a}<x<${x}$`]:[`$\\log_{\\frac1${b}}(x${s(a)})>${-n}$`,`$${-a}<x<${x}$`]}],
['4.2.8','真数条件で解を捨てる方程式',r=>{const b=r.of([2,3,6]),n=r(1,2),T=b**n,ds=[];for(let i=1;i*i<T;i++)if(T%i===0)ds.push(i);if(!ds.length)return null;const u=r.of(ds),w=T/u,x=r(w-u+1,w+4);/* log x + log(x - (…)): take x=X, factors: X and X-d with X(X-d)=T => X=w,d=w-u */const d=w-u;const sh=r(0,3);if(!d)return null;return [`$${plog(b,sh?`(x${s(sh)})`:'x')}+${plog(b,sh===d?'x':`(x${s(sh-d)})`)}=${n}$`,`$x=${w-sh}$`]}],
['4.2.12','桁数',r=>{const b=r.of([2,3,5,6]),n=r(20,100),L={2:.3010,3:.4771,5:.6990,6:.7781}[b],v=n*L,k=Math.floor(v);if(v-k<.01||v-k>.99)return null;return r(0,1)?[R`$${b}^{${n}}$ は何桁か。（$\log_{10}2=0.3010,\ \log_{10}3=0.4771$）`,`$${n}\\times${L.toFixed(4)}=${v.toFixed(2)}$ より $${k+1}$ 桁`]:[R`$\left(\dfrac1${b}\right)^{${n}}$ は小数第何位に初めて $0$ でない数字が現れるか。（$\log_{10}2=0.3010,\ \log_{10}3=0.4771$）`,`常用対数が $-${v.toFixed(2)}$ なので，小数第 $${k+1}$ 位`]}]
]);

const diff=a=>{const d=a.length-1;return a.slice(0,-1).map((x,i)=>x*(d-i))};
const ev=(a,x)=>a.reduce((m,y)=>m*x+y,0);
A('数学Ⅱ',5,1,R`
5.1.1|$x$ が $a$ から $b$ まで変わるときの $f(x)$ の平均変化率は？|$\dfrac{f(b)-f(a)}{b-a}$
5.1.4|微分係数 $f'(a)$ の定義は？|$\displaystyle\lim_{h\to0}\dfrac{f(a+h)-f(a)}h$
5.1.4|微分係数 $f'(a)$ を $x\to a$ の形で表せ。|$\displaystyle\lim_{x\to a}\dfrac{f(x)-f(a)}{x-a}$
5.1.4|微分係数 $f'(a)$ は，グラフの何を表すか。|点 $(a,\ f(a))$ における接線の傾き
5.1.6|導関数 $f'(x)$ の定義は？|$\displaystyle\lim_{h\to0}\dfrac{f(x+h)-f(x)}h$
5.1.7|$(x^n)'$ を求めよ。|$nx^{n-1}$
5.1.7|定数 $c$ の導関数は？|$0$
5.1.8|$\{kf(x)+lg(x)\}'$ を $f'(x),\ g'(x)$ で表せ。|$kf'(x)+lg'(x)$
5.1.11|$y=f(x)$ の点 $(a,\ f(a))$ における接線は？|$y-f(a)=f'(a)(x-a)$
5.1.11|点 $(a,\ f(a))$ における法線の傾きは？（$f'(a)\neq0$）|$-\dfrac1{f'(a)}$
5.1.12|曲線外の点を通る接線は，どう求めるか。|接点を $(a,\ f(a))$ とおいて接線を書き，通る点の座標を代入する
5.1.13|2曲線 $y=f(x),\ y=g(x)$ が $x=p$ で接する条件は？|$f(p)=g(p)$ かつ $f'(p)=g'(p)$
5.1.10|$f(x)$ と $f'(x)$ を含む等式から，多項式 $f(x)$ の次数を決めるには，何を比べるか。|両辺の最高次の項
`,[
['5.1.7','微分する',r=>{const a=r.i<5?[r.nz(-5,5),r(-6,6),r(-6,6)]:[r.nz(-4,4),r(-5,5),r(-6,6),r(-6,6)];return [`$y=${poly(a)}$`,`$y'=${poly(diff(a))}$`]}],
['5.1.9','展開してから微分',r=>{const [a,b,k,d]=[r(1,3),r.nz(-4,4),r(1,3),r.nz(-4,4)];if(r(0,1))return [`$y=(${lin(a,b)})(${lin(k,d)})$`,`$y'=${poly([2*a*k,a*d+b*k])}$`];return [`$y=(${lin(a,b)})^3$`,`$y'=${poly([3*a**3,6*a*a*b,3*a*b*b])}$`]}],
['5.1.4','微分係数',r=>{const a=[r.nz(-3,3),r(-4,4),r(-5,5),r(-6,6)],x=r(-2,3);return [`$f(x)=${poly(a)}$ のとき $f'(${x})$`,`$${ev(diff(a),x)}$`]}],
['5.1.11','接線の方程式',r=>{const a=r(0,1)?[r.nz(-2,2),r(-4,4),r(-4,4)]:[r.nz(-1,1),0,r(-4,4),r(-4,4)],x=r(-2,2),m=ev(diff(a),x),y=ev(a,x);return [`$y=${poly(a)}$ の $x=${x}$ の点における接線`,`$y=${lin(m,y-m*x)}$`]}],
['5.1.3','$\\dfrac00$ の形の極限',r=>{const [a,b]=r.two(-5,5);if(r(0,2)===0){const k=r(1,3);return [`$\\displaystyle\\lim_{x\\to${k}}\\dfrac{x^3-${k**3}}{x-${k}}$`,`$${3*k*k}$`]}return [`$\\displaystyle\\lim_{x\\to${a}}\\dfrac{${poly([1,-a-b,a*b])}}{${a?`x${s(-a)}`:'x'}}$`,`$${a-b}$`]}],
['5.1.12','曲線外の点からの接線',r=>{const u=r(-3,3),w=r(-3,3);if(u===w)return null;const X=(u+w)/2,Y=u*w;const T=t=>`y=${lin(2*t,-t*t)}`;return [`放物線 $y=x^2$ に点 $\\left(${fr(u+w,2)},\\ ${Y}\\right)$ から引いた接線`,`$${T(Math.min(u,w))}$，$${T(Math.max(u,w))}$`]}]
]);

A('数学Ⅱ',5,2,R`
5.2.1|ある区間で $f'(x)>0$ のとき，その区間で $f(x)$ は増加するか，減少するか。|その区間で増加する
5.2.1|ある区間で $f'(x)<0$ のとき，その区間で $f(x)$ は増加するか，減少するか。|その区間で減少する
5.2.3|$x=a$ の前後で $f'(x)$ が正から負に変わるとき，$f(a)$ は極大値か，極小値か。|極大値
5.2.3|$x=a$ の前後で $f'(x)$ が負から正に変わるとき，$f(a)$ は極大値か，極小値か。|極小値
5.2.4|$f(x)$ が $x=a$ で極値をとるとき，$f'(a)$ を求めよ。|$0$
5.2.4|$f'(a)=0$ ならば $x=a$ で極値をとるといえるか。|いえない（例 $f(x)=x^3$ の $x=0$）
5.2.7|$x=a$ で極値をとる関数の係数を $f'(a)=0$ から決めたあと，必ず確かめることは？|増減表で，本当に極値になることを確かめる
5.2.8|3次関数 $f(x)$ が極値をもつ条件は？|$f'(x)=0$ が異なる2つの実数解をもつ（$D>0$）
5.2.8|3次関数 $f(x)$ が極値をもたない条件は？|$f'(x)=0$ の判別式が $D\leqq0$
5.2.8|3次関数 $f(x)=ax^3+\cdots$ がつねに増加する条件は？|$a>0$ かつ $f'(x)=0$ の判別式が $D\leqq0$
5.2.9|区間が決まっている3次関数の最大・最小は，何と何を比べて決めるか。|区間内の極値と，両端の値
5.2.12|$f(x)=a$ の実数解の個数は，どう調べるか。|$y=f(x)$ と直線 $y=a$ の共有点を数える
5.2.11|3次方程式 $f(x)=0$ が異なる3つの実数解をもつ条件は？（極値をもつとき）|（極大値）×（極小値）$<0$
5.2.13|$x\geqq0$ で $f(x)\geqq g(x)$ を示す方法は？|$F(x)=f(x)-g(x)$ の最小値が $0$ 以上であることを示す
`,[
['5.2.5','極値を求める',r=>{const [u,w]=r.two(-3,3);if((u+w)%2)return null;const l=Math.min(u,w),h=Math.max(u,w),e=r.of([1,-1]),k=r(-5,5),a=[e,-3*e*(u+w)/2,3*e*u*w,k],f=x=>ev(a,x);const M=e>0?l:h,m=e>0?h:l;return [`$f(x)=${poly(a)}$`,`$x=${M}$ で極大値 $${f(M)}$，$x=${m}$ で極小値 $${f(m)}$`]}],
['5.2.9','区間での最大・最小',r=>{const [u,w]=r.two(-2,3);if((u+w)%2)return null;const k=r(-4,4),a=[1,-3*(u+w)/2,3*u*w,k],l=Math.min(u,w)-r(0,2),h=Math.max(u,w)+r(0,2),xs=uniq([l,u,w,h]).sort((x,y)=>x-y),v=xs.map(x=>ev(a,x)),M=Math.max(...v),m=Math.min(...v),at=z=>xs.filter(x=>ev(a,x)===z).join(',\\ ');return [R`$f(x)=${poly(a)}\ (${l}\leqq x\leqq${h})$`,`$x=${at(M)}$ で最大値 $${M}$，$x=${at(m)}$ で最小値 $${m}$`]}],
['5.2.12','実数解の個数',r=>{const k=r(1,2),t=r(0,1),M=2*k**3,b=r(-3,3);return [`$x^3-${3*k*k}x${s(b)}=a$ が異なる3つの実数解をもつ $a$ の範囲`,`$${b-M}<a<${b+M}$`]}],
['5.2.8','極値をもつ条件',r=>{const k=r(1,4);return r(0,1)?[`$f(x)=x^3+ax^2+${3*k*k}x$ が極値をもつ $a$ の範囲`,`$a<${-3*k},\\ ${3*k}<a$`]:[`$f(x)=x^3+${3*k}x^2+ax$ がつねに増加する $a$ の範囲`,R`$a\geqq${3*k*k}$`]}],
['5.2.7','極値から係数を決める',r=>{const p0=r.nz(-3,3),a=r(-4,4),b=-3*p0*p0-2*a*p0;const other=-2*a/3-p0;if(Math.abs(other-p0)<1e-9)return null;const k=r(-4,4),v=p0**3+a*p0*p0+b*p0+k;return [`$f(x)=x^3+ax^2+bx${s(k)}$ が $x=${p0}$ で極値 $${v}$ をとる`,`$a=${a},\\ b=${b}$`]}]
]);

const integ=a=>{const d=a.length;return a.map((x,i)=>[x,d-i])};
const ipoly=(a,v='x')=>{let t='';integ(a).forEach(([x,e])=>{if(!x)return;const w=e===1?v:`${v}^${e}`;t+=t?sfv(x,e,w):frv(x,e,w)});return t||'0'};
const dint=(a,l,h)=>{let n=0,D=12;integ(a).forEach(([x,e])=>{n+=x*(D/e)*(h**e-l**e)});return fr(Math.round(n),D)};
A('数学Ⅱ',5,3,R`
5.3.2|$\displaystyle\int x^n\,dx$ を求めよ。|$\dfrac1{n+1}x^{n+1}+C$
5.3.1|不定積分で忘れてはいけないものは？|積分定数 $C$
5.3.5|$F'(x)=f(x)$ のとき，定積分 $\displaystyle\int_a^bf(x)\,dx$ を $F$ で表せ。|$F(b)-F(a)$（$F'(x)=f(x)$）
5.3.6|$\displaystyle\int_a^af(x)\,dx$ を求めよ。|$0$
5.3.6|$\displaystyle\int_b^af(x)\,dx$ を，$a$ から $b$ までの定積分で表せ。|$-\displaystyle\int_a^bf(x)\,dx$
5.3.6|$\displaystyle\int_a^cf(x)\,dx+\int_c^bf(x)\,dx$ を1つの定積分で表せ。|$\displaystyle\int_a^bf(x)\,dx$
5.3.6|$n$ が偶数のとき，$\displaystyle\int_{-a}^ax^n\,dx$ を，$0$ から $a$ までの定積分で表せ。|$2\displaystyle\int_0^ax^n\,dx$
5.3.6|$n$ が奇数のとき，$\displaystyle\int_{-a}^ax^n\,dx$ を求めよ。|$0$
5.3.8|$\dfrac d{dx}\displaystyle\int_a^xf(t)\,dt$ を求めよ。|$f(x)$
5.3.7|$f(x)=x+\displaystyle\int_0^1f(t)\,dt$ のような式から $f(x)$ を求めるとき，何を文字でおくか。|定積分（定数）を $k$ とおく
5.3.9|$\displaystyle\int_a^xf(t)\,dt=g(x)$ からわかることを2つ答えよ。|微分して $f(x)=g'(x)$，$x=a$ を代入して $g(a)=0$
5.3.10|$a\leqq x\leqq b$ で $f(x)\geqq0$ のとき，この範囲で $y=f(x)$ と $x$ 軸の間の面積を定積分で表せ。|$\displaystyle\int_a^bf(x)\,dx$
5.3.11|$a\leqq x\leqq b$ で $f(x)\leqq0$ のとき，この範囲で $y=f(x)$ と $x$ 軸の間の面積を定積分で表せ。|$-\displaystyle\int_a^bf(x)\,dx$
5.3.12|$a\leqq x\leqq b$ で $f(x)\geqq g(x)$ のとき，この範囲で2曲線 $y=f(x),\ y=g(x)$ の間の面積を定積分で表せ。|$\displaystyle\int_a^b\{f(x)-g(x)\}\,dx$
5.3.15|$\displaystyle\int_\alpha^\beta(x-\alpha)(x-\beta)\,dx$ を $\alpha,\ \beta$ で表せ。|$-\dfrac16(\beta-\alpha)^3$
5.3.16|$x^2$ の係数が $a$ の放物線と直線が $x=\alpha,\ \beta\ (\alpha<\beta)$ で交わるとき，囲まれた部分の面積の公式を書け。|$\dfrac{\abs{a}}6(\beta-\alpha)^3$
5.3.17|$\{(ax+b)^n\}'$ を求めよ。|$na(ax+b)^{n-1}$
5.3.17|$\displaystyle\int(ax+b)^n\,dx$ を求めよ。|$\dfrac1{a(n+1)}(ax+b)^{n+1}+C$
5.3.14|$\displaystyle\int_a^b\abs{f(x)}\,dx$ はどう計算するか。|$f(x)$ の符号が変わる点で区間を分け，絶対値をはずす
`,[
['5.3.2','不定積分',r=>{const a=r.i<5?[r.nz(-6,6),r(-6,6),r(-6,6)]:[r.nz(-8,8),r(-6,6),r(-6,6),r(-6,6)];return [`$\\displaystyle\\int(${poly(a)})\\,dx$`,`$${ipoly(a)}+C$`]}],
['5.3.5','定積分',r=>{const a=[r.nz(-3,3),r(-4,4),r(-5,5)],l=r(-2,1),h=l+r(1,3);return [`$\\displaystyle\\int_{${l}}^{${h}}(${poly(a)})\\,dx$`,`$${dint(a,l,h)}$`]}],
['5.3.6','偶数次・奇数次に分ける',r=>{const a=[r(-4,4),r.nz(-3,3)*3,r.nz(-5,5),r(-5,5)],h=r(1,3);return [`$\\displaystyle\\int_{-${h}}^{${h}}(${poly(a)})\\,dx$`,`$${dint(a,-h,h)}$`]}],
['5.3.15','$\\dfrac16$ の公式',r=>{const [u,w]=r.two(-4,4),l=Math.min(u,w),h=Math.max(u,w);if(r(0,1))return [`$\\displaystyle\\int_{${l}}^{${h}}(${poly([1,-l-h,l*h])})\\,dx$`,`$${fr(-((h-l)**3),6)}$`];const a=r.of([1,2,-1]),m=r(-3,3),k=r(-3,3);return [`$y=${poly([a,-a*(l+h)+m,a*l*h+k])}$ と $y=${lin(m,k)}$ で囲まれた部分の面積`,`$${fr(Math.abs(a)*(h-l)**3,6)}$`]}],
['5.3.12','2つの放物線の間の面積',r=>{const [u,w]=r.two(-3,3),l=Math.min(u,w),h=Math.max(u,w),b=r(-3,3),k=r(-3,3);return [`$y=${poly([1,b,k])}$ と $y=${poly([-1,b+2*(l+h),k-2*l*h])}$ で囲まれた部分の面積`,`$${fr(2*(h-l)**3,6)}$`]}],
['5.3.9','定積分で表された関数',r=>{const b=r(-4,4),t=r(-3,3);const [u,w]=[t,r(-3,3)];if(u===w)return null;const v=r(0,1);if(v)return [`$\\displaystyle\\int_a^xf(t)\\,dt=${poly([1,-u-w,u*w])}$ を満たす $f(x)$ と $a$`,`$f(x)=${lin(2,-u-w)},\\ a=${Math.min(u,w)},\\ ${Math.max(u,w)}$`];const m=2*r.nz(-3,3),k=r.nz(-4,4);/* f=mx+K, K=k*∫0^1 f => K=k(m/2+K)?? use f(x)=mx+∫0^2 f */const K=-2*m;return [`$f(x)=${c(m,'x')}+\\displaystyle\\int_0^2f(t)\\,dt$ を満たす $f(x)$`,`$f(x)=${lin(m,K)}$`]}],
['5.3.14','絶対値を含む定積分',r=>{const a=r(1,4),h=a+r(1,4);return [`$\\displaystyle\\int_0^{${h}}|x-${a}|\\,dx$`,`$${fr(a*a+(h-a)**2,2)}$`]}]
]);

A('数学B',1,1,R`
1.1.3|初項 $a$，公差 $d$ の等差数列の一般項は？|$a_n=a+(n-1)d$
1.1.6|等差数列の和 $S_n$ を，初項 $a$ と末項 $l$ で表せ。|$S_n=\dfrac12n(a+l)$
1.1.6|等差数列の和 $S_n$ を，初項 $a$ と公差 $d$ で表せ。|$S_n=\dfrac12n\{2a+(n-1)d\}$
1.1.9|初項 $a$，公比 $r$ の等比数列の一般項は？|$a_n=ar^{n-1}$
1.1.11|初項 $a$，公比 $r\ (r\neq1)$ の等比数列の，初項から第 $n$ 項までの和 $S_n$ は？|$S_n=\dfrac{a(r^n-1)}{r-1}=\dfrac{a(1-r^n)}{1-r}$
1.1.11|初項 $a$，公比 $1$ の等比数列の，初項から第 $n$ 項までの和 $S_n$ は？|$S_n=na$
1.1.5|$a,\ b,\ c$ がこの順に等差数列である条件は？|$2b=a+c$
1.1.10|$a,\ b,\ c$（どれも $0$ でない）がこの順に等比数列である条件は？|$b^2=ac$
1.1.6|$1+2+3+\cdots+n$ を計算せよ。|$\dfrac12n(n+1)$
1.1.6|$1+3+5+\cdots+(2n-1)$ を計算せよ。|$n^2$
1.1.4|一般項が $a_n=pn+q$ の数列は，どんな数列か。|公差 $p$ の等差数列
1.1.7|公差が負の等差数列の和が最大になるのは，どの項まで足したときか。|正（または $0$）の項をすべて足したとき
1.1.13|年利率 $r$ の複利で，元金 $a$ は $n$ 年後にいくらになるか。|$a(1+r)^n$
1.1.12|公比 $r$ の等比数列の和で，$S_{2n}=S_n+\ ?$ の ? に入る式を答えよ。|$r^nS_n$
`,[
['1.1.3','等差数列の一般項',r=>{const d=r.nz(-7,7),a=r(-9,20),v=r(0,1);if(v)return [`初項 $${a}$，公差 $${d}$ の等差数列の一般項`,`$a_n=${lin(d,a-d,'n')}$`];const [m,n]=[r(2,5),r(7,12)];return [`第 $${m}$ 項が $${a+(m-1)*d}$，第 $${n}$ 項が $${a+(n-1)*d}$ の等差数列の一般項`,`$a_n=${lin(d,a-d,'n')}$`]}],
['1.1.6','等差数列の和',r=>{const d=r.nz(-5,6),a=r(-8,12),n=r(8,20);return [`初項 $${a}$，公差 $${d}$ の等差数列の，初項から第 $${n}$ 項までの和`,`$${n*(2*a+(n-1)*d)/2}$`]}],
['1.1.9','等比数列の一般項',r=>{const q=r.of([-3,-2,2,3]),a=r.nz(-5,5);if(r(0,1))return [`初項 $${a}$，公比 $${q}$ の等比数列の一般項`,a===1?`$a_n=${q<0?`(${q})`:q}^{n-1}$`:a===-1?`$a_n=-${q<0?`(${q})`:q}^{n-1}$`:`$a_n=${a}\\cdot${q<0?`(${q})`:q}^{n-1}$`];const m=r(2,3);return [`第 $${m}$ 項が $${a*q**(m-1)}$，第 $${m+3}$ 項が $${a*q**(m+2)}$ の等比数列の初項と公比（実数）`,`初項 $${a}$，公比 $${q}$`]}],
['1.1.11','等比数列の和',r=>{const q=r.of([-2,2,3]),a=r(1,5),n=r(4,8);let S=0;for(let i=0;i<n;i++)S+=a*q**i;return [`初項 $${a}$，公比 $${q}$ の等比数列の，初項から第 $${n}$ 項までの和`,`$${S}$`]}],
['1.1.7','和が最大になる $n$',r=>{const d=-r(2,7),a=r(20,60),n=Math.floor(a/-d)+1;if(a%-d===0)return [`初項 $${a}$，公差 $${d}$ の等差数列の和 $S_n$ が最大になる $n$`,`$n=${n-1},\\ ${n}$`];return [`初項 $${a}$，公差 $${d}$ の等差数列の和 $S_n$ が最大になる $n$`,`$n=${n}$`]}]
]);

A('数学B',1,2,R`
1.2.2|$\displaystyle\sum_{k=1}^nk$ を求めよ。|$\dfrac12n(n+1)$
1.2.2|$\displaystyle\sum_{k=1}^nk^2$ を求めよ。|$\dfrac16n(n+1)(2n+1)$
1.2.2|$\displaystyle\sum_{k=1}^nk^3$ を求めよ。|$\left\{\dfrac12n(n+1)\right\}^2$
1.2.2|$\displaystyle\sum_{k=1}^nc$ を求めよ。|$nc$
1.2.2|$r\neq1$ のとき，$\displaystyle\sum_{k=1}^nr^{k-1}$ を求めよ。|$\dfrac{r^n-1}{r-1}$
1.2.2|$\displaystyle\sum_{k=1}^{n-1}k$ を求めよ。|$\dfrac12n(n-1)$
1.2.2|$\displaystyle\sum_{k=1}^{n-1}k^2$ を求めよ。|$\dfrac16n(n-1)(2n-1)$
1.2.3|$\displaystyle\sum_{k=1}^n(pa_k+qb_k)$ を，2つの $\sum$ に分けて表せ。|$p\displaystyle\sum_{k=1}^na_k+q\sum_{k=1}^nb_k$
1.2.5|数列 $\{a_n\}$ の階差数列 $\{b_n\}$ の一般項 $b_n$ を，$\{a_n\}$ の項で表せ。|$b_n=a_{n+1}-a_n$
1.2.6|階差数列 $\{b_n\}$ から $a_n$ を求める式は？|$n\geqq2$ のとき $a_n=a_1+\displaystyle\sum_{k=1}^{n-1}b_k$
1.2.8|和 $S_n$ から $a_n$ を求める式は？|$a_1=S_1$，$n\geqq2$ のとき $a_n=S_n-S_{n-1}$
1.2.7|階差数列や $S_n$ から一般項を求めたあと，確かめることは？|$n=1$ のときも成り立つか
1.2.9|$\dfrac1{k(k+1)}$ を部分分数に分けよ。|$\dfrac1k-\dfrac1{k+1}$
1.2.9|$\dfrac1{k(k+2)}$ を部分分数に分けよ。|$\dfrac12\left(\dfrac1k-\dfrac1{k+2}\right)$
1.2.9|$\dfrac1{(2k-1)(2k+1)}$ を部分分数に分けよ。|$\dfrac12\left(\dfrac1{2k-1}-\dfrac1{2k+1}\right)$
1.2.9|$\dfrac1{\sqrt{k+1}+\sqrt k}$ の分母を有理化せよ。|$\sqrt{k+1}-\sqrt k$
1.2.9|$\displaystyle\sum_{k=1}^n\dfrac1{k(k+1)}$ を求めよ。|$\dfrac n{n+1}$
1.2.10|$\displaystyle\sum_{k=1}^nk(k+1)$ を求めよ。|$\dfrac13n(n+1)(n+2)$
1.2.11|（等差）×（等比）の和 $S$ の求め方は？|$S-rS$ を計算する（$r$ は等比数列の公比）
1.2.12|第 $k$ 群に $k$ 個ある群数列で，第 $n$ 群の最初の項は，はじめから何番目か。|$\dfrac12n(n-1)+1$ 番目
`,[
['1.2.4','Σの計算（1次式）',r=>{const a=r.nz(-6,6),b=r(-6,6);/* a n(n+1)/2 + bn */const A2=a,B2=a+2*b;const g=gcd(A2,B2);const t=g%2===0?2:1;const x=A2*1,y=B2;const co=(gcd(x,y)*(x<0?-1:1));const inn=lin(x/co,y/co,'n');return [`$\\displaystyle\\sum_{k=1}^n(${lin(a,b,'k')})$`,y===0?`$${frv(x,2,'n^2')}$`:`$${frv(co,2,'n')}(${inn})$`]}],
['1.2.4','Σの計算（値を求める）',r=>{const a=[r(1,3),r(-3,3),r(-4,4)],n=r(5,12);let S=0;for(let k=1;k<=n;k++)S+=ev(a,k);return [`$\\displaystyle\\sum_{k=1}^{${n}}(${poly(a,'k')})$`,`$${S}$`]}],
['1.2.8','和から一般項',r=>{const a=r.nz(1,4),b=r(-5,5),k=r(0,2)?0:r.nz(-3,3);const g=lin(2*a,b-a,'n');return [`$S_n=${poly([a,b,k],'n')}$ のとき $a_n$`,k===0?`$a_n=${g}$`:R`$a_1=${a+b+k}$，$n\geqq2$ のとき $a_n=${g}$`]}],
['1.2.7','階差数列から一般項',r=>{const a=r(1,4),b=r(-3,3),k=r(-5,5);const f=n=>a*n*n+b*n+k;return [`$${[1,2,3,4,5].map(f).join(',\\ ')},\\ \\cdots$ の一般項`,`$a_n=${poly([a,b,k],'n')}$`]}],
['1.2.9','打ち消し合う和',r=>{const a=r(1,4),d=r(1,3);const n='n';return [`$\\displaystyle\\sum_{k=1}^n\\dfrac1{(${lin(d,a-d,'k')})(${lin(d,a,'k')})}$`.replace(/\(k\)/g,'k'),`$\\dfrac n{${a===1?'':a}${lin(d,a,'n').match(/[+-]/)&&a!==1?`(${lin(d,a,'n')})`:lin(d,a,'n')}}$`]}],
['1.2.12','群数列',r=>{const n=r(5,15),v=r(0,1);return v?[`自然数を $1\\mid2,3\\mid4,5,6\\mid\\cdots$ と分けるとき，第 $${n}$ 群の最初の数`,`$${n*(n-1)/2+1}$`]:[`奇数の列を $1\\mid3,5\\mid7,9,11\\mid\\cdots$ と分けるとき，第 $${n}$ 群の最初の数`,`$${n*n-n+1}$`]}]
]);

A('数学B',1,3,R`
1.3.2|$a_{n+1}=a_n+d$ はどんな数列か。|公差 $d$ の等差数列
1.3.2|$a_{n+1}=ra_n$ はどんな数列か。|公比 $r$ の等比数列
1.3.3|$a_{n+1}=a_n+f(n)$ の一般項は，どう求めるか。|階差数列が $f(n)$ なので，$n\geqq2$ で $a_n=a_1+\displaystyle\sum_{k=1}^{n-1}f(k)$
1.3.4|$a_{n+1}=pa_n+q$（$p\neq1$）の一般項は，どう求めるか。|$\alpha=p\alpha+q$ の解 $\alpha$ を使い，$a_{n+1}-\alpha=p(a_n-\alpha)$ に直す
1.3.4|$a_{n+1}=pa_n+q$（$p\neq1$）の一般項を，$\alpha=p\alpha+q$ の解 $\alpha$ を使って表せ。|$a_n=\alpha+(a_1-\alpha)p^{n-1}$
1.3.6|漸化式 $a_{n+1}=pa_n+q^n$ を解くとき，両辺を何で割るか。|$q^{n+1}$
1.3.7|漸化式 $a_{n+1}=\dfrac{a_n}{pa_n+q}$ を解くとき，はじめに何をするか。|逆数をとり，$b_n=\dfrac1{a_n}$ とおく
1.3.9|$S_n$ と $a_n$ の関係式から $a_n$ の漸化式をつくるには，どうするか。|$n$ を $n+1$ にした式と引いて，$S_{n+1}-S_n=a_{n+1}$ を使う
1.3.13|$a_{n+2}=pa_{n+1}+qa_n$ の特性方程式は？|$x^2=px+q$
1.3.13|$a_{n+2}=pa_{n+1}+qa_n$ の特性方程式の解が $\alpha,\ \beta$ のとき，漸化式はどう変形できるか。|$a_{n+2}-\alpha a_{n+1}=\beta(a_{n+1}-\alpha a_n)$
1.3.10|自然数 $n$ についての命題を数学的帰納法で証明するとき，示すことを2つ答えよ。|（Ⅰ）$n=1$ で成り立つ。（Ⅱ）$n=k$ で成り立つと仮定すると $n=k+1$ でも成り立つ
1.3.11|数学的帰納法の（Ⅱ）で，先に書いておくとよいものは？|$n=k+1$ のときの目標の式
1.3.8|$a_{n+1}=pa_n+(n\text{ の1次式})$ の一般項は，どう求めるか。|$n$ を $1$ つずらした式と引いて階差をとる。または $a_n-(sn+t)$ を等比数列にする
`,[
['1.3.4','$a_{n+1}=pa_n+q$',r=>{const p0=r.of([-2,2,3,4,5]),al=r.nz(-5,5),d=r.nz(-4,4),a=al+d,q=al*(1-p0);const B=p0<0?`(${p0})`:p0;const P0=Math.abs(d)===1?`${B}^{n-1}`:`${Math.abs(d)}\\cdot${B}^{n-1}`;let t=d===p0?`${B}^n`:P0;return [`$a_1=${a},\\ a_{n+1}=${c(p0,'a_n')}${s(q)}$`,`$a_n=${d<0?'-':''}${t}${s(al)}$`]}],
['1.3.3','$a_{n+1}=a_n+f(n)$',r=>{const a=2*r(1,3),b=r(-4,4),k=r(-3,5);return [`$a_1=${k},\\ a_{n+1}=a_n+${lin(a,b,'n')}$`,`$a_n=${poly([a/2,b-a/2,k-b],'n')}$`]}],
['1.3.2','等差・等比の漸化式',r=>{const a=r(1,6),d=r.nz(-5,6),v=r(0,1);if(v)return [`$a_1=${a},\\ a_{n+1}=a_n${s(d)}$`,`$a_n=${lin(d,a-d,'n')}$`];const q=r.of([2,3,4,5,-2,-3]);return [`$a_1=${a},\\ a_{n+1}=${q}a_n$`,`$a_n=${a===1?'':a+'\\cdot'}${q<0?`(${q})`:q}^{n-1}$`]}],
['1.3.13','隣接3項間の漸化式',r=>{const [x,y]=r.two(-3,4);if(!x||!y||Math.abs(x)===Math.abs(y))return null;const P1=x+y,Q1=-x*y,u=r(1,3),w=r(1,3);const a1=u+w,a2=u*x+w*y,a3=P1*a2+Q1*a1;if(!P1)return null;const T=(m,b)=>b===1?''+m:(m===1?'':m+'\\cdot')+(b<0?`(${b})`:b)+'^{n-1}';return [`$a_1=${a1},\\ a_2=${a2},\\ a_{n+2}=${c(P1,'a_{n+1}')}${p(Q1,'a_n')}$`,`$a_n=${T(u,x)}+${T(w,y)}$`]}]
]);

A('数学B',2,1,R`
2.1.2|確率変数 $X$ が値 $x_1,\ \cdots,\ x_n$ を確率 $p_1,\ \cdots,\ p_n$ でとるとき，平均 $E(X)$ を表す式を書け。|$x_1p_1+x_2p_2+\cdots+x_np_n$
2.1.3|$m=E(X)$ とするとき，分散 $V(X)$ の定義の式を書け。|$E((X-m)^2)$
2.1.4|分散 $V(X)$ を，$E(X^2)$ と $E(X)$ で表せ。|$V(X)=E(X^2)-\{E(X)\}^2$
2.1.3|標準偏差 $\sigma(X)$ を，分散 $V(X)$ で表せ。|$\sqrt{V(X)}$
2.1.5|$E(aX+b)$ を $E(X)$ で表せ。|$aE(X)+b$
2.1.5|$V(aX+b)$ を $V(X)$ で表せ。|$a^2V(X)$
2.1.5|$\sigma(aX+b)$ を $\sigma(X)$ で表せ。|$\abs{a}\sigma(X)$
2.1.7|$E(X+Y)$ を $E(X),\ E(Y)$ で表せ。|$E(X)+E(Y)$（独立でなくてもよい）
2.1.10|$X,\ Y$ が独立のとき，$E(XY)$ を $E(X),\ E(Y)$ で表せ。|$E(X)E(Y)$
2.1.11|$X,\ Y$ が独立のとき，$V(X+Y)$ を $V(X),\ V(Y)$ で表せ。|$V(X)+V(Y)$
2.1.12|$X,\ Y$ が独立のとき，$V(aX+bY)$ を $V(X),\ V(Y)$ で表せ。|$a^2V(X)+b^2V(Y)$
2.1.9|事象 $A,\ B$ が独立である条件を，$P(A\cap B)$ の式で書け。|$P(A\cap B)=P(A)P(B)$
2.1.13|二項分布 $B(n,\ p)$ で $P(X=r)$ を $n,\ p,\ r$ で表せ。|$\C{n}{r}p^r(1-p)^{n-r}$
2.1.14|二項分布 $B(n,\ p)$ の平均は？|$np$
2.1.14|二項分布 $B(n,\ p)$ の分散は？|$np(1-p)$
2.1.14|二項分布 $B(n,\ p)$ の標準偏差は？|$\sqrt{np(1-p)}$
2.1.1|確率分布で，確率をすべて足すといくつになるか。|$1$
`,[
['2.1.14','二項分布の平均・分散・標準偏差',r=>{const [a,b]=r.of([[1,2],[1,3],[2,3],[1,4],[3,4],[1,5],[2,5],[1,6]]),n=b*b*r(1,12);return [`$B\\left(${n},\\ ${fr(a,b)}\\right)$ の平均，分散，標準偏差`,`平均 $${n*a/b}$，分散 $${n*a*(b-a)/b/b}$，標準偏差 $${rt(n*a*(b-a)/b/b)}$`]}],
['2.1.5','$aX+b$ の平均と分散',r=>{const m=r(1,10),v=r(1,9),a=r.nz(-4,4),b=r(-9,9);if(a===1)return null;return [`$E(X)=${m},\\ V(X)=${v}$ のとき，$Y=${lin(a,b,'X')}$ の平均，分散，標準偏差`,`平均 $${a*m+b}$，分散 $${a*a*v}$，標準偏差 $${rt(v,Math.abs(a))}$`]}],
['2.1.4','分布表から平均と分散',r=>{const D=r.of([6,8,10]),a=r(1,D-2),b=r(1,D-a-1),k=D-a-b,x=[r(0,2)];x.push(x[0]+r(1,2));x.push(x[1]+r(1,3));const w=[a,b,k],m=w.reduce((t,q,i)=>t+q*x[i],0),e=w.reduce((t,q,i)=>t+q*x[i]**2,0);return [`$X$ が $${x.join(',\\ ')}$ の値を，順に確率 $${w.map(q=>fr(q,D)).join(',\\ ')}$ でとる。平均と分散`,`平均 $${fr(m,D)}$，分散 $${fr(e*D-m*m,D*D)}$`]}],
['2.1.11','独立な確率変数の和',r=>{const [m,n,v,w]=[r(1,8),r(1,8),r(1,9),r(1,9)],a=r(1,3),b=r.nz(-3,3);return [`$X,\\ Y$ は独立で，$E(X)=${m},\\ V(X)=${v},\\ E(Y)=${n},\\ V(Y)=${w}$。$${c(a,'X')}${p(b,'Y')}$ の平均と分散`,`平均 $${a*m+b*n}$，分散 $${a*a*v+b*b*w}$`]}]
]);

const PHI={0.5:.1915,1:.3413,1.5:.4332,2:.4772,2.5:.4938,3:.4987};
A('数学B',2,2,R`
2.2.1|確率密度関数 $f(x)$ の性質を2つ答えよ。|$f(x)\geqq0$。グラフと $x$ 軸の間の面積の合計が $1$
2.2.1|$P(a\leqq X\leqq b)$ を，確率密度関数 $f(x)$ の定積分で表せ。|$\displaystyle\int_a^bf(x)\,dx$
2.2.4|正規分布 $N(m,\ \sigma^2)$ の平均と標準偏差は？|平均 $m$，標準偏差 $\sigma$
2.2.7|$X$ が $N(m,\ \sigma^2)$ に従うとき，$X$ を標準化した $Z$ を表す式を書け。|$Z=\dfrac{X-m}\sigma$
2.2.7|正規分布に従う $X$ を標準化した $Z$ は，どんな分布に従うか。|$N(0,\ 1)$（標準正規分布）
2.2.5|正規分布 $N(m,\ \sigma^2)$ の曲線の対称軸は？|直線 $x=m$
2.2.5|正規分布の標準偏差 $\sigma$ を大きくすると，曲線の形はどうなるか。|山が低くなり，横に広がる
2.2.9|$X$ が $N(m,\ \sigma^2)$ に従うとき，$m-\sigma\leqq X\leqq m+\sigma$ となる確率は約何％か。|約 $68\%$
2.2.9|$X$ が $N(m,\ \sigma^2)$ に従うとき，$m-2\sigma\leqq X\leqq m+2\sigma$ となる確率は約何％か。|約 $95\%$
2.2.9|$X$ が $N(m,\ \sigma^2)$ に従うとき，$m-3\sigma\leqq X\leqq m+3\sigma$ となる確率は約何％か。|約 $99.7\%$
2.2.10|$n$ が大きいとき，$B(n,\ p)$ はどんな正規分布で近似できるか。|$N(np,\ np(1-p))$
2.2.6|正規分布表の $p(u)$ は，何の確率を表すか。|$P(0\leqq Z\leqq u)$
2.2.6|$u>0$ のとき，$P(Z\geqq u)$ を正規分布表の $p(u)$ で表せ。|$0.5-p(u)$
2.2.3|区間 $a\leqq x\leqq b$ の一様分布の確率密度は？|$\dfrac1{b-a}$
`,[
['2.2.8','標準化して確率を求める',r=>{const m=r(5,16)*10,d=r.of([2,4,5,8,10,20]),a=r.of([.5,1,1.5,2,2.5]),b=r.of([.5,1,1.5,2,2.5]),v=r(0,2),q=`$X$ が $N(${m},\\ ${d}^2)$ に従うとき $P(`,T='　表：$p(0.5)=0.1915$，$p(1)=0.3413$，$p(1.5)=0.4332$，$p(2)=0.4772$，$p(2.5)=0.4938$';if(v===0)return [q+`${m-a*d}\\leqq X\\leqq ${m+b*d})$。`+T,`$${(PHI[a]+PHI[b]).toFixed(4)}$`];if(v===1)return [q+`X\\geqq ${m+a*d})$。`+T,`$${(.5-PHI[a]).toFixed(4)}$`];return [q+`X\\geqq ${m-a*d})$。`+T,`$${(.5+PHI[a]).toFixed(4)}$`]}],
['2.2.7','標準化',r=>{const m=r(30,170),d=r(2,20),z=r.of([-2,-1.5,-1,-.5,.5,1,1.5,2]);return [`$N(${m},\\ ${d}^2)$ に従う $X$ の値 $${m+z*d}$ を標準化した値`,`$${z}$`]}],
['2.2.10','二項分布の近似',r=>{const [a,b]=r.of([[1,2],[1,5],[1,10],[4,5],[9,10]]),k=r(1,4),n=100*k*k*(b===10?1:b===5?1:1);const v=n*a*(b-a)/b/b;return [`$B\\left(${n},\\ ${fr(a,b)}\\right)$ を近似する正規分布`,`$N(${n*a/b},\\ ${Math.sqrt(v)}^2)$`]}],
['2.2.1','確率密度関数の定数',r=>{const h=r(1,6);return r(0,1)?[R`$f(x)=kx\ (0\leqq x\leqq${h})$ が確率密度関数になる $k$`,`$${fr(2,h*h)}$`]:[R`$f(x)=kx^2\ (0\leqq x\leqq${h})$ が確率密度関数になる $k$`,`$${fr(3,h**3)}$`]}]
]);

A('数学B',2,3,R`
2.3.5|母平均 $m$，母標準偏差 $\sigma$，標本の大きさ $n$ のとき，標本平均 $\overline X$ の平均は？|$m$
2.3.5|母標準偏差 $\sigma$，標本の大きさ $n$ のとき，標本平均 $\overline X$ の標準偏差は？|$\dfrac\sigma{\sqrt n}$
2.3.6|母平均 $m$，母標準偏差 $\sigma$ で，標本の大きさ $n$ が大きいとき，標本平均 $\overline X$ が近似的に従う分布は？|$N\left(m,\ \dfrac{\sigma^2}n\right)$
2.3.8|標本平均 $\overline X$，母標準偏差 $\sigma$，標本の大きさ $n$ のとき，母平均の信頼度95％の信頼区間を書け。|$\overline X-1.96\times\dfrac\sigma{\sqrt n}\leqq m\leqq\overline X+1.96\times\dfrac\sigma{\sqrt n}$
2.3.8|母平均の信頼区間で，信頼度を95％から99％にすると，$1.96$ は何に変わるか。|$2.58$
2.3.8|母標準偏差 $\sigma$，標本の大きさ $n$ のとき，母平均の信頼度95％の信頼区間の幅は？|$2\times1.96\times\dfrac\sigma{\sqrt n}$
2.3.8|信頼区間の幅を半分にするには，標本の大きさを何倍にするか。|$4$ 倍
2.3.10|標本比率 $R$，標本の大きさ $n$ のとき，母比率の信頼度95％の信頼区間を書け。|$R-1.96\sqrt{\dfrac{R(1-R)}n}\leqq p\leqq R+1.96\sqrt{\dfrac{R(1-R)}n}$
2.3.7|信頼度95％とは，どういう意味か。|同じ方法で信頼区間を多数作ると，その約95％が母平均を含む
2.3.11|仮説検定で，否定したい仮説を何というか。|帰無仮説
2.3.12|有意水準5％の両側検定で，標準化した $Z$ の棄却域は？|$\abs{Z}\geqq1.96$
2.3.12|有意水準1％の両側検定で，標準化した $Z$ の棄却域は？|$\abs{Z}\geqq2.58$
2.3.15|有意水準5％の片側検定で，棄却域の境目になる $Z$ の値は約いくつか。|$1.64$
2.3.11|検定統計量が棄却域に入らないとき，何といえるか。|帰無仮説を棄却できない（帰無仮説が正しいとまではいえない）
2.3.14|仮説検定の答案は，どの順に書くか。|帰無仮説，棄却域，判定，結論
2.3.2|標本を1個取り出すたびに，もとに戻す取り出し方を何というか。|復元抽出
`,[
['2.3.8','母平均の推定',r=>{const n=r.of([25,36,49,64,100,144,196,225,400]),d=r(1,12),m=r(40,170),e=1.96*d/Math.sqrt(n);return [`標本の大きさ $${n}$，標本平均 $${m}$，母標準偏差 $${d}$。信頼度95％の信頼区間（小数第2位まで）`,R`$${(m-e).toFixed(2)}\leqq m\leqq${(m+e).toFixed(2)}$`]}],
['2.3.5','標本平均の標準偏差',r=>{const n=r.of([4,9,16,25,36,64,100]),d=r(1,20),m=r(20,150);return [`母平均 $${m}$，母標準偏差 $${d}$ の母集団から大きさ $${n}$ の標本をとる。標本平均の平均と標準偏差`,`平均 $${m}$，標準偏差 $${fr(d,Math.sqrt(n))}$`]}],
['2.3.12','両側検定（有意水準5％）',r=>{const n=r.of([25,36,64,100,400]),k=Math.sqrt(n),d=r(2,10),m=r(40,120),u=r.of([-3,-2.5,-2.2,-1.5,-1,1,1.5,1.8,2.2,2.5,3]),x=m+u*d/k,X=Math.round(x*100)/100,z=(X-m)*k/d;if(Math.abs(Math.abs(z)-1.96)<.1)return null;return [`帰無仮説「母平均は $${m}$」，母標準偏差 $${d}$，標本の大きさ $${n}$，標本平均 $${X}$`,`$Z\\fallingdotseq${z.toFixed(2)}$ で，棄却域に${Math.abs(z)>1.96?'入る。棄却する':'入らない。棄却できない'}`]}],
['2.3.16','必要な標本の大きさ',r=>{const d=r(2,12),w=r.of([1,2,4,5]),v=(2*1.96*d/w)**2,n=Math.ceil(v-1e-9);return [`母標準偏差 $${d}$。信頼度95％の信頼区間の幅を $${w}$ 以下にするのに必要な標本の大きさ`,`$n\\geqq${v.toFixed(1)}$ より $${n}$ 以上`]}]
]);
})();
