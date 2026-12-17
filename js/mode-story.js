'use strict';
/* ============ 分頁 2 ============ */
const blankHtml=s=>{const t=esc(s);return/[(（]/.test(s)?t:t.replace(/＿+/g,'( ＿＿＿ )')};
function markSent(p){const s=esc(p.sentence_jp);let w='';
 if(p.used_form&&p.sentence_jp.includes(p.used_form))w=p.used_form;else if(p.sentence_jp.includes(p.target_kanji))w=p.target_kanji;
 if(!w)return s;
 const start=Array.from(p.sentence_jp.slice(0,p.sentence_jp.indexOf(w))).length;
 const chars=Array.from(w).map(c=>`<span>${esc(c)}</span>`).join('');
 return s.replace(esc(w),`<mark data-start="${start}">${chars}</mark>`)}
function playStory(st){const items=[],n=st.steps.length;
 st.steps.forEach((p,k)=>{items.push({text:p.sentence_jp,rate:RATE,note:`🔊 盲聽第 ${k+1} / ${n} 句`});
  if(k<n-1)items.push({pause:1500,note:'⏸ 下一句即將播放...'})});chain(items)}
function verbForStep(p){const f=DATA.verbs.find(x=>x.kanji===p.target_kanji)||DATA.verbs.find(x=>x.kanji===p.dict_form);
 if(f)return f;const kj=p.dict_form||p.target_kanji,fb=ASSOC_BY[kj];
 return{id:'s:'+kj,kanji:kj,kana:fb?fb.kana:(hasKanji(kj)?'':kj),pair:'',kanji_assoc:[],collocation:{},collocations:[],dialogue:[]}}
function renderTab2(auto){const view=$('#view'),ss=DATA.stories||[];
 if(!ss.length){view.innerHTML=emptyCard('沒有故事題庫，請先匯入題庫。');return}
 if(s2.si>=ss.length)s2.si=0;
 const st=ss[s2.si],n=st.steps.length;CTX={tab:2,story:st};
 const picker=ss.length>1?`<div class="row">${ss.map((s,k)=>`<button class="small ${k===s2.si?'on':''}" data-act="spick" data-s="${k}">${esc(s.title||'故事'+(k+1))}</button>`).join('')}</div>`:'';
 if(s2.done){view.innerHTML=`<div class="card">${picker}<div class="empty" style="padding:18px 0">
  ${illustrationHtml(null,'🎉',true)}<p style="font-size:18px;color:var(--ink);font-weight:700">完成「${esc(st.title)}」</p>
  <p>答對 ${s2.score} / ${n} 題</p><div class="row"><button class="primary" data-act="again">再來一次</button></div>
  <div class="row"><button data-act="story">▶ 連續播放完整故事（盲聽複習）</button></div>${coachHtml}</div></div>`;return}
 const step=st.steps[s2.i],a=s2.answered,stg=s2.stage===2,vObj=verbForStep(step);
 CTX.replay=step.sentence_jp;CTX.verb=vObj;
 view.innerHTML=`<div class="card">${picker}<div class="progress"><span>${esc(st.title)}</span><span>第 ${s2.i+1} / ${n} 步</span></div>${barHtml(s2.i+(a?1:0),n)}
 ${illHtml(vObj,step.emoji)}<div class="sentence" lang="ja">${a?markSent(step):blankHtml(step.blank_sentence)}</div>
 ${(a&&step.romaji)?`<div class="romaji"${S2RO?'':' hidden'} id="s2ro" style="margin-bottom:4px">${esc(step.romaji)}</div>`:''}
 ${a?`<p class="hint" style="margin-top:6px">${esc(step.zh)}</p>${step.dict_form&&step.used_form?`<div class="badge" lang="ja">${esc(step.dict_form)} → ${esc(step.used_form)}</div>`:''}`
  :`<p class="hint" style="margin-top:6px">${stg?'選出空格中動詞的辭書形':'先專心聽，再作答'}${(S2RO&&step.romaji)?'（答題後顯示羅馬拼音）':''}</p>`}
 <div class="row"><button data-act="play">🔊 播放整句</button><button class="small${S2RO?' on':''}" data-act="ro" aria-pressed="${S2RO}">[ 羅馬拼音: ${S2RO?'開':'關'} ]</button></div>${coachHtml}
 ${!stg?`<div class="row"><button class="primary" data-act="show">顯示選項作答</button></div>`
  :`<div class="opts">${(s2.opts||[]).map((o,i)=>`<button data-act="storyOpt" data-k="${esc(o)}" ${a?'disabled':''}><small style="opacity:.5;font-size:11px;display:block">${i+1}</small>${esc(o)}</button>`).join('')}</div>`}
 ${a?`<div class="info">${pairHtml(vObj)}${caps(vObj,'2:'+s2.si+':'+s2.i)}</div><div class="row"><button class="primary" data-act="storyNext">${s2.i+1>=n?'看結果 ⏎':'下一步 ⏎'}</button></div>`:''}</div>`;
 if(a)view.querySelectorAll('.opts button').forEach(b=>{
  if(b.dataset.k===step.target_kanji)b.classList.add('correct');
  if(b.dataset.k===s2.picked&&s2.picked!==step.target_kanji)b.classList.add('wrong')});
 if(auto)say(step.sentence_jp)}
function nextS2(){const st=(DATA.stories||[])[s2.si];if(!st||!s2.answered)return;
 if(s2.i+1>=st.steps.length){s2.done=true;recSess('story',st.steps.length,s2.score);sfx('win')}else s2.i++;
 s2.answered=false;s2.picked=null;s2.opts=null;s2.stage=1;renderTab2(true)}

registerAction('storyOpt',b=>pickStoryOption(b.dataset.k));registerAction('storyNext',()=>nextS2());registerAction('spick',b=>{s2=newS2(+b.dataset.s);renderTab2(true)});
registerAction('ro',()=>{S2RO=!S2RO;LS.set('k2_ro',S2RO);const t=$('[data-act="ro"]');if(t){t.textContent=`[ 羅馬拼音: ${S2RO?'開':'關'} ]`;t.classList.toggle('on',S2RO);t.setAttribute('aria-pressed',S2RO)}const r=$('#s2ro');if(r)r.hidden=!S2RO});
registerAction('show',()=>{const st=(DATA.stories||[])[s2.si];if(!st)return;s2.stage=2;s2.opts=fillOpts(st.steps[s2.i]);renderTab2(false)});registerAction('again',()=>{s2=newS2(s2.si);renderTab2(true)});registerAction('story',()=>{if(CTX.story)playStory(CTX.story)});
function pickStoryOption(k){const st=(DATA.stories||[])[s2.si];if(!st||s2.answered||s2.stage!==2)return;const step=st.steps[s2.i];s2.answered=true;s2.picked=k;const ok=k===step.target_kanji;if(ok){s2.score++;popNext=true;sfx('ok')}else sfx('ng');const v=verbForStep(step);if(v&&DATA.verbs.some(x=>x.id===v.id)){if(ok)srsOk(v.id);else srsNg(v.id);refresh();stageBar()}live(ok?'答對了':'答錯了，正解是'+step.target_kanji);renderTab2(false);say(step.sentence_jp)}