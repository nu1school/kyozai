'use strict';
// 節ごとの動かせる図。{節のid:[{h:見出しの始まり, s:[つまみ], v:[x0,x1,y0,y1], H:高さ, d:描く, t:説明}]}
window.KyozaiMoves=(function(){
const RED='#b4322c',BLUE='#2f5fa7',INK='#22201c',SUB='#6b655c',PALE='#b9b1a0';
let uid=0;
const R=Math.PI/180,near=(a,b)=>Math.abs(a-b)<1e-6;
const n1=x=>{const y=Math.round(x*100)/100;return (Object.is(y,-0)?0:y).toString()};
const sg=x=>x<0?'-'+n1(-x):'+'+n1(x);
function G(v,H){
  const W=390,[x0,x1,y0,y1]=v,X=x=>(x-x0)/(x1-x0)*W,Y=y=>H-(y-y0)/(y1-y0)*H,o=[];
  const c=(x,y)=>X(x).toFixed(1)+','+Y(y).toFixed(1);
  const g={X,Y,o,
    axes(xl,yl){o.push(`<path d="M0 ${Y(0)}H${W}M${X(0)} 0V${H}" stroke="${SUB}" stroke-width="1"/>`);g.tx(x1,0,xl||'x',xl&&xl.length>1?-18:-10,-8);g.tx(0,y1,yl||'y',yl&&yl.length>1?22:12,16);g.tx(0,0,'O',-10,16)},
    fn(f,a,b,col,w,dash){let d='',pen=false;const N=240;for(let i=0;i<=N;i++){const x=a+(b-a)*i/N,y=f(x);if(!isFinite(y)||y>y1+(y1-y0)||y<y0-(y1-y0)){pen=false;continue}d+=(pen?'L':'M')+c(x,y);pen=true}o.push(`<path d="${d}" fill="none" stroke="${col||INK}" stroke-width="${w||2.5}"${dash?` stroke-dasharray="${dash}"`:''}/>`)},
    par(f,a,b,col,w,dash){let d='';for(let i=0;i<=240;i++){const [x,y]=f(a+(b-a)*i/240);d+=(i?'L':'M')+c(x,y)}o.push(`<path d="${d}" fill="none" stroke="${col||INK}" stroke-width="${w||2.5}"${dash?` stroke-dasharray="${dash}"`:''}/>`)},
    seg(a,b,e,f,col,w,dash){o.push(`<path d="M${c(a,b)}L${c(e,f)}" stroke="${col||INK}" stroke-width="${w||2}" fill="none"${dash?` stroke-dasharray="${dash}"`:''}/>`)},
    arr(a,b,e,f,col,w){g.seg(a,b,e,f,col,w||2.5);const p=[X(a),Y(b)],q=[X(e),Y(f)],L=Math.hypot(q[0]-p[0],q[1]-p[1]);if(L<8)return;const u=[(q[0]-p[0])/L,(q[1]-p[1])/L],m=(k)=>`${(q[0]-11*u[0]+k*5*u[1]).toFixed(1)},${(q[1]-11*u[1]-k*5*u[0]).toFixed(1)}`;o.push(`<path d="M${q[0].toFixed(1)},${q[1].toFixed(1)}L${m(1)}L${m(-1)}Z" fill="${col||INK}"/>`)},
    poly(ps,fill,op){o.push(`<path d="M${ps.map(p=>c(p[0],p[1])).join('L')}Z" fill="${fill}" fill-opacity="${op||.18}"/>`)},
    bar(x,h,w,col,t){g.poly([[x-w/2,0],[x-w/2,h],[x+w/2,h],[x+w/2,0]],col||BLUE,.75);if(t)g.tx(x,h,t,0,-5)},
    cir(x,y,r,col,w,dash){o.push(`<ellipse cx="${X(x)}" cy="${Y(y)}" rx="${r/(x1-x0)*W}" ry="${r/(y1-y0)*H}" fill="none" stroke="${col||INK}" stroke-width="${w||2}"${dash?` stroke-dasharray="${dash}"`:''}/>`)},
    pt(x,y,t,col,dx,dy){o.push(`<circle cx="${X(x)}" cy="${Y(y)}" r="5" fill="${col||INK}"/>`);if(t)g.tx(x,y,t,dx==null?0:dx,dy==null?-11:dy,col)},
    tx(x,y,t,dx,dy,col){o.push(`<text x="${Math.max(8,Math.min(W-8,X(x)+(dx||0)))}" y="${Math.max(14,Math.min(H-5,Y(y)+(dy||0)))}" text-anchor="middle"${col?` style="fill:${col};font-weight:700"`:''}>${t}</text>`)}};
  return g;
}
function make(f){
  f={s:[],...f};
  const d=document.createElement('div'),H=f.H||(f.eq?Math.round(390*(f.v[3]-f.v[2])/(f.v[1]-f.v[0])):280),vals={};d.className='mv';
  d.innerHTML='<div></div>'+f.s.map((s,i)=>`<label><span>$${s.n||s.k}$</span><input type="range" data-i="${i}" min="${s.min}" max="${s.max}" step="${s.st||.1}" value="${s.v}" aria-label="${s.k}の値"><output></output></label>`).join('')+'<p></p>';
  const tex=()=>{if(d.isConnected&&window.renderMathInElement)renderMathInElement(d.lastElementChild,{delimiters:[{left:'$',right:'$',display:false}],throwOnError:false});if(d.isConnected&&window.KyozaiTidy)window.KyozaiTidy(d.lastElementChild)};
  const up=()=>{
    d.querySelectorAll('input').forEach((e,i)=>{const s=f.s[i];vals[s.k]=+e.value;d.querySelectorAll('output')[i].textContent='＝ '+(s.f?s.f(+e.value):n1(+e.value).replace('-','−')+(s.u||''))});
    const g=G(f.v,H);f.d(g,vals);const id='mv'+(++uid);
    d.firstChild.innerHTML=`<svg viewBox="0 0 390 ${H}" role="img" aria-label="${f.a}"><defs><clipPath id="${id}"><rect width="390" height="${H}"/></clipPath></defs><g clip-path="url(#${id})">${g.o.join('')}</g></svg>`;
    d.lastElementChild.textContent=f.t(vals);tex();
  };
  d.addEventListener('input',up);up();return d;
}
const S=(k,min,max,v,o)=>({k,min,max,v,...(o||{})}),DEG={st:1,u:'°'};
const cnt=n=>n===0?'共有点はない':`共有点は${n}個`;
const F={
// 数学Ⅰ
'4231a8fe39d981c5ad15e3d97fc753b4':[{h:'放物線の平行移動',a:'放物線の平行移動',v:[-5,5,-3,6],H:350,s:[S('p',-3,3,2,{st:.5}),S('q',-2,3,1,{st:.5})],
  d(g,{p,q}){g.axes();g.fn(x=>x*x,-5,5,PALE,2);g.fn(x=>(x-p)**2+q,-5,5);g.seg(p,-3,p,6,SUB,1,'6 5');g.arr(0,0,p,q,BLUE);g.pt(p,q,'頂点',BLUE,0,20)},
  t:({p,q})=>`$y=x^2$ を $x$ 軸方向に $${n1(p)}$，$y$ 軸方向に $${n1(q)}$ 動かすと，頂点は $(${n1(p)},\\ ${n1(q)})$，式は $y=${p?`(x${sg(-p)})^2`:'x^2'}${q?sg(q):''}$ になる。`}],
'4231a8fe39d981c5870bf23fb7dccfd7':[{h:'2　2次関数のグラフと',a:'放物線とx軸の共有点',v:[-3,5,-4,6],H:350,s:[S('k',-3,4,-1,{st:.5})],
  d(g,{k}){g.axes();g.fn(x=>x*x-2*x+k,-3,5);const D=1-k;if(D>=0)[...new Set([1-Math.sqrt(D),1+Math.sqrt(D)])].forEach(x=>g.pt(x,0,'',RED))},
  t:({k})=>`$y=x^2-2x${k?sg(k):''}$ では $\\dfrac{D}{4}=1-k=${n1(1-k)}$ なので，$x$ 軸との${cnt(k<1?2:near(k,1)?1:0)}。`},
 {h:'2次方程式の解の存在範囲',a:'2つの解がともに正になる条件',v:[-4,6,-5,7],H:350,s:[S('a',-3,4,1,{st:.5})],
  d(g,{a}){g.axes();const f=x=>x*x-2*a*x+a+2;g.fn(f,-4,6);g.seg(a,-5,a,7,SUB,1,'6 5');g.tx(a,-5,'軸',14,-6);const D=a*a-a-2;if(D>=0)[...new Set([a-Math.sqrt(D),a+Math.sqrt(D)])].forEach(x=>g.pt(x,0,'',RED));g.pt(0,f(0),'',BLUE)},
  t:({a})=>{const D=a*a-a-2;return `$f(x)=x^2-2ax+a+2$ で，境界値 $f(0)=${n1(a+2)}$，軸 $x=${n1(a)}$，$\\dfrac{D}{4}=${n1(D)}$。異なる2つの正の解を${a+2>0&&a>0&&D>1e-9?'もつ（3つとも正）。':'もたない（3つとも正にはなっていない）。'}`}}],
'4231a8fe39d98122b6fcf123aab6c8c6':[{h:'三角比の値の範囲と符号',a:'単位円の上半分と三角比',v:[-1.5,1.9,-1.35,1.5],H:327,s:[S('θ',0,180,50,{...DEG,n:'\\theta'})],
  d(g,{θ}){const c=Math.cos(θ*R),s=Math.sin(θ*R);g.axes();g.par(t=>[Math.cos(t),Math.sin(t)],0,Math.PI,INK,2);g.seg(1,-1.35,1,1.5,PALE,1.5);if(θ!==90){const t=Math.tan(θ*R);g.seg(θ<90?0:c*3,θ<90?0:s*3,θ<90?3:-3*c,θ<90?3*t:-3*s,PALE,1.5,'5 4');if(Math.abs(t)<=1.3)g.pt(1,t,'T',SUB,14,4)}g.seg(0,0,c,s,INK,2);g.seg(0,0,c,0,BLUE,4);g.seg(c,0,c,s,RED,4);g.pt(c,s,'P',INK,c<0?-12:12,-8)},
  t:({θ})=>`横（青）$\\cos\\theta=${n1(Math.cos(θ*R))}$，縦（赤）$\\sin\\theta=${n1(Math.sin(θ*R))}$，${θ===90?'$\\tan\\theta$ は定義しない':`$\\tan\\theta=${n1(Math.tan(θ*R))}$`}。${θ>90?'鈍角では $\\cos\\theta$ が負になる。':''}`}],
// 数学A
'4241a8fe39d9816da497fd445175800c':[{h:'円周角の定理',a:'円周角と中心角',v:[-1.35,1.35,-1.25,1.25],H:361,s:[S('P',-20,200,70,{...DEG,n:'\\mathrm{P}\\text{の位置}'})],
  d(g,{P}){const p=a=>[Math.cos(a*R),Math.sin(a*R)],A=p(210),B=p(330),Q=p(P);g.cir(0,0,1);g.par(t=>[Math.cos(t),Math.sin(t)],210*R,330*R,RED,4);g.seg(0,0,...A,BLUE,2);g.seg(0,0,...B,BLUE,2);g.seg(...Q,...A);g.seg(...Q,...B);g.pt(0,0,'O',BLUE);g.pt(...A,'A',INK,-14,8);g.pt(...B,'B',INK,14,8);g.pt(...Q,'P',INK,Q[0]*14,-Q[1]*14+4);g.tx(0,0,'120°',0,26,BLUE);const m=[-Q[0]*.24,(-1-Q[1])*.24*.9];g.tx(Q[0]+m[0],Q[1]+m[1],'60°',0,6)},
  t:()=>'P を動かしても，赤い弧 AB に対する円周角は $60^\\circ$ のままで，中心角 $120^\\circ$ の半分である。'},
 {h:'2つの円の位置関係',a:'2つの円の位置関係',v:[-3.6,7.2,-3.4,3.4],H:246,s:[S('d',0,5.5,3.5,{st:.1})],
  d(g,{d}){g.cir(0,0,3);g.cir(d,0,1.5,RED);g.seg(0,0,d,0,SUB,1.5,'5 4');g.pt(0,0,'O',INK,0,20);if(d>.3)g.pt(d,0,"O'",RED,0,20);const x=d?(d*d+9-2.25)/(2*d):9,h=9-x*x;if(d&&h>-1e-9){const y=Math.sqrt(Math.max(0,h));g.pt(x,y,'',BLUE);if(y>1e-6)g.pt(x,-y,'',BLUE)}},
  t:({d})=>`半径は $3$ と $1.5$，中心の距離は $d=${n1(d)}$。${near(d,4.5)?'$d=3+1.5$ なので外接する。':near(d,1.5)?'$d=3-1.5$ なので内接する。':d>4.5?'$d>3+1.5$ なので，互いに外部にある。':d<1.5?'$d<3-1.5$ なので，小さい円は大きい円の内部にある。':'$3-1.5<d<3+1.5$ なので，2点で交わる。'}`}],
// 数学Ⅱ
'4251a8fe39d981609356c52e41399371':[{h:'円と直線の位置関係',a:'円と直線の位置関係',v:[-4.2,4.2,-3.6,3.6],H:334,s:[S('k',-3,3,1)],
  d(g,{k}){g.axes();g.cir(0,0,2);g.fn(x=>(5*k-3*x)/4,-5,5);const f=[.6*k,.8*k];if(k)g.seg(0,0,...f,BLUE,3);if(Math.abs(k)<=2+1e-9){const h=Math.sqrt(Math.max(0,4-k*k));g.pt(f[0]+.8*h,f[1]-.6*h,'',RED);if(h>1e-6)g.pt(f[0]-.8*h,f[1]+.6*h,'',RED)}},
  t:({k})=>{const a=Math.abs(k);return `円 $x^2+y^2=4$ と直線 $3x+4y=5k$。中心と直線の距離（青）は $d=|k|=${n1(a)}$，半径は $2$ なので，${near(a,2)?'接する':a<2?'異なる2点で交わる':'共有点はない'}。`}}],
'4251a8fe39d981ae88efd6f4405dfa10':[{h:'動点によって定まる軌跡',a:'中点の軌跡',v:[-3,7,-3.4,3.4],H:265,s:[S('θ',0,360,60,{...DEG,n:'\\theta'})],
  d(g,{θ}){const Q=[2*Math.cos(θ*R),2*Math.sin(θ*R)],P=[(Q[0]+6)/2,Q[1]/2];g.axes();g.cir(0,0,2,PALE);g.seg(6,0,...Q,SUB,1.5);if(θ)g.par(t=>[3+Math.cos(t),Math.sin(t)],0,θ*R,RED,3);g.pt(6,0,'A',INK,0,20);g.pt(...Q,'Q');g.pt(...P,'P',RED)},
  t:()=>'Q が円 $x^2+y^2=4$ の上を1周すると，$\\mathrm{A}(6,\\ 0)$ と Q の中点 P は，円 $(x-3)^2+y^2=1$ をかく。'},
 {h:'領域における最大・最小',a:'領域と直線x+y=k',v:[-1,5.5,-1,6],H:420,s:[S('k',0,6,3)],
  d(g,{k}){g.poly([[0,0],[3,0],[2,3],[0,4]],BLUE,.2);g.axes();g.par(t=>[[0,0],[3,0],[2,3],[0,4],[0,0]][Math.min(4,Math.round(t))],0,4,BLUE,2);g.fn(x=>k-x,-1,6,RED,3);g.pt(2,3,'(2, 3)',INK,30,0)},
  t:({k})=>`直線 $x+y=${n1(k)}$ は${k>5+1e-9?'領域と共有点をもたないので，$x+y$ はこの値をとれない。':near(k,5)?'点 $(2,\\ 3)$ だけで領域と交わる。これが $x+y$ の最大値である。':near(k,0)?'原点だけで領域と交わる。これが $x+y$ の最小値である。':'領域と共有点をもつので，$x+y$ はこの値をとれる。'}`}],
'4251a8fe39d981838ae2fda7ee7a44a1':[{h:'4　三角関数のグラフ',a:'単位円とサインのグラフ',v:[-2.4,6.8,-1.75,1.75],H:148,s:[S('θ',0,360,60,{...DEG,n:'\\theta'})],
  d(g,{θ}){const t=θ*R,s=Math.sin(t),c=Math.cos(t)-1.2;g.cir(-1.2,0,1,INK,2);g.seg(-2.4,0,6.8,0,SUB,1);g.seg(.2,-1.5,.2,1.5,SUB,1);g.par(u=>[.2+u,Math.sin(u)],0,2*Math.PI,PALE,2);if(θ)g.par(u=>[.2+u,Math.sin(u)],0,t,INK,3);g.seg(-1.2,0,c,s);g.seg(c,0,c,s,RED,4);g.seg(.2+t,0,.2+t,s,RED,4);g.seg(c,s,.2+t,s,SUB,1,'4 4');g.pt(c,s,'');g.pt(.2+t,s,'');g.tx(.2+Math.PI,0,'π',0,17);g.tx(.2+2*Math.PI,0,'2π',0,17)},
  t:({θ})=>`左の単位円の点の高さ（赤）を，右へ角の順に並べたものが $y=\\sin\\theta$ のグラフである。いまの高さは $${n1(Math.sin(θ*R))}$。`},
 {h:'いろいろな三角関数のグラフ',a:'いろいろなサインのグラフ',v:[-1,7.2,-3.4,3.4],H:320,s:[S('A',.5,3,2,{st:.5}),S('k',.5,3,1,{st:.5}),S('α',0,6,0,{st:1,n:'\\alpha',f:v=>['0','π/6','π/3','π/2','2π/3','5π/6','π'][v]})],
  d(g,{A,k,α}){const al=α*Math.PI/6;g.axes('θ');g.fn(Math.sin,-1,7.2,PALE,2);g.fn(x=>A*Math.sin(k*(x-al)),-1,7.2,INK,3);g.pt(al,0,'',RED);g.tx(Math.PI,0,'π',0,17);g.tx(2*Math.PI,0,'2π',0,17)},
  t:({A,k,α})=>`$y=A\\sin k(\\theta-\\alpha)$。値は $-${n1(A)}$ から $${n1(A)}$ まで動き，周期は $${near(k,1)?'2\\pi':near(k,2)?'\\pi':near(k,.5)?'4\\pi':`\\dfrac{${near(k,1.5)?4:near(k,2.5)?4:2}\\pi}{${near(k,1.5)?3:near(k,2.5)?5:3}}`}$ である。赤い点が，もとのグラフの原点を右へ $\\alpha$ だけ動かした点になる。`}],
'4251a8fe39d981c39135d96431ec3be5':[{h:'3　指数関数',a:'指数関数のグラフ',v:[-4,4,-1,7],H:390,s:[S('a',.2,4,2)],
  d(g,{a}){g.axes();g.fn(x=>a**x,-4,4,INK,3);g.pt(0,1,'1',RED,-12,-4);g.pt(1,a,'a',BLUE,12,-6);g.seg(1,0,1,a,BLUE,1.5,'4 4')},
  t:({a})=>near(a,1)?'$a=1$ では $y=1$ の直線になるので，指数関数とはいわない。':`$y=${n1(a)}^x$ は，$x$ が増えると$${''}$${a>1?'増加':'減少'}する（底が $1$ より${a>1?'大きい':'小さい'}）。$a$ を変えても点 $(0,\\ 1)$ は必ず通り，$x$ 軸が漸近線になる。`.replace('$$','')}],
'4251a8fe39d9817eba59c1511b01d2bd':[{h:'微分係数と接線',a:'割線が接線に近づく様子',v:[-1.5,3.6,-1.5,8],H:400,s:[S('h',.05,1.5,1.5,{st:.05})],
  d(g,{h}){g.axes();g.fn(x=>x*x,-1.5,3.6,INK,2.5);g.fn(x=>2*x-1,-2,4,PALE,2);g.fn(x=>(2+h)*(x-1)+1,-2,4,RED,2.5);g.pt(1,1,'A',INK,14,14);g.pt(1+h,(1+h)**2,'B',RED,-14,-6)},
  t:({h})=>`$y=x^2$ 上の $\\mathrm{A}(1,\\ 1)$ と，$x$ 座標が $1+h$ の点 B を結ぶ直線の傾きは $2+h=${n1(2+h)}$。$h$ を $0$ に近づけると，傾き $2$ の接線（灰色）に近づく。`}],
'4251a8fe39d981c7870bee39b314b958':[{h:'方程式の実数解の個数',a:'3次関数と直線y=kの共有点',v:[-3,3,-4,4],H:390,s:[S('k',-3,3,1)],
  d(g,{k}){g.axes();const f=x=>x**3-3*x;g.fn(f,-3,3);g.seg(-3,k,3,k,RED,2.5);let r=[];if(near(Math.abs(k),2))r=k>0?[-1,2]:[1,-2];else{let p=-3;for(let i=1;i<=600;i++){const x=-3+i*.01;if((f(p)-k)*(f(x)-k)<=0&&f(p)!==k){let a=p,b=x;for(let j=0;j<30;j++){const m=(a+b)/2;(f(a)-k)*(f(m)-k)<=0?b=m:a=m}r.push(a)}p=x}}r.forEach(x=>g.pt(x,k,'',RED))},
  t:({k})=>`$x^3-3x=k$ の実数解は，$y=x^3-3x$ と直線 $y=k$ の共有点の $x$ 座標である。$k=${n1(k)}$ のとき，解は${near(Math.abs(k),2)?2:Math.abs(k)<2?3:1}個。`}],
'4251a8fe39d981abab0feccc3be8a622':[{h:'3　面積と定積分',a:'面積と定積分',v:[-.6,2.9,-.8,6],H:380,s:[S('t',.1,2,1)],
  d(g,{t}){const f=x=>x*x+1,ps=[[0,0]];for(let i=0;i<=40;i++)ps.push([t*i/40,f(t*i/40)]);ps.push([t,0]);g.poly(ps,BLUE,.3);g.axes();g.fn(f,-.6,2.9);g.seg(t,0,t,f(t),BLUE,2);g.tx(t,0,'t',0,17)},
  t:({t})=>`$y=x^2+1$ と $x$ 軸の間の，$0\\leqq x\\leqq t$ の部分の面積は $\\displaystyle\\int_0^t(x^2+1)\\,dx=\\frac{t^3}{3}+t$。$t=${n1(t)}$ では約 $${n1(t**3/3+t)}$ である。`}],
// 数学Ⅲ
'4261a8fe39d981098c5ce81988860fe3':[{h:'$y=\\dfrac k{x-p}+q$',a:'分数関数のグラフ',v:[-6,6,-5,5],H:325,s:[S('k',-4,4,2,{st:.5}),S('p',-3,3,1,{st:.5}),S('q',-3,3,1,{st:.5})],
  d(g,{k,p,q}){g.axes();g.seg(p,-5,p,5,RED,1.5,'6 5');g.seg(-6,q,6,q,RED,1.5,'6 5');if(k){g.fn(x=>k/(x-p)+q,-6,p-.02);g.fn(x=>k/(x-p)+q,p+.02,6)}},
  t:({k,p,q})=>k?`漸近線（赤）は $x=${n1(p)}$ と $y=${n1(q)}$。$k${k>0?'>':'<'}0$ なので，グラフは漸近線から見て${k>0?'右上と左下':'左上と右下'}にある。`:'$k=0$ では分数関数にならない。'},
 {h:'発展　文字を含む直線との共有点',a:'無理関数と直線の共有点',v:[-1.5,5,-2,3.6],H:336,s:[S('k',-1.5,1,.15,{st:.05})],
  d(g,{k}){g.axes();g.fn(Math.sqrt,0,5,INK,3);g.fn(x=>x+k,-2,6,RED,2.5);const D=1-4*k;if(D>=-1e-9){const r=Math.sqrt(Math.max(0,D));[...new Set([(1+r)/2,(1-r)/2])].forEach(u=>{if(u>=-1e-9)g.pt(u*u,u,'',BLUE)})}},
  t:({k})=>`$y=\\sqrt{x}$ と $y=x${k?sg(k):''}$ の${cnt(k>.25+1e-9?0:near(k,.25)?1:k>=-1e-9?2:1)}。$k=\\dfrac14$ で接し，$k=0$ で直線が端の点 $(0,\\ 0)$ を通る。`}],
'4261a8fe39d981629801e67f6e79de2f':[{h:'区分求積法',a:'区分求積法',v:[-.12,1.12,-.12,1.12],H:390,s:[S('n',1,50,5,{st:1})],
  d(g,{n}){for(let k=1;k<=n;k++)g.poly([[(k-1)/n,0],[(k-1)/n,(k/n)**2],[k/n,(k/n)**2],[k/n,0]],BLUE,k%2?.4:.25);g.axes();g.fn(x=>x*x,0,1.1,INK,3);g.tx(1,0,'1',0,17)},
  t:({n})=>`$y=x^2$ を幅 $\\frac1n$ の長方形 $${n}$ 個で覆うと，面積の和は約 $${Math.round((n+1)*(2*n+1)/(6*n*n)*1e4)/1e4}$。$n$ を大きくすると $\\int_0^1x^2\\,dx=\\frac13$ に近づく。`}],
// 数学C
'4281a8fe39d981bb8e5cea8c22473c9b':[{h:'内積の定義',a:'内積となす角',v:[-2.6,3.8,-.7,2.6],H:201,s:[S('θ',0,180,50,{...DEG,n:'\\theta'})],
  d(g,{θ}){const c=2*Math.cos(θ*R),s=2*Math.sin(θ*R);if(θ!==90)g.seg(0,0,c,0,RED,6);g.arr(0,0,3,0);g.arr(0,0,c,s,BLUE);g.seg(c,s,c,0,SUB,1.5,'4 4');g.tx(3,0,'a',0,-10);g.tx(c,s,'b',c<0?-10:12,-4,BLUE)},
  t:({θ})=>`$|\\vec a|=3$，$|\\vec b|=2$ のとき $\\vec a\\cdot\\vec b=3\\times2\\cos\\theta=${n1(6*Math.cos(θ*R))}$。$2\\cos\\theta$ は $\\vec b$ の影（赤）の符号つきの長さで，$\\theta>90^\\circ$ では負になる。`}],
'4281a8fe39d981988597e3775e6667a6':[{h:'点の存在範囲',a:'sとtで決まる点P',v:[-1.8,6,-1.6,4.4],H:300,s:[S('s',-.5,1.5,.4),S('t',-.5,1.5,.3)],
  d(g,{s,t}){const A=[3,.4],B=[1,2.6],P=[s*A[0]+t*B[0],s*A[1]+t*B[1]];g.poly([[0,0],A,B],BLUE,.2);g.fn(x=>A[1]+(x-A[0])*(B[1]-A[1])/(B[0]-A[0]),-2,6,PALE,1.5);g.arr(0,0,...A);g.arr(0,0,...B);g.seg(s*A[0],s*A[1],...P,SUB,1.5,'4 4');g.seg(t*B[0],t*B[1],...P,SUB,1.5,'4 4');g.tx(0,0,'O',-10,14);g.tx(...A,'A',12,6);g.tx(...B,'B',0,-9);g.pt(...P,'P',RED)},
  t:({s,t})=>{const u=Math.round((s+t)*10)/10;return `$\\overrightarrow{\\mathrm{OP}}=s\\overrightarrow{\\mathrm{OA}}+t\\overrightarrow{\\mathrm{OB}}$ で $s+t=${n1(u)}$。${near(u,1)?'直線 AB 上'+(s>=0&&t>=0?'（線分 AB 上）':'（線分 AB の外）')+'にある。':s>=0&&t>=0&&u<1?'$s\\geqq0,\\ t\\geqq0,\\ s+t\\leqq1$ なので，△OAB の周か内部にある。':'△OAB の外にある。'}`}}],
'4281a8fe39d981a6ae79e6450c1a2fb3':[{h:'積の図形的意味',a:'複素数の積は回転と拡大',v:[-4.2,4.2,-4,4],H:371,s:[S('r',.5,2,1.5),S('θ',0,360,60,{st:5,u:'°',n:'\\theta'})],
  d(g,{r,θ}){const a=30*R,b=a+θ*R,m=1.8;g.axes('実軸','虚軸');g.cir(0,0,m,PALE,1.5,'4 4');g.arr(0,0,m*Math.cos(a),m*Math.sin(a));g.arr(0,0,r*m*Math.cos(b),r*m*Math.sin(b),RED);if(θ)g.par(t=>[.7*Math.cos(t),.7*Math.sin(t)],a,b,BLUE,2);g.tx(m*Math.cos(a),m*Math.sin(a),'z',12,-4);g.tx(r*m*Math.cos(b),r*m*Math.sin(b),'αz',Math.cos(b)<0?-14:14,Math.sin(b)<0?16:-6,RED)},
  t:({r,θ})=>`$\\alpha=${n1(r)}(\\cos${θ}^\\circ+i\\sin${θ}^\\circ)$ を掛けると，$z$ は原点のまわりに $${θ}^\\circ$ 回転し，原点からの距離が $${n1(r)}$ 倍になる。`}],
'4281a8fe39d981a6a1f9d75210fcc6c8':[{h:'楕円の定義',a:'焦点からの距離の和',v:[-6,6,-4.8,4.8],H:312,s:[S('t',0,360,60,{...DEG,n:'\\mathrm{P}\\text{の位置}'})],
  d(g,{t}){const P=[5*Math.cos(t*R),4*Math.sin(t*R)];g.par(u=>[5*Math.cos(u),4*Math.sin(u)],0,2*Math.PI);g.seg(3,0,...P,RED,2.5);g.seg(-3,0,...P,BLUE,2.5);g.pt(3,0,'F',RED,0,20);g.pt(-3,0,"F'",BLUE,0,20);g.pt(...P,'P')},
  t:({t})=>{const a=Math.round((5-3*Math.cos(t*R))*10)/10;return `$\\mathrm{PF}\\fallingdotseq${n1(a)}$，$\\mathrm{PF'}\\fallingdotseq${n1(10-a)}$。P がどこにあっても，和は $10$ で変わらない。`}}],
'4281a8fe39d98133b890cae38df99b8a':[{h:'サイクロイド',a:'サイクロイド',v:[-1.3,14,-.6,2.7],H:105,s:[S('θ',0,720,200,{st:5,u:'°',n:'\\theta'})],
  d(g,{θ}){const t=θ*R;g.seg(-2,0,14,0,SUB,1.5);g.cir(t,1,1,BLUE,1.5);if(θ)g.par(u=>[u-Math.sin(u),1-Math.cos(u)],0,t,RED,3);g.seg(t,1,t-Math.sin(t),1-Math.cos(t),BLUE,1.5);g.pt(t-Math.sin(t),1-Math.cos(t),'',RED)},
  t:()=>'円が直線の上をすべらずに転がるとき，円周上の1点（赤）がかく曲線がサイクロイドである。円が進んだ距離は，転がった弧の長さに等しい。'}]
};
const go=(sheet,id)=>{(F[id]||[]).forEach(f=>{
  const h=[...sheet.querySelectorAll('h2,h3')].find(h=>h.textContent.trim().startsWith(f.h));if(!h)return console.warn('図の見出しがない',f.h);
  // 何の話か分かってから図を見せる。先に定義があれば定義の後ろ，なければ最初の例題の後ろ，例題もなければ最初の枠，枠もなければ最初の文の後ろに置く
  const part=[];for(let x=h.nextElementSibling;x;x=x.nextElementSibling){if(/^H[1-3]$/.test(x.tagName)){if(part.length)break;continue}part.push(x)}
  const box=part.find(x=>x.classList.contains('prop')),q=part.find(x=>x.classList.contains('ex')),ph=box&&box.querySelector('.ph');
  let e=(ph&&/^定義/.test(ph.textContent.trim())&&!(q&&part.indexOf(q)<part.indexOf(box))?box:0)||q||box||part.find(x=>x.tagName==='P'&&/[。．）]$/.test(x.textContent.trim()))||h;
  while(e.nextElementSibling&&e.nextElementSibling.classList.contains('mv'))e=e.nextElementSibling;
  e.after(make(f));
})};
go.F=F;go.make=make;const ex=(x,p)=>Math.abs(x*p-Math.round(x*p))<1e-7,ap=x=>(ex(x,100)?'=':'\\fallingdotseq')+n1(x),yk=x=>(ex(x,100)?'':'約 ')+`$${n1(x)}$`,cf=a=>near(a,1)?'':near(a,-1)?'-':n1(a);
go.k={ap,yk,cf,S,DEG,R,near,n1,sg,cnt,RED,BLUE,INK,SUB,PALE};
go.add=(id,a)=>{F[id]=(F[id]||[]).concat(a)};return go;
})();
