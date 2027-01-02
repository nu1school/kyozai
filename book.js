'use strict';
// 教科書と命題マップ。データは data/ に Notion から書き出したもの（tools/notion_export.py）。
window.KyozaiBook=(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SYM={o:'○',t:'△',x:'×'};
const MKEY='kyozai-marks';
let toc=null,ref=[],props=[],byId={},secs={},order=[],ready=null;
let marks={};try{marks=JSON.parse(localStorage.getItem(MKEY)||'{}')}catch(e){}
const saveMarks=()=>{try{localStorage.setItem(MKEY,JSON.stringify(marks))}catch(e){}};

// ---- 合言葉（問題集の問題を開く鍵） ----
let cmeta=null,ckey=null;
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function initKey(){
  try{cmeta=await getJSON('data/crypt.json')}catch(e){cmeta=null;return}
  try{const raw=localStorage.getItem('kyozai-key');if(raw)ckey=await crypto.subtle.importKey('raw',b64(raw),'AES-GCM',false,['decrypt'])}catch(e){ckey=null}
}
async function decrypt(s,k){const r=b64(s);return new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:r.slice(0,12)},k||ckey,r.slice(12)))}
async function body(d){
  let h=d&&d.html||'';
  if(d&&d.enc&&ckey){try{h=await decrypt(d.enc)}catch(e){}}
  return foldAnswers(dropSource(h));
}
// 引用元の問題集を示す文は出さない（「（問題集 例題10）」「類題：問題集 練習11…」など）
function dropSource(h){
  h=h.replace(/（）/g,'').replace(/（\s*第\d+章(?:[^（）]|（[^（）]*）)*をもとに作成）/g,'');
  if(!/問題集/.test(h))return h;
  h=h.replace(/<p>(?:(?!<\/p>)[\s\S])*?(類題|参考|関連)\s*[：:]\s*問題集(?:(?!<\/p>)[\s\S])*<\/p>/g,'');
  h=h.replace(/（(?:[^（）]|（[^（）]*）)*?問題集(?:[^（）]|（[^（）]*）)*）/g,'').replace(/\([^()（）]*?問題集[^()（）]*\)/g,'');
  h=h.replace(/[^。>]*問題集[^。<]*。/g,'');   // 「問題集の解答は…」のような文
  return h;
}
// 例題の中で「解答」の段落から下がそのまま並んでいるものは，折りたたみにする
function foldAnswers(h){
  if(!/解答/.test(h))return h;
  const t=document.createElement('div');t.innerHTML=h;
  t.querySelectorAll('.ex,.note').forEach(box=>{
    if(box.querySelector(':scope > details'))return;
    const kids=[...box.children];
    const i=kids.findIndex(el=>el.tagName==='P'&&/^\s*(解答|解)\s*$/.test(el.textContent));
    if(i<1)return;
    const det=document.createElement('details'),sm=document.createElement('summary');
    sm.textContent='解答を見る';det.appendChild(sm);
    kids.slice(i+1).forEach(el=>det.appendChild(el));
    kids[i].replaceWith(det);
  });
  // 解答の文が見出しの側に入っているものは，中へ移す
  t.querySelectorAll('details>summary').forEach(sm=>{
    const br=sm.querySelector(':scope > br');if(!br||!/^\s*解答?/.test(sm.textContent))return;
    const p=document.createElement('p');while(br.nextSibling)p.appendChild(br.nextSibling);br.remove();sm.after(p);
  });
  t.querySelectorAll('details>summary').forEach(sm=>{if(/^\s*解答\s*$/.test(sm.textContent))sm.textContent='解答を見る'});
  return t.innerHTML;
}
const lockBar=d=>d&&d.enc&&!ckey?`<div class="lock">問題集の問題は，合言葉を入れると表示されます。<button type="button" class="unlock">合言葉を入れる</button></div>`:'';
function askPass(){
  if(document.getElementById('passDlg'))return;
  document.body.insertAdjacentHTML('beforeend',`<div id="passDlg" class="pass"><form><p>授業で伝えた合言葉を入れてください。</p><input type="password" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" aria-label="合言葉"><p class="err"></p><div><button type="button" class="no">やめる</button><button class="yes">開く</button></div></form></div>`);
  const dlg=document.getElementById('passDlg'),f=dlg.querySelector('form'),inp=f.querySelector('input');inp.focus();
  dlg.querySelector('.no').onclick=()=>dlg.remove();
  f.onsubmit=async e=>{e.preventDefault();
    try{
      // 打ったままの形のほか，大文字小文字や前後の空白の違いも試す
      const v=inp.value,cands=[...new Set([v,v.trim(),v.trim().toLowerCase(),v.trim().toUpperCase(),v.trim().charAt(0).toUpperCase()+v.trim().slice(1).toLowerCase()])];
      let k=null;
      for(const c of cands){
        const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(c),'PBKDF2',false,['deriveKey']);
        const t=await crypto.subtle.deriveKey({name:'PBKDF2',salt:b64(cmeta.salt),iterations:cmeta.iter,hash:'SHA-256'},base,{name:'AES-GCM',length:256},true,['decrypt']);
        try{await decrypt(cmeta.check,t);k=t;break}catch(e){}
      }
      if(!k)throw new Error('ng');
      const raw=new Uint8Array(await crypto.subtle.exportKey('raw',k));
      try{localStorage.setItem('kyozai-key',btoa(String.fromCharCode(...raw)))}catch(e){}
      ckey=await crypto.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt']);
      dlg.remove();cur='';for(const x in pcache)delete pcache[x];route(location.hash);
    }catch(err){f.querySelector('.err').textContent='合言葉がちがいます。'}
  };
}
document.addEventListener('click',e=>{if(e.target.closest('#book .unlock'))askPass()});

async function getJSON(u){const r=await fetch(u,{cache:'no-cache'});if(!r.ok)throw new Error(r.status);return r.json()}
function load(){
  if(!ready)ready=Promise.all([initKey().then(()=>getJSON('data/book/toc.json')),getJSON('data/props.json'),getJSON('data/book/ref.json').catch(()=>[])]).then(([t,p,r])=>{
    ref=r.map(s=>({id:s.id,title:'入試定石 '+s.title,ref:true,chapters:[{id:s.id,title:'入試定石の参考書 '+s.title,sections:s.chapters}]}));
    toc=t;byId={};p.forEach(x=>{byId[x.id]=x;x.kids=[]});
    // 命題の束：子（g）は教科書の中だけに出し，地図・○△×・確認テストは親にまとめる
    props=p.filter(x=>!x.g);
    props.forEach(x=>{
      const ms=mems(x.id).map(i=>byId[i]);
      if(x.mem){x.ex=ms.reduce((a,m)=>a+(+m.ex||0),0);if(!marks[x.id]){const v=ms.map(m=>marks[m.id]).filter(Boolean),w=v.includes('x')?'x':v.includes('t')?'t':v.length&&v.length===ms.length-1?'o':'';if(w)marks[x.id]=w}}
      x.par=[...new Set(ms.flatMap(m=>m.par).filter(q=>byId[q]).map(top))].filter(q=>q!==x.id&&!(x.k!=='入試定石'&&byId[q].subj===x.subj&&byId[q].k!=='入試定石'&&byNum(byId[q],x)>0));
      x.nq0=x.nq||0;
    });
    p.filter(x=>x.g).forEach(x=>{x.nq0=x.nq||0});
    props.forEach(x=>{x.nq=x.nqu!=null?x.nqu:mems(x.id).reduce((a,i)=>a+byId[i].nq0,0)});
    props.forEach(x=>x.par.forEach(q=>byId[q].kids.push(x.id)));
    order=[];secs={};
    [...t,...ref].forEach(s=>s.chapters.forEach(c=>c.sections.forEach(sec=>{secs[sec.id]={...sec,subj:s,chap:c};order.push(sec.id)})));
  }).catch(e=>{ready=null;throw e});
  return ready;
}

// 束の親と，束に入っている命題（教科書の順）
const top=id=>byId[id]&&byId[id].g||id;
const mems=id=>byId[id]&&byId[id].mem||[id];

// ---- 表示名 ----
function label(p){
  if(p.k==='入試定石'){const m=p.name.match(/^(入試定石[^\s（]+)(（[^）]*）)?\s*(.*)$/);return m?{b:m[1]+(m[2]||''),t:p.short||m[3]}:{b:'入試定石',t:p.name}}
  return {b:p.k+p.n,t:p.short||p.name.replace(/^(定義|定理|系|定石)\s*[\d.]+[a-z]?\s*/,'')};
}
const short=s=>s.replace('数学','');
const impT=(p,s)=>p?(p.imp?'<span class="imp">重要</span>':'')+(p.yu?`<span class="imp yu">${s?'誘導':'誘導つきで出やすい'}</span>`:''):'';
const chNum=t=>{const m=t.match(/第(\d+)章/);return m?+m[1]:(/序章/.test(t)?0:null)};

// ---- ○△× ----
const mkBtns=id=>`<span class="mk" data-id="${esc(id)}">${['o','t','x'].map(v=>`<button type="button" data-v="${v}" class="${marks[id]===v?'on':''}" aria-label="${SYM[v]}">${SYM[v]}</button>`).join('')}</span>`;
function setMark(id,v){if(marks[id]===v)delete marks[id];else marks[id]=v;saveMarks();refreshMarks()}
function refreshMarks(){
  document.querySelectorAll('#book .mk').forEach(m=>m.querySelectorAll('button').forEach(b=>b.classList.toggle('on',marks[m.dataset.id]===b.dataset.v)));
  document.querySelectorAll('#book .qbox').forEach(q=>{const s=q.querySelector('.qcnt');if(!s)return;const c={o:0,t:0,x:0};q.querySelectorAll('.mk').forEach(m=>{const v=marks[m.dataset.id];if(v)c[v]++});s.textContent=`○${c.o}　△${c.t}　×${c.x}`});
  if(map.on)mapApply();
}

// ---- 画面の枠 ----
let cur='';
function shell(tab,html){
  $('book').hidden=false;
  document.querySelectorAll('#book .tabs a').forEach(a=>a.classList.toggle('on',a.dataset.tab===tab));
  $('bkMain').innerHTML=html;
}
function msg(t){shell('',`<p class="bk-msg">${t}</p>`)}

// ---- 確認テスト ----
const ktKey=p=>[p.id,...mems(p.id).filter(i=>i!==p.id)].map(i=>byId[i].subj+byId[i].n).join();
const ktP=p=>({id:p.id,key:ktKey(p),na:p.nqa||0,j:p.k==='入試定石',...label(p)});
const ktHas=p=>!!window.KTest&&(p.k==='入試定石'?!!(p.ex||p.nq||p.ref):KTest.has(ktKey(p)));
// テストの一覧を置くページ（教科書の節，入試定石は参考書の章）
const ktAt=p=>p.at||(p.ref?p.ref[0]:null);
// 節にある命題（教科書に出てくる順）
const ktSec=id=>(secs[id]&&secs[id].subj&&secs[id].subj.ref?props.filter(p=>p.k==='入試定石'&&p.ref&&p.ref[0]===id):(secs[id]&&secs[id].props)||[]).map(x=>byId[x.id||x]).filter(p=>p&&!p.g&&ktHas(p));
const ktDone=p=>ktHas(p)?KTest.done({id:p.id}):null;
const ktLink=id=>{const ps=ktSec(id);if(!ps.length)return '';const o=ps.filter(p=>marks[p.id]==='o').length;return `<a class="kt-i" href="#/c/${id}">確認テスト${o?` ○${o}/${ps.length}`:''}</a>`};
// 命題の例題と類題を，1問ずつの形にする（解答のないものは出さない）
async function ktLoad(id){
  const p=byId[id],out=[];
  for(const id of mems(p.id)){let h='';try{h=await body(pcache[id]||(pcache[id]=await getJSON('data/p/'+id+'.json')))}catch(e){}
  const t=document.createElement('div');t.innerHTML=h;
  [...t.querySelectorAll('.ex')].forEach((x,i)=>{const d=x.querySelector('details');if(!d)return;d.remove();const s=d.querySelector('summary');if(s)s.remove();const b=x.querySelector('b');if(b&&/^例題\d*$/.test(b.textContent.trim())){const n=b.nextSibling;b.remove();if(n&&n.nodeType===3)n.data=n.data.replace(/^[\s　]+/,'')}out.push({key:(i?'e'+i+':':'e:')+id,name:'例題'+(i?i+1:''),q:x.innerHTML,a:d.innerHTML,html:true})})}
  // 入試定石は，参考書の例題と類題を先に出す
  if(p.k==='入試定石'&&p.ref){try{
    const r=document.createElement('div');r.innerHTML=await body(await getJSON('data/book/s/'+p.ref[0]+'.json'));
    const tx=e=>e.textContent.replace(/[\s　]/g,''),was=out.splice(0),h=r.querySelector('#'+CSS.escape(p.ref[1]));
    const cut=x=>{const b=x.querySelector('b');if(b&&/^(例題|類題)[ⅠⅡⅢABC\d.\-]*b?$/.test(b.textContent.trim())){const n=b.nextSibling;b.remove();if(n&&n.nodeType===3)n.data=n.data.replace(/^[\s　]+/,'')}return x.innerHTML};
    for(let n=h&&h.nextElementSibling;n&&!/^H[23]$/.test(n.tagName);n=n.nextElementSibling){
      const b=n.querySelector('b'),t=b?b.textContent.trim():'';
      if(/^例題/.test(t)){
        const a=document.createElement('div'),s=[...n.children].find(e=>tx(e)==='解答'),d=n.querySelector('details');
        if(d){d.remove();const u=d.querySelector('summary');if(u)u.remove();a.append(...d.childNodes)}
        else if(s){while(s.nextSibling)a.append(s.nextSibling);s.remove()}
        if(a.childNodes.length)out.push({key:'e:'+id,name:'例題',q:cut(n),a:a.innerHTML,html:true});
      }else if(/^類題/.test(t)){
        const d=n.querySelector('details');if(!d)continue;d.remove();const u=d.querySelector('summary');if(u)u.remove();
        out.push({key:'r:'+id,name:'類題',q:cut(n),a:d.innerHTML,html:true});
      }
    }
    // 命題のページの例題が，参考書の例題の数値ちがいなら出さない
    const k=q=>{const e=document.createElement('div');e.innerHTML=q;return tx(e).replace(/[\d−+-]/g,'').slice(0,40)},have=out.map(x=>k(x.q));
    was.forEach((x,i)=>{if(!have.includes(k(x.q)))out.push({...x,key:'f'+i+':'+id})});
  }catch(e){}}
  (await getQ(id)).forEach((x,i)=>{if(x.a&&x.id)out.push({key:'q:'+x.id,name:'類題',adv:!!x.adv,q:x.q,a:x.a,html:true})});
  return out;
}
function viewTest(id,adv){
  map.on=false;cur='';id=top(id);
  const p=byId[id],i=secs[p?ktAt(p):id],ctx={load:ktLoad,typeset,tidy:wideMath,get:x=>marks[x],mark(x,v){if(marks[x]!==v){marks[x]=v;saveMarks()}}};
  const page=(crumb,h)=>shell('t',`<div class="bk-one"><article class="sheet"><div class="crumb">${crumb}</div><h1>${h}</h1><div id="kt"></div></article></div>`);
  if(p){
    if(!ktHas(p))return msg('この命題の確認テストはありません。類題で確かめてください。');
    if(adv&&!p.nqa)return msg('この命題には発展類題がありません。');ctx.adv=adv;
    const l=label(p),ps=i?ktSec(ktAt(p)):[],n=ps.findIndex(x=>x.id===p.id),nx=[...ps.slice(n+1),...ps.slice(0,Math.max(n,0))].find(x=>x.id!==p.id&&(adv?x.nqa:marks[x.id]!=='o'));
    page(`<a href="#/m/${p.id}">命題マップ</a> › ${esc(p.subj)}${i?` › <a href="#/c/${ktAt(p)}">${esc(i.title)}の確認テスト</a>`:''}`,`${adv?'発展の':''}確認テスト <span style="display:inline-block">${esc(l.b)}</span><br><small>${esc(l.t)}</small>`);
    if(nx)ctx.next={id:nx.id,...label(nx)};
    ctx.foot=`<div class="bk-links">${adv?`<a href="#/c/${p.id}">確認テスト</a>`:p.nqa?`<a href="#/c/${p.id}/a">発展の確認テスト</a>`:''}<a href="#/q/${p.id}">解説を見る</a><a href="#/m/${p.id}">マップで見る</a></div>`;
    KTest.prop($('kt'),ktP(p),ctx);
  }else{
    const ps=ktSec(id);if(!ps.length)return msg('この節の確認テストはまだありません。');
    page(`<a href="#/t">教科書</a> › ${esc(i.subj.title)} › <a href="#/t/${id}">${esc(i.title)}</a>`,`確認テスト　${esc(i.title.replace(/^第\d+節\s*/,''))}`);
    KTest.section($('kt'),ps.map(ktP),ctx);
  }
  window.scrollTo(0,0);
}

// ---- 目次 ----
function viewIndex(){
  map.on=false;
  shell('t',`<div class="bk-index"><div class="bk-subj">${toc.map(s=>`<section class="bk-sbox"><div><h2>${esc(s.title)}</h2>${
    s.chapters.map(c=>`<details><summary>${esc(c.title)}</summary><ol>${
      c.sections.map(x=>`<li><a href="#/t/${x.id}">${esc(x.title)}<span class="cnt">${(n=>n?n+'命題':'')((x.props||[]).filter(q=>byId[q]&&!byId[q].g).length)}</span></a>${ktLink(x.id)}</li>`).join('')
    }</ol></details>`).join('')}</div></section>`).join('')}</div>
    ${ref.length?`<h2 class="bk-h">入試定石の参考書</h2><p class="bk-lead">教科書の章を学び終えたあとに読むものです。章の番号は教科書とそろえてあります。</p><p class="bk-lead"><a class="bk-g" href="#/h">はじめに　問題の解き方</a></p><p class="bk-lead"><a class="bk-g" href="#/g">考え方でまとめた入試定石を見る</a></p><div class="bk-subj">${ref.map(s=>`<section class="bk-sbox"><div><h2>${esc(s.title.replace('入試定石 ',''))}</h2><ol>${s.chapters[0].sections.map(x=>`<li><a href="#/t/${x.id}">${esc(x.title.replace(/^数学\S+\s+/,''))}</a></li>`).join('')}</ol></div></section>`).join('')}</div>`:''}</div>`);
  window.scrollTo(0,0);
}

// ---- 参考書のはじめに ----
async function viewIntro(){
  let d;try{d=await getJSON('data/book/intro.json')}catch(e){return msg('はじめにを読み込めませんでした。')}
  shell('t',`<div class="bk-one"><article class="sheet"><div class="crumb"><a href="#/t">教科書</a> › 入試定石の参考書</div><h1>問題の解き方</h1><details class="intro-toc"><summary>目次</summary><ul></ul></details>${await body(d)}</article></div>`);
  // 長いので，見出しへ飛べる目次を付ける（# は画面の切りかえに使っているので，リンクにせずボタンで動かす）
  const tu=$('book').querySelector('.intro-toc ul');
  $('book').querySelectorAll('article h2[id],article h3[id]').forEach(h=>{const li=document.createElement('li');li.className=h.tagName.toLowerCase();const b=document.createElement('button');b.type='button';b.textContent=h.textContent;b.onclick=()=>h.scrollIntoView({behavior:'smooth'});li.append(b);tu.append(li)});
  typeset($('book'));window.scrollTo(0,0);
}

// ---- 考え方でまとめた入試定石 ----
const GROUPS=[
['つねに成り立つ不等式は，最小値の符号を見る','式が2次でも三角でも指数でも，最小値が 0 以上かどうかを調べる点は同じ。変わるのは，おき換えた文字が動く範囲だけである。',['Ⅰ-9','Ⅱ-71']],
['軸と区間の位置で場合を分ける','2次関数の最大・最小で文字が入ったら，軸が区間のどこにあるかを図で動かして境目を決める。',['Ⅰ-33','Ⅰ-29','Ⅰ-30','Ⅰ-31']],
['おき換えたら，先に範囲を出す','新しい文字には，もとの式からくる範囲がある。範囲を出す道具が，平方完成，三角関数の合成，相加・相乗平均，増減表と変わっていく。',['Ⅰ-35','Ⅱ-65','Ⅱ-66','Ⅱ-69','Ⅱ-70','Ⅲ-46']],
['解の配置に直す','どこに解があるかという条件は，端の値の符号，軸，判別式で書く。問題の見た目が図形や指数でも，2次方程式に直せばここへ来る。',['Ⅰ-10','Ⅱ-62','Ⅱ-8']],
['実数が存在する条件に読みかえる','とりうる範囲を聞かれたら，その値をとる実数があるかを聞かれていると考え，実数解をもつ条件にする。',['Ⅰ-11','Ⅱ-14','Ⅱ-61','Ⅱ-13']],
['1つを固定して残りを動かす','動くものが2つ以上あるときは，一度に動かさない。1つを止めて残りを調べ，最後に止めたものを動かす。',['Ⅰ-24','C-47']],
['計算できる式で上下からおさえる','そのままでは和や積分が計算できないとき，計算できる式に取りかえてはさむ。',['Ⅱ-46','B-14','Ⅲ-2','Ⅲ-23']],
['回転と縮小のくり返しは等比数列','1回分の移動を1つの複素数で表すと，移動の合計が等比数列の和になる。',['C-23']]];
function viewGroups(){
  map.on=false;cur='';const J={};props.forEach(p=>{if(p.k==='入試定石')J[p.n]=p});
  shell('t',`<div class="bk-one"><article class="sheet"><div class="crumb"><a href="#/t">教科書</a> › 入試定石の参考書</div><h1>考え方でまとめた入試定石</h1><p>分野が違っても，考え方が同じ定石を集めました。1つ解けるようになったら，同じ組の別の分野も続けて解いてみてください。</p>${GROUPS.map(g=>`<h2>${g[0]}</h2><p>${g[1]}</p><ul>${g[2].map(n=>J[n]).filter(Boolean).map(p=>`<li><a href="#/r/${p.id}">${esc(p.n)}　${esc(label(p).t)}</a></li>`).join('')}</ul>`).join('')}</article></div>`);
  typeset($('bkMain').querySelector('.sheet'));window.scrollTo(0,0);
}

// ---- コラム ----
function viewColumn(id){
  map.on=false;cur='';
  const L=window.KyozaiColumns||[],i=L.findIndex(c=>c.id===id),c=L[i];
  if(!c){
    shell('b',`<div class="bk-one"><article class="sheet"><h1>コラム</h1><p>全部で${L.length}本あります。</p>${[...new Set(L.map(c=>c.g))].map(g=>`<h2>${esc(g)}</h2><ul class="co-l">${L.filter(c=>c.g===g).map(c=>`<li><a href="#/b/${c.id}">${c.y?`<small>${esc(c.y)}　${esc(c.ex)}</small>`:''}<b>${c.t}</b><span>${c.s}</span></a></li>`).join('')}</ul>`).join('')}</article></div>`);
  }else{
    const ps=c.p.map(x=>byId[x]).filter(Boolean),pv=L[i-1],nx=L[i+1];
    shell('b',`<div class="bk-one"><article class="sheet"><div class="crumb"><a href="#/b">コラム</a> › ${c.y?esc(c.y+'　'+c.ex):esc(c.g)}</div><h1>${c.t}</h1>${c.h}${ps.length?`<h2>教科書で確かめる</h2><ul>${ps.map(p=>`<li><a href="#/p/${p.id}">${esc(p.subj)}　${esc(label(p).b)}　${esc(label(p).t)}</a></li>`).join('')}</ul>`:''}<div class="bk-links">${nx?`<a href="#/b/${nx.id}">次のコラム</a>`:''}<a href="#/b">コラムの一覧</a></div></article></div>`);
    $('bkMain').querySelectorAll('i[data-f]').forEach(e=>e.replaceWith(KyozaiMoves.make(c.f[+e.dataset.f])));
  }
  typeset($('bkMain').querySelector('.sheet'));
  window.scrollTo(0,0);
}

// ---- 本文 ----
function tocSide(subj,activeId){
  return `<nav class="bk-toc">${subj.chapters.map(c=>`<b>${esc(c.title)}</b>${c.sections.map(x=>`<a href="#/t/${x.id}" class="${x.id===activeId?'on':''}">${esc(x.title)}</a>`).join('')}`).join('')}</nav>`;
}
function typeset(el){
  const go=()=>window.renderMathInElement(el,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],throwOnError:false});
  const go2=()=>{go();tidyMath(el)};
  if(window.renderMathInElement)go2();else window.addEventListener('load',()=>{if(window.renderMathInElement)go2()},{once:true});
  const mm=el.querySelectorAll('pre.mermaid');
  if(mm.length){
    const run=()=>{try{window.mermaid.initialize({startOnLoad:false,theme:'neutral'});window.mermaid.run({nodes:mm})}catch(e){}};
    if(window.mermaid)run();else{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/mermaid@10.9.1/dist/mermaid.min.js';s.onload=run;document.head.appendChild(s)}
  }
}
// 式の直後の句読点・閉じ括弧が行の頭に，直前の開き括弧が行の終わりに来ないようにする
function tidyMath(el){
  el.querySelectorAll('.katex').forEach(k=>{
    if(k.closest('.katex-display'))return;
    const bs=k.querySelectorAll('.katex-html>.base');if(!bs.length)return;
    const nx=k.nextSibling||(k.parentElement.matches('.katex-wrap,span')?k.parentElement.nextSibling:null);
    if(nx&&nx.nodeType===3){const m=nx.data.match(/^[，。、．）」』]+/);if(m){nx.data=nx.data.slice(m[0].length);bs[bs.length-1].insertAdjacentHTML('beforeend',`<span class="kp">${m[0]}</span>`)}}
    const pv=k.previousSibling||(k.parentElement.matches('span')?k.parentElement.previousSibling:null);
    if(pv&&pv.nodeType===3){const m=pv.data.match(/[（「『]+$/);if(m){pv.data=pv.data.slice(0,-m[0].length);bs[0].insertAdjacentHTML('afterbegin',`<span class="kp">${m[0]}</span>`)}}
  });
  wideMath(el);
  el.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)wideMath(d)}));
}
window.KyozaiTidy=tidyMath;
// 折り返せない長い式は，その式だけ横に動かせるようにする
let fontsP=null;
function mathFonts(){   // 数式の字が届く前に幅を測ると狂うので，届いてから測る
  if(!fontsP)fontsP=Promise.race([document.fonts?Promise.all(['16px KaTeX_Main','bold 16px KaTeX_Main','italic 16px KaTeX_Math','16px KaTeX_AMS','16px KaTeX_Size1','16px KaTeX_Size2','16px KaTeX_Size3','16px KaTeX_Size4'].map(x=>document.fonts.load(x).catch(()=>{}))):0,new Promise(r=>setTimeout(r,3000))]);
  return fontsP==='ok'?Promise.resolve():fontsP}
function wideMath(el){if(fontsP==='ok')return wideMath0(el);mathFonts().then(()=>{fontsP='ok';if(el.isConnected)wideMath0(el)})}
function wideMath0(el){
  const hit=[];
  el.querySelectorAll('.katex').forEach(k=>{
    if(k.closest('.katex-display,.fitw')||k.classList.contains('wide'))return;
    const box=k.closest('p,li,td,h1,h2,h3,figcaption,div');if(!box||!box.clientWidth)return;
    const w=box.clientWidth,R=box.getBoundingClientRect().right+2;for(const b of k.querySelectorAll('.katex-html>.base'))if(b.offsetWidth>w||b.getBoundingClientRect().right>R){hit.push(k);break}
  });
  hit.forEach(k=>{k.classList.add('wide');fitMath(k,false)});
  el.querySelectorAll('.katex-display>.katex').forEach(k=>fitMath(k,true));
}
// 画面の幅に入りきらない式を，＝ や不等号の所で改行して途中の変形がすべて見えるようにする。それでも入らなければ字を少し小さくする
const RELS=['=','<','>','\\leqq','\\geqq','\\leq','\\geq','\\iff','\\fallingdotseq','\\Longrightarrow','\\Rightarrow'];
function texToks(s){
  const out=[];let d=0,i=0,cur='';const push=(t,k)=>{if(k){if(cur.trim())out.push([cur,'']);cur='';out.push([t,k])}else cur+=t};
  while(i<s.length){
    if(s[i]==='\\'){
      let m=s.slice(i).match(/^\\([a-zA-Z]+|[\s\S])/)[0];
      if(m==='\\begin'||m==='\\end'){const g=s.slice(i).match(/^\\(?:begin|end)\s*\{[^}]*\}/)[0];d+=m==='\\begin'?1:-1;push(g);i+=g.length;continue}
      if(m==='\\left'||m==='\\right'){d+=m==='\\left'?1:-1;const top=d===1&&m==='\\left'&&/\)\s*$|\\right\s*\)\s*$/.test(cur);const g=s.slice(i).match(/^\\(?:left|right)\s*(?:\\[a-zA-Z]+|\\[\s\S]|[\s\S])/)[0];if(top)push('','mul');push(g);i+=g.length;continue}
      if(d===0){if(m==='\\\\'){const g=s.slice(i).match(/^\\\\(?:\s*\[[^\]]*\])?/)[0];push(g,'br');i+=g.length;continue}
        if(m==='\\qquad'||m==='\\quad'){push(m,'sp');i+=m.length;continue}if(RELS.includes(m)){push(m,'rel');i+=m.length;continue}
        if(m==='\\pm'||m==='\\cdot'||m==='\\times'){push(m,m==='\\pm'?'op':'mul');i+=m.length;continue}}
      push(m);i+=m.length;continue}
    const c=s[i];
    if(d===0&&c==='('&&/\)$/.test(cur))push('','mul');if(c==='{'||c==='['||c==='(')d++;if(c==='}'||c===']'||c===')')d--;
    if(d===0&&RELS.includes(c))push(c,'rel');else if(d===0&&c==='&')push('','amp');else if(d===0&&(c==='+'||c==='-'))push(c,'op');else if(d===0&&c===','){push(c);push('','mul')}else push(c);i++}
  if(cur.trim())out.push([cur,'']);return out}
function fitMath(k,disp){
  if(!window.katex||k.closest('.fitw'))return;
  const an=k.querySelector('annotation');if(!an)return;let tex=an.textContent.trim();
  const host=disp?k.closest('.katex-display').parentElement:k.parentElement,box=disp?k.closest('.katex-display'):k,w=box.clientWidth;if(!w)return;
  if(box.scrollWidth<=w+1)return;
  const inner=tex.match(/^\\begin\{(aligned|gathered)\}([\s\S]*)\\end\{\1\}$/);if(inner)tex=inner[2];
  const T=texToks(tex);if(/\\tag|\\label/.test(tex))return;
  // 行に分ける：もとの改行と \quad の空きで分け，それぞれを関係記号で分ける
  const rows=[[]];for(const t of T){if(t[1]==='br'||t[1]==='sp'){if(rows[rows.length-1].length)rows.push([]);else if(t[1]==='br')continue}else if(t[1]!=='amp')rows[rows.length-1].push(t)}
  const R=rows.filter(r=>r.length),str=a=>a.map(t=>t[0]).join('');
  const probe=document.createElement('div');probe.style.cssText='position:absolute;visibility:hidden;left:0;top:0;white-space:nowrap;width:max-content';host.appendChild(probe);
  const mk=(L,al)=>'\\begin{aligned}'+L.map(x=>al?x:'&'+x).join('\\\\[2pt]')+'\\end{aligned}';
  const wd=t=>{try{window.katex.render('\\displaystyle '+t,probe,{throwOnError:true});return probe.querySelector('.katex-html').getBoundingClientRect().width}catch(e){if(window.FITLOG)window.FITLOG.push(t+' :: '+e.message);return 1e9}};
  const segs=r=>{const s=[[]];r.forEach((t,i)=>{if(t[1]==='rel'&&(i||0)&&s[s.length-1].length)s.push([]);s[s.length-1].push(t)});return s};
  // 1行がまだ長いときは，＋－ の所で折る
  const fold=(r,ind)=>{const W=w/.86,line=str(r);if(wd(ind+line)<=W)return [ind+line];const ops=r.map((t,i)=>(t[1]==='op'||t[1]==='mul')&&i>1&&r[i-1][1]!=='rel'&&(str(r.slice(0,i)).replace(/\\left\||\\right\|/g,'').split('|').length%2===1)?i:0).filter(Boolean);
    let best=0;for(const i of ops)if(wd(ind+str(r.slice(0,i)))<=W)best=i;
    return best?[ind+str(r.slice(0,best))].concat(fold(r.slice(best),'\\qquad{}')):[ind+line]};
  const A=[],B=[];
  for(const r of R){const s=segs(r);
    if(s.length<2||r[0][1]==='rel'){s.forEach(x=>{const y=fold(x,r[0][1]==='rel'?'\\quad{}':'');y.forEach((z,i)=>{A.push('&'+z.replace(/^\\quad(?=\{\}=)/,''));B.push(z)})});continue}
    s.forEach((x,i)=>{if(i===0)A.push(str(x)+'&');else if(i===1)A[A.length-1]+='{}'+str(x);else A.push('&{}'+str(x))});
    const j=wd(str(s[0])+str(s[1]))<=w?str(s[0])+str(s[1]):null;
    const sh=str(s[0]).replace(/\\[a-zA-Z]+/g,'x').length<9;if(j){B.push(j);s.slice(2).forEach(x=>B.push(...fold(x,'\\quad{}')))}else if(sh){B.push(...fold(s[0].concat(s[1]),''));s.slice(2).forEach(x=>B.push(...fold(x,'\\quad{}')))}else{B.push(...fold(s[0],''));s.slice(1).forEach(x=>B.push(...fold(x,'\\quad{}')))}}
  const c1=mk(A,true),c2=mk(B,false);let t=wd(c1)<=w?c1:c2,need=wd(t);
  if(need>=1e9)t=null;probe.remove();if(!t)return;
  const d=document.createElement('span');d.className='fitw';d.style.display='block';
  try{window.katex.render(t,d,{throwOnError:true})}catch(e){return}
  if(need>w)d.style.fontSize=Math.max(.74,w/need*.995)+'em';
  (disp?box:k).replaceWith(d);
}
async function viewSection(id,focus){
  map.on=false;
  const info=secs[id];
  if(!info){
    const ch=toc.flatMap(s=>s.chapters.map(c=>({s,c}))).find(x=>x.c.id===id);
    if(ch)return viewChapter(ch.s,ch.c);
    return msg('このページは見つかりませんでした。');
  }
  if(cur!==id||!document.querySelector('#book .sheet')){
    shell('t',`<div class="bk-read">${tocSide(info.subj,id)}<article class="sheet"><p class="bk-msg" style="color:var(--ink2)">読み込み中…</p></article></div>`);
    let d;
    try{d=await getJSON('data/book/s/'+id+'.json')}catch(e){document.querySelector('#book .sheet').innerHTML='<p>読み込めませんでした。通信できる場所で開き直してください。</p>';return}
    const i=order.indexOf(id),same=x=>x&&!!secs[x].subj.ref===!!info.subj.ref,pv=same(order[i-1])?order[i-1]:null,nx=same(order[i+1])?order[i+1]:null;
    const sheet=document.querySelector('#book .sheet');
    const html=await body(d);
    sheet.innerHTML=lockBar(d)+`<div class="crumb"><a href="#/t">教科書</a> › ${info.subj.ref?esc(info.chap.title):`${esc(info.subj.title)} › <a href="#/t/${info.chap.id}">${esc(info.chap.title)}</a>`}</div><h1>${esc(d.title)}</h1>${html}
      ${ktSec(id).length?`<a class="kt-link" href="#/c/${id}">確認テスト<span>${ktSec(id).length}命題</span></a>`:''}
      <div class="bk-nav">${pv?`<a href="#/t/${pv}">← ${esc(secs[pv].title)}</a>`:'<span></span>'}${nx?`<a href="#/t/${nx}">${esc(secs[nx].title)} →</a>`:'<span></span>'}</div>`;
    decorate(sheet,false);if(info.subj.ref)addNext(sheet);
    // 参考書：入試定石の見出しに○△×を付ける
    const markHead=(h,p)=>{
      if(!h||!p||h.querySelector('.mk'))return;
      h.classList.add('jh');
      const jt=document.createElement('span');jt.className='jh-t';jt.append(...h.childNodes);h.append(jt);
      h.insertAdjacentHTML('beforeend',`<span class="jh-r">${impT(p)}${ktHas(p)?`<a class="tomap" href="#/c/${p.id}">確認テスト</a>`:''}<a class="tomap" href="#/m/${p.id}">マップ</a>${mkBtns(p.id)}</span>`);
    };
    Object.entries(d.refs||{}).forEach(([pid,anchor])=>markHead(document.getElementById(anchor),byId[top(pid)]));
    // 章の初めの表（番号と命題DBの対応）から，残りの見出しにも付ける
    const tb=sheet.querySelector('table');
    if(tb&&info.subj.ref){
      const subj=info.subj.title.replace('入試定石 ','');
      const heads=[...sheet.querySelectorAll('h3')];
      [...tb.rows].forEach(r=>{
        const c=[...r.cells].map(x=>x.textContent.trim());if(c.length<2)return;
        const num=c[0],db=c[c.length-1];
        const m=db.match(/^(定義|定理|系|定石)\s*([\d.]+[a-z]?)/);
        const p=m?(x=>x&&byId[top(x.id)])(Object.values(byId).find(x=>x.subj===subj&&x.k!=='入試定石'&&x.n===m[2])):props.find(x=>x.subj===subj&&x.k==='入試定石'&&x.n===db);
        const h=heads.find(x=>x.textContent.replace(/\s+/g,' ').startsWith(num+' ')||x.textContent.startsWith(num+'　'));
        markHead(h,p);
      });
      // 最後の列（命題DBの番号）は，最初の列の番号と同じなので出さない
      [...tb.rows].forEach(r=>r.cells.length>2&&r.lastElementChild.remove());
      [...tb.rows].forEach(r=>{
        const c=r.cells[0],n=c.textContent.trim(),z=r.cells[r.cells.length-1];if(!/^(数学. ?)?(入試定石|定石)/.test(n))return;
        c.textContent=n.replace('入試定石','');c.style.whiteSpace='nowrap';
        if(z!==c&&z.childElementCount===0)z.textContent=z.textContent.split('，').filter(x=>x.trim()!==n).join('，');
      });
    }
    if(window.KyozaiFigs)window.KyozaiFigs(sheet,d);
    typeset(sheet);
    const on=document.querySelector('#book .bk-toc a.on');if(on)on.parentElement.scrollLeft=on.offsetLeft-on.parentElement.offsetLeft-12;
    cur=id;
  }
  if(focus){const el=document.getElementById('p-'+focus)||document.getElementById(focus);if(el){el.scrollIntoView({block:'start'});el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash')}}
  else window.scrollTo(0,0);
}
// 類題（問題データベースで公開にしたもの）
const qcache={};
async function getQ(id){const m=mems(id);if(m.length>1&&!byId[id].g){const s=new Set();return (await Promise.all(m.map(getQ1))).flat().filter(x=>!x.id||!s.has(x.id)&&s.add(x.id))}return getQ1(id)}
async function getQ1(id){if(!byId[id]||!byId[id].nq0)return [];if(!qcache[id]){try{qcache[id]=(await getJSON('data/q/'+id+'.json')).items||[]}catch(e){qcache[id]=[]}}return qcache[id]}
function qCount(items){
  const c={o:0,t:0,x:0};items.forEach(it=>{const m=marks['q:'+it.id];if(m)c[m]++});
  return `○${c.o}　△${c.t}　×${c.x}`;
}
function qHTML(items,open){
  const box=(L,t,id,op)=>L.length?`<details class="qbox" id="${id}"${op?' open':''}><summary>${t} ${L.length}問<span class="qcnt">${qCount(L)}</span></summary>`+L.map((it,i)=>`<div class="ex qx"><p class="qn"><b>${t}${i+1}</b>${it.id?mkBtns('q:'+it.id):''}</p>${it.q}${it.a?`<details><summary>解答を見る</summary>${it.a}</details>`:''}</div>`).join('')+`</details>`:'';
  const A=items.filter(x=>x.adv),B=items.filter(x=>!x.adv);
  return box(B,'類題','ruidai',open)+box(A,'発展類題',B.length?'hatten':'ruidai',open&&!B.length);
}
// 囲みの説明が下の「使う場面・手順」と同じ文なら，囲みには定石の文だけを残す
function noDup(st,rest){
  const a=document.createElement('div'),r=document.createElement('div');a.innerHTML=st;r.innerHTML=rest;
  const ps=[...a.querySelectorAll('p')];
  if(ps.length>1&&r.textContent.includes(ps[1].textContent.trim())){ps.slice(1).forEach(x=>x.remove());return a.innerHTML}
  return st;
}
// 入試定石：同じ考え方を先の科目・章で使う入試定石への案内
function nextJ(p){return p.k==='入試定石'?p.kids.map(q=>byId[q]).filter(q=>q&&q.k==='入試定石'&&(q.subj!==p.subj||q.field!==p.field)):[]}
function addNext(el){
  el.querySelectorAll('p').forEach(x=>{
    if(!x.textContent.includes('命題DB：'))return;
    const a=[...x.querySelectorAll('a.ref')].pop(),p=a&&byId[(a.getAttribute('href')||'').split('/').pop()];
    const L=p?nextJ(p):[];if(!L.length)return;
    x.insertAdjacentHTML('afterend',`<div class="nxj"><p><b>先の単元でこの考え方を使うもの</b></p><ul>${L.map(q=>`<li><a class="ref" href="#/q/${q.id}">${esc(label(q).b)} ${esc(label(q).t)}</a></li>`).join('')}</ul></div>`);
  });
}
function decorate(el,onPropPage){
  el.querySelectorAll('.prop[data-p]').forEach(box=>{
    const p=byId[box.dataset.p];if(!p)return;
    box.id='p-'+p.id;box.dataset.k=p.k;if(p.short&&!p.g)box.dataset.t=esc(p.short);
    const ph=box.querySelector('.ph');
    // 束の子：番号と文は残し，まとめ先への案内だけを付ける
    if(p.g){box.classList.add('sub');const l=label(byId[p.g]);if(ph&&!onPropPage)ph.insertAdjacentHTML('beforeend',`<a class="tosum" href="#/q/${p.g}">まとめ：${esc(l.t)}</a>`);return}
    if(ph&&(p.imp||p.yu)){const b=ph.querySelector('b');(b||ph).insertAdjacentHTML(b?'afterend':'afterbegin',' '+impT(p))}
    if(ph)ph.insertAdjacentHTML('beforeend',`${!onPropPage&&p.ex?`<a class="tomap" href="#/q/${p.id}">例題</a>`:''}${!onPropPage&&p.nq?`<a class="tomap" href="#/q/${p.id}/r">類題${p.nq}</a>`:''}${ktHas(p)?`<a class="tomap" href="#/c/${p.id}">確認テスト</a>`:''}<a class="tomap" href="#/m/${p.id}">マップ</a>${mkBtns(p.id)}`);
  });
}
// 束の全部の命題の解説を，教科書の順につなぐ
async function memHTML(p){return (await Promise.all(p.mem.map(async i=>{try{return await body(pcache[i]||(pcache[i]=await getJSON('data/p/'+i+'.json')))}catch(e){return ''}}))).join('')}
async function viewProp(id,openQ){
  const sub0=byId[id]&&byId[id].g?id:'';id=top(id);map.on=false;cur='';
  const p=byId[id];if(!p)return msg('この命題は見つかりませんでした。');
  const l=label(p);
  shell('m',`<div class="bk-one"><article class="sheet"><p class="bk-msg" style="color:var(--ink2)">読み込み中…</p></article></div>`);
  let d;try{d=await getJSON('data/p/'+id+'.json')}catch(e){d={html:''}}
  if(cur!==''||!document.querySelector('#book .bk-one'))return;
  const li=q=>byId[q]?`<li><a href="#/q/${q}">${byId[q].subj!==p.subj?esc(short(byId[q].subj))+' ':''}${esc(label(byId[q]).b)} ${esc(label(byId[q]).t)}</a>${marks[q]?' '+SYM[marks[q]]:''}</li>`:'';
  const sheet=document.querySelector('#book .sheet');
  let html=p.mem?`<h1 class="mt">${esc(l.t)}</h1><p class="mtb">${ktHas(p)?`<a href="#/c/${p.id}">確認テスト</a>`:""}${mkBtns(p.id)}</p>`+await memHTML(p):await body(d);
  if(p.k==='入試定石'&&p.ref){
    try{
      const rd=await getJSON('data/book/s/'+p.ref[0]+'.json');const t=document.createElement('div');t.innerHTML=await body(rd);
      const h=t.querySelector('#'+CSS.escape(p.ref[1]));
      if(h){const parts=[];let n=h.nextElementSibling;while(n&&!/^H[23]$/.test(n.tagName)){parts.push(n.outerHTML);n=n.nextElementSibling}
        const st=document.createElement('div');st.innerHTML=statement(html);const ph=st.querySelector('p');if(ph)ph.remove();
        const more=st.textContent.trim()?`<details class="more"><summary>考え方をくわしく</summary>${st.innerHTML.replace('class="prop"','class="moreb"')}</details>`:'';
        const hd=h.cloneNode(true);hd.querySelectorAll('.jh-r').forEach(x=>x.remove());
        html=`<div class="prop" data-p="${p.id}"><p class="ph"><b>${esc(l.b)}</b><br><b class="jt">${hd.innerHTML.replace(/^\s*(?:数学[ⅠⅡⅢABC]\s*)?(?:入試定石|定石)[ⅠⅡⅢABC\d.\-]+[a-z]?[\s　]*/,'')}</b></p></div>`+parts.join('')+more;if(rd.enc&&!ckey)d={...d,enc:rd.enc}}
    }catch(e){}
  }
  sheet.innerHTML=lockBar(d)+`<div class="crumb"><a href="#/m/${p.id}">命題マップ</a> › ${esc(p.subj)}${p.adv?'・発展':''}</div>
    ${html||`<div class="prop" data-p="${p.id}"><p class="ph"><b>${esc(l.b)}　${esc(l.t)}</b></p></div>`}
    ${p.scene&&!p.ref?`<h3>使う場面</h3><p>${esc(p.scene)}</p>`:''}
    <div class="bk-links">${ktHas(p)?`<a href="#/c/${p.id}">確認テスト</a>${p.nqa?`<a href="#/c/${p.id}/a">発展の確認テスト</a>`:''}`:''}${p.at?`<a href="#/p/${p.id}">教科書で読む</a>`:''}${p.ref?`<a href="#/r/${p.id}">参考書で読む</a>`:''}<a href="#/m/${p.id}">マップで見る</a></div>
    <h3>この命題が使っているもの</h3><ul>${p.par.length?p.par.map(li).join(''):'<li>なし（土台）</li>'}</ul>
    <h3>この命題を使うもの</h3><ul>${p.kids.length?p.kids.map(li).join(''):'<li>なし</li>'}</ul>`;
  if(p.k==='入試定石')addNext(sheet);
  const qs=await getQ(p.id);
  if(qs.length&&sheet.isConnected){const h=sheet.querySelector('.bk-links');h.insertAdjacentHTML('afterend',qHTML(qs,openQ));if(openQ)setTimeout(()=>{const r=document.getElementById('ruidai');if(r)r.scrollIntoView({block:'start'})},80)}
  decorate(sheet,true);
  if(window.KyozaiFigs)window.KyozaiFigs(sheet,{});
  if(!sheet.querySelector('.prop .mk'))sheet.querySelector('.crumb').insertAdjacentHTML('afterend',`<p>${mkBtns(p.id)}</p>`);
  typeset(sheet);window.scrollTo(0,0);
  const f=sub0&&!openQ&&document.getElementById('p-'+sub0);if(f)setTimeout(()=>{f.scrollIntoView({block:'start'});f.classList.add('flash')},60);
}
function viewChapter(s,c){
  cur=c.id;
  shell('t',`<div class="bk-read">${tocSide(s,'')}<article class="sheet"><div class="crumb"><a href="#/t">教科書</a> › ${esc(s.title)}</div><h1>${esc(c.title)}</h1>${c.intro||''}<ul>${c.sections.map(x=>`<li><a href="#/t/${x.id}">${esc(x.title)}</a></li>`).join('')}</ul></article></div>`);
  typeset(document.querySelector('#book .sheet'));window.scrollTo(0,0);
}

// ---- 命題マップ ----
const map={on:false,scope:'',sel:null,filter:'all',by:'book'};try{if(localStorage.getItem('kyozai-map')==='dep')map.by='dep'}catch(e){}
// 命題番号の順（教科書に出てくる順）
const numKey=n=>n.split(/[.-]/).map(x=>{const m=x.match(/^(\d+)([a-z]?)$/);return m?(+m[1])*100+(m[2]?m[2].charCodeAt(0)-96:0):0});
const byNum=(a,b)=>{const x=numKey(a.n),y=numKey(b.n);for(let i=0;i<Math.max(x.length,y.length);i++)if((x[i]||0)!==(y[i]||0))return (x[i]||0)-(y[i]||0);return 0};
function scopes(){
  const out=[];
  toc.forEach(s=>{
    const ps=props.filter(p=>p.subj===s.title);
    const seen=new Set();
    s.chapters.forEach(c=>{const n=chNum(c.title);if(n==null||seen.has(n))return;if(ps.some(p=>p.k!=='入試定石'&&p.ch===n)){seen.add(n);out.push({key:s.title+'|c|'+n,subj:s.title,label:c.title,test:p=>p.subj===s.title&&p.k!=='入試定石'&&p.ch===n})}});
    // 教科書に章のページがまだない命題も開けるようにする
    [...new Set(ps.filter(p=>p.k!=='入試定石'&&p.ch!=null&&!seen.has(p.ch)).map(p=>p.ch))].sort((a,b)=>a-b).forEach(n=>out.push({key:s.title+'|c|'+n,subj:s.title,label:(n===0?'序章':'第'+n+'章')+'（本文なし）',test:p=>p.subj===s.title&&p.k!=='入試定石'&&p.ch===n}));
    [...new Set(ps.filter(p=>p.k==='入試定石').map(p=>p.field||'その他'))].forEach(f=>out.push({key:s.title+'|f|'+f,subj:s.title,label:'入試定石 '+f,test:p=>p.subj===s.title&&p.k==='入試定石'&&(p.field||'その他')===f}));
  });
  return out;
}
function scopeOf(p){const n=p.k==='入試定石'?p.subj+'|f|'+(p.field||'その他'):p.subj+'|c|'+p.ch;return n}
function ancestors(id,acc=new Set()){(byId[id]?byId[id].par:[]).forEach(q=>{if(byId[q]&&!acc.has(q)){acc.add(q);ancestors(q,acc)}});return acc}
function viewMap(sel){
  if(sel)sel=top(sel);
  const all=scopes();
  if(sel&&byId[sel])map.scope=scopeOf(byId[sel]);
  if(!all.some(x=>x.key===map.scope))map.scope=all[0]?all[0].key:'';
  map.sel=sel&&byId[sel]?sel:null;
  const sc=all.find(x=>x.key===map.scope);
  const subjNames=[...new Set(all.map(x=>x.subj))];
  shell('m',`<div class="mp"><div class="mp-bar">
    <select id="mpSubj" aria-label="科目">${subjNames.map(s=>`<option${sc&&sc.subj===s?' selected':''}>${esc(s)}</option>`).join('')}</select>
    <select id="mpScope" aria-label="章">${all.filter(x=>sc&&x.subj===sc.subj).map(x=>`<option value="${esc(x.key)}"${x.key===map.scope?' selected':''}>${esc(x.label)}</option>`).join('')}</select>
    <select id="mpBy" aria-label="並べ方"><option value="book"${map.by==='book'?' selected':''}>教科書の順</option><option value="dep"${map.by==='dep'?' selected':''}>前提の順</option></select>
    ${['all','imp','x','t','none'].map(f=>`<button type="button" class="f${map.filter===f?' on':''}" data-f="${f}">${{all:'すべて',imp:'重要だけ',x:'×だけ',t:'△だけ',none:'まだ付けていない'}[f]}</button>`).join('')}
    <span class="cnt" id="mpCnt"></span></div>
    <div class="mp-wrap"><div class="mp-can" id="mpCan"><div style="position:relative;width:max-content" id="mpInner"><svg class="mp-edges" id="mpEdges"></svg><div class="mp-cols" id="mpCols"></div></div></div><aside class="mp-side" id="mpSide"></aside></div></div>`);
  map.on=true;cur='';
  $('mpSubj').onchange=e=>{const f=all.find(x=>x.subj===e.target.value);if(!f)return;map.scope=f.key;if(location.hash==='#/m')viewMap();else location.hash='#/m'};
  $('mpBy').onchange=e=>{map.by=e.target.value;try{localStorage.setItem('kyozai-map',map.by)}catch(x){}viewMap(map.sel)};
  $('mpScope').onchange=e=>{map.scope=e.target.value;if(location.hash==='#/m')viewMap();else location.hash='#/m'};
  document.querySelector('#book .mp-bar').addEventListener('click',e=>{const b=e.target.closest('.f');if(!b)return;map.filter=b.dataset.f;document.querySelectorAll('#book .mp-bar .f').forEach(x=>x.classList.toggle('on',x===b));mapApply()});
  if(!sc){$('mpCols').innerHTML='<p class="bk-msg">命題がまだありません。</p>';return}
  const inS=props.filter(sc.test),inSet=new Set(inS.map(p=>p.id));
  const ext=[...new Set(inS.flatMap(p=>p.par).filter(q=>byId[q]&&!inSet.has(q)))].map(q=>byId[q]);
  const so=[...new Set(props.map(p=>p.subj))];if(map.by==='book')ext.sort((a,b)=>(b.subj===sc.subj)-(a.subj===sc.subj)||so.indexOf(a.subj)-so.indexOf(b.subj)||(a.k==='入試定石')-(b.k==='入試定石')||byNum(a,b));
  const depth={};const dep=id=>{if(id in depth)return depth[id];depth[id]=0;const ps=byId[id].par.filter(q=>inSet.has(q));return depth[id]=ps.length?1+Math.max(...ps.map(dep)):0};
  inS.forEach(p=>dep(p.id));
  const off=ext.length?1:0,maxD=Math.max(0,...Object.values(depth));
  const node=(p,out)=>{const l=label(p);return `<button type="button" class="nd${out?' out':''}" data-id="${p.id}" data-k="${esc(p.k)}"><b>${out&&p.subj!==sc.subj?esc(short(p.subj))+' ':''}${esc(l.b)}${impT(p,1)}</b>${esc(l.t)}<span class="m"></span>${ktHas(p)?'<span class="q"></span>':''}</button>`};
  let cols='';const col=(t,ps,out)=>`<div class="mp-col"><h4>${esc(t)}</h4>${ps.map(p=>node(p,out)).join('')}</div>`;
  if(map.by==='book'){
    const L=[...inS].sort(byNum),g=[];
    L.forEach(p=>{const last=g[g.length-1];if(last&&(p.sec?last.t===p.sec:last.ps.length<12))last.ps.push(p);else g.push({t:p.sec||'',ps:[p]})});
    g.forEach(x=>{if(!x.t)x.t=x.ps.length>1?`${x.ps[0].n}〜${x.ps[x.ps.length-1].n}`:x.ps[0].n});
    cols=g.map(x=>col(x.t,x.ps,false)).join('')+(ext.length?col('ほかの章・科目から',ext,true):'');
  }else{
    if(off)cols+=col('ほかの章・科目から',ext,true);
    for(let d=0;d<=maxD;d++)cols+=col(d===0?'土台':d+'段目',inS.filter(p=>depth[p.id]===d),false);
  }
  $('mpCols').innerHTML=cols;
  map.edges=inS.flatMap(p=>p.par.filter(q=>byId[q]).map(q=>[q,p.id]));
  $('mpCols').onclick=e=>{const d=e.target.closest('.nd');if(d){map.sel=d.dataset.id;history.replaceState(null,'','#/m/'+d.dataset.id);mapDraw();mapApply();if(innerWidth<=860)$('mpSide').scrollIntoView({behavior:'smooth',block:'start'})}};
  $('mpSide').onclick=e=>{const a=e.target.closest('[data-go]');if(!a)return;const p=byId[a.dataset.go];if(scopeOf(p)!==map.scope){location.hash='#/m/'+p.id;return}map.sel=p.id;history.replaceState(null,'','#/m/'+p.id);mapDraw();mapApply();const el=document.querySelector(`#mpCols .nd[data-id="${p.id}"]`);if(el)el.scrollIntoView({block:'center',inline:'center',behavior:'smooth'})};
  requestAnimationFrame(()=>{mapDraw();mapApply();if(map.sel){const el=document.querySelector(`#mpCols .nd[data-id="${map.sel}"]`);if(el)el.scrollIntoView({block:'center',inline:'center'})}});
}
function mapDraw(){
  const inner=$('mpInner'),svg=$('mpEdges');if(!inner)return;
  const base=inner.getBoundingClientRect(),W=inner.scrollWidth,H=inner.scrollHeight;
  svg.setAttribute('width',W);svg.setAttribute('height',H);
  const box={};document.querySelectorAll('#mpCols .nd').forEach(el=>{const r=el.getBoundingClientRect();box[el.dataset.id]={x:r.left-base.left,y:r.top-base.top,w:r.width,h:r.height}});
  let out='';
  for(const [a,b] of map.edges){const A=box[a],B=box[b];if(!A||!B)continue;
    const s0=map.sel;if(map.by==='book'){ // 教科書の順では，えらんだ命題の線だけをかく
      if(!s0||(a!==s0&&b!==s0))continue;
      const y1=A.y+A.h/2,y2=B.y+B.h/2,same=Math.abs(A.x-B.x)<2,l2r=B.x>A.x,x1=same?A.x:l2r?A.x+A.w:A.x,x2=same?B.x:l2r?B.x:B.x+B.w,k=same?-26:(x2-x1)/2;
      out+=`<path d="M${x1} ${y1}C${x1+k} ${y1} ${x2+(same?k:-k)} ${y2} ${x2} ${y2}" fill="none" stroke="${b===s0?'#72c8ff':'#ffd064'}" stroke-width="2.4"/>`;continue}
    const x1=A.x+A.w,y1=A.y+A.h/2,x2=B.x,y2=B.y+B.h/2,mx=(x1+x2)/2,s=map.sel;
    const hot=s&&(a===s||b===s),col=!s?'rgba(238,235,224,.28)':b===s?'#72c8ff':a===s?'#ffd064':'rgba(238,235,224,.12)';
    out+=`<path d="M${x1} ${y1}C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}" fill="none" stroke="${col}" stroke-width="${hot?2.6:1.3}"/>`}
  svg.innerHTML=out;
}
function mapApply(){
  if(!$('mpCols'))return;
  const weak=new Set();
  document.querySelectorAll('#mpCols .nd').forEach(d=>{const m=marks[d.dataset.id];if(m==='x'||m==='t')ancestors(d.dataset.id).forEach(a=>{if(marks[a]!=='o')weak.add(a)})});
  const c={o:0,t:0,x:0};let n=0;
  document.querySelectorAll('#mpCols .nd').forEach(d=>{
    const id=d.dataset.id,m=marks[id];
    if(!d.classList.contains('out')){n++;if(m)c[m]++}
    d.querySelector('.m').textContent=SYM[m]||'';d.querySelector('.m').style.color=m==='o'?'#86d6a4':m==='t'?'#ffd064':'#ff8466';
    const show=map.filter==='all'||(map.filter==='imp'?!!byId[id].imp:map.filter==='none'?!m:m===map.filter);
    const q=d.querySelector('.q'),k=q&&ktDone(byId[id]);if(q)q.textContent=k?`テスト ${k[0]}/${k[1]}`:'';
    d.dataset.v=m||'';d.classList.toggle('dim',!show);d.classList.toggle('pre',weak.has(id)&&!m);d.classList.toggle('sel',id===map.sel);
  });
  $('mpCnt').textContent=`○${c.o}　△${c.t}　×${c.x}　未${n-c.o-c.t-c.x}`;
  mapSide();
}
function mapSide(){
  const el=$('mpSide');if(!el)return;
  const p=byId[map.sel];
  if(!p){el.innerHTML='<h3>命題をえらぶ</h3><p class="hint">枠を押すと，その命題が使っているもの（青い線）と，その命題を使うもの（黄色い線）が光ります。「確認テスト」を解くと，結果が○△×になって枠の色に出ます。×や△の命題があると，まだ○でない前提の命題が黄色い枠になり，どこから見直せばよいかが分かります。</p>';return}
  const l=label(p),weak=[...ancestors(p.id)].filter(a=>marks[a]!=='o');
  const li=id=>{const q=byId[id];if(!q)return '';const L=label(q);return `<li><a data-go="${q.id}">${q.subj!==p.subj?esc(short(q.subj))+' ':''}${esc(L.b)} ${esc(L.t)}</a>${marks[q.id]?' '+SYM[marks[q.id]]:''}</li>`};
  el.innerHTML=`<div class="kind">${esc(p.subj)}${p.adv?'・発展':''}</div><h3>${esc(l.b)}<br>${esc(l.t)}</h3>${ktHas(p)?(k=>`<a class="go kt" href="#/c/${p.id}">確認テスト${k?`<span>○${k[0]}/${k[1]}</span>`:''}</a>`)(ktDone(p)):''}${ktHas(p)&&p.nqa?(k=>`<a class="go kt" href="#/c/${p.id}/a">発展の確認テスト<span>${k?`○${k[0]}/${k[1]}`:p.nqa+'問'}</span></a>`)(KTest.done({id:p.id},true)):''}${mkBtns(p.id)}
   ${p.scene?`<div class="kind">使う場面</div><div class="scene">${esc(p.scene)}</div>`:''}
   <a class="go" href="#/q/${p.id}">${p.ex||p.nq?'解説と例題を見る':'解説を見る'}</a>${p.at?`<a class="go" href="#/p/${p.id}">教科書で読む</a>`:''}${p.ref?`<a class="go" href="#/r/${p.id}">参考書で読む</a>`:''}
   <div class="kind">この命題が使っているもの</div><ul>${p.par.length?p.par.map(li).join(''):'<li>なし（土台）</li>'}</ul>
   <div class="kind">この命題を使うもの</div><ul>${p.kids.length?p.kids.map(li).join(''):'<li>なし</li>'}</ul>
   ${(marks[p.id]==='x'||marks[p.id]==='t')&&weak.length?`<p class="hint">まだ○でない前提が ${weak.length} 件あります（マップ上で黄色い枠）。前提から見直すとつまずきが取れやすくなります。</p>`:''}`;
  if(p.scene)typeset(el.querySelector('.scene'));
  showEx(p.id);
}
const pcache={};
// 命題ページの先頭の枠（命題そのもの）を .prop として取り出す
function statement(h){const t=document.createElement('div');t.innerHTML=h;const f=t.querySelector('.prop')||t.querySelector(':scope > .note');if(!f)return '';f.classList.remove('note');f.classList.add('prop');return f.outerHTML}
async function showEx(id){
  const el=$('mpSide');if(!el)return;
  let box=el.querySelector('.mp-ex');
  if(!box){el.querySelector('.mk').insertAdjacentHTML('afterend','<div class="mp-ex"><p class="hint">読み込み中…</p></div>');box=el.querySelector('.mp-ex')}
  let d=pcache[id];
  if(!d){try{d=pcache[id]=await getJSON('data/p/'+id+'.json')}catch(e){d=null}}
  if(map.sel!==id||!box.isConnected)return;
  const p=byId[id];
  let html=p&&p.mem?await memHTML(p):await body(d);
  // 入試定石は，参考書の例題・類題を正とする（直す場所を参考書の1か所にするため）
  if(p&&p.k==='入試定石'&&p.ref){
    try{
      const rk='ref:'+p.ref[0];let rd=pcache[rk];if(!rd)rd=pcache[rk]=await getJSON('data/book/s/'+p.ref[0]+'.json');
      const t=document.createElement('div');t.innerHTML=await body(rd);
      const h=t.querySelector('#'+CSS.escape(p.ref[1]));
      if(h){
        const parts=[];let n=h.nextElementSibling;
        while(n&&!/^H[23]$/.test(n.tagName)){if(n.matches('.ex')||(n.matches('.note')&&/類題/.test(n.textContent.slice(0,20)))){n.classList.add('ex');parts.push(n.outerHTML)}n=n.nextElementSibling}
        if(parts.length){html=noDup(statement(html),parts.join(''))+parts.join('');if(rd.enc&&!ckey)d={...d,enc:rd.enc}}
      }
    }catch(e){}
    if(map.sel!==id||!box.isConnected)return;
  }
  if(map.sel!==id||!box.isConnected)return;
  const tmp=document.createElement('div');tmp.innerHTML=html;
  const sts=[...tmp.querySelectorAll('.prop')],ex=[...tmp.querySelectorAll('.ex')],st=p&&p.mem&&sts.length?{innerHTML:sts.map(s=>s.innerHTML).join('')}:sts[0];
  if(st&&st===sts[0]){const b=st.querySelector('.ph');if(b)b.remove()}
  const qs=await getQ(id);
  if(map.sel!==id||!box.isConnected)return;
  box.innerHTML=lockBar(d)+(st?`<div class="mp-st">${st.innerHTML}</div>`:'')+(ex.length?ex.map(e=>e.outerHTML).join(''):(st||qs.length?'':'<p class="hint">この命題の例題はまだありません。</p>'))+qHTML(qs);
  typeset(box);
}
let rT;window.addEventListener('resize',()=>{clearTimeout(rT);rT=setTimeout(()=>{if(map.on)mapDraw()},150)});

// ---- 入口 ----
document.addEventListener('click',e=>{const b=e.target.closest('#book .mk button');if(b){e.preventDefault();setMark(b.closest('.mk').dataset.id,b.dataset.v)}});
const handles=h=>/^#\/(t|m|p|r|q|c|b|g|h)(\/|$)/.test(h);
async function route(h){
  $('book').hidden=false;
  if(!toc){msg('読み込み中…');try{await load()}catch(e){msg('教科書のデータを読み込めませんでした。通信できる場所で開き直してください。');return}}
  const [,kind,id,sub]=h.match(/^#\/(t|m|p|r|q|c|b|g|h)\/?([^/]*)\/?([^/]*)/)||[];
  if(kind==='b')return viewColumn(id);
  if(kind==='g')return viewGroups();
  if(kind==='h')return viewIntro();
  if(kind==='q')return viewProp(id,sub==='r');
  if(kind==='c')return viewTest(id,sub==='a');
  if(kind==='r'){const p=byId[id];if(p&&p.ref)return viewSection(p.ref[0],p.ref[1]);return msg('参考書にまだ載っていません。')}
  if(kind==='t')return id?viewSection(id):viewIndex();
  if(kind==='m')return viewMap(id);
  if(kind==='p'){const p=byId[id];if(!p)return msg('この命題は見つかりませんでした。');if(p.at)return viewSection(p.at,p.id);if(p.ref)return viewSection(p.ref[0],p.ref[1]);return (location.hash='#/m/'+p.id)}
}
function hide(){$('book').hidden=true;map.on=false;cur=''}
return {handles,route,hide};
})();
