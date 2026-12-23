// 点検モード：本文の行を押すと印が付き，あとでまとめてコピーできる。
// アドレスに ?check=1 を付けて開いたときだけ動く（ふだんの画面には何も出ない）。印は端末の中だけに残る。
(()=>{
const K='kyozai-check';let on=false,L=[];
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},set=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
if(/[?&]check=1/.test(location.search))set(K+'-on','1');
on=get(K+'-on')==='1'||/[?&]check=1/.test(location.search);if(!on)return;
try{L=JSON.parse(get(K)||'[]')}catch(e){}
const SEL='p,li,.eq,h2,h3,figure,td';
const text=e=>{const c=e.cloneNode(true);c.querySelectorAll('.katex').forEach(k=>{const a=k.querySelector('annotation');k.replaceWith(a?'$'+a.textContent+'$':k.textContent)});const i=c.querySelector('img');return (c.textContent.trim()||(i?'図 '+i.getAttribute('src').split('/').pop():'')).replace(/\s+/g,' ')};
const where=e=>{const s=document.querySelector('#book .sheet'),h=s&&s.querySelector('h1');let near='';
  if(s)for(const b of s.querySelectorAll('.prop .ph,.ex .no,.ex>p:first-child>b:first-child')){if(b.compareDocumentPosition(e)&(Node.DOCUMENT_POSITION_FOLLOWING|Node.DOCUMENT_POSITION_CONTAINED_BY))near=text(b).slice(0,30)}
  const c=s&&s.querySelector('.crumb');return [c?c.textContent.replace(/^教科書 › /,'').trim():'',h?h.textContent.trim():'',near].filter(Boolean).join('／')};
const block=t=>{const s=t.closest&&t.closest('#book .sheet');if(!s||t.closest('a,button,summary,select,input,.crumb,.inlist,.pf'))return null;const b=t.closest(SEL);return b&&s.contains(b)?b:null};
const css=document.createElement('style');css.textContent='.ck-on{background:#ffe9a8!important;box-shadow:0 0 0 4px #ffe9a8}#ckbar{position:fixed;left:0;right:0;bottom:0;z-index:99;display:flex;gap:8px;align-items:center;justify-content:center;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:#2b2520;color:#fff;font:15px/1.4 sans-serif}#ckbar button{font:inherit;padding:8px 14px;border-radius:18px;border:1px solid #8a7f70;background:none;color:#fff}#ckbar .m{background:#f3ead8;color:#2b2520}#book{padding-bottom:80px}';document.head.append(css);
const bar=document.createElement('div');bar.id='ckbar';document.body.append(bar);
const save=()=>{set(K,JSON.stringify(L));draw()};
const draw=()=>{bar.innerHTML=`<span>印 ${L.length}</span><button class="m" data-a="copy">コピー</button><button data-a="clear">印を消す</button><button data-a="end">終わる</button>`};
const paint=()=>{const m=new Set(L.filter(x=>x.u===location.hash).map(x=>x.t));document.querySelectorAll('#book .sheet '+SEL.split(',').join(',#book .sheet ')).forEach(e=>{if(e.closest('.ck-on')!==e&&e.querySelector('.ck-on'))return;e.classList.toggle('ck-on',m.size>0&&m.has(text(e)))})};
document.addEventListener('click',e=>{const b=block(e.target);if(!b)return;const t=text(b);if(!t)return;const i=L.findIndex(x=>x.u===location.hash&&x.t===t);if(i<0)L.push({u:location.hash,w:where(b),t});else L.splice(i,1);b.classList.toggle('ck-on',i<0);save()});
bar.addEventListener('click',async e=>{const a=e.target.dataset.a;
  if(a==='copy'){if(!L.length)return;const s='教科書の点検で印を付けた所\n'+L.map((x,i)=>`${i+1}. ${x.w}\n   ${x.t.slice(0,160)}`).join('\n');
    try{await navigator.clipboard.writeText(s)}catch(_){const t=document.createElement('textarea');t.value=s;document.body.append(t);t.select();document.execCommand('copy');t.remove()}
    e.target.textContent='コピーした';setTimeout(draw,1500)}
  if(a==='clear'){if(e.target.dataset.c){L=[];save();paint()}else{e.target.dataset.c=1;e.target.textContent='もう一度押すと消える'}}
  if(a==='end'){set(K+'-on',null);location.href=location.pathname+location.hash}});
draw();let tm;new MutationObserver(()=>{clearTimeout(tm);tm=setTimeout(paint,400)}).observe(document.getElementById('book')||document.body,{childList:true,subtree:true});
})();
