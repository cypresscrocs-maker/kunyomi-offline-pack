'use strict';
/* ============ 分頁 1 ============ */
const drillPool=()=>DRILL.length?DATA.verbs.filter(v=>DRILL.includes(v.id)&&!Q1SKIPPED.has(v.id)):null;
function updateQ1Requeue(id,ok){if(DRILL.length)return;
 REQUEUE=REQUEUE.map(item=>item.id===id?item:{...item,wait:Math.max(0,item.wait-1)});
 if(!ok){REQUEUE=REQUEUE.filter(item=>item.id!==id);REQUEUE.push({id,wait:2})}}
function questionPool(){const ready=REQUEUE.find(item=>item.wait===0&&!Q1SKIPPED.has(item.id)&&DATA.verbs.some(v=>v.id===item.id));
 if(ready){REQUEUE=REQUEUE.filter(item=>item.id!==ready.id);return[DATA.verbs.find(v=>v.id===ready.id)]}
 const waiting=new Set(REQUEUE.map(item=>item.id));
 const due=FREEPRACTICE?[]:dueVerbs().filter(v=>!Q1USED.has(v.id)&&!Q1SKIPPED.has(v.id)&&!waiting.has(v.id));
 if(due.length)return due;
 const current=stageVerbs(STAGE),available=current.filter(v=>!Q1USED.has(v.id)&&!waiting.has(v.id)&&
  !Q1SKIPPED.has(v.id)&&(FREEPRACTICE||(srsOf(v.id).seen===0&&statusOf(v.id)==='unknown'&&!isDue(v.id))));
 if(available.length)return available;
 const fallback=REQUEUE.find(item=>!Q1SKIPPED.has(item.id)&&DATA.verbs.some(v=>v.id===item.id));
 if(fallback){REQUEUE=REQUEUE.filter(item=>item.id!==fallback.id);return[DATA.verbs.find(v=>v.id===fallback.id)]}
 return[]}
function newQ1(){const dp=drillPool(),pool=dp||questionPool();if(!pool.length){q1=null;return}
 const verb=FREEPRACTICE&&!dp?shuffle(pool)[0]:pickW(pool)||pool[0];if(!dp)Q1USED.add(verb.id);
 q1={verb,options:shuffle([verb.kanji,...distract(verb,3)]),tiles:tiles(verb),answered:false,picked:null,typed:'',wrong:0,result:'',note:'',noteSame:false}}
function recSess(mode,n,ok){if(!n)return;SESS.push({at:Date.now(),mode,n,ok});if(SESS.length>20)SESS=SESS.slice(-20);saveSess()}
function ansQ1(ok,skip){q1.answered=true;q1.result=ok?'ok':(skip?'skip':'ng');SES1.n++;
 updateQ1Requeue(q1.verb.id,ok);
 if(ok){SES1.ok++;popNext=true;sfx('ok');if(!FREEPRACTICE)srsOk(q1.verb.id);if(DRILL.length)DRILL=DRILL.filter(i=>i!==q1.verb.id);live('答對了！'+q1.verb.kanji)}
 else{SES1.wrong.push(q1.verb.id);sfx('ng');if(!FREEPRACTICE)srsNg(q1.verb.id);live(skip?'已顯示答案':'答錯了，正解是'+q1.verb.kanji)}
 if(!FREEPRACTICE)refresh();stageBar()}
function quizCollocation(v){return collList(v).find(c=>(v.kanji&&c.jp.includes(v.kanji))||(v.kana&&c.jp.includes(v.kana)))||null}
function quizPhraseAudio(v){const c=quizCollocation(v);return c?(c.kana||c.jp):vSp(v)}
function quizPhrasePrompt(v){const c=quizCollocation(v);if(!c)return'';
 const target=c.jp.includes(v.kanji)?v.kanji:v.kana;
 return`<div class="quiz-context"><div class="label">情境短句・先聽再想</div><div class="box quiz-phrase" lang="ja">${esc(c.jp.split(target).join('＿＿＿'))}</div></div>`}
function renderTab1(auto){const view=$('#view');
 if(!stageVerbs(STAGE).length&&!drillPool()){view.innerHTML=emptyCard('題庫是空的，請先匯入題庫。');return}
 if(SUM1){renderSum();return}
 if(!q1)newQ1();if(!q1){renderSum();return}
 const{verb,answered}=q1,dict=M1==='dict',blind=dict&&!answered;
 CTX={tab:1,verb,replay:dict?vSp(verb):quizPhraseAudio(verb)};
 const seg=`<div class="seg full"><button data-act="m1" data-m="choice" class="${!dict?'on':''}">選擇題</button><button data-act="m1" data-m="dict" class="${dict?'on':''}">聽寫拼字</button></div>`;
 const drillRemaining=drillPool(),roundCount=SES1.n+Q1SKIPPED.size;
 const sessionLabel=DRILL.length?'🎯 錯題重練（剩 '+(drillRemaining?drillRemaining.length:0)+'）':FREEPRACTICE?'🎯 自由練習・本輪 '+roundCount+' / 最多 10 題':'本輪 '+roundCount+' / 最多 10 題';
 const sb=`<div class="progress"><span>${sessionLabel}${Q1SKIPPED.size?'・跳過 '+Q1SKIPPED.size:''}</span><span>答對 ${SES1.ok}</span></div>${barHtml(roundCount,10)}`;
 const tail=pairHtml(verb)+caps(verb,'1:'+verb.id);
 const nextButton=`<nav class="card-nav quiz-next-row" aria-label="題目操作"><button class="${answered?'primary':'small'}" data-act="${answered?'next':'skip'}">${answered?'下一題 ⏎':'跳過此題 →'}</button></nav>`;
 const cue=dict?'看圖與日語解釋，憑記憶拼出讀音（作答前不播放發音）':quizCollocation(verb)?'聽短句、看情境，選出目標動詞':'聽發音，看插圖動作，選出對應的漢字';
 let body;
 if(!dict){body=`<div class="opts">${q1.options.map((o,i)=>`<button data-act="opt" data-k="${esc(o)}" ${answered?'disabled':''}><small style="opacity:.5;font-size:11px;display:block">${i+1}</small>${esc(o)}</button>`).join('')}</div>
  ${q1.note?`<div class="note${q1.noteSame?' same':''}">${esc(q1.note)}</div>`:''}
  ${answered?tail:''}`}
 else{const cls=answered?(q1.result==='ok'?'ok':'ng'):'';
  body=`<input id="ans" class="ans ${cls}" type="text" inputmode="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="用下方假名，或直接輸入羅馬字" value="${esc(q1.typed)}" ${answered?'disabled':''} lang="ja">
  ${answered?'':`<div class="kgrid">${q1.tiles.map(t=>`<button data-act="tile" data-t="${esc(t)}" lang="ja">${esc(t)}</button>`).join('')}</div>
  <div class="row"><button class="small" data-act="bk">⌫ 刪除</button><button class="small" data-act="clr">清除</button>
  <button class="primary" data-act="chk">確認 ⏎</button><button class="small" data-act="giveup">看答案</button></div><div class="msg" id="fb"></div>`}
  ${answered?`<div class="info">${tail}</div>`:''}`}
 const mean=blind?(verb.jp_def?defHtml(verb,true,false):(verb.zh?`<div class="box defbox"><span>提示：${esc(verb.zh)}</span></div>`:'')):((dict||answered)&&verb.jp_def?defHtml(verb,true,true):'');
 view.innerHTML=`<div class="card">${seg}${sb}${nextButton}<p class="hint">${answered?'':cue}</p>
 ${illHtml(verb)}${!dict&&!answered?quizPhrasePrompt(verb):''}${blind?'':playRow+coachHtml}${dict&&answered?`<div class="info"><div class="kanji" lang="ja">${esc(verb.kanji)}</div>${verbInfo(verb,false)}</div>`:''}${!dict&&answered?`<div class="info">${verbInfo(verb,false)}</div>`:''}${mean}${body}</div>`;
 if(!dict&&answered)view.querySelectorAll('.opts button').forEach(b=>{
  if(b.dataset.k===verb.kanji)b.classList.add('correct');
  if(b.dataset.k===q1.picked&&q1.picked!==verb.kanji)b.classList.add('wrong')});
 if(dict&&!answered){const a=$('#ans');
  const sync=()=>{const r=romaToKana(a.value);a.value=r.kana+r.rest;q1.typed=a.value};
  a.addEventListener('input',e=>{if(!e.isComposing)sync()});
  a.addEventListener('compositionend',sync);
  a.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();checkDict()}});
  if(matchMedia('(pointer:fine)').matches)a.focus()}
 if(auto&&!dict)say(CTX.replay)}
function checkDict(){const a=$('#ans'),fb=$('#fb');if(!a||!q1||q1.answered)return;
 const guess=toHira(finalizeRoma(a.value)).replace(/\s+/g,''),want=toHira(q1.verb.kana).replace(/\s+/g,'');
 if(!guess){fb.textContent='請先輸入答案';fb.className='msg err';return}
 if(guess===want){q1.typed=guess;ansQ1(true);renderTab1(false);say(vSp(q1.verb))}
 else{q1.wrong++;sfx('ng');fb.textContent='還不對，再想想看（第 '+q1.wrong+' 次）；也可按「看答案」';fb.className='msg err'}}
const q1SessionMode=()=>DRILL.length?'drill':FREEPRACTICE?'free':'quiz';
function skipQ1(){if(!q1||q1.answered)return;Q1SKIPPED.add(q1.verb.id);live('已跳過本題');nextQ1()}
function nextQ1(){const dp=drillPool();
 if(SES1.n+Q1SKIPPED.size>=10||(q1&&q1.answered&&dp&&dp.length===0)){SUM1=true;recSess(q1SessionMode(),SES1.n,SES1.ok);renderTab1(false);return}
 newQ1();if(!q1){SUM1=true;recSess(q1SessionMode(),SES1.n,SES1.ok);renderTab1(false);return}renderTab1(true)}
function renderSum(){const wrong=uniq(SES1.wrong).map(i=>DATA.verbs.find(v=>v.id===i)).filter(Boolean);
 if(!SES1.n&&Q1SKIPPED.size){CTX={tab:1};$('#view').innerHTML=`<div class="card"><div class="empty" style="padding:14px 0">
 ${illustrationHtml(null,'⏭️',true)}<p style="font-size:18px;color:var(--ink);font-weight:700">本輪跳過 ${Q1SKIPPED.size} 題</p>
 <p class="hint">跳過不列為答錯，不會調整 SRS 複習排程。</p>
 <div class="row"><button class="primary" data-act="cont">${FREEPRACTICE?'繼續自由練習':'繼續練下一輪'}</button></div></div></div>`;return}
 if(!SES1.n){CTX={tab:1};$('#view').innerHTML=`<div class="card"><div class="empty" style="padding:14px 0">
 ${illustrationHtml(null,'✅',true)}<p style="font-size:18px;color:var(--ink);font-weight:700">待複習單字與本關新詞已完成</p>
 <p class="hint">目前沒有到期複習或新的本關單字；可先到其他模式自由練習，之後再回來。</p>
 <p class="hint">自由練習不會改變熟悉度或 SRS 複習排程。</p>
 <div class="row"><button class="primary" data-act="freePractice">🎯 自由練習本關</button></div></div></div>`;return}
 const pct=SES1.n?Math.round(SES1.ok/SES1.n*100):0;CTX={tab:1};
 $('#view').innerHTML=`<div class="card"><div class="empty" style="padding:14px 0">
 ${illustrationHtml(null,pct>=80?'🎉':pct>=50?'✅':'📖',true)}
 <p style="font-size:18px;color:var(--ink);font-weight:700">本輪完成：答對 ${SES1.ok} / ${SES1.n}（${pct}%）</p>
 ${Q1SKIPPED.size?`<p class="hint">另跳過 ${Q1SKIPPED.size} 題（不計答對率，也不影響 SRS）。</p>`:''}
 ${wrong.length?`<div class="label" style="text-align:center">本輪錯題（${wrong.length}）</div><div class="row">${wrong.map(v=>`<span class="badge" lang="ja">${esc(v.kanji)} ${esc(v.kana)}</span>`).join('')}</div>`:'<p class="hint">全對！太強了 🌟</p>'}
 <div class="row"><button class="primary" data-act="cont">${FREEPRACTICE?'繼續自由練習':'繼續練下一輪'}</button>
 ${FREEPRACTICE?'<button class="small" data-act="exitFree">返回排程練習</button>':''}
 ${wrong.length?`<button class="warm" data-act="drill">🎯 錯題重練（${wrong.length}）</button>`:''}</div></div></div>`;
 sfx(pct>=80?'win':'tick')}

registerAction('m1',b=>{if(M1===b.dataset.m)return;if(q1&&!q1.answered&&!DRILL.length)Q1USED.delete(q1.verb.id);M1=b.dataset.m;LS.set('k2_m1',M1);newQ1();renderTab1(true)});registerAction('opt',b=>pickQuizOption(b.dataset.k));
registerAction('tile',b=>{const a=$('#ans');if(!a||!q1)return;a.value=romaToKana(a.value).kana+b.dataset.t;q1.typed=a.value;const f=$('#fb');if(f)f.textContent=''});
registerAction('bk',()=>{const a=$('#ans');if(!a||!q1)return;a.value=Array.from(a.value).slice(0,-1).join('');q1.typed=a.value});registerAction('clr',()=>{const a=$('#ans');if(!a||!q1)return;a.value='';q1.typed='';const f=$('#fb');if(f)f.textContent=''});registerAction('chk',()=>checkDict());
registerAction('giveup',()=>{if(!q1||q1.answered)return;q1.typed=q1.verb.kana;ansQ1(false,true);renderTab1(false);say(vSp(q1.verb))});registerAction('next',()=>nextQ1());registerAction('skip',()=>skipQ1());
registerAction('cont',()=>{SES1={n:0,ok:0,wrong:[]};DRILL=[];Q1USED=new Set();Q1SKIPPED=new Set();REQUEUE=[];SUM1=false;newQ1();renderTab1(true)});
registerAction('drill',()=>{DRILL=uniq(SES1.wrong);SES1={n:0,ok:0,wrong:[]};Q1USED=new Set();Q1SKIPPED=new Set();SUM1=false;newQ1();renderTab1(true)});
registerAction('freePractice',()=>{FREEPRACTICE=true;SES1={n:0,ok:0,wrong:[]};DRILL=[];Q1USED=new Set();Q1SKIPPED=new Set();REQUEUE=[];SUM1=false;newQ1();renderTab1(true)});
registerAction('exitFree',()=>{FREEPRACTICE=false;SES1={n:0,ok:0,wrong:[]};DRILL=[];Q1USED=new Set();Q1SKIPPED=new Set();REQUEUE=[];SUM1=false;newQ1();renderTab1(false)});
function pickQuizOption(k){if(tab!==1||!q1||q1.answered)return;q1.picked=k;const ok=k===q1.verb.kanji;if(!ok){const pv=DATA.verbs.find(v=>v.kanji===k);if(pv){q1.note=`你選的「${pv.kanji}」讀 ${pv.kana}（${pv.zh}）／正解「${q1.verb.kanji}」${q1.verb.kana}（${q1.verb.zh}）`;q1.noteSame=pv.kana===q1.verb.kana;if(q1.noteSame)q1.note='⚠ 同音不同字！'+q1.note}}ansQ1(ok);renderTab1(false);say(quizPhraseAudio(q1.verb))}