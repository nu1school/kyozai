'use strict';
// 確認テスト。問題は ktest-1.js〜 にあり，KTest.add(科目,章,節,暗記,計算) で登録する。
//  暗記：1行1問「命題番号|問|答」。行頭が ~ のものは「左辺|右辺」で，両向きに2問になる。
//  計算：[命題番号,'題名',r=>[問,答]]。r で乱数を取るので，開くたびに数字が変わる。
window.KTest=(function(){
const D={};
const mac=s=>String(s).replace(/\\(sin|cos|tan|log)(?=[xt])/g,'\\$1 ').replace(/\\abs\{((?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*)\}/g,'\\lvert $1\\rvert ').replace(/\\ora\{([^{}]*)\}/g,'\\overrightarrow{\\mathrm{$1}}').replace(/\\([CPH])\{([^{}]*)\}\{([^{}]*)\}/g,(m,k,a,b)=>`{}_{${a}}\\mathrm{${k==='H'?'H':k}}_{${b}}`);
function add(subj,ch,sec,memo,drill){
  const m=[];
  memo.trim().split('\n').forEach(l=>{l=l.trim();if(!l)return;
    const two=l[0]==='~',p=(two?l.slice(1):l).split('|').map(x=>x.trim());
    if(p.length<3)throw new Error('確認テストの行がおかしい '+l);
    const n=p[0],q=p[1],a=p.slice(2).join('|');
    if(two){m.push({n,q:`$${q}=\\ ?$`,a:`$${a}$`});m.push({n,q:`$${a}=\\ ?$`,a:`$${q}$`})}
    else m.push({n,q,a});
  });
  D[subj+ch+'-'+sec]={memo:m,drill:drill||[]};
}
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

// ---- 画面 ----
const KEY='kyozai-ktest';let st={};try{st=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
const PER=10;
const keyOf=(subj,chap,sec)=>{const c=chap.match(/第(\d+)章/),x=sec.match(/第(\d+)節/);return subj+(c?+c[1]:0)+'-'+(x?+x[1]:0)};
const get=k=>D[k];
const sheets=k=>Math.ceil(D[k].memo.length/PER);
const chunk=(k,i)=>{const n=D[k].memo.length,c=sheets(k),a=Math.floor(n*i/c),b=Math.floor(n*(i+1)/c);return Array.from({length:b-a},(_,j)=>a+j)};
function done(k){const s=st[k]||{},t=D[k];const m=Array.from({length:sheets(k)},(_,i)=>'m'+i).filter(x=>s[x]&&s[x].ok).length,d=t.drill.filter((_,i)=>s['d'+i]&&s['d'+i].ok).length;return {a:m+d,b:sheets(k)+t.drill.length}}
function drillItems(k,i,n){
  const [no,t,f]=D[k].drill[i],r=rng(Math.floor(Math.random()*2e9)+1),out=[],seen=new Set();
  for(let c=0;c<n*40&&out.length<n;c++){r.i=out.length;const x=f(r);if(!x||seen.has(x[0]))continue;seen.add(x[0]);out.push({n:no,q:x[0],a:x[1]})}
  return out;
}
function build(k,mode){
  const t=D[k],pick=a=>a.map(i=>({...t.memo[i],id:i}));let m;
  if((m=mode.match(/^m(\d+)$/)))return {name:`暗記 ${+m[1]+1}枚目`,items:rng(Math.random()*2e9|1).sh(pick(chunk(k,+m[1])))};
  if((m=mode.match(/^d(\d+)$/)))return {name:t.drill[+m[1]][1],items:drillItems(k,+m[1],PER)};
  if(mode==='bad')return {name:'×だった暗記',items:rng(Math.random()*2e9|1).sh(pick(Object.keys((st[k]||{}).bad||{}).map(Number).filter(i=>t.memo[i])))};
  if(mode==='all')return {name:'暗記を全部',items:rng(Math.random()*2e9|1).sh(pick(t.memo.map((_,i)=>i)))};
  const r=rng(Math.random()*2e9|1),mm=r.sh(t.memo.map((_,i)=>i)).slice(0,t.drill.length?10:20);let ds=[];
  if(t.drill.length)for(let j=0;j<10;j++)ds.push(...drillItems(k,j%t.drill.length,1));
  return {name:'まとめ',items:[...pick(mm),...ds]};
}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const tx=s=>esc(mac(s)).replace(/\\br/g,'<br>');
function menu(k,id){
  const t=D[k],s=st[k]||{},bad=Object.keys(s.bad||{}).filter(i=>t.memo[i]).length;
  const b=(m,name,sub)=>`<button type="button" class="kt-b${s[m]&&s[m].ok?' ok':''}" data-m="${m}"><b>${name}</b><span>${s[m]?(s[m].ok?'全問○':`前回 ${s[m].o}/${s[m].n}`):sub}</span></button>`;
  return `<p>答えを頭の中か紙に出してから「答え」を押し，自分で○×をつけます。全問○になるまで，同じ枚をくり返します。</p>
  <h2>暗記</h2><div class="kt-g">${Array.from({length:sheets(k)},(_,i)=>b('m'+i,`${i+1}枚目`,chunk(k,i).length+'問')).join('')}</div>
  <div class="kt-g">${bad?`<button type="button" class="kt-b bad" data-m="bad"><b>×だけ</b><span>${bad}問</span></button>`:''}<button type="button" class="kt-b" data-m="all"><b>全部まぜる</b><span>${t.memo.length}問</span></button></div>
  ${t.drill.length?`<h2>計算</h2><p>1枚10問です。もう1枚を選ぶと，数字が変わります。</p><div class="kt-g wide">${t.drill.map((d,i)=>b('d'+i,tx(d[1]),'まだ')).join('')}</div>`:''}
  <h2>まとめ</h2><div class="kt-g"><button type="button" class="kt-b${s.mix&&s.mix.ok?' ok':''}" data-m="mix"><b>まぜて20問</b><span>${s.mix?(s.mix.ok?'全問○':`前回 ${s.mix.o}/${s.mix.n}`):'まだ'}</span></button></div>`;
}
function sheet(el,k,mode,ctx,fixed){
  const B=fixed||build(k,mode),its=B.items,res=its.map(()=>null);
  el.innerHTML=`<div class="kt-top"><button type="button" class="kt-back">一覧へ</button><b>${tx(B.name)}</b><span class="kt-s">0/${its.length}</span></div>
  <ol class="kt-l">${its.map((x,i)=>`<li data-i="${i}"><div class="kq">${tx(x.q)}</div><button type="button" class="ka-b">答え</button><div class="ka" hidden><div>${tx(x.a)}</div><div class="kr"><button type="button" data-r="1" aria-label="○">○</button><button type="button" data-r="0" aria-label="×">×</button>${ctx.prop(x.n)?`<a href="#/q/${ctx.prop(x.n)}">命題を見る</a>`:''}</div></div></li>`).join('')}</ol>
  <div class="kt-end"></div><div class="kt-g kt-pr"><button type="button" class="kt-b" data-p="1"><b>印刷する</b><span>問題と答え</span></button></div>
  <div class="kt-ans"><h2>答え</h2><ol>${its.map(x=>`<li>${tx(x.a)}</li>`).join('')}</ol></div>`;
  ctx.typeset(el);
  const end=()=>{
    const o=res.filter(x=>x===1).length,d=res.filter(x=>x!==null).length;el.querySelector('.kt-s').textContent=`${d}/${its.length}`;
    if(d<its.length){el.querySelector('.kt-end').innerHTML='';return}
    const ok=o===its.length;
    if(!fixed&&mode!=='bad'&&mode!=='all'){st[k]=st[k]||{};const old=st[k][mode];st[k][mode]={o,n:its.length,ok:ok||!!(old&&old.ok)};save()}
    el.querySelector('.kt-end').innerHTML=`<p class="kt-r">${ok?`${its.length}問すべて○でした。`:`○${o}　×${its.length-o}`}</p><div class="kt-g">${ok?'':`<button type="button" class="kt-b bad" data-x="1"><b>×だけもう一度</b><span>${its.length-o}問</span></button>`}<button type="button" class="kt-b" data-n="1"><b>${mode[0]==='d'||mode==='mix'?'もう1枚':'もう一度'}</b><span>${mode[0]==='d'?'数字を変えて':'順番を変えて'}</span></button><button type="button" class="kt-b" data-back="1"><b>一覧へ</b><span>ほかの枚を選ぶ</span></button></div>`;
  };
  el.onclick=e=>{
    const t=e.target.closest('button');if(!t)return;const li=t.closest('li[data-i]');
    if(t.classList.contains('ka-b')){t.hidden=true;li.querySelector('.ka').hidden=false;if(ctx.tidy)ctx.tidy(li);return}
    if(t.dataset.r!=null&&li){const i=+li.dataset.i,v=+t.dataset.r;res[i]=v;li.dataset.v=v;
      const id=its[i].id;if(id!=null){st[k]=st[k]||{};const b=st[k].bad=st[k].bad||{};if(v)delete b[id];else b[id]=1;save()}
      end();return}
    if(t.dataset.p){window.print();return}
    if(t.dataset.x){sheet(el,k,mode,ctx,{name:B.name,items:its.filter((_,i)=>res[i]===0)});scrollTo(0,0);return}
    if(t.dataset.n){sheet(el,k,mode,ctx);scrollTo(0,0);return}
    if(t.dataset.back||t.classList.contains('kt-back')){home(el,k,ctx);scrollTo(0,0)}
  };
}
function home(el,k,ctx){el.innerHTML=menu(k);ctx.typeset(el);el.onclick=e=>{const b=e.target.closest('[data-m]');if(b){sheet(el,k,b.dataset.m,ctx);scrollTo(0,0)}}}
return {add,get,keyOf,home,done,h,D,drillItems,mac};
})();
