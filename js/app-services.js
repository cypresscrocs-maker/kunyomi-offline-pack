'use strict';
const serviceDialogHtml=`
<div class="modal" id="settingsModal" role="dialog" aria-modal="true" aria-labelledby="settingsTitle">
  <div class="card">
    <h1 id="settingsTitle" style="margin-bottom:8px">⚙ 設定</h1>
    <div class="setting-speed"><span>語音播放速度</span><div class="seg" id="speedSeg" role="group" aria-label="語音播放速度"><button data-r="1">1.0x</button><button data-r="0.7">0.7x</button></div></div>
    <div class="setting-speed"><span>外觀主題</span><div class="seg" id="themeSeg" role="group" aria-label="外觀主題"><button data-th="auto">跟隨系統</button><button data-th="light">淺色</button><button data-th="dark">深色</button></div></div>
    <div class="row" style="justify-content:flex-start">
      <button class="small on" id="sfxTog" aria-pressed="true" title="答題音效">🔔</button>
      <select id="voiceSel" class="voice" aria-label="語音聲線"><option value="">🎙️ 預設語音</option></select>
      <button class="small" id="keysBtn" title="快捷鍵說明">⌨ 快捷鍵</button>
    </div>
    <p class="hint" style="text-align:left">離線發音需要裝置提供日語語音；若沒有可用的日語語音，會改用 Google 線上發音（需要網路）。可到裝置的「文字轉語音／語音」設定下載日語語音，再重新開啟本頁。</p>
    <details class="answer-more settings-dev">
      <summary>🛠 進階／開發者工具（題庫匯出與管理）</summary>
      <p class="hint" style="text-align:left;margin:6px 0 8px">一般學習者無須操作；可供進階備份、匯入／匯出題庫或打包離線檔。</p>
      <div class="row" style="justify-content:flex-start;margin:0">
        <button class="small" id="btnImport">題庫管理與匯出工具</button>
      </div>
    </details>
    <div class="row" style="justify-content:flex-end;margin-bottom:0"><button class="small primary" id="settingsClose">關閉</button></div>
  </div>
</div>
<div id="keys" role="dialog" aria-modal="true" aria-labelledby="keysTitle"><div class="card">
  <h1 id="keysTitle" style="margin-bottom:10px">⌨ 鍵盤快捷鍵</h1>
  <table>
    <tr><td><span class="kbd">Space</span></td><td>重播目前發音</td></tr>
    <tr><td><span class="kbd">1</span>–<span class="kbd">4</span></td><td>作答／揭曉後標記熟悉度</td></tr>
    <tr><td><span class="kbd">Enter</span></td><td>確認答案／下一題</td></tr>
    <tr><td><span class="kbd">R</span></td><td>揭曉答案</td></tr>
    <tr><td><span class="kbd">H</span></td><td>日語解釋提示</td></tr>
    <tr><td><span class="kbd">←</span><span class="kbd">→</span></td><td>上一張／下一張</td></tr>
    <tr><td><span class="kbd">Esc</span></td><td>關閉視窗</td></tr>
  </table>
  <div class="row"><button class="primary" id="keysClose">知道了</button></div>
</div></div>
<div class="modal" id="pwaIosModal" role="dialog" aria-modal="true" aria-labelledby="pwaIosTitle"><div class="card" style="max-width:420px">
  <h1 id="pwaIosTitle" style="margin-bottom:8px">📲 加到主畫面（iOS）</h1>
  <p class="hint" style="text-align:left;margin-bottom:10px">在 iPhone / iPad 的 Safari 瀏覽器可將本訓練器安裝為獨立離線 App：</p>
  <div class="box" style="font-size:13.5px;line-height:1.8">
    1. 點擊 Safari 下方或上方的 <b>分享（方框向上箭頭）</b> 按鈕。<br>
    2. 往下滑動並選擇 <b>「加入主畫面」</b>。<br>
    3. 點擊右上角 <b>「新增」</b> 即可像原生 App 一樣離線開啟。
  </div>
  <div class="row" style="justify-content:flex-end;margin-bottom:0"><button class="primary" id="pwaIosClose">知道了</button></div>
</div></div>`;
document.querySelector('#dialogs').insertAdjacentHTML('beforeend',serviceDialogHtml);
const openSettings=()=>{$('#settingsModal').classList.add('show');pick();$('#settingsClose').focus()};const closeSettings=()=>{$('#settingsModal').classList.remove('show');$('#settingsBtn').focus()};
const darkMq=window.matchMedia?window.matchMedia('(prefers-color-scheme: dark)'):null;
let THEME=LS.get('k2_theme','auto');if(!['auto','light','dark'].includes(THEME))THEME='auto';
function applyTheme(){const isDark=THEME==='dark'||(THEME==='auto'&&!!(darkMq&&darkMq.matches));
 document.documentElement.classList.toggle('dark',isDark);
 const m=$('#themeMeta');if(m)m.setAttribute('content',isDark?'#1F1B18':'#F7F2E4');
 $$('#themeSeg button').forEach(b=>{const on=b.dataset.th===THEME;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})}
if(darkMq){const onMq=()=>{if(THEME==='auto')applyTheme()};if(darkMq.addEventListener)darkMq.addEventListener('change',onMq);else if(darkMq.addListener)darkMq.addListener(onMq)}
applyTheme();
function syncSpeed(){$$('#speedSeg button').forEach(b=>b.classList.toggle('on',+b.dataset.r===RATE))}function applyFs(){if(!['s','m','l'].includes(FS))FS='m';document.documentElement.dataset.fs=FS;$$('#fsSeg button').forEach(b=>b.classList.toggle('on',b.dataset.f===FS))}
$('#settingsBtn').onclick=openSettings;$('#settingsClose').onclick=closeSettings;$('#settingsModal').onclick=e=>{if(e.target.id==='settingsModal')closeSettings()};$('#btnImport').onclick=()=>{closeSettings();openModal()};
$('#keysBtn').onclick=()=>{closeSettings();$('#keys').classList.add('show')};$('#keysClose').onclick=()=>$('#keys').classList.remove('show');$('#keys').onclick=e=>{if(e.target.id==='keys')$('#keys').classList.remove('show')};
$$('#speedSeg button').forEach(b=>b.onclick=()=>{RATE=+b.dataset.r;LS.set('k2_rate',RATE);syncSpeed()});$$('#themeSeg button').forEach(b=>b.onclick=()=>{THEME=b.dataset.th;LS.set('k2_theme',THEME);applyTheme();sfx('tick')});$$('#fsSeg button').forEach(b=>b.onclick=()=>{FS=b.dataset.f;LS.set('k2_fs',FS);applyFs()});
$('#sfxTog').onclick=()=>{SFX=!SFX;LS.set('k2_sfx',SFX);syncSfx();if(SFX)sfx('tick')};$('#artTog').onclick=()=>{MOTION=!MOTION;LS.set('k2_motion',MOTION);syncMotion();sfx('tick');toast(MOTION?'插圖動作已開啟':'插圖已靜止（純插圖模式）')};
$('#voiceSel').onfocus=()=>pick();$('#voiceSel').onchange=e=>{VOICE=e.target.value;LS.set('k2_voice',VOICE);pick();say('こんにちは')};
document.addEventListener('keydown',e=>{const t=e.target.tagName;if(e.key==='Escape'){$('#settingsModal').classList.remove('show');$('#modal').classList.remove('show');$('#keys').classList.remove('show');$('#pwaIosModal').classList.remove('show');return}if(t==='INPUT'||t==='TEXTAREA'||t==='SELECT')return;if($('#modal').classList.contains('show')||$('#settingsModal').classList.contains('show'))return;if(e.key==='?'){$('#keys').classList.toggle('show');e.preventDefault();return}if($('#keys').classList.contains('show'))return;
 if(e.key===' '){e.preventDefault();runAction('play');return}if(e.key==='Enter'){if(t==='BUTTON'||(tab!==1&&tab!==2))return;e.preventDefault();runAction(tab===2?'storyNext':'next');return}
 if(/^[1-4]$/.test(e.key)){const n=+e.key;if((tab===1&&M1==='choice'&&q1&&!q1.answered)||(tab===2&&s2.stage===2&&!s2.answered)){const o=document.querySelectorAll('.opts button');if(o[n-1]){o[n-1].click();e.preventDefault()}}else if((tab===3&&s3.reveal)||(tab===4&&s4.reveal)){if(n<=3){markCur(['unknown','some','known'][n-1]);e.preventDefault()}}return}
 if(e.key==='r'||e.key==='R'){reveal();e.preventDefault();return}if(e.key==='h'||e.key==='H'){if(tab===3||tab===4){runAction('hdef');e.preventDefault()}return}if(e.key==='ArrowLeft'&&(tab===3||tab===4)){goCard(-1);e.preventDefault();return}if(e.key==='ArrowRight'&&(tab===3||tab===4)){goCard(1);e.preventDefault()}});
/* ============ PWA 離線註冊、安裝引導與離線狀態 ============ */
(()=>{
 const instBtn=$('#btnPwaInstall'),iosModal=$('#pwaIosModal'),offBan=$('#offlineBanner');
 const syncNet=()=>{if(offBan)offBan.hidden=(typeof navigator==='undefined'||navigator.onLine!==false)};
 window.addEventListener('online',syncNet);window.addEventListener('offline',syncNet);syncNet();
 const isStandalone=window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true;
 const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent||'');
 let deferredPrompt=null;
 const syncInstallBtn=()=>{
  if(!instBtn)return;
  if(isStandalone){instBtn.hidden=true;return}
  if(deferredPrompt){instBtn.textContent='📲 安裝 App';instBtn.hidden=false}
  else if(isIOS){instBtn.textContent='📲 加到主畫面';instBtn.hidden=false}
  else instBtn.hidden=true;
 };
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;syncInstallBtn()});
 window.addEventListener('appinstalled',()=>{deferredPrompt=null;if(instBtn)instBtn.hidden=true;toast('✅ 已安裝「訓讀動詞訓練器」')});
 if(instBtn)instBtn.onclick=async()=>{
  if(deferredPrompt){
   deferredPrompt.prompt();
   try{const res=await deferredPrompt.userChoice;if(res&&res.outcome==='accepted')deferredPrompt=null}catch(e){}
   syncInstallBtn();
  }else if(isIOS&&iosModal){iosModal.classList.add('show')}
 };
 if($('#pwaIosClose'))$('#pwaIosClose').onclick=()=>iosModal.classList.remove('show');
 if(iosModal)iosModal.onclick=e=>{if(e.target.id==='pwaIosModal')iosModal.classList.remove('show')};
 syncInstallBtn();
 if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){
  window.addEventListener('load',()=>{
   navigator.serviceWorker.register('sw.js',{scope:'./'}).catch(e=>{
    console.error('Service worker registration failed',e);
    toast('無法啟用離線快取：'+(e&&e.message?e.message:'未知錯誤'));
   });
  });
 }
})();
