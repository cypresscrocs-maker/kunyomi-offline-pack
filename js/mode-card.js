'use strict';
/* ============ 共用 UI ============ */
const barHtml=(i,n)=>`<div class="bar"><i style="width:${n?Math.round(i/n*100):0}%"></i></div>`;
function illHtml(v,emoji){const p=popNext;popNext=false;return illustrationHtml(v,emoji,p)}
function verbInfo(v,skipHead,beforeCollocation){const c=v.collocation||{};
 const head=skipHead?'':`${kanaAnswerHtml(v.kana,c.kana||c.jp||v.kana)}<div class="romaji">${esc(v.romaji)}</div><div class="zh">${esc(v.zh)}</div>`;
 const coll=(c.jp||c.kana)?`<div class="label">固定搭配短句</div><div class="box dlg" style="margin:0"><div class="txt"><div class="jp" lang="ja">${esc(c.jp)}</div>
  <div class="sm">${esc(c.kana)}・${esc(c.romaji)}</div><div class="dlg-translation">${esc(c.zh)}</div></div><button class="small" data-act="playC">🔊</button></div>`:'';
 return head+(beforeCollocation||'')+coll}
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
const navRow='<nav class="card-nav" aria-label="卡片導覽"><button class="small" data-act="nav" data-d="-1">← 上一張</button><button class="small" data-act="nav" data-d="1">下一張 →</button></nav>';
const emptyCard=m=>`<div class="card empty">${esc(m)}</div>`;
function hl(b,f){let p=0;while(p<b.length&&p<f.length&&b[p]===f[p])p++;return esc(f.slice(0,p))+(f.length>p?`<b>${esc(f.slice(p))}</b>`:'')}
function rulesHtml(a){let hit='';
 if(a&&a.g==='godan')hit=a.aru?'本詞適用：ある 的否定形是「ない」（不是 あらない）':a.iku?'本詞適用：行く 是例外 → 行って（不是 行いて）'
  :`本詞適用：「${a.last}」結尾 → 〜${TE[a.last]} ／ 使役：${a.last}→${GODAN[a.last][1]}せる`;
 else if(a&&a.g==='ichidan')hit='本詞適用：一段動詞，去掉「る」＋て／させる';
 else if(a&&a.g==='suru')hit='本詞適用：する → して／させる';
 else if(a&&a.g==='kuru')hit='本詞適用：来る → 来て（きて）／来させる（こさせる）';
 return`<div class="rules">${hit?`<div class="hit">${esc(hit)}</div>`:''}
 <div class="rt">五段動詞核心口訣：否・禮・原・可命・意</div>
 <div class="capnote">詞尾沿「あ・い・う・え・お」母音段變化。電梯樓層依序是 1 樓「あ」、2 樓「い」、3 樓「う」、4 樓「え」、5 樓「お」；以下以五段動詞「売る」示範。</div>
 <div class="goda-map">
 <div class="goda-row"><strong>1 樓｜あ段「ら」</strong><span><span>否定＋ない：売らない</span>　<span>被動＋れる：売られる</span>　<span>使役＋せる：売らせる</span></span></div>
 <div class="goda-row"><strong>2 樓｜い段「り」</strong><span><span>禮貌＋ます：売ります</span>　<span>希望＋たい：売りたい</span></span></div>
 <div class="goda-row"><strong>3 樓｜う段「る」</strong><span><span>原形：売る</span>　<span>禁止＋な：売るな</span></span></div>
 <div class="goda-row"><strong>4 樓｜え段「れ」</strong><span><span>可能＋る：売れる</span>　<span>條件＋ば：売れば</span>　<span>命令：売れ</span></span></div>
 <div class="goda-row"><strong>5 樓｜お段「ろ」</strong><span><span>意志／邀約＋う：売ろう</span></span></div>
 </div>
 <div class="hit">詞尾是「う」的五段動詞，否定形將「う」改為「わ」再加「ない」：買う→買わない（不是「買あない」）。</div>
 <div class="rt">五段動詞 て形（音便）</div><div>く・ぐ → いて／いで 例：書く→書いて、泳ぐ→泳いで</div>
 <div>む・ぶ・ぬ → んで 例：飲む→飲んで、遊ぶ→遊んで、死ぬ→死んで</div>
 <div>う・つ・る → って 例：買う→買って、待つ→待って、作る→作って</div><div>す → して 例：話す→話して</div>
 <div>⚠ 例外：行く → 行って（不是 行いて）</div><div class="rt">其他類別</div>
 <div>一段：去掉「る」＋て（食べて）；サ變：して；カ變：来て（きて）</div><div class="rt">使役形</div>
 <div>五段：詞尾改成 あ段＋せる（飲む→飲ませる；買う→買わせる）</div>
 <div>一段：去掉「る」＋させる（食べる→食べさせる）；する→させる；来る→来（こ）させる</div></div>`}
const GODAN_LINES={'う':'ワ','く':'カ','ぐ':'ガ','す':'サ','つ':'タ','ぬ':'ナ','ぶ':'バ','む':'マ','る':'ラ'};
const GODAN_O={'う':'お','く':'こ','ぐ':'ご','す':'そ','つ':'と','ぬ':'の','ぶ':'ぼ','む':'も','る':'ろ'};
function classInfo(a,H){
 if(!a||!a.g)return'本詞類別尚未判定';
 if(a.g==='godan')return`第一類動詞（五段動詞／1 グループ）｜${GODAN_LINES[a.last]||''}行五段活用（詞尾「${a.last}」）`;
 if(a.g==='ichidan'){
  const prev=H&&H.dict?H.dict.slice(-2,-1):'';
  const kami='いきしちにひみりぎじぢびぴ'.includes(prev),shimo='えけせてねへめれげぜでべぺ'.includes(prev);
  return`第二類動詞（一段動詞／2 グループ）｜${kami?'上一段活用（い段＋る）':shimo?'下一段活用（え段＋る）':'一段活用'}`}
 if(a.g==='suru')return'第三類動詞（變格動詞／3 グループ）｜サ行變格動詞（する）';
 if(a.g==='kuru')return'第三類動詞（變格動詞／3 グループ）｜カ行變格動詞（来る／くる）';
 return'本詞類別尚未判定'}
function classInfoHtml(a,H,src){return`<div class="type-summary"><div class="hit">本詞分類：${esc(classInfo(a,H))}</div>
 <div class="type-guide"><div>第一類：五段動詞／1 グループ</div><div>第二類：一段動詞／2 グループ（上一段：い段＋る；下一段：え段＋る）</div>
 <div>第三類：變格動詞／3 グループ（サ行：する；カ行：来る）</div></div><div class="grp">分類依據：${esc(src)}</div></div>`}
function confA(v){const{a,K,H}=forms(v);
 const src=a.src==='pair'?'pair 標記':a.src==='field'?'group 欄位':a.exc?'る 結尾五段例外':'詞尾自動判斷';
 const intro=classInfoHtml(a,H,src);
 if(!a.g||!H)return intro+`<div class="capnote">無法自動判斷「${esc(v.kanji)}」的活用類別。可在 pair 標記「五段／一段／カ変／サ変」，或加入 group 欄位。</div>`+rulesHtml(a);
 const plain=!hasKanji(v.kanji);
 const formRow=(k,l,kf,hf)=>{const kc=k==='dict'?esc(kf):hl(K.dict,kf),hc=k==='dict'?esc(hf):hl(H.dict,hf);
  const sp=`<button class="spk" data-act="say" data-say="${esc(hf)}" title="播放讀音" aria-label="播放讀音">🔊</button>`;
  const reading=`<span class="rd-line"><span class="rd-text">${hc}</span>${sp}</span>`;
  return plain?`<tr><th>${l}</th><td class="rd" lang="ja">${reading}</td></tr>`:`<tr><th>${l}</th><td lang="ja">${kc}</td><td class="rd" lang="ja">${reading}</td></tr>`};
 let rows='';
 if(a.g==='godan'){
  const kEnd=K.dict.slice(-1),hEnd=H.dict.slice(-1),kr=GODAN[kEnd],hr=GODAN[hEnd],kb=K.dict.slice(0,-1),hb=H.dict.slice(0,-1);
  const formsByKey={nai:['否定形（ない）',K.nai,H.nai],pass:['受身形',kb+kr[1]+'れる',hb+hr[1]+'れる'],caus:['使役形',K.caus,H.caus],
   masu:['ます形',K.masu,H.masu],ren:['連用形',K.ren,H.ren],tai:['希望形（たい）',K.ren+'たい',H.ren+'たい'],
   dict:['辭書形',K.dict,H.dict],prohibit:['禁止形（な）',K.dict+'な',H.dict+'な'],
   potential:['可能形',kb+kr[2]+'る',hb+hr[2]+'る'],ba:['假定形（ば）',K.ba,H.ba],imp:['命令形',K.imp,H.imp],
   vol:['意向形（う）',kb+GODAN_O[kEnd]+'う',hb+GODAN_O[hEnd]+'う'],te:['て形',K.te,H.te]};
  const floors=[['1 樓｜あ段',['nai','pass','caus']],['2 樓｜い段',['masu','ren','tai']],['3 樓｜う段',['dict','prohibit']],
   ['4 樓｜え段',['potential','ba','imp']],['5 樓｜お段',['vol']],['階梯外｜て形（音便）',['te']]];
  rows=floors.map(([floor,keys])=>`<tr class="floor-head"><th colspan="${plain?2:3}">${floor}</th></tr>`+
   keys.map(k=>formRow(k,...formsByKey[k])).join('')).join('');
 }else rows=FORMS.map(([k,l])=>formRow(k,l,K[k],H[k])).join('');
 return`${intro}<table class="ctable ${plain?'ctable-plain':'ctable-kanji'}"><thead><tr><th></th>${plain?'<th>變化</th>':'<th>漢字</th><th>讀音</th>'}</tr></thead><tbody>${rows}</tbody></table>${rulesHtml(a)}`}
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
const deckOf=f=>{f=fv(f);const pool=f==='due'?dueVerbs():stageVerbs(STAGE);return pool.filter(v=>f==='all'||f==='due'||statusOf(v.id)===f)};
function filterBar(f){f=fv(f);const sv=stageVerbs(STAGE),c={some:0,unknown:0};sv.forEach(v=>{const s=statusOf(v.id);if(s==='some'||s==='unknown')c[s]++});
 const due=dueCount();
 const it=[['all','全部',sv.length],['due','📅 待複習',due],['unknown','🔴 還不熟',c.unknown],['some','🟡 有點熟',c.some]];
 return`<div class="seg full">${it.map(([k,t,n])=>`<button class="${f===k?'on':''}" data-act="flt" data-flt="${k}">${t}<small>${n}</small></button>`).join('')}</div>`}
const stTxt=s=>s==='known'?'🟢 已記熟':s==='some'?'🟡 有點熟':'🔴 還不熟';
const mkBtns=s=>`<div class="row mk"><button class="mk-no ${s==='unknown'?'on':''}" data-act="mark" data-v="unknown">🔴 還不熟</button>
 <button class="mk-some ${s==='some'?'on':''}" data-act="mark" data-v="some">🟡 有點熟</button>
 <button class="mk-yes ${s==='known'?'on':''}" data-act="mark" data-v="known">🟢 已記熟</button></div>`;
const MORE_OPEN=Object.create(null);
function extraInfo(v,key,o){o=o||{};const open=!!MORE_OPEN[key];
 return`<details class="answer-more" data-more-key="${esc(key)}"${open?' open':''}><summary>📚 更多學習內容</summary>${pairHtml(v)}${caps(v,key)}
 ${o.def&&v.jp_def?`<div class="label">日語解釋</div>${defHtml(v,true,true)}`:''}${o.dialogue?dlgHtml(v):''}</details>`}
function revealInfo(v,key,o){o=o||{};
 return`<div class="info">${verbInfo(v,o.skipHead)}${o.playRow?playRow+coachHtml:''}${o.marks?mkBtns(statusOf(v.id)):''}${extraInfo(v,key,o)}</div>`}

/* ============ 分頁 3 / 4 ============ */
function renderTab3(auto){const view=$('#view');
 if(!DATA.verbs.length){view.innerHTML=emptyCard('題庫是空的，請先匯入題庫。');return}
 const deck=deckOf(F3);
 if(!deck.length){view.innerHTML=`<div class="card">${filterBar(F3)}<div class="empty">此分類目前沒有卡片。</div></div>`;return}
 s3.idx=((s3.idx%deck.length)+deck.length)%deck.length;
 const v=deck[s3.idx],st=statusOf(v.id),rev=s3.reveal;CTX={tab:3,verb:v,replay:vSp(v)};
 const hintButton=!rev&&v.jp_def&&!s3.def?'<button data-act="hdef">💡 聽日語提示</button>':'';
 const practiceControls=`<div class="row practice-controls"><button data-act="play">🔊 播放</button><button data-act="shadow">3x 跟讀連播</button>${hintButton}</div>`;
 view.innerHTML=`<div class="card">${filterBar(F3)}<div class="progress"><span>第 ${s3.idx+1} / ${deck.length} 張</span><span>${stTxt(st)}${isDue(v.id)?'<span class="due">📅 待複習</span>':''}</span></div>${navRow}
 ${illHtml(v)}<div class="kanji ${rev?'':'mask'}" lang="ja">${rev?esc(v.kanji):'？'}</div>${practiceControls}${coachHtml}
 ${(s3.def&&v.jp_def)?defHtml(v,true,rev):''}
 ${rev?'':'<div class="row"><button class="primary" data-act="rev">顯示答案（R）</button></div>'}
 ${rev?revealInfo(v,'3:'+v.id,{dialogue:true,marks:true}):''}</div>`;
 if(auto)say(vSp(v))}
let micRecognition=null,micRun=0;
const speechRecognitionCtor=()=>window.SpeechRecognition||window.webkitSpeechRecognition||null;
function cancelSpeechRecognition(){micRun++;const active=micRecognition;micRecognition=null;
 if(active){active.onresult=null;active.onerror=null;active.onend=null;try{active.abort()}catch(e){}}
 if(s4.speechState==='listening'){s4.speechState='idle';s4.speechText='';s4.speechCorrect=null;s4.speechMessage=''}}
function speechErrorMessage(code){return({
 'not-allowed':'尚未取得麥克風權限，請檢查瀏覽器權限。',
 'service-not-allowed':'此瀏覽器未允許語音辨識服務。',
 'no-speech':'沒有聽到語音，請再試一次。',
 'audio-capture':'找不到可用的麥克風。',
 'network':'語音辨識目前無法連線；部分瀏覽器需要網路。',
 'language-not-supported':'此瀏覽器目前不支援日語辨識。'
})[code]||'語音辨識失敗，請再試一次或使用下方揭曉按鈕。'}
const speechKey=s=>toHira(String(s||'').normalize('NFKC')).replace(/[\s、。・,.!?！？]/g,'');
function speechMatches(text,v){const heard=speechKey(text);
 return heard===speechKey(v.kana)||heard===speechKey(v.kanji)||
  heard===String(v.romaji||'').toLowerCase().replace(/[\s-]/g,'')}
function startSpeechRecognition(){const Ctor=speechRecognitionCtor(),v=CTX.verb;
 if(!Ctor||!v)return;
 cancelSpeechRecognition();stop();const targetId=v.id,run=++micRun;let recognition;
 try{recognition=new Ctor()}catch(e){s4.speechState='error';s4.speechMessage='無法啟動語音辨識，請使用下方揭曉按鈕。';renderTab4(false);return}
 recognition.lang='ja-JP';recognition.continuous=false;recognition.interimResults=false;recognition.maxAlternatives=1;
 micRecognition=recognition;s4.speechState='listening';s4.speechText='';s4.speechCorrect=null;s4.speechMessage='';
 recognition.onresult=e=>{if(run!==micRun||tab!==4||!CTX.verb||String(CTX.verb.id)!==String(targetId))return;
  const result=e.results&&e.results[e.resultIndex||0],text=result&&result[0]?String(result[0].transcript||'').trim():'';
  micRecognition=null;s4.speechText=text;s4.speechCorrect=!!text&&speechMatches(text,CTX.verb);
  s4.speechState=text?'result':'error';s4.speechMessage=text?'':'沒有辨識到語音，請再試一次。';
  if(s4.speechCorrect){reveal();return}renderTab4(false)};
 recognition.onerror=e=>{if(run!==micRun)return;micRecognition=null;s4.speechState='error';s4.speechMessage=speechErrorMessage(e&&e.error);renderTab4(false)};
 recognition.onend=()=>{if(run!==micRun)return;micRecognition=null;
  if(s4.speechState==='listening'){s4.speechState='error';s4.speechMessage='沒有辨識到語音，請再試一次。';renderTab4(false)}};
 try{recognition.start();renderTab4(false)}catch(e){if(run===micRun){micRecognition=null;s4.speechState='error';s4.speechMessage='無法啟動語音辨識，請檢查麥克風權限或使用下方揭曉按鈕。';renderTab4(false)}}}
function stopSpeechRecognition(){cancelSpeechRecognition();s4.speechMessage='已停止聆聽。';renderTab4(false)}
function kanaAnswerHtml(text,speech){const chars=Array.from(String(text||''));
 const content=chars.map(c=>`<span>${esc(c)}</span>`).join('');
 return`<div class="kana kana-answer"${speech?` data-speech="${esc(speech)}"`:''} lang="ja">${content}</div>`}
function renderTab4(){const view=$('#view');
 if(!DATA.verbs.length){view.innerHTML=emptyCard('題庫是空的，請先匯入題庫。');return}
 const deck=deckOf(F4);
 if(!deck.length){view.innerHTML=`<div class="card">${filterBar(F4)}<div class="empty">此分類目前沒有卡片。</div></div>`;return}
 s4.idx=((s4.idx%deck.length)+deck.length)%deck.length;
 const v=deck[s4.idx],st=statusOf(v.id),rev=s4.reveal;CTX={tab:4,verb:v,replay:vSp(v)};
 const sy=sylOf(v),hint=sy.length?[sy[0],...sy.slice(1).map(()=>'◯')].join('・'):'';
 const recognitionSupported=!!speechRecognitionCtor(),listening=s4.speechState==='listening';
 const micFeedback=!recognitionSupported?'此瀏覽器不支援語音辨識，仍可使用揭曉按鈕。':
  s4.speechState==='listening'?'🎙️ 正在聆聽，請說出讀音…':
  s4.speechText?`辨識結果：「${esc(s4.speechText)}」${s4.speechCorrect?'— 讀音符合':'— 未符合，請再試一次。'}`:
  esc(s4.speechMessage||'');
 const micLabel=listening?'停止聆聽':'說出讀音';
 const micUi=`<button class="small" data-act="${listening?'speechStop':'speechStart'}" aria-label="${micLabel}"${recognitionSupported?'':' disabled'}><span class="hint-label-full">${listening?'⏹ 停止聆聽':'🎙️ 說出讀音'}</span><span class="hint-label-compact" aria-hidden="true">${listening?'⏹ 停止':'🎙️ 說讀音'}</span></button>`;
 const micStatus=micFeedback?`<div class="msg${s4.speechState==='error'||(s4.speechText&&!s4.speechCorrect)?' err':s4.speechCorrect?' ok':''}" role="status" aria-live="polite">${micFeedback}</div>`:'';
 const micHint=recognitionSupported&&!s4.speechMessage?'<p class="hint">需允許麥克風；部分瀏覽器會透過網路服務辨識音訊。</p>':'';
 const hints=rev?'':`<div class="row hint-controls">${(v.jp_def&&!s4.def)?'<button data-act="hdef" aria-label="顯示日語解釋"><span class="hint-label-full">💡 顯示日語解釋</span><span class="hint-label-compact" aria-hidden="true">💡 日語解釋</span></button>':''}${(sy.length&&!s4.syl)?'<button data-act="hsyl" aria-label="提示字首與音節"><span class="hint-label-full">🔍 提示字首與音節</span><span class="hint-label-compact" aria-hidden="true">🔍 字首音節</span></button>':''}${micUi}</div>
 ${micStatus}${micHint}${s4.def&&v.jp_def?defHtml(v,false,false):''}${s4.syl&&sy.length?`<div class="kana" style="letter-spacing:.2em" lang="ja">${esc(hint)}</div>`:''}`;
 view.innerHTML=`<div class="card">${filterBar(F4)}<div class="progress"><span>第 ${s4.idx+1} / ${deck.length} 張</span><span>${stTxt(st)}${isDue(v.id)?'<span class="due">📅 待複習</span>':''}</span></div>${navRow}
 ${illHtml(v)}<div class="kanji" lang="ja">${esc(v.kanji)}</div>${rev?'':'<p class="hint">先在心裡唸出訓讀發音，再揭曉</p>'}${hints}
 ${rev?'':'<div class="row"><button class="primary" data-act="rev">確認發音並揭曉（R）</button></div>'}${coachHtml}
 ${rev?`<div class="info">${kanaAnswerHtml(v.kana)}<div class="romaji">${esc(v.romaji)}</div><div class="zh">${esc(v.zh)}</div>
 ${playRow}${mkBtns(st)}${verbInfo(v,true)}${extraInfo(v,'4:'+v.id,{def:true,dialogue:true})}</div>`:''}</div>`}

function setFilter(f){if(tab===3){F3=f;LS.set('k2_f3',F3);s3={idx:0,reveal:false,def:false};renderTab3(true)}else if(tab===4){cancelSpeechRecognition();F4=f;LS.set('k2_f4',F4);stop();s4={idx:0,reveal:false,def:false,syl:false,speechState:'idle',speechText:'',speechCorrect:null,speechMessage:''};renderTab4()}}
function reveal(){if(tab===3&&CTX.verb&&!s3.reveal){s3.reveal=true;popNext=true;renderTab3(false);say(vSp(CTX.verb))}else if(tab===4&&CTX.verb&&!s4.reveal){cancelSpeechRecognition();const v=CTX.verb;s4.reveal=true;popNext=true;renderTab4();chain([{text:vSp(v),rate:RATE},{pause:1500,note:'🎤 自我確認發音...'},{text:cSp(v),rate:RATE,note:'🔊 固定搭配'}])}}
function markCur(val){const v=CTX.verb;if(!v)return;markVerb(v,val);if(tab===3){if(!deckOf(F3).some(x=>x.id===v.id)){s3.reveal=false;s3.def=false;renderTab3(true)}else renderTab3(false)}else if(tab===4){if(!deckOf(F4).some(x=>x.id===v.id)){stop();s4.reveal=false;s4.def=false;s4.syl=false;s4.speechState='idle';s4.speechText='';s4.speechCorrect=null;s4.speechMessage=''}renderTab4()}}
function goCard(d){if(tab===3){s3.idx+=d;s3.reveal=false;s3.def=false;renderTab3(true)}else if(tab===4){cancelSpeechRecognition();stop();s4.idx+=d;s4.reveal=false;s4.def=false;s4.syl=false;s4.speechState='idle';s4.speechText='';s4.speechCorrect=null;s4.speechMessage='';renderTab4()}}
registerAction('flt',b=>setFilter(b.dataset.flt));registerAction('rev',()=>reveal());
registerAction('speechStart',()=>startSpeechRecognition());registerAction('speechStop',()=>stopSpeechRecognition());
registerAction('hdef',()=>{if(tab===3&&CTX.verb){s3.def=true;renderTab3(false);say(CTX.verb.jp_def)}else if(tab===4){s4.def=true;renderTab4()}});registerAction('hsyl',()=>{s4.syl=true;renderTab4()});registerAction('nav',b=>goCard(+b.dataset.d));registerAction('mark',b=>markCur(b.dataset.v));
registerAction('cap',b=>{const k=b.dataset.cap;CAP[k]=!CAP[k];const body=document.querySelector(`[data-capb="${k}"]`);if(body)body.hidden=!CAP[k];b.classList.toggle('open',CAP[k]);b.setAttribute('aria-expanded',CAP[k])});
registerAction('peek',(b,e)=>{if(e&&e.target.closest('button'))return;const z=b.querySelector('.defzh'),p=b.querySelector('.defpeek');if(!z)return;z.hidden=!z.hidden;if(p)p.hidden=!z.hidden});
document.addEventListener('click',e=>{if(tab===4&&(e.target.closest('#tabs button')||
 (micRecognition&&!e.target.closest('#view'))))cancelSpeechRecognition()},true);
document.addEventListener('change',e=>{if(tab===4&&e.target.id==='stageSelect')cancelSpeechRecognition()},true);
window.addEventListener('jvt:navigate',e=>{const target=+(e.detail||{}).tab;if(tab===4&&target!==4)cancelSpeechRecognition()});
document.addEventListener('toggle',e=>{const d=e.target;if(d&&d.matches&&d.matches('details.answer-more[data-more-key]'))MORE_OPEN[d.dataset.moreKey]=d.open},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelSpeechRecognition()});