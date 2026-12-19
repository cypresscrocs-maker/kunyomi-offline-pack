'use strict';
/* ============ 分頁 5 統計 ============ */
function renderTab5(){const view=$('#view');CTX={tab:5};
 const vs=DATA.verbs,c={known:0,some:0,unknown:0};vs.forEach(v=>c[statusOf(v.id)]++);
 let seen=0,ok=0;const boxes=[0,0,0,0,0,0];
 vs.forEach(v=>{const s=srsOf(v.id);seen+=s.seen;ok+=s.ok;boxes[s.box]++});saveProg();
 const acc=seen?Math.round(ok/seen*100):0;
 const hues=['var(--coral)','var(--yolk)','var(--teal)','var(--sky)','var(--leaf)','var(--fuji)'];
 const mx=Math.max(1,...boxes);
 const boxRows=boxes.map((n,i)=>`<div class="srow"><span class="sl">${BOXL[i]}</span><span class="sb"><i style="width:${Math.round(n/mx*100)}%;background:${hues[i]}"></i></span><span class="sn">${n}</span></div>`).join('');
 const weak=vs.map(v=>({v,s:SRS[v.id]})).filter(x=>x.s&&x.s.seen>0).sort((a,b)=>(a.s.ok/a.s.seen)-(b.s.ok/b.s.seen)||b.s.seen-a.s.seen).slice(0,8);
 const weakRows=weak.length?weak.map(({v,s})=>{const p=Math.round(s.ok/s.seen*100);
  return`<button class="weak" data-act="focus" data-id="${esc(v.id)}"><span class="wk" lang="ja">${esc(v.kanji)}</span><span class="wb"><i style="width:${p}%"></i></span><span class="wp">${p}%・${s.seen} 次${isDue(v.id)?' 📅':''}</span></button>`}).join('')
  :'<div class="empty" style="padding:14px 0">還沒有作答紀錄。去「聽音辨漢字」練一輪吧！</div>';
 const sessRows=SESS.length?SESS.slice(-8).reverse().map(s=>{const d=new Date(s.at),p=n=>String(n).padStart(2,'0');
  const m={quiz:'聽音辨漢字',drill:'錯題重練',free:'自由練習',story:'連貫故事'}[s.mode]||s.mode;
  return`<div class="sess"><span>${p(d.getMonth()+1)}/${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}・${m}</span><span>${s.ok}/${s.n}（${s.n?Math.round(s.ok/s.n*100):0}%）</span></div>`}).join('')
  :'<div class="empty" style="padding:14px 0">尚無學習場次。</div>';
 view.innerHTML=`<div class="card"><div class="statgrid">
 <div class="stat"><b>${vs.length}</b><span>動詞總數（全部含插圖）</span></div>
 <div class="stat"><b>${dueCount()}</b><span>📅 今日待複習</span></div>
 <div class="stat"><b>${seen?acc+'%':'—'}</b><span>累計正確率（${seen} 次）</span></div>
 <div class="stat"><b style="font-size:16px">🟢${c.known} 🟡${c.some} 🔴${c.unknown}</b><span>熟悉度分布</span></div></div>
 <div class="label">SRS 複習盒分布（答對升盒、答錯歸零）</div>${boxRows}
 <div class="label" style="margin-top:16px">最弱動詞 Top 8（點一下跳到字卡複習）</div>${weakRows}
 <div class="label" style="margin-top:16px">最近學習場次</div>${sessRows}
 <div class="row" style="margin-top:16px"><button class="small" data-act="resetStats">重置作答統計（保留熟悉度）</button></div></div>`}
function focusVerb(id){const i=DATA.verbs.findIndex(v=>String(v.id)===String(id));if(i<0)return;
 const st=Math.floor(i/SN);if(!unlocked(st)){toast(`該動詞在第 ${st+1} 關（尚未解鎖）`);return}
 STAGE=st;LS.set('k2_stage',STAGE);F3='all';LS.set('k2_f3',F3);
 s3={idx:i-st*SN,reveal:false,def:false};window.dispatchEvent(new CustomEvent('jvt:navigate',{detail:{tab:3,auto:true}}))}

registerAction('focus',b=>focusVerb(b.dataset.id));registerAction('resetStats',()=>{if(!confirm('重置所有作答統計與場次紀錄？熟悉度標記會保留。'))return;snap('重置統計');SRS={};SESS=[];saveProg();saveSess();DATA.verbs.forEach(v=>srsMark(v.id,statusOf(v.id)));toast('已重置統計',{label:'復原',fn:undo});renderTab5()});