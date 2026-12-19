'use strict';
/* ============ 分頁 2 ============ */
const blankHtml=s=>{const t=esc(s);return/[(（]/.test(s)?t:t.replace(/＿+/g,'( ＿＿＿ )')};
const storyZhAnswers={食べる:'吃',行く:'去',飲む:'喝',見る:'看',起きる:'起床',来る:'來',会う:'見了',話す:'聊',買う:'買',帰る:'回家',出る:'出了門',乗る:'搭了',待つ:'等了',降りる:'下了',開ける:'打開了',入る:'進入了',歩く:'走了',着く:'到了',働く:'工作',習う:'學了',読む:'讀了',書く:'寫了',分かる:'明白了',教える:'教了',休む:'休息了',言う:'說',立つ:'站',遊ぶ:'玩了',洗う:'洗了',する:'舉辦了',押す:'按下',歌う:'唱了'};
const storyRomajiAnswers={食べました:'tabemashita',行きます:'ikimasu',飲みました:'nomimashita',見ました:'mimashita',起きました:'okimashita',来ました:'kimashita',会いました:'aimashita',話しました:'hanashimashita',買いました:'kaimashita',帰りました:'kaerimashita',出ました:'demashita',乗りました:'norimashita',待ちました:'machimashita',降りました:'orimashita',開けました:'akemashita',入りました:'hairimashita',歩きました:'arukimashita',着きました:'tsukimashita',働きました:'hatarakimashita',習いました:'naraimashita',読みました:'yomimashita',書きました:'kakimashita',分かりました:'wakarimashita',教えて:'oshiete',教えました:'oshiemashita',休みました:'yasumimashita',言いました:'iimashita',立って:'tatte',遊びました:'asobimashita',洗いました:'araimashita',しました:'shimashita',押しました:'oshimashita',歌いました:'utaimashita'};
function storyBlankValue(value,answer){const text=String(value||''),index=answer?text.indexOf(answer):-1;
 return index<0?'＿＿＿':text.slice(0,index)+'＿＿＿'+text.slice(index+answer.length)}
function markSent(p){const s=esc(p.sentence_jp);let w='';
 if(p.used_form&&p.sentence_jp.includes(p.used_form))w=p.used_form;else if(p.sentence_jp.includes(p.target_kanji))w=p.target_kanji;
 if(!w)return s;
 const start=Array.from(p.sentence_jp.slice(0,p.sentence_jp.indexOf(w))).length;
 const chars=Array.from(w).map(c=>`<span>${esc(c)}</span>`).join('');
 return s.replace(esc(w),`<mark data-start="${start}">${chars}</mark>`)}
function storyTranscriptHtml(st,current,revealed,expanded){const isRevealed=i=>!!revealed[i],stepClass=i=>i===current?'current':isRevealed(i)?'revealed':'';
 const lines=st.steps.map((p,i)=>`<span${stepClass(i)?` class="${stepClass(i)}"`:''}${i===current?' aria-current="step"':''}>${isRevealed(i)?markSent(p):blankHtml(p.blank_sentence)}</span>`).join('');
 const translations=st.steps.map((p,i)=>`<span${stepClass(i)?` class="${stepClass(i)}"`:''}>${esc(isRevealed(i)?p.zh:storyBlankValue(p.zh,storyZhAnswers[p.target_kanji]))}</span>`).join(' ');
 const romaji=st.steps.map((p,i)=>`<span${stepClass(i)?` class="${stepClass(i)}"`:''}>${esc(isRevealed(i)?p.romaji:storyBlankValue(p.romaji,storyRomajiAnswers[p.used_form]))}</span>`).join(' ');
 return`<details class="story-transcript" aria-label="故事全文"${expanded?' open':''}>
 <summary>${esc(st.title)}｜故事全文</summary><p class="story-lines" lang="ja">${lines}</p>
 <p class="story-translation">${translations}</p><p class="story-romaji">${romaji}</p></details>`}
function storyStage(st){let stage=-1;
 for(const p of st.steps){const i=DATA.verbs.findIndex(v=>v.kanji===p.target_kanji||v.kanji===p.dict_form);
  if(i<0)return-1;const next=Math.floor(i/SN);if(stage>=0&&stage!==next)return-1;stage=next}
 return stage}
function storiesForStage(){return(DATA.stories||[]).filter(st=>storyStage(st)===STAGE)}
function playStory(st){const items=[],n=st.steps.length;
 st.steps.forEach((p,k)=>{items.push({text:p.sentence_jp,rate:RATE,note:`🔊 盲聽第 ${k+1} / ${n} 句`});
  if(k<n-1)items.push({pause:1500,note:'⏸ 下一句即將播放...'})});chain(items)}
function verbForStep(p){const f=DATA.verbs.find(x=>x.kanji===p.target_kanji)||DATA.verbs.find(x=>x.kanji===p.dict_form);
 if(f)return f;const kj=p.dict_form||p.target_kanji,fb=ASSOC_BY[kj];
 return{id:'s:'+kj,kanji:kj,kana:fb?fb.kana:(hasKanji(kj)?'':kj),pair:'',kanji_assoc:[],collocation:{},collocations:[],dialogue:[]}}
function renderTab2(auto){const view=$('#view'),ss=storiesForStage();
 if(!ss.length){view.innerHTML=emptyCard((DATA.stories||[]).length?`第 ${STAGE+1} 關尚無專屬故事。請匯入所有目標動詞都屬於本關的故事。`:'沒有故事題庫，請先匯入題庫。');return}
 if(s2.si>=ss.length)s2.si=0;
 const st=ss[s2.si],n=st.steps.length;CTX={tab:2,story:st};
 const picker=ss.length>1?`<div class="row">${ss.map((s,k)=>`<button class="small ${k===s2.si?'on':''}" data-act="spick" data-s="${k}">${esc(s.title||'故事'+(k+1))}</button>`).join('')}</div>`:'';
 if(s2.done){view.innerHTML=`<div class="card">${picker}${storyTranscriptHtml(st,-1,s2.revealed,true)}<div class="empty" style="padding:18px 0">
  ${illustrationHtml(null,'🎉',true)}<p style="font-size:18px;color:var(--ink);font-weight:700">完成「${esc(st.title)}」</p>
  <p>答對 ${s2.score} / ${n} 題</p><div class="row"><button class="primary" data-act="again">再來一次</button></div>
  <div class="row"><button data-act="story">▶ 連續播放完整故事（盲聽複習）</button></div>${coachHtml}</div></div>`;return}
 const step=st.steps[s2.i],a=s2.answered,stg=s2.stage===2,vObj=verbForStep(step);
 const nextButton=`<button class="primary" data-act="storyNext">${s2.i+1>=n?'看結果 ⏎':'下一步 ⏎'}</button>`;
 CTX.replay=step.sentence_jp;CTX.verb=vObj;
 view.innerHTML=`<div class="card">${picker}<div class="progress"><span>${esc(st.title)}</span><span>第 ${s2.i+1} / ${n} 步</span></div>${barHtml(s2.i+(a?1:0),n)}
 ${storyTranscriptHtml(st,s2.i,s2.revealed)}
 ${illHtml(vObj,step.emoji)}<div class="sentence" lang="ja">${a?markSent(step):blankHtml(step.blank_sentence)}</div>
 ${(a&&step.romaji)?`<div class="romaji"${S2RO?'':' hidden'} id="s2ro" style="margin-bottom:4px">${esc(step.romaji)}</div>`:''}
 ${a?`<p class="hint" style="margin-top:6px">${esc(step.zh)}</p>${step.dict_form&&step.used_form?`<div class="badge" lang="ja">${esc(step.dict_form)} → ${esc(step.used_form)}</div>`:''}`
  :`<p class="hint" style="margin-top:6px">${stg?'選出空格中動詞的辭書形':'先專心聽，再作答'}${(S2RO&&step.romaji)?'（答題後顯示羅馬拼音）':''}</p>`}
 ${a&&s2.picked===step.target_kanji?`<div class="row">${nextButton}</div>`:''}
 <div class="row"><button data-act="play">🔊 播放整句</button><button class="small${S2RO?' on':''}" data-act="ro" aria-pressed="${S2RO}">[ 羅馬拼音: ${S2RO?'開':'關'} ]</button></div>${coachHtml}
 ${!stg?`<div class="row"><button class="primary" data-act="show">顯示選項作答</button></div>`
  :`<div class="opts">${(s2.opts||[]).map((o,i)=>`<button data-act="storyOpt" data-k="${esc(o)}" ${a?'disabled':''}><small style="opacity:.5;font-size:11px;display:block">${i+1}</small>${esc(o)}</button>`).join('')}</div>`}
 ${a?`<div class="info">${pairHtml(vObj)}${caps(vObj,'2:'+s2.si+':'+s2.i)}</div>${s2.picked!==step.target_kanji?`<div class="row">${nextButton}</div>`:''}`:''}</div>`;
 if(a)view.querySelectorAll('.opts button').forEach(b=>{
  if(b.dataset.k===step.target_kanji)b.classList.add('correct');
  if(b.dataset.k===s2.picked&&s2.picked!==step.target_kanji)b.classList.add('wrong')});
 if(auto)say(step.sentence_jp)}
function nextS2(){const st=storiesForStage()[s2.si];if(!st||!s2.answered)return;
 if(s2.i+1>=st.steps.length){s2.done=true;recSess('story',st.steps.length,s2.score);sfx('win')}else s2.i++;
 s2.answered=false;s2.picked=null;s2.opts=null;s2.stage=1;renderTab2(true)}

registerAction('storyOpt',b=>pickStoryOption(b.dataset.k));registerAction('storyNext',()=>nextS2());registerAction('spick',b=>{s2=newS2(+b.dataset.s);renderTab2(true)});
registerAction('ro',()=>{S2RO=!S2RO;LS.set('k2_ro',S2RO);const t=$('[data-act="ro"]');if(t){t.textContent=`[ 羅馬拼音: ${S2RO?'開':'關'} ]`;t.classList.toggle('on',S2RO);t.setAttribute('aria-pressed',S2RO)}const r=$('#s2ro');if(r)r.hidden=!S2RO});
registerAction('show',()=>{const st=storiesForStage()[s2.si];if(!st)return;s2.stage=2;s2.opts=fillOpts(st.steps[s2.i]);renderTab2(false)});registerAction('again',()=>{s2=newS2(s2.si);renderTab2(true)});registerAction('story',()=>{if(CTX.story)playStory(CTX.story)});
function pickStoryOption(k){const st=storiesForStage()[s2.si];if(!st||s2.answered||s2.stage!==2)return;const step=st.steps[s2.i];s2.answered=true;s2.picked=k;const ok=k===step.target_kanji;if(ok){s2.score++;s2.revealed[s2.i]=true;popNext=true;sfx('ok')}else sfx('ng');const v=verbForStep(step);if(v&&DATA.verbs.some(x=>x.id===v.id)){if(ok)srsOk(v.id);else srsNg(v.id);refresh();stageBar()}live(ok?'答對了':'答錯了，正解是'+step.target_kanji);renderTab2(false);say(step.sentence_jp)}