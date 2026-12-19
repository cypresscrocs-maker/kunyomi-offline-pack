'use strict';
const ART_IMAGE_PATHS={
 eat:'img/v_001_taberu_small.jpg',drink:'img/v_002_nomu_small.jpg',go:'img/v_003_iku_small.jpg',
 see:'img/v_004_miru_small.jpg',listen:'img/v_005_kiku_small.jpg',speak:'img/v_006_hanasu_small.jpg',
 read:'img/v_007_yomu_small.jpg',write:'img/v_008_kaku_small.jpg',buy:'img/v_009_kau_small.jpg',sell:'img/v_010_uru_small.jpg',
 come:'img/v_011_kuru_small.jpg',home:'img/v_012_kaeru_small.jpg',wake:'img/v_013_okiru_small.jpg',
 sleep:'img/v_014_neru_small.jpg',work:'img/v_015_hataraku_small.jpg',rest:'img/v_016_yasumu_small.jpg',
 meet:'img/v_017_au_small.jpg',make:'img/v_018_tsukuru_small.jpg',use:'img/v_019_tsukau_small.jpg',
 wait:'img/v_020_matsu_small.jpg',hold:'img/v_021_motsu_small.jpg',take:'img/v_022_toru_small.jpg',
 open:'img/v_023_akeru_small.jpg',close:'img/v_024_shimeru_small.jpg',enter:'img/v_025_hairu_small.jpg',
 exit:'img/v_026_deru_small.jpg',board:'img/v_027_noru_small.jpg',alight:'img/v_028_oriru_small.jpg',
 walk:'img/v_029_aruku_small.jpg',run:'img/v_030_hashiru_small.jpg',play:'img/v_031_asobu_small.jpg',
 say:'img/v_032_iu_small.jpg',think:'img/v_033_omou_small.jpg',know:'img/v_034_shiru_small.jpg',
 stand:'img/v_035_tatsu_small.jpg',sit:'img/v_036_suwaru_small.jpg',live:'img/v_037_sumu_small.jpg',
 swim:'img/v_038_oyogu_small.jpg',wash:'img/v_039_arau_small.jpg',teach:'img/v_040_oshieru_small.jpg',
 learn:'img/v_041_narau_small.jpg',call:'img/v_042_yobu_small.jpg',die:'img/v_043_shinu_small.jpg',
 cut:'img/v_044_kiru_small.jpg',wear:'img/v_045_kiru_small.jpg',arrive:'img/v_046_tsuku_small.jpg',
 task:'img/v_047_suru_small.jpg',understand:'img/v_048_wakaru_small.jpg',sing:'img/v_049_utau_small.jpg',
 push:'img/v_050_osu_small.jpg'
};
function artImageSrc(v){
 const art=String(v&&v.art||'').trim();
 if(Object.prototype.hasOwnProperty.call(ART_IMAGE_PATHS,art))return ART_IMAGE_PATHS[art];
 const path=art.split(/[?#]/,1)[0];
 const isImagePath=/^(?:https?:\/\/\S+|(?:\/|\.{1,2}\/)?[A-Za-z0-9._~!$&'()*+,;=@%\/-]+)$/i.test(art);
 return isImagePath&&/\.(?:jpe?g|png|webp|gif|avif)$/i.test(path)?art:''
}
function illustrationHtml(v,emoji,pop){
 const mark=esc(emoji||(v&&v.emoji)||'📘'),src=artImageSrc(v),cls=`illbox${pop?' pop':''}`;
 if(!src)return`<div class="${cls}"><span class="ill-emoji">${mark}</span></div>`;
 return`<div class="${cls}"><img class="ill-image" src="${esc(src)}" alt="${mark}" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span class="ill-emoji" hidden>${mark}</span></div>`
}

/* ============ 工具 ============ */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const uniq=a=>[...new Set(a)],clone=o=>JSON.parse(JSON.stringify(o));
let LS_OK=true;try{localStorage.setItem('__t','1');localStorage.removeItem('__t')}catch(e){LS_OK=false}
let qw=false;
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},
 set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){if(!qw){qw=true;toast('⚠ 本機儲存空間已滿')}}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
function toast(t,act){const e=$('#toast');e.innerHTML='';const s=document.createElement('span');s.textContent=t;e.appendChild(s);
 if(act){const b=document.createElement('button');b.textContent=act.label;b.onclick=()=>{e.classList.remove('show');act.fn()};e.appendChild(b)}
 e.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('show'),act?6000:2500)}
const live=t=>{const e=$('#live');e.textContent='';setTimeout(()=>e.textContent=t,30)};
const banner=t=>{const e=$('#banner');e.textContent=t;e.hidden=!t};

/* ============ 假名／羅馬字 ============ */
const BASIC='あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん',SMALL='ゃゅょぁぃぅぇぉゎ';
function splitKana(k){const o=[];for(const c of Array.from(k||'')){if(o.length&&SMALL.includes(c))o[o.length-1]+=c;else o.push(c)}return o}
const sylOf=v=>(v.syllables&&v.syllables.length)?v.syllables:splitKana(v.kana);
const toHira=s=>String(s).replace(/[\u30A1-\u30F6]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));
const hasKanji=s=>/[一-鿿々]/.test(s||'');
const R={};[...'aiueo'].forEach((c,i)=>R[c]='あいうえお'[i]);
(()=>{const rows={k:'かきくけこ',g:'がぎぐげご',s:'さしすせそ',z:'ざじずぜぞ',t:'たちつてと',d:'だぢづでど',n:'なにぬねの',h:'はひふへほ',b:'ばびぶべぼ',p:'ぱぴぷぺぽ',m:'まみむめも',r:'らりるれろ'};
for(const c in rows)[...'aiueo'].forEach((v,i)=>R[c+v]=rows[c][i]);
Object.assign(R,{shi:'し',chi:'ち',tsu:'つ',fu:'ふ',ji:'じ',ya:'や',yu:'ゆ',yo:'よ',wa:'わ',wo:'を',fa:'ふぁ',fi:'ふぃ',fe:'ふぇ',fo:'ふぉ',xtu:'っ',ltu:'っ',xtsu:'っ',ltsu:'っ'});
const yo={k:'き',g:'ぎ',s:'し',z:'じ',j:'じ',t:'ち',c:'ち',d:'ぢ',n:'に',h:'ひ',b:'び',p:'ぴ',m:'み',r:'り'};
for(const c in yo)['a','u','o'].forEach((v,i)=>R[c+'y'+v]=yo[c]+'ゃゅょ'[i]);
const dg={sh:'し',ch:'ち',j:'じ'};for(const c in dg)['a','u','o'].forEach((v,i)=>R[c+v]=dg[c]+'ゃゅょ'[i])})();
const RK=Object.keys(R);
function romaToKana(inp){const s=String(inp).toLowerCase();let out='',i=0;
 while(i<s.length){const c=s[i];
  if(!/[a-z'\-]/.test(c)){out+=c;i++;continue}
  if(c==='-'){out+='ー';i++;continue}
  if(c==="'"){i++;continue}
  if(i+1<s.length&&c===s[i+1]&&/[bcdfghjklmpqrstvwxyz]/.test(c)){out+='っ';i++;continue}
  if(c==='n'){const n=s[i+1];if(n===undefined)return{kana:out,rest:'n'};
   if(n==='n'||n==="'"){out+='ん';i+=2;continue}if(!/[aiueoy]/.test(n)){out+='ん';i++;continue}}
  let m=null;for(let l=4;l>=1;l--){const sub=s.substr(i,l);if(sub.length===l&&R[sub]){m=[R[sub],l];break}}
  if(m){out+=m[0];i+=m[1];continue}
  const rest=s.slice(i);if(/^[a-z]+$/.test(rest)&&rest.length<4&&RK.some(k=>k.startsWith(rest)))return{kana:out,rest};i++}
 return{kana:out,rest:''}}
const finalizeRoma=s=>{const r=romaToKana(s);return r.kana+(r.rest==='n'?'ん':'')};
const KR={};
('あa いi うu えe おo かka きki くku けke こko さsa しshi すsu せse そso たta ちchi つtsu てte とto なna にni ぬnu ねne のno はha ひhi ふfu へhe ほho まma みmi むmu めme もmo やya ゆyu よyo らra りri るru れre ろro わwa をo がga ぎgi ぐgu げge ごgo ざza じji ずzu ぜze ぞzo だda ぢji づzu でde どdo ばba びbi ぶbu べbe ぼbo ぱpa ぴpi ぷpu ぺpe ぽpo ゔvu きゃkya きゅkyu きょkyo ぎゃgya ぎゅgyu ぎょgyo しゃsha しゅshu しょsho じゃja じゅju じょjo ちゃcha ちゅchu ちょcho にゃnya にゅnyu にょnyo ひゃhya ひゅhyu ひょhyo びゃbya びゅbyu びょbyo ぴゃpya ぴゅpyu ぴょpyo みゃmya みゅmyu みょmyo りゃrya りゅryu りょryo').split(' ').forEach(t=>{const m=t.match(/^([^a-z]+)([a-z]+)$/);if(m)KR[m[1]]=m[2]});
function kanaToRomaji(src){const s=toHira(String(src||'').trim());if(!s||hasKanji(s))return'';
 const look=i=>KR[s.substr(i,2)]?{r:KR[s.substr(i,2)],n:2}:(KR[s[i]]?{r:KR[s[i]],n:1}:null);
 let out='',i=0;
 while(i<s.length){const c=s[i];
  if(c==='っ'){const n=look(i+1);if(n)out+=n.r.startsWith('ch')?'t':n.r[0];i++;continue}
  if(c==='ー'){const m=out.match(/[aiueo]$/);if(m)out+=m[0];i++;continue}
  if(c==='を'){out=out.replace(/\s*$/,' ')+'o ';i++;continue}
  if(c==='ん'){const n=look(i+1);out+=(n&&s[i+1]!=='を'&&/^[aiueoy]/.test(n.r))?"n'":'n';i++;continue}
  const lk=look(i);if(lk){out+=lk.r;i+=lk.n;continue}
  if(c==='、'){out+=', ';i++;continue}if(c==='。'){out+='. ';i++;continue}
  if(/\s/.test(c)){out+=' ';i++;continue}if(/[ぁ-ゖ]/.test(c)){i++;continue}out+=c;i++}
 return out.replace(/\s+/g,' ').replace(/\s+([,.])/g,'$1').trim()}
const defZh=v=>(v&&v.jp_def&&v.jp_def_zh)?String(v.jp_def_zh):'';
const defRo=v=>{if(!v||!v.jp_def)return'';if(v.jp_def_romaji)return String(v.jp_def_romaji);return kanaToRomaji(v.jp_def)||''};

/* ============ 活用引擎 ============ */
const GODAN={'う':['い','わ','え'],'く':['き','か','け'],'ぐ':['ぎ','が','げ'],'す':['し','さ','せ'],'つ':['ち','た','て'],'ぬ':['に','な','ね'],'ぶ':['び','ば','べ'],'む':['み','ま','め'],'る':['り','ら','れ']};
const TE={'く':'いて','ぐ':'いで','む':'んで','ぶ':'んで','ぬ':'んで','う':'って','つ':'って','る':'って','す':'して'};
const IE='いきしちにひみりぎじぢびぴえけせてねへめれげぜでべぺ';
const GRK=['帰る','入る','走る','知る','切る','要る','限る','減る','参る','散る','握る','蹴る','滑る','喋る','焦る','練る','照る','返る','茂る','湿る','陥る','遮る','罵る'];
const GRN=['はいる','はしる','しる','へる','かぎる','まいる','ちる','にぎる','すべる','しゃべる','あせる','てる','ける'];
const FORMS=[['dict','辭書形'],['masu','ます形'],['nai','否定形（ない）'],['ren','連用形'],['ba','假定形（ば）'],['imp','命令形'],['caus','使役形'],['te','て形']];
const GL={godan:'五段動詞（I類）',ichidan:'一段動詞（II類）',kuru:'カ變動詞（III類）',suru:'サ變動詞（III類）'};
function tag(t){t=String(t||'');if(!t)return null;
 if(/カ変|カ行変格|カ變/.test(t))return'kuru';if(/サ変|サ行変格|サ變/.test(t))return'suru';
 if(/III類|Ⅲ類|三類|3類|不規則/.test(t))return'irr';
 if(/II類|Ⅱ類|二類|2類|一段|ichidan/i.test(t))return'ichidan';
 if(/I類|Ⅰ類|一類|1類|五段|godan/i.test(t))return'godan';return null}
function analyze(v){const kj=String(v.kanji||'');let kn=String(v.kana||''),nk=false;if(!kn){kn=kj;nk=true}
 const last=kn.slice(-1),prev=kn.slice(-2,-1);
 const isK=kj.endsWith('来る')?(nk||kn.endsWith('くる')):(!hasKanji(kj)&&kn.endsWith('くる'));
 const isS=kj.endsWith('する')&&kn.endsWith('する');
 let g=tag(v.group),src=g?'field':'';if(!g){g=tag(v.pair);if(g)src='pair'}
 if(g==='irr')g=isK?'kuru':(isS?'suru':null);
 if(g==='kuru'&&!isK)g=null;if(g==='suru'&&!isS)g=null;
 let exc=false;
 if(!g){src='auto';if(isK)g='kuru';else if(isS)g='suru';
  else if(last==='る'){exc=GRK.some(e=>kj.endsWith(e))||(!hasKanji(kj)&&GRN.includes(kn));
   if(exc)g='godan';else if(nk&&hasKanji(prev))g=null;else g=IE.includes(prev)?'ichidan':'godan'}
  else if(GODAN[last])g='godan'}
 const iku=g==='godan'&&last==='く'&&(kj.endsWith('行く')||(!hasKanji(kj)&&kn.endsWith('いく')));
 const aru=g==='godan'&&(kj==='ある'||kj==='有る'||kj==='在る')&&(kn==='ある'||nk);
 return{g,label:g?GL[g]:'',src,exc,iku,aru,kn,last}}
function conj(s,g,o){if(!s)return null;
 if(g==='godan'){const l=s.slice(-1),r=GODAN[l];if(!r)return null;const st=s.slice(0,-1),te=(o.iku&&l==='く')?'って':TE[l];
  return{dict:s,masu:st+r[0]+'ます',nai:o.aru?'ない':st+r[1]+'ない',ren:st+r[0],ba:st+r[2]+'ば',imp:st+r[2],caus:st+r[1]+'せる',te:st+te}}
 if(g==='ichidan'){if(!s.endsWith('る'))return null;const st=s.slice(0,-1);
  return{dict:s,masu:st+'ます',nai:st+'ない',ren:st,ba:st+'れば',imp:st+'ろ',caus:st+'させる',te:st+'て'}}
 if(g==='suru'){if(!s.endsWith('する'))return null;const b=s.slice(0,-2);
  return{dict:s,masu:b+'します',nai:b+'しない',ren:b+'し',ba:b+'すれば',imp:b+'しろ',caus:b+'させる',te:b+'して'}}
 if(g==='kuru'){if(s.endsWith('来る')){const b=s.slice(0,-2);return{dict:s,masu:b+'来ます',nai:b+'来ない',ren:b+'来',ba:b+'来れば',imp:b+'来い',caus:b+'来させる',te:b+'来て'}}
  if(s.endsWith('くる')){const b=s.slice(0,-2);return{dict:s,masu:b+'きます',nai:b+'こない',ren:b+'き',ba:b+'くれば',imp:b+'こい',caus:b+'こさせる',te:b+'きて'}}}
 return null}
function forms(v){const a=analyze(v);if(!a.g)return{a,K:null,H:null};
 const o={iku:a.iku,aru:a.aru},kj=String(v.kanji||'');
 let H=conj(a.kn,a.g,o),K=hasKanji(kj)?conj(kj,a.g,o):H;if(!K)K=H;if(!H)H=K;return{a,K,H}}

const ACTIONS=Object.create(null);
function registerAction(name,fn){ACTIONS[name]=fn}
function runAction(name,button,event){const fn=ACTIONS[name];if(fn)fn(button||null,event||null)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;runAction(b.dataset.act,b,e)});

function resetSession(){stop();q1=null;popNext=false;SES1={n:0,ok:0,wrong:[]};DRILL=[];SUM1=false;Q1USED=new Set();Q1SKIPPED=new Set();REQUEUE=[];FREEPRACTICE=false;
 s2=newS2(0);s3={idx:0,reveal:false,def:false};s4={idx:0,reveal:false,def:false,syl:false};CAP={key:'',A:false,B:false,C:false}}