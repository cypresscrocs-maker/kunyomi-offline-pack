'use strict';
/* ============ 音效 ============ */
let AC=null;
function ac(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){AC=null}}if(AC&&AC.state==='suspended')AC.resume().catch(()=>{});return AC}
function tone(f,at,d,gn,ty){if(!SFX)return;const c=ac();if(!c)return;try{const o=c.createOscillator(),v=c.createGain();
 o.type=ty||'sine';o.frequency.setValueAtTime(f,at);v.gain.setValueAtTime(0,at);v.gain.linearRampToValueAtTime(gn,at+.01);
 v.gain.exponentialRampToValueAtTime(.0001,at+d);o.connect(v).connect(c.destination);o.start(at);o.stop(at+d+.04)}catch(e){}}
function sfx(k){if(!SFX)return;const c=ac();if(!c)return;const t=c.currentTime;
 if(k==='ok'){tone(659.25,t,.16,.1);tone(987.77,t+.08,.22,.09)}
 else if(k==='ng'){tone(196,t,.2,.08);tone(146.8,t+.07,.26,.06)}
 else if(k==='tick')tone(760,t,.06,.05);
 else if(k==='win')[523.25,659.25,783.99,1046.5].forEach((f,i)=>tone(f,t+i*.08,.24,.08))}
function syncSfx(){const b=$('#sfxTog');b.textContent=SFX?'🔔 音效':'🔕 音效';b.classList.toggle('on',SFX);b.setAttribute('aria-pressed',SFX);b.setAttribute('aria-label',`答題音效${SFX?'開啟':'關閉'}`)}
function syncMotion(){const b=$('#artTog');b.textContent=MOTION?'🎬 動畫':'🖼 靜止';b.classList.toggle('on',MOTION);b.setAttribute('aria-pressed',MOTION);b.setAttribute('aria-label',`插圖動態${MOTION?'開啟':'關閉'}`);
 document.body.classList.toggle('art-still',!MOTION)}

/* ============ 語音 ============ */
const HAS=('speechSynthesis'in window)&&typeof window.SpeechSynthesisUtterance!=='undefined';
const synth=HAS?window.speechSynthesis:null;
let token=0,jaVoice=null,curA=null,curD=null,vsig='',noJa=false,broken=false,gen=0,spN=0;
let kanaPlaybackId=0,kanaPlaybackTimers=[],kanaPlaybackAnimations=[];
const syncSp=()=>document.body.classList.toggle('speaking',spN>0);
function clearKanaPlayback(){kanaPlaybackId++;kanaPlaybackTimers.forEach(clearTimeout);kanaPlaybackTimers=[];
 kanaPlaybackAnimations.forEach(animation=>animation.cancel());kanaPlaybackAnimations=[]}
function animateKanaPlayback(text,rate,duration){clearKanaPlayback();const target=String(text||'').trim();if(!target)return;
 const kanaNode=$$('.kana-answer').find(el=>el.textContent===target);
 const sentenceNode=kanaNode?null:$$('.sentence').find(el=>el.textContent===target);
 const mark=sentenceNode&&sentenceNode.querySelector('mark[data-start]');
 const node=kanaNode||mark;if(!node)return;
 const spans=Array.from(node.children),displayText=kanaNode?target:mark.textContent;
 const count=Array.from(target).length,start=kanaNode?0:(Number(mark.dataset.start)||0);
 if(spans.length!==Array.from(displayText).length||!count)return;
 const run=++kanaPlaybackId,total=Number.isFinite(duration)&&duration>0?duration:Math.max(450,count*190/(rate||1));
 const step=Math.max(95,total/count);
 spans.forEach((span,i)=>{kanaPlaybackTimers.push(setTimeout(()=>{if(run!==kanaPlaybackId||document.body.classList.contains('art-still'))return;
  kanaPlaybackAnimations.push(span.animate([{opacity:0,transform:'scale(.55)'},{opacity:1,transform:'scale(4)',offset:.65},
   {opacity:1,transform:'scale(1)'}],{duration:420,easing:'cubic-bezier(.2,1.5,.4,1)',fill:'both'}))},(start+i)*step))})}
function buildSel(ja){const s=$('#voiceSel');if(!s)return;if(!synth){s.hidden=true;return}
 const sg=ja.map(v=>v.name).join('|');
 if(sg!==vsig){vsig=sg;s.innerHTML='<option value="">🎙️ 預設語音</option>'+ja.map(v=>`<option value="${esc(v.name)}">${esc(v.name)}</option>`).join('')}
 s.value=(VOICE&&ja.some(v=>v.name===VOICE))?VOICE:'';s.disabled=!ja.length}
function pick(){if(!synth)return;let vs=[];try{vs=synth.getVoices()||[]}catch(e){}
 const ja=vs.filter(v=>v.lang&&/^ja([-_]|$)/i.test(v.lang));
 jaVoice=(VOICE&&ja.find(v=>v.name===VOICE))||ja.find(v=>v.lang.replace('_','-')==='ja-JP')||ja[0]||null;
 buildSel(ja);if(!ja.length&&!noJa&&vs.length){noJa=true;toast('此裝置沒有日語語音，改用線上發音（需網路）')}}
if(synth){pick();if(synth.addEventListener)synth.addEventListener('voiceschanged',pick);else synth.onvoiceschanged=pick;[400,1200,3000].forEach(m=>setTimeout(pick,m))}
function audio(text,rate,onStart){return new Promise(res=>{const q=encodeURIComponent(text),n=text.length,owner=token;
 const urls=['https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=ja&q='+q,
 'https://translate.google.com/translate_tts?ie=UTF-8&client=gtx&tl=ja&total=1&idx=0&textlen='+n+'&q='+q,
 'https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=ja&q='+q];
 let fin=false,err='';const done=()=>{if(fin)return;fin=true;curA=null;curD=null;res()};
 const tryU=i=>{if(fin)return;if(i>=urls.length){toast('語音無法播放'+(err?'：'+err:'')+'（請確認網路）');done();return}
  const a=new Audio();let mv=false;
  const nx=e=>{if(mv||fin)return;mv=true;err=(e&&(e.name||e.type))||err;try{a.pause()}catch(x){}tryU(i+1)};
  curA=a;curD=done;try{a.referrerPolicy='no-referrer'}catch(x){}a.preload='auto';
  a.onended=()=>{if(!mv)done()};a.onerror=nx;a.onplaying=()=>{a.playbackRate=rate||1;if(owner===token&&onStart)onStart(Number.isFinite(a.duration)?a.duration*1000/(rate||1):0)};
  a.src=urls[i];a.playbackRate=rate||1;a.defaultPlaybackRate=rate||1;
  const p=a.play();if(p&&p.catch)p.catch(nx)};tryU(0)})}
function raw0(text,rate,onStart){if(!synth||broken||!jaVoice){
 if(synth&&!jaVoice&&!noJa){noJa=true;toast('此裝置沒有日語語音，改用線上發音（需網路）')}
 return audio(text,rate,onStart)}
 return new Promise(res=>{const t=token,u=new SpeechSynthesisUtterance(text);u.lang='ja-JP';u.rate=rate;if(jaVoice)u.voice=jaVoice;
  let st=false,se=false,tm=null;
  const ok=()=>{if(se)return;se=true;clearTimeout(tm);res()};
  const fail=()=>{if(se)return;se=true;clearTimeout(tm);if(t!==token){res();return}broken=true;try{synth.cancel()}catch(e){}audio(text,rate,onStart).then(res)};
  tm=setTimeout(()=>{if(!st)fail()},2000);
  u.onstart=()=>{st=true;clearTimeout(tm);if(t===token&&onStart)onStart(0)};u.onend=ok;
  u.onerror=e=>{const r=e&&e.error;(r==='interrupted'||r==='canceled')?ok():fail()};
  try{synth.resume()}catch(e){}synth.speak(u)})}
function raw(text,rate){const g0=gen;spN++;syncSp();let end=false,guard=null;
 const fin=()=>{if(end)return;end=true;clearTimeout(guard);if(g0===gen){spN=Math.max(0,spN-1);syncSp();clearKanaPlayback()}};
 guard=setTimeout(fin,15000);return raw0(text,rate,duration=>animateKanaPlayback(text,rate,duration)).then(fin,fin)}
function coach(m){const e=$('#coach');if(!e)return;e.textContent=m||'';e.hidden=!m}
function stop(){token++;gen++;spN=0;syncSp();clearKanaPlayback();if(synth)try{synth.cancel()}catch(e){}
 if(curA){const a=curA,d=curD;try{a.pause()}catch(e){}if(d)d()}coach('')}
function say(text,rate){if(!text)return Promise.resolve();stop();const t=token;
 return new Promise(r=>setTimeout(()=>{if(t===token)raw(text,rate||RATE).then(r);else r()},60))}
async function chain(items){stop();const t=token;await new Promise(r=>setTimeout(r,60));
 for(const it of items){if(t!==token)return;if(it.note)coach(it.note);
  if(it.pause)await new Promise(r=>setTimeout(r,it.pause));
  else{await raw(it.text,it.rate||RATE);await new Promise(r=>setTimeout(r,200))}}
 if(t===token)coach('')}
const vSp=v=>v.kana||v.kanji;
const cSp=v=>(v.collocation&&(v.collocation.kana||v.collocation.jp))||vSp(v);
const shadow=v=>chain([{text:vSp(v),rate:.7,note:'🔊 慢速示範'},{pause:1500,note:'🎤 換你唸一遍...'},
 {text:vSp(v),rate:1,note:'🔊 正常速度'},{pause:1500,note:'🎤 換你唸一遍...'},{text:cSp(v),rate:1,note:'🔊 固定搭配'}]);

document.addEventListener('pointerdown',function initAudio(){ac();document.removeEventListener('pointerdown',initAudio)},{once:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
registerAction('play',()=>say(CTX.replay||(CTX.verb?vSp(CTX.verb):'')));
registerAction('shadow',()=>{if(CTX.verb)shadow(CTX.verb)});registerAction('playC',()=>{if(CTX.verb)say(cSp(CTX.verb))});registerAction('playDef',()=>{if(CTX.verb)say(CTX.verb.jp_def)});registerAction('say',b=>say(b.dataset.say));