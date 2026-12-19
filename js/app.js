'use strict';
function render(auto){stop();refresh();stageBar();$$('#tabs button').forEach(b=>b.classList.toggle('active',+b.dataset.t===tab));if(tab===1)renderTab1(auto);else if(tab===2)renderTab2(auto);else if(tab===3)renderTab3(auto);else if(tab===4)renderTab4();else renderTab5()}
function navigate(nextTab,auto){if(![1,2,3,4,5].includes(nextTab))return;tab=nextTab;LS.set('k2_tab',tab);render(auto!==false)}
let TOP_COLLAPSED=LS.get('k2_top_collapsed',false);
function syncTopPanel(){const panel=$('#topPanel'),button=$('#topPanelToggle');panel.hidden=TOP_COLLAPSED;
 document.body.classList.toggle('top-collapsed',TOP_COLLAPSED);button.setAttribute('aria-expanded',String(!TOP_COLLAPSED));
 const label=TOP_COLLAPSED?'展開上方工具與關卡':'收起上方工具與關卡';
 button.setAttribute('aria-label',label);button.title=label;button.querySelector('.sr').textContent=label;
 button.querySelector('.top-collapse-icon').textContent=TOP_COLLAPSED?'▼':'▲';
 button.querySelector('.top-collapse-hint').hidden=!TOP_COLLAPSED}
registerAction('topPanel',()=>{TOP_COLLAPSED=!TOP_COLLAPSED;LS.set('k2_top_collapsed',TOP_COLLAPSED);syncTopPanel()});
$$('#tabs button').forEach(b=>b.onclick=()=>navigate(+b.dataset.t,true));window.addEventListener('jvt:navigate',e=>{const d=e.detail||{};navigate(+d.tab,d.auto)});
syncTopPanel();boot();if(![1,2,3,4,5].includes(tab))tab=1;F3=fv(F3);F4=fv(F4);applyFs();syncSpeed();syncSfx();syncMotion();syncUndo();render(false);