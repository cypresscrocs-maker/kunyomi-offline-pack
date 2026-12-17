'use strict';
/* ============ 共用 UI ============ */
const barHtml=(i,n)=>`<div class="bar"><i style="width:${n?Math.round(i/n*100):0}%"></i></div>`;
function illHtml(v,emoji){const p=popNext;popNext=false;return illustrationHtml(v,emoji,p)}
function verbInfo(v,skipHead,animateKana){const c=v.collocation||{};
 const head=skipHead?'':`${kanaAnswerHtml(v.kana,animateKana)}<div class="romaji">${esc(v.romaji)}</div><div class="zh">${esc(v.zh)}</div>`;
 const coll=(c.jp||c.kana)?`<div class="label">固定搭配短句</div><div class="box dlg" style="margin:0"><div class="txt"><div class="jp" lang="ja">${esc(c.jp)}</div>
  <div class="sm">${esc(c.kana)}・${esc(c.romaji)}</div><div class="dlg-translation">${esc(c.zh)}</div></div><button class="small" data-act="playC">🔊</button></div>`:'';
 return head+coll}
function defHtml(v,btn,showZh){const r=defRo(v),z=defZh(v),peek=!!z&&!showZh;
 return`<div class="box defbox${peek?' peekable':''}"${peek?' data-act="peek"':''}><div class="deftxt"><span lang="ja">${esc(v.jp_def)}</span>`+
 (r?`<div class="defro">${esc(r)}</div>`:'')+(z?`<div class="defzh"${peek?' hidden':''}>${esc(z)}</div>`:'')+
 (peek?'<div class="defpeek">點一下看中文</div>':'')+`</div>${btn?'<button class="small" data-act="playDef">🔊</button>':''}</div>`}
function pairHtml(v){if(!v.pair)return'';const m=String(v.pair).match(/[（(]([^）)]+)[）)]/),same=m&&m[1]===v.kana;
 return`<div class="label">成對關聯詞${same?' ⚠ 同音不同字':''}</div><div class="box defbox" style="margin:0"><span lang="ja">${esc(v.pair)}</span></div>`}
const dlgHtml=v=>!(v.dialogue||[]).length?'':`<div class="label">日常對話</div>`+v.dialogue.map(d=>
 `<div class="dlg"><div class="who">${esc(d.who)}</div><div class="txt"><div class="djp" lang="ja">${esc(d.jp)}</div>
 <div class="dlg-sub">${esc(d.kana)}<br>${esc(d.romaji)}</div><div class="dlg-zh">${esc(d.zh)}</div></div>
 <button class="small" data-act="say" data-say="${esc(d.kana||d.jp)}">🔊</button></div>`).join('');
const coachHtml='<div class="coach" id="coach" hidden></div>';
const playRow='<div class="row"><button data-act="play">🔊 播放</button><button data-act="shadow">3x 跟讀連播</button></div>';
const navRow='<div class="row" style="justify-content:space-between;margin-top:16px"><button class="small" data-act="nav" data-d="-1">← 上一張</button><button class="small" data-act="nav" data-d="1">下一張 →</button></div>';
const emptyCard=m=>`<div class="card empty">${esc(m)}</div>`;
function hl(b,f){let p=0;while(p<b.length&&p<f.length&&b[p]===f[p])p++;return esc(f.slice(0,p))+(f.length>p?`<b>${esc(f.slice(p))}</b>`:'')}
function rulesHtml(a){let hit='';
 if(a&&a.g==='godan')hit=a.aru?'本詞適用：ある 的否定形是「ない」（不是 あらない）':a.iku?'本詞適用：行く 是例外 → 行って（不是 行いて）'
  :`本詞適用：「${a.last}」結尾 → 〜${TE[a.last]} ／ 使役：${a.last}→${GODAN[a.last][1]}せる`;
 else if(a&&a.g==='ichidan')hit='本詞適用：一段動詞，去掉「る」＋て／させる';
 else if(a&&a.g==='suru')hit='本詞適用：する → して／させる';
 else if(a&&a.g==='kuru')hit='本詞適用：来る → 来て（きて）／来させる（こさせる）';
 return`<div class="rules">${hit?`<div class="hit">${esc(hit)}</div>`:''}
 <div class="rt">五段動詞 て形（音便）</div><div>く・ぐ → いて／いで 例：書く→書いて、泳ぐ→泳いで</div>
 <div>む・ぶ・ぬ → んで 例：飲む→飲んで、遊ぶ→遊んで、死ぬ→死んで</div>
 <div>う・つ・る → って 例：買う→買って、待つ→待って、作る→作って</div><div>す → して 例：話す→話して</div>
 <div>⚠ 例外：行く → 行って（不是 行いて）</div><div class="rt">其他類別</div>
 <div>一段：去掉「る」＋て（食べて）；サ變：して；カ變：来て（きて）</div><div class="rt">使役形</div>
 <div>五段：詞尾改成 あ段＋せる（飲む→飲ませる；買う→買わせる）</div>
 <div>一段：去掉「る」＋させる（食べる→食べさせる）；する→させる；来る→来（こ）させる</div></div>`}
function confA(v){const{a,K,H}=forms(v);
 if(!a.g||!H)return`<div class="capnote">無法自動判斷「${esc(v.kanji)}」的活用類別。可在 pair 標記「五段／一段／カ変／サ変」，或加入 group 欄位。</div>`+rulesHtml(a);
 const src=a.src==='pair'?'（依 pair 標記）':a.src==='field'?'（依 group 欄位）':a.exc?'（る 結尾的五段例外）':'（依詞尾自動判斷）';
 const plain=!hasKanji(v.kanji);
 const rows=FORMS.map(([k,l])=>{const kf=K[k],hf=H[k],kc=k==='dict'?esc(kf):hl(K.dict,kf),hc=k==='dict'?esc(hf):hl(H.dict,hf);
  const sp=`<button class="spk" data-act="say" data-say="${esc(hf)}" title="播放讀音">🔊</button>`;
  return plain?`<tr><th>${l}</th><td lang="ja">${hc}${sp}</td></tr>`:`<tr><th>${l}</th><td lang="ja">${kc}</td><td class="rd" lang="ja">${hc}${sp}</td></tr>`}).join('');
 return`<div class="grp">${esc(a.label)} ${src}</div><table class="ctable"><thead><tr><th></th>${plain?'<th>變化</th>':'<th>漢字</th><th>讀音</th>'}</tr></thead><tbody>${rows}</tbody></table>${rulesHtml(a)}`}
function collList(v){const out=[],seen=new Set();
 const add=c=>{if(!c||typeof c!=='object')return;const jp=String(c.jp||'').trim();if(!jp||seen.has(jp))return;seen.add(jp);
  out.push({jp,kana:String(c.kana||c.hiragana||''),romaji:String(c.romaji||''),zh:String(c.zh||'')})};
 add(v.collocation);(Array.isArray(v.collocations)?v.collocations:[]).forEach(add);return out}
function confB(v){const fb=ASSOC_BY[v.kanji],own=(v.kanji_assoc||[]).length>0;
 const assoc=own?v.kanji_assoc:(fb?fb.assoc:[]),colls=collList(v);
 const rm=/[一-鿿々]/.exec(v.kanji||''),root=rm?rm[0]:'';
 if(!assoc.length&&!colls.length)return'<div class="capnote">尚無此字的聯想資料。可在 JSON 加上 kanji_assoc／collocations 欄位。</div>';
 let h='';
 if(assoc.length)h+=`<div class="capnote">同字根${root?`「${esc(root)}」`:''}的訓讀詞${own?'':'（內建）'}・${assoc.length} 個 點一下可聆聽</div>`+
  assoc.map(a=>`<button class="arow" data-act="say" data-say="${esc(a.kana||a.word)}"><span class="w" lang="ja">${esc(a.word)}</span>
  <span class="k">${esc(a.kana)}</span><span class="z">${esc(a.zh)}</span><span class="sp">🔊</span></button>`).join('');
 if(colls.length)h+=`<div class="capnote" style="margin-top:10px">高頻短語搭配 (Collocations)・${colls.length} 條 點一下可聆聽</div>`+
  colls.map(c=>`<button class="crow" data-act="say" data-say="${esc(c.kana||c.jp)}"><span class="ct"><span class="w" lang="ja">${esc(c.jp)}</span>
  ${(c.kana||c.romaji)?`<span class="k">${esc(c.kana)}${(c.kana&&c.romaji)?'・':''}${esc(c.romaji)}</span>`:''}</span><span class="z">${esc(c.zh)}</span><span class="sp">🔊</span></button>`).join('');
 return h}
function etymologySenseHtml(v){const d=v.etymology_sense||{};
 const formatText=text=>String(text).split(/\r?\n/).map(line=>{
  if(line==='---')return'<hr class="etymology-rule">';
  if(!line)return'<div class="etymology-spacer"></div>';
  const bullet=line.startsWith('- '),raw=bullet?line.slice(2):line,content=esc(raw).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');
  if(bullet)return`<div class="etymology-bullet">• ${content}</div>`;
  return/^\d+\.\s/.test(line)?`<div class="rt etymology-title">${content}</div>`:`<div>${content}</div>`
 }).join('');
 const section=(title,text)=>text?`${title?`<div class="grp">${title}</div>`:''}<div class="rules etymology-content">${formatText(text)}</div>`:'';
 return section('語源',d.origin)+section('',d.nuance)||
  '<div class="capnote">尚未補充。請在 data/verbs.js 對應動詞的 jp_def_zh 後加入 etymology_sense.origin 和 etymology_sense.nuance。</div>'}
function caps(v,key){if(CAP.key!==key)CAP={key,A:false,B:false,C:false};
 const b=(k,t,content)=>`<button class="cap-btn${CAP[k]?' open':''}" data-act="cap" data-cap="${k}" aria-expanded="${CAP[k]}"><span>${t}</span><i>▾</i></button>
 <div class="cap-body" data-capb="${k}"${CAP[k]?'':' hidden'}>${content}</div>`;
 return`<div class="caps">${b('A','📖 活用變化與音便規則',confA(v))}${b('B','🔗 訓讀字根聯想 / 高頻短語搭配',confB(v))}${b('C','📚 訓讀動詞語源與語感庫',etymologySenseHtml(v))}</div>`}
const fv=f=>['unknown','some','due'].includes(f)?f:'all';
const deckOf=f=>{f=fv(f);return stageVerbs(STAGE).filter(v=>f==='all'?true:f==='due'?isDue(v.id):statusOf(v.id)===f)};
function filterBar(f){f=fv(f);const sv=stageVerbs(STAGE),c={known:0,some:0,unknown:0};sv.forEach(v=>c[statusOf(v.id)]++);
 const due=sv.filter(v=>isDue(v.id)).length;
 const it=[['all','全部',sv.length],['due','📅 待複習',due],['unknown','🔴 還不熟',c.unknown],['some','🟡 有點熟',c.some]];
 return`<div class="seg full">${it.map(([k,t,n])=>`<button class="${f===k?'on':''}" data-act="flt" data-flt="${k}">${t}<small>${n}</small></button>`).join('')}</div>
 <div class="progress" style="justify-content:center">本關：🟢 ${c.known} ・ 🟡 ${c.some} ・ 🔴 ${c.unknown}</div>`}
const stTxt=s=>s==='known'?'🟢 已記熟':s==='some'?'🟡 有點熟':'🔴 還不熟';
const mkBtns=s=>`<div class="row mk"><button class="mk-no ${s==='unknown'?'on':''}" data-act="mark" data-v="unknown">🔴 還不熟</button>
 <button class="mk-some ${s==='some'?'on':''}" data-act="mark" data-v="some">🟡 有點熟</button>
 <button class="mk-yes ${s==='known'?'on':''}" data-act="mark" data-v="known">🟢 已記熟</button></div>`;
function revealInfo(v,key,o){o=o||{};
 return`<div class="info">${verbInfo(v,o.skipHead,o.animateKana)}${o.playRow?playRow+coachHtml:''}${pairHtml(v)}${caps(v,key)}
 ${o.def&&v.jp_def?`<div class="label">日語解釋</div>${defHtml(v,true,true)}`:''}${o.dialogue?dlgHtml(v):''}${o.marks?mkBtns(statusOf(v.id)):''}</div>`}

/* ============ 分頁 3 / 4 ============ */
function renderTab3(auto){const view=$('#view');
 if(!DATA.verbs.length){view.innerHTML=emptyCard('題庫是空的，請先匯入題庫。');return}
 const deck=deckOf(F3);
 if(!deck.length){view.innerHTML=`<div class="card">${filterBar(F3)}<div class="empty">此分類目前沒有卡片。</div></div>`;return}
 s3.idx=((s3.idx%deck.length)+deck.length)%deck.length;
 const v=deck[s3.idx],st=statusOf(v.id),rev=s3.reveal,animateKana=rev&&kanaPopNext;CTX={tab:3,verb:v,replay:vSp(v)};
 if(animateKana)kanaPopNext=false;
 view.innerHTML=`<div class="card">${filterBar(F3)}<div class="progress"><span>第 ${s3.idx+1} / ${deck.length} 張</span><span>${stTxt(st)}${isDue(v.id)?'<span class="due">📅 待複習</span>':''}</span></div>
 ${illHtml(v)}<div class="kanji ${rev?'':'mask'}" lang="ja">${rev?esc(v.kanji):'？'}</div>${playRow}${coachHtml}
 ${(!rev&&v.jp_def&&!s3.def)?'<div class="row"><button data-act="hdef">💡 聽日語提示</button></div>':''}
 ${(s3.def&&v.jp_def)?defHtml(v,true,rev):''}
 ${rev?'':'<div class="row"><button class="primary" data-act="rev">顯示答案（R）</button></div>'}
 ${rev?revealInfo(v,'3:'+v.id,{dialogue:true,marks:true,animateKana}):''}${navRow}</div>`;
 if(auto)say(vSp(v))}
function kanaAnswerHtml(text,animate){const chars=Array.from(String(text||''));
 const content=chars.map((c,i)=>`<span${animate?` style="animation-delay:${Math.min(i*.12,1.2)}s"`:''}>${esc(c)}</span>`).join('');
 return`<div class="kana kana-answer${animate?' kana-reveal':''}" lang="ja">${content}</div>`}
function renderTab4(){const view=$('#view');
 if(!DATA.verbs.length){view.innerHTML=emptyCard('題庫是空的，請先匯入題庫。');return}
 const deck=deckOf(F4);
 if(!deck.length){view.innerHTML=`<div class="card">${filterBar(F4)}<div class="empty">此分類目前沒有卡片。</div></div>`;return}
 s4.idx=((s4.idx%deck.length)+deck.length)%deck.length;
 const v=deck[s4.idx],st=statusOf(v.id),rev=s4.reveal,animateKana=rev&&kanaPopNext;CTX={tab:4,verb:v,replay:vSp(v)};
 if(animateKana)kanaPopNext=false;
 const sy=sylOf(v),hint=sy.length?[sy[0],...sy.slice(1).map(()=>'◯')].join('・'):'';
 const hints=rev?'':`<div class="row">${(v.jp_def&&!s4.def)?'<button data-act="hdef">💡 顯示日語解釋</button>':''}${(sy.length&&!s4.syl)?'<button data-act="hsyl">🔍 提示字首與音節</button>':''}</div>
 ${s4.def&&v.jp_def?defHtml(v,false,false):''}${s4.syl&&sy.length?`<div class="kana" style="letter-spacing:.2em" lang="ja">${esc(hint)}</div>`:''}`;
 view.innerHTML=`<div class="card">${filterBar(F4)}<div class="progress"><span>第 ${s4.idx+1} / ${deck.length} 張</span><span>${stTxt(st)}${isDue(v.id)?'<span class="due">📅 待複習</span>':''}</span></div>
 ${illHtml(v)}<div class="kanji" lang="ja">${esc(v.kanji)}</div>${rev?'':'<p class="hint">先在心裡唸出訓讀發音，再揭曉</p>'}${hints}
 ${rev?'':'<div class="row"><button class="primary" data-act="rev">確認發音並揭曉（R）</button></div>'}${coachHtml}
 ${rev?`<div class="info">${kanaAnswerHtml(v.kana,animateKana)}<div class="romaji">${esc(v.romaji)}</div><div class="zh">${esc(v.zh)}</div>
 ${playRow}${verbInfo(v,true)}${pairHtml(v)}${caps(v,'4:'+v.id)}${v.jp_def?`<div class="label">日語解釋</div>${defHtml(v,true,true)}`:''}${dlgHtml(v)}${mkBtns(st)}</div>`:''}${navRow}</div>`}

function setFilter(f){if(tab===3){F3=f;LS.set('k2_f3',F3);s3={idx:0,reveal:false,def:false};renderTab3(true)}else if(tab===4){F4=f;LS.set('k2_f4',F4);stop();s4={idx:0,reveal:false,def:false,syl:false};renderTab4()}}
function reveal(){if(tab===3&&CTX.verb&&!s3.reveal){s3.reveal=true;popNext=true;kanaPopNext=true;renderTab3(false);say(vSp(CTX.verb))}else if(tab===4&&CTX.verb&&!s4.reveal){const v=CTX.verb;s4.reveal=true;popNext=true;kanaPopNext=true;renderTab4();chain([{text:vSp(v),rate:RATE},{pause:1500,note:'🎤 自我確認發音...'},{text:cSp(v),rate:RATE,note:'🔊 固定搭配'}])}}
function markCur(val){const v=CTX.verb;if(!v)return;markVerb(v,val);if(tab===3){if(!deckOf(F3).some(x=>x.id===v.id)){s3.reveal=false;s3.def=false;renderTab3(true)}else renderTab3(false)}else if(tab===4){if(!deckOf(F4).some(x=>x.id===v.id)){stop();s4.reveal=false;s4.def=false;s4.syl=false}renderTab4()}}
function goCard(d){if(tab===3){s3.idx+=d;s3.reveal=false;s3.def=false;renderTab3(true)}else if(tab===4){stop();s4.idx+=d;s4.reveal=false;s4.def=false;s4.syl=false;renderTab4()}}
registerAction('flt',b=>setFilter(b.dataset.flt));registerAction('rev',()=>reveal());
registerAction('hdef',()=>{if(tab===3&&CTX.verb){s3.def=true;renderTab3(false);say(CTX.verb.jp_def)}else if(tab===4){s4.def=true;renderTab4()}});registerAction('hsyl',()=>{s4.syl=true;renderTab4()});registerAction('nav',b=>goCard(+b.dataset.d));registerAction('mark',b=>markCur(b.dataset.v));
registerAction('cap',b=>{const k=b.dataset.cap;CAP[k]=!CAP[k];const body=document.querySelector(`[data-capb="${k}"]`);if(body)body.hidden=!CAP[k];b.classList.toggle('open',CAP[k]);b.setAttribute('aria-expanded',CAP[k])});
registerAction('peek',(b,e)=>{if(e&&e.target.closest('button'))return;const z=b.querySelector('.defzh'),p=b.querySelector('.defpeek');if(!z)return;z.hidden=!z.hidden;if(p)p.hidden=!z.hidden});