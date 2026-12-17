'use strict';
/* ============ 題庫（外部 data/verbs.js，三詞離線範例） ============ */
const V=(id,art,emoji,kanji,kana,romaji,zh,group,def,dro,dzh,pair,c1,c2,c3,d1,d2)=>({id,art,emoji,kanji,kana,romaji,zh,group,
 jp_def:def,jp_def_romaji:dro,jp_def_zh:dzh,pair,
 collocation:{jp:c1[0],kana:c1[1],romaji:c1[2],zh:c1[3]},
 collocations:[{jp:c2[0],kana:c2[1],romaji:c2[2],zh:c2[3]},{jp:c3[0],kana:c3[1],romaji:c3[2],zh:c3[3]}],
 dialogue:[{who:'A',jp:d1[0],kana:d1[1],romaji:d1[2],zh:d1[3]},{who:'B',jp:d2[0],kana:d2[1],romaji:d2[2],zh:d2[3]}]});
const INLINE_DATA={verbs:[

V('v_001','eat','🍚','食べる','たべる','taberu','吃','一段','おいしいものを口に入れること','oishii mono o kuchi ni ireru koto','把好吃的東西放進嘴裡','飲む（のむ）：喝',['ご飯を食べる','ごはんをたべる','gohan o taberu','吃飯'],['朝ご飯を食べる','あさごはんをたべる','asagohan o taberu','吃早餐'],['たくさん食べる','たくさんたべる','takusan taberu','吃很多'],['朝ご飯、食べた？','あさごはん、たべた？','asagohan, tabeta?','早餐吃了嗎？'],['うん、パンを食べたよ。','うん、ぱんをたべたよ。','un, pan o tabeta yo.','嗯，吃了麵包。']),
V('v_002','drink','🥤','飲む','のむ','nomu','喝','五段','水やお茶などを口に入れて、のどを通すこと','mizu ya ocha nado o kuchi ni irete, nodo o toosu koto','把水或茶等放入口中，讓它通過喉嚨','食べる（たべる）：吃',['水を飲む','みずをのむ','mizu o nomu','喝水'],['お茶を飲む','おちゃをのむ','ocha o nomu','喝茶'],['薬を飲む','くすりをのむ','kusuri o nomu','吃藥'],['何を飲む？','なにをのむ？','nani o nomu?','要喝什麼？'],['お茶を飲みたい。','おちゃをのみたい。','ocha o nomitai.','想喝茶。']),
V('v_003','go','🚶','行く','いく','iku','去','五段','今いる場所から、ほかの場所へ向かうこと','ima iru basho kara, hoka no basho e mukau koto','從現在所在的地方前往其他地方','来る（くる）：來',['学校へ行く','がっこうへいく','gakkou e iku','去學校'],['会社に行く','かいしゃにいく','kaisha ni iku','去公司'],['旅行に行く','りょこうにいく','ryokou ni iku','去旅行'],['明日、どこへ行く？','あした、どこへいく？','ashita, doko e iku?','明天要去哪裡？'],['図書館へ行くよ。','としょかんへいくよ。','toshokan e iku yo.','去圖書館喔。']),
],
stories:[
{title:'平凡的一天',steps:[
{emoji:'🍞',sentence_jp:'毎朝、パンを食べました。',blank_sentence:'毎朝、パンを＿＿＿。',target_kanji:'食べる',dict_form:'食べる',used_form:'食べました',options:['食べる','飲む','見る','行く'],zh:'每天早上吃了麵包。',romaji:'Maiasa, pan o tabemashita.'},
{emoji:'🏢',sentence_jp:'八時に会社へ行きます。',blank_sentence:'八時に会社へ＿＿＿。',target_kanji:'行く',dict_form:'行く',used_form:'行きます',options:['行く','見る','食べる','飲む'],zh:'八點去公司。',romaji:'Hachiji ni kaisha e ikimasu.'},
{emoji:'🍵',sentence_jp:'仕事のあとで、お茶を飲みました。',blank_sentence:'仕事のあとで、お茶を＿＿＿。',target_kanji:'飲む',dict_form:'飲む',used_form:'飲みました',options:['飲む','食べる','行く','見る'],zh:'下班後喝了茶。',romaji:'Shigoto no ato de, ocha o nomimashita.'},
{emoji:'🎬',sentence_jp:'夜は家で映画を見ました。',blank_sentence:'夜は家で映画を＿＿＿。',target_kanji:'見る',dict_form:'見る',used_form:'見ました',options:['見る','行く','飲む','食べる'],zh:'晚上在家看了電影。',romaji:'Yoru wa ie de eiga o mimashita.'}]},
{title:'週末的約會',steps:[
{emoji:'⏰',sentence_jp:'朝七時に起きました。',blank_sentence:'朝七時に＿＿＿。',target_kanji:'起きる',dict_form:'起きる',used_form:'起きました',options:['起きる','寝る','帰る','出る'],zh:'早上七點起床。',romaji:'Asa shichiji ni okimashita.'},
{emoji:'🤝',sentence_jp:'駅で友達に会いました。',blank_sentence:'駅で友達に＿＿＿。',target_kanji:'会う',dict_form:'会う',used_form:'会いました',options:['会う','待つ','話す','行く'],zh:'在車站見了朋友。',romaji:'Eki de tomodachi ni aimashita.'},
{emoji:'🗣️',sentence_jp:'たくさん話しました。',blank_sentence:'たくさん＿＿＿。',target_kanji:'話す',dict_form:'話す',used_form:'話しました',options:['話す','聞く','読む','言う'],zh:'聊了很多。',romaji:'Takusan hanashimashita.'},
{emoji:'📚',sentence_jp:'新しい本を買いました。',blank_sentence:'新しい本を＿＿＿。',target_kanji:'買う',dict_form:'買う',used_form:'買いました',options:['買う','売る','読む','書く'],zh:'買了新書。',romaji:'Atarashii hon o kaimashita.'},
{emoji:'🍱',sentence_jp:'一緒に昼ご飯を食べました。',blank_sentence:'一緒に昼ご飯を＿＿＿。',target_kanji:'食べる',dict_form:'食べる',used_form:'食べました',options:['食べる','飲む','作る','見る'],zh:'一起吃了午餐。',romaji:'Issho ni hirugohan o tabemashita.'},
{emoji:'🏠',sentence_jp:'六時に家へ帰りました。',blank_sentence:'六時に家へ＿＿＿。',target_kanji:'帰る',dict_form:'帰る',used_form:'帰りました',options:['帰る','行く','来る','出る'],zh:'六點回家了。',romaji:'Rokuji ni ie e kaerimashita.'}]},
{title:'忙碌的早晨',steps:[
{emoji:'☕',sentence_jp:'コーヒーを飲みました。',blank_sentence:'コーヒーを＿＿＿。',target_kanji:'飲む',dict_form:'飲む',used_form:'飲みました',options:['飲む','食べる','作る','買う'],zh:'喝了咖啡。',romaji:'Koohii o nomimashita.'},
{emoji:'📺',sentence_jp:'ニュースを見ました。',blank_sentence:'ニュースを＿＿＿。',target_kanji:'見る',dict_form:'見る',used_form:'見ました',options:['見る','聞く','読む','話す'],zh:'看了新聞。',romaji:'Nyuusu o mimashita.'},
{emoji:'🚪',sentence_jp:'八時に家を出ました。',blank_sentence:'八時に家を＿＿＿。',target_kanji:'出る',dict_form:'出る',used_form:'出ました',options:['出る','入る','帰る','行く'],zh:'八點出了門。',romaji:'Hachiji ni ie o demashita.'},
{emoji:'🚃',sentence_jp:'電車に乗りました。',blank_sentence:'電車に＿＿＿。',target_kanji:'乗る',dict_form:'乗る',used_form:'乗りました',options:['乗る','降りる','待つ','走る'],zh:'搭了電車。',romaji:'Densha ni norimashita.'},
{emoji:'📍',sentence_jp:'九時に会社に着きました。',blank_sentence:'九時に会社に＿＿＿。',target_kanji:'着く',dict_form:'着く',used_form:'着きました',options:['着く','行く','来る','出る'],zh:'九點到了公司。',romaji:'Kuji ni kaisha ni tsukimashita.'},
{emoji:'💼',sentence_jp:'今日よく働きました。',blank_sentence:'今日よく＿＿＿。',target_kanji:'働く',dict_form:'働く',used_form:'働きました',options:['働く','休む','遊ぶ','寝る'],zh:'今天很努力地工作了。',romaji:'Kyou yoku hatarakimashita.'}]},
{title:'學習日',steps:[
{emoji:'📝',sentence_jp:'先生に日本語を習いました。',blank_sentence:'先生に日本語を＿＿＿。',target_kanji:'習う',dict_form:'習う',used_form:'習いました',options:['習う','教える','話す','聞く'],zh:'跟老師學了日語。',romaji:'Sensei ni nihongo o naraimashita.'},
{emoji:'📖',sentence_jp:'漢字の本を読みました。',blank_sentence:'漢字の本を＿＿＿。',target_kanji:'読む',dict_form:'読む',used_form:'読みました',options:['読む','書く','見る','買う'],zh:'讀了漢字書。',romaji:'Kanji no hon o yomimashita.'},
{emoji:'✍️',sentence_jp:'ノートに漢字を書きました。',blank_sentence:'ノートに漢字を＿＿＿。',target_kanji:'書く',dict_form:'書く',used_form:'書きました',options:['書く','読む','見る','取る'],zh:'在筆記本上寫了漢字。',romaji:'Nooto ni kanji o kakimashita.'},
{emoji:'💡',sentence_jp:'意味が分かりました。',blank_sentence:'意味が＿＿＿。',target_kanji:'分かる',dict_form:'分かる',used_form:'分かりました',options:['分かる','知る','思う','言う'],zh:'明白了意思。',romaji:'Imi ga wakarimashita.'},
{emoji:'👩‍🏫',sentence_jp:'友達に教えてあげました。',blank_sentence:'友達に＿＿＿あげました。',target_kanji:'教える',dict_form:'教える',used_form:'教えて',options:['教える','習う','呼ぶ','待つ'],zh:'教了朋友。',romaji:'Tomodachi ni oshiete agemashita.'},
{emoji:'🍵',sentence_jp:'少し休みました。',blank_sentence:'少し＿＿＿。',target_kanji:'休む',dict_form:'休む',used_form:'休みました',options:['休む','働く','寝る','遊ぶ'],zh:'休息了一下。',romaji:'Sukoshi yasumimashita.'}]}]
};
const INLINE_ASSOC_RAW=`食べる|たべる|食べ物,たべもの,食物;食べ方,たべかた,吃法;食べ過ぎ,たべすぎ,吃太多
飲む|のむ|飲み物,のみもの,飲料;飲み水,のみみず,飲用水;飲み会,のみかい,喝酒聚會
行く|いく|行き方,いきかた,去的方法;行き先,いきさき,目的地;行き止まり,いきどまり,死路`;
const EXT_BANK=(window.JVT_BANK&&Array.isArray(window.JVT_BANK.verbs)&&window.JVT_BANK.verbs.length)?window.JVT_BANK:null;
const DEFAULT_DATA=EXT_BANK?{verbs:EXT_BANK.verbs,stories:Array.isArray(EXT_BANK.stories)?EXT_BANK.stories:[]}:INLINE_DATA;
const ASSOC_RAW=(EXT_BANK&&EXT_BANK.assocRaw)?(Array.isArray(EXT_BANK.assocRaw)?EXT_BANK.assocRaw.join('\n'):String(EXT_BANK.assocRaw)):INLINE_ASSOC_RAW;
const ASSOC=ASSOC_RAW.split('\n').map(s=>s.trim()).filter(Boolean).map(s=>{const p=s.split('|');
 return{kanji:p[0],kana:p[1],assoc:(p[2]||'').split(';').filter(Boolean).map(a=>{const q=a.split(',');return{word:q[0],kana:q[1]||'',zh:q[2]||''}})}});
const ASSOC_BY={};ASSOC.forEach(a=>ASSOC_BY[a.kanji]=a);
/* ============ 狀態 ============ */
let DATA,PROG,SRS,SESS,UNDO=LS.get('k2_undo',null);
let RATE=LS.get('k2_rate',1),VOICE=LS.get('k2_voice',''),FS=LS.get('k2_fs','m'),M1=LS.get('k2_m1','choice');
let F3=LS.get('k2_f3','all'),F4=LS.get('k2_f4','all'),STAGE=LS.get('k2_stage',0),MANUAL=LS.get('k2_unlock',{});
const MOTION_DEFAULT=true;
let tab=LS.get('k2_tab',1),S2RO=LS.get('k2_ro',false),SFX=LS.get('k2_sfx',true),MOTION=LS.get('k2_motion',MOTION_DEFAULT);
let popNext=false,kanaPopNext=false,CAP={key:'',A:false,B:false,C:false},CTX={};
let q1=null,SES1={n:0,ok:0,wrong:[]},DRILL=[],SUM1=false;
const newS2=si=>({si,i:0,score:0,stage:1,answered:false,picked:null,opts:null,done:false});
let s2=newS2(0),s3={idx:0,reveal:false,def:false},s4={idx:0,reveal:false,def:false,syl:false};
function normalize(raw,strict){
 if(!raw||typeof raw!=='object'||Array.isArray(raw))throw new Error('格式錯誤：最外層必須是物件');
 const vi=raw.verbs==null?[]:raw.verbs,si=raw.stories==null?[]:raw.stories;
 if(!Array.isArray(vi))throw new Error('"verbs" 必須是陣列');
 if(strict&&!vi.length)throw new Error('缺少 "verbs" 陣列');
 if(!Array.isArray(si))throw new Error('"stories" 必須是陣列');
 const str=x=>x==null?'':String(x);
 const toA=x=>{if(!x)return null;if(typeof x==='string'){const m=x.match(/^(.*?)[（(]([^）)]+)[）)]\s*(.*)$/);
  return m?{word:m[1].trim(),kana:m[2].trim(),zh:m[3].trim()}:{word:x.trim(),kana:'',zh:''}}
  const w=x.word||x.kanji||x.jp;if(!w)return null;return{word:str(w),kana:str(x.kana||x.hiragana),zh:str(x.zh)}};
 const verbs=vi.map((v,i)=>{if(!v||typeof v!=='object')throw new Error(`verbs[${i}] 不是有效物件`);
  const kana=v.kana||v.hiragana;if(!v.kanji||!kana)throw new Error(`verbs[${i}] 缺少 kanji 或 kana`);
  const c=v.collocation||{},es=v.etymology_sense&&typeof v.etymology_sense==='object'&&!Array.isArray(v.etymology_sense)?v.etymology_sense:{};
  let sy=v.syllables;if(typeof sy==='string')sy=splitKana(sy);
  sy=Array.isArray(sy)?sy.map(str).filter(Boolean):[];
  return{id:v.id!=null?v.id:i+1,art:str(v.art),emoji:str(v.emoji),kanji:str(v.kanji),kana:str(kana),romaji:str(v.romaji),zh:str(v.zh),
   jp_def:str(v.jp_def),jp_def_romaji:str(v.jp_def_romaji),jp_def_zh:str(v.jp_def_zh),
   etymology_sense:{origin:str(es.origin),nuance:str(es.nuance)},syllables:sy,
   collocation:{jp:str(c.jp),kana:str(c.kana||c.hiragana),romaji:str(c.romaji),zh:str(c.zh)},pair:str(v.pair),group:str(v.group),
   kanji_assoc:(Array.isArray(v.kanji_assoc)?v.kanji_assoc:[]).map(toA).filter(Boolean),
   collocations:(Array.isArray(v.collocations)?v.collocations:[]).map(x=>(x&&x.jp)?{jp:str(x.jp),kana:str(x.kana||x.hiragana),romaji:str(x.romaji),zh:str(x.zh)}:null).filter(Boolean),
   dialogue:(Array.isArray(v.dialogue)?v.dialogue:[]).filter(d=>d&&typeof d==='object').map(d=>({who:str(d.who),jp:str(d.jp),kana:str(d.kana||d.hiragana),romaji:str(d.romaji),zh:str(d.zh)}))}});
 if(strict&&new Set(verbs.map(v=>String(v.id))).size!==verbs.length)throw new Error('verbs 的 id 不可重複');
 const stories=si.map((s,i)=>{if(!s||!Array.isArray(s.steps)||!s.steps.length)throw new Error(`stories[${i}] 缺少 steps`);
  return{title:str(s.title)||('故事'+(i+1)),steps:s.steps.map((p,j)=>{
   if(!p||!p.sentence_jp||!p.blank_sentence||!p.target_kanji)throw new Error(`stories[${i}].steps[${j}] 缺少必要欄位`);
   let o=Array.isArray(p.options)?uniq(p.options.map(str).filter(Boolean)):[];
   if(!o.includes(str(p.target_kanji)))o.unshift(str(p.target_kanji));
   return{emoji:str(p.emoji),sentence_jp:str(p.sentence_jp),blank_sentence:str(p.blank_sentence),target_kanji:str(p.target_kanji),
    dict_form:str(p.dict_form),used_form:str(p.used_form),options:o.slice(0,4),zh:str(p.zh),romaji:str(p.romaji)}})}});
 const progress={},srs={};
 if(raw.progress&&typeof raw.progress==='object')Object.entries(raw.progress).forEach(([k,v])=>{if(['known','some','unknown'].includes(v))progress[k]=v});
 if(raw.srs&&typeof raw.srs==='object')Object.entries(raw.srs).forEach(([k,v])=>{if(v&&typeof v==='object')srs[k]={box:Math.max(0,Math.min(5,+v.box||0)),seen:+v.seen||0,ok:+v.ok||0,ng:+v.ng||0,streak:+v.streak||0,last:+v.last||0,due:+v.due||0}});
 return{verbs,stories,progress,srs}}
function bankSig(b){if(!b)return'';const vs=b.verbs||[],ss=b.stories||[];
 return[ b.version||'',vs.length,ss.length,vs.map(v=>v.id+':'+v.kanji+':'+v.kana+':'+(v.art||'')+':'+(v.zh||'')+':'+JSON.stringify(v.etymology_sense||{})).join('|'),
  ss.map(s=>(s.title||'')+':'+(s.steps?s.steps.length:0)).join('|')].join('#')}
function boot(){const saved=LS.get('k2_data',null),src=LS.get('k2_data_src',null),prevSig=LS.get('k2_ext_sig',''),curSig=bankSig(EXT_BANK);
 let d=null;
 if(EXT_BANK&&src!=='import'&&curSig&&curSig!==prevSig){
  try{d=normalize(DEFAULT_DATA,false);if(saved)LS.set('k2_data',d)}catch(e){d=null}
  LS.set('k2_ext_sig',curSig);LS.set('k2_data_src','bank');
 }
 if(!d&&saved){try{d=normalize(saved,false)}catch(e){d=null}}
 if(!d||!d.verbs.length){try{d=normalize(DEFAULT_DATA,false)}catch(e){d={verbs:[],stories:[]}}
  if(EXT_BANK){LS.set('k2_ext_sig',curSig);if(!src)LS.set('k2_data_src','bank')}}
 DATA={verbs:d.verbs,stories:d.stories};
 PROG=LS.get('k2_prog',{});SRS=LS.get('k2_srs',{});SESS=LS.get('k2_sess',[]);
 if(!Array.isArray(SESS))SESS=[];
 banner(LS_OK?'':'⚠ 此瀏覽器無法使用本機儲存（可能是私密模式），進度只暫存在記憶體。');
 if(EXT_BANK&&src==='import'&&curSig&&prevSig&&curSig!==prevSig){
  setTimeout(()=>toast('偵測到外部 data/verbs.js 已更新（可在「題庫管理」按還原預設切換）'),400)}}
const saveProg=()=>{LS.set('k2_prog',PROG);LS.set('k2_srs',SRS)};
const saveData=(src)=>{LS.set('k2_data',DATA);if(src)LS.set('k2_data_src',src)};
const saveSess=()=>LS.set('k2_sess',SESS.slice(-20));

/* ============ SRS ============ */
const DAY=864e5,INT=[0,1,3,7,21,45],BOXL=['新・還不熟','＋1 天','＋3 天','＋7 天','＋21 天','＋45 天'];
function srsOf(id){if(!SRS[id])SRS[id]={box:PROG[id]==='known'?3:PROG[id]==='some'?1:0,seen:0,ok:0,ng:0,streak:0,last:0,due:0};return SRS[id]}
const isDue=id=>srsOf(id).due<=Date.now();
function srsOk(id){const s=srsOf(id);s.seen++;s.ok++;s.streak++;s.box=Math.min(5,s.box+1);s.last=Date.now();s.due=s.last+INT[s.box]*DAY;
 if(PROG[id]!=='known')PROG[id]=s.box>=3?'known':'some';saveProg()}
function srsNg(id){const s=srsOf(id);s.seen++;s.ng++;s.streak=0;s.box=0;s.last=Date.now();s.due=0;if(PROG[id]==='known')PROG[id]='some';saveProg()}
function srsMark(id,v){const s=srsOf(id);s.box=v==='known'?3:v==='some'?1:0;s.due=v==='unknown'?0:Date.now()+INT[s.box]*DAY;saveProg()}
const dueCount=()=>DATA.verbs.filter(v=>isDue(v.id)).length;

/* ============ 關卡 ============ */
const SN=15;
const stageCount=()=>Math.max(1,Math.ceil(DATA.verbs.length/SN));
const stageVerbs=i=>DATA.verbs.slice(i*SN,(i+1)*SN);
const stageRange=i=>(i*SN+1)+'-'+Math.min(DATA.verbs.length,(i+1)*SN);
const statusOf=id=>PROG[id]==='known'?'known':PROG[id]==='some'?'some':'unknown';
function fam(i){const v=stageVerbs(i);return{f:v.filter(x=>PROG[x.id]==='some'||PROG[x.id]==='known').length,t:v.length}}
function unlocked(i){if(i<=0)return true;if(MANUAL[i])return true;const p=fam(i-1);return unlocked(i-1)&&p.t>0&&p.f*5>=p.t*4}
const unSet=()=>new Set([...Array(stageCount()).keys()].filter(unlocked));
function refresh(){let c=false;for(let i=1;i<stageCount();i++)if(!MANUAL[i]&&unlocked(i)){MANUAL[i]=true;c=true}if(c)LS.set('k2_unlock',MANUAL)}
function clamp(){STAGE=Number(STAGE)||0;if(STAGE<0||STAGE>=stageCount()||!unlocked(STAGE))STAGE=0}
function stageBar(){const el=$('#stagebar');if(!el)return;clamp();const n=stageCount();
 const chips=[...Array(n).keys()].map(i=>`<button class="chip${i===STAGE?' on':''}${unlocked(i)?'':' locked'}" data-act="stage" data-st="${i}">${unlocked(i)?'':'🔒 '}第 ${i+1} 關 (${stageRange(i)})</button>`).join('');
 const{f,t}=fam(STAGE),pct=t?Math.round(f/t*100):0,nx=STAGE+1;
 let right=nx<n?(unlocked(nx)?`<span>第 ${nx+1} 關已解鎖</span>`:`<button class="small" data-act="unlock" data-st="${nx}">提前解鎖第 ${nx+1} 關</button>`):'';
 let left=`熟悉度 ${f}/${t}（${pct}%）`;
 if(nx<n&&!unlocked(nx))left+=`・達 80% 解鎖（還差 ${Math.max(0,Math.ceil(t*.8)-f)} 個）`;
 el.innerHTML=`<div class="stages">${chips}</div><div class="stnote"><span>${left}</span>${right}</div><div class="bar"><i style="width:${pct}%"></i></div>`}
function markVerb(v,val){const b=unSet();PROG[v.id]=val;srsMark(v.id,val);
 const nw=[...unSet()].filter(i=>!b.has(i));refresh();sfx(nw.length?'win':'tick');
 toast(nw.length?`🎉 第 ${nw[0]+1} 關已解鎖！`:({known:'已標記為已記熟 🟢',some:'已標記為有點熟 🟡',unknown:'已標記為還不熟 🔴'})[val]);stageBar()}

/* ============ 選項 ============ */
const pairK=v=>{const m=String(v.pair||'').match(/^([^（(：:\s]+)/);return m?m[1]:''};
function distract(verb,n){const pool=DATA.verbs.filter(v=>v.kanji!==verb.kanji),pk=pairK(verb),vg=analyze(verb).g;
 const ids=new Set(stageVerbs(STAGE).map(v=>v.id));
 const sc=pool.map(v=>({v,s:(v.kana===verb.kana?8:0)+(v.kanji===pk||pairK(v)===verb.kanji?6:0)+(vg&&analyze(v).g===vg?2:0)+(ids.has(v.id)?1:0)+Math.random()}));
 sc.sort((a,b)=>b.s-a.s);return uniq(sc.map(x=>x.v.kanji)).slice(0,n)}
function fillOpts(step){let o=uniq(step.options||[]);if(!o.includes(step.target_kanji))o.unshift(step.target_kanji);
 if(o.length<4){const v=DATA.verbs.find(x=>x.kanji===step.target_kanji)||{kanji:step.target_kanji,kana:'',pair:''};
  distract(v,6).forEach(k=>{if(o.length<4&&!o.includes(k))o.push(k)})}return shuffle(o.slice(0,4))}
function tiles(verb){const tg=uniq(sylOf(verb)),seen=new Set(tg),prio=[],oth=[];const pk=pairK(verb);
 DATA.verbs.forEach(o=>{if(o.id===verb.id)return;const hot=o.kana===verb.kana||o.kanji===pk;
  sylOf(o).forEach(s=>{if(!seen.has(s)){seen.add(s);(hot?prio:oth).push(s)}})});
 const bs=BASIC.split('').filter(c=>!seen.has(c));
 const total=Math.max(tg.length,Math.min(15,Math.max(10,tg.length+6)));
 return shuffle(tg.concat(shuffle(prio).concat(shuffle(oth),shuffle(bs)).slice(0,total-tg.length)))}
function pickW(pool){if(!pool.length)return null;
 const w=pool.map(v=>isDue(v.id)?3:statusOf(v.id)==='unknown'?2.5:statusOf(v.id)==='some'?1.5:1);
 let s=w.reduce((a,b)=>a+b,0),r=Math.random()*s;
 for(let i=0;i<pool.length;i++){r-=w[i];if(r<=0)return pool[i]}return pool[pool.length-1]}

const importDialogHtml=`
<div class="modal" id="modal"><div class="card">
  <h1 style="margin-bottom:8px">題庫與備份</h1>
  <p class="hint" id="srcInfo" style="text-align:left;margin-bottom:8px"></p>
  <p class="hint" style="text-align:left">匯入一律先<b>預覽</b>再選<b>合併</b>或<b>取代</b>；去重依「ID＋漢字＋讀音」，兩種模式都保留學習進度；取代與還原會自動備份可復原。資料僅存於本機瀏覽器。<br>動詞可選填 <code>art</code>、<code>kanji_assoc</code>、<code>collocations</code>、<code>group</code>、<code>jp_def_zh</code>、<code>jp_def_romaji</code>。</p>
  <div class="imode">
    <label><input type="radio" name="imode" id="modeMerge" checked>合併（保留現有）</label>
    <label><input type="radio" name="imode" id="modeReplace">取代（自動備份）</label>
  </div>
  <div class="row" style="justify-content:flex-start;margin-top:0">
    <button class="small" id="btnFile">📁 匯入 .json</button>
    <button class="small" id="btnExport">💾 匯出備份</button>
    <button class="small" id="btnExportJs">📄 匯出 verbs.js</button>
    <button class="small primary" id="btnZip">📦 下載離線包 (.zip)</button>
    <button class="small" id="btnUndo" disabled>↩ 復原上一版</button>
    <input type="file" id="fileIn" accept=".json,application/json" multiple hidden>
  </div>
  <textarea id="jsonBox" spellcheck="false" placeholder='{"verbs":[...],"stories":[...]}'></textarea>
  <div class="preview" id="previewBox" hidden></div>
  <div class="msg" id="importMsg"></div>
  <div class="row" style="justify-content:flex-end">
    <button class="small" id="btnSample">填入範例</button>
    <button class="small" id="btnReset">還原預設題庫</button>
    <button class="small" id="btnCancel">關閉</button>
    <button class="small primary" id="btnPreview">預覽並匯入</button>
  </div>
</div></div>`;
document.querySelector('#dialogs').insertAdjacentHTML('beforeend',importDialogHtml);


/* ============ 匯入／匯出／復原 ============ */
const vkey=v=>v.kanji+'|'+v.kana;
function snap(label){UNDO={data:clone(DATA),prog:clone(PROG),srs:clone(SRS),sess:clone(SESS),label,at:Date.now()};LS.set('k2_undo',UNDO);syncUndo()}
function syncUndo(){const b=$('#btnUndo');b.disabled=!UNDO;b.title=UNDO?`復原到「${UNDO.label}」之前`:''}
function undo(){if(!UNDO)return;DATA=UNDO.data;PROG=UNDO.prog;SRS=UNDO.srs;SESS=UNDO.sess||[];
 saveData();saveProg();saveSess();UNDO=null;LS.del('k2_undo');syncUndo();resetSession();render(false);toast('↩ 已復原上一個版本')}
function remap(nv){const np={},ns={};let kept=0;
 nv.forEach(x=>{const o=DATA.verbs.find(y=>String(y.id)===String(x.id))||DATA.verbs.find(y=>vkey(y)===vkey(x));
  if(o){if(PROG[o.id]!=null){np[x.id]=PROG[o.id];kept++}if(SRS[o.id])ns[x.id]=clone(SRS[o.id])}});
 return{np,ns,kept}}
const FILL=['art','emoji','romaji','zh','jp_def','jp_def_romaji','jp_def_zh','pair','group'];
function merge(inc){const st={addV:0,addS:0,skipV:0,skipS:0,filled:0,prog:0},idMap={};
 let mx=DATA.verbs.reduce((m,v)=>Math.max(m,Number(v.id)||0),0);
 inc.verbs.forEach(v=>{const same=DATA.verbs.find(x=>vkey(x)===vkey(v))||DATA.verbs.find(x=>String(x.id)===String(v.id)&&x.kanji===v.kanji);
  if(same){idMap[v.id]=same.id;st.skipV++;
   FILL.forEach(f=>{if(!same[f]&&v[f]){same[f]=v[f];st.filled++}});
   const oldSense=same.etymology_sense||{origin:'',nuance:''},newSense=v.etymology_sense||{};
   ['origin','nuance'].forEach(f=>{if(!oldSense[f]&&newSense[f]){oldSense[f]=newSense[f];st.filled++}});
   same.etymology_sense=oldSense;
   if((!same.syllables||!same.syllables.length)&&v.syllables.length){same.syllables=v.syllables;st.filled++}
   if((!same.kanji_assoc||!same.kanji_assoc.length)&&v.kanji_assoc.length){same.kanji_assoc=v.kanji_assoc;st.filled++}
   if((!same.collocations||!same.collocations.length)&&v.collocations.length){same.collocations=v.collocations;st.filled++}
   if((!same.dialogue||!same.dialogue.length)&&v.dialogue.length){same.dialogue=v.dialogue;st.filled++}
   if(!same.collocation.jp&&v.collocation.jp){same.collocation=v.collocation;st.filled++}return}
  let id=v.id;if(DATA.verbs.some(x=>String(x.id)===String(id)))id=++mx;else if(Number(id)>mx)mx=Number(id);
  idMap[v.id]=id;DATA.verbs.push(Object.assign({},v,{id}));st.addV++});
 const key=s=>s.title+'|'+s.steps.map(p=>p.sentence_jp).join('/');
 const have=new Set((DATA.stories||[]).map(key)),ex={};DATA.stories=DATA.stories||[];DATA.stories.forEach(s=>ex[key(s)]=s);
 inc.stories.forEach(s=>{if(have.has(key(s))){const e=ex[key(s)];
  if(e)s.steps.forEach((p,j)=>{if(p.romaji&&e.steps[j]&&!e.steps[j].romaji){e.steps[j].romaji=p.romaji;st.filled++}});st.skipS++;return}
  have.add(key(s));DATA.stories.push(s);st.addS++});
 Object.entries(inc.progress||{}).forEach(([o,v])=>{const n=idMap[o];if(n!=null&&PROG[n]==null){PROG[n]=v;st.prog++}});
 Object.entries(inc.srs||{}).forEach(([o,v])=>{const n=idMap[o];if(n!=null&&!SRS[n])SRS[n]=v});
 saveData('import');saveProg();return st}
const mMsg=s=>`新增 ${s.addV} 個動詞、${s.addS} 個故事；略過重複 ${s.skipV+s.skipS} 筆`+(s.filled?`；補齊 ${s.filled} 個欄位`:'')+(s.prog?`；匯入 ${s.prog} 筆進度`:'');
function previewMerge(items){const ks=new Set(DATA.verbs.map(vkey)),ids=new Set(DATA.verbs.map(v=>String(v.id)));
 const sk=new Set(DATA.stories.map(s=>s.title+'|'+s.steps.map(p=>p.sentence_jp).join('/')));
 const st={addV:0,addS:0,skipV:0,skipS:0};
 items.forEach(d=>{d.verbs.forEach(v=>{if(ks.has(vkey(v))||ids.has(String(v.id)))st.skipV++;else{st.addV++;ks.add(vkey(v));ids.add(String(v.id))}});
  d.stories.forEach(s=>{const k=s.title+'|'+s.steps.map(p=>p.sentence_jp).join('/');if(sk.has(k))st.skipS++;else{st.addS++;sk.add(k)}})});
 return st}
let PEND=null;
const setMsg=(t,c)=>{const m=$('#importMsg');m.textContent=t||'';m.className='msg'+(c?' '+c:'')};
function syncSrcInfo(){const e=$('#srcInfo');if(!e)return;
 const vSrc=EXT_BANK?`外部 <code>data/verbs.js</code>（v${esc(EXT_BANK.version||1)}，${EXT_BANK.verbs.length} 動詞）`:'離線內嵌備援題庫';
 const aSrc='本機外部圖片（可用時）或 Emoji';
 const curMode=LS.get('k2_data_src','')==='import'?'目前使用：自訂匯入題庫':'目前使用：預設載入';
 e.innerHTML=`題庫來源：${vSrc}｜插圖來源：${aSrc}<br>${curMode}（共 ${DATA.verbs.length} 個動詞、${(DATA.stories||[]).length} 個故事）`}
function openModal(){setMsg('');$('#previewBox').hidden=true;PEND=null;syncSrcInfo();syncUndo();$('#modal').classList.add('show')}
const closeModal=()=>$('#modal').classList.remove('show');
function showPreview(items,label){PEND={items};const mode=$('#modeReplace').checked?'replace':'merge';const box=$('#previewBox');
 let h=`<b>預覽（${esc(label)}）</b>`;
 if(mode==='merge'){const s=previewMerge(items);
  h+=`<div class="pv"><span>新增動詞</span><b>${s.addV}</b></div><div class="pv"><span>新增故事</span><b>${s.addS}</b></div>
  <div class="pv"><span>略過重複（補齊缺欄位）</span><b>${s.skipV+s.skipS}</b></div><div class="pv"><span>學習進度</span><b>完整保留</b></div>`}
 else{const av=[],as=[];items.forEach(d=>{av.push(...d.verbs);as.push(...d.stories)});
  const seen=new Set(),uv=[];av.forEach(v=>{const k=vkey(v);if(!seen.has(k)){seen.add(k);uv.push(v)}});
  const{kept}=remap(uv);
  h+=`<div class="pv"><span>取代後動詞數</span><b>${uv.length}</b></div><div class="pv"><span>取代後故事數</span><b>${as.length}</b></div>
  <div class="pv"><span>可沿用學習進度</span><b>${kept} 筆</b></div><div class="warn">⚠ 將取代目前題庫（自動備份，可按「↩ 復原上一版」救回）。</div>`}
 h+=`<div class="row" style="justify-content:flex-end;margin-bottom:0"><button class="small" id="pvCancel">取消</button><button class="small primary" id="pvGo">確認匯入</button></div>`;
 box.innerHTML=h;box.hidden=false;
 $('#pvCancel').onclick=()=>{box.hidden=true;PEND=null};$('#pvGo').onclick=confirmImport}
function applySettings(raw){if(raw&&raw.settings&&typeof raw.settings==='object'){const s=raw.settings;
 if(typeof s.voiceName==='string'){VOICE=s.voiceName;LS.set('k2_voice',VOICE);pick()}
 if(s.rate===1||s.rate===.7){RATE=s.rate;LS.set('k2_rate',RATE);syncSpeed()}
 if(['s','m','l'].includes(s.fontSize)){FS=s.fontSize;LS.set('k2_fs',FS);applyFs()}}}
function confirmImport(){if(!PEND)return;const mode=$('#modeReplace').checked?'replace':'merge',items=PEND.items;
 if(PEND.raw)applySettings(PEND.raw);
 if(mode==='merge'){const t={addV:0,addS:0,skipV:0,skipS:0,filled:0,prog:0};
  items.forEach(d=>{const s=merge(d);Object.keys(t).forEach(k=>t[k]+=s[k])});
  resetSession();render(false);closeModal();toast('已合併：'+mMsg(t))}
 else{snap('取代匯入');const av=[],as=[],pg={},sr={};
  items.forEach(d=>{av.push(...d.verbs);as.push(...d.stories);Object.assign(pg,d.progress||{});Object.assign(sr,d.srs||{})});
  const seen=new Set(),uv=[];av.forEach(v=>{const k=vkey(v);if(!seen.has(k)){seen.add(k);uv.push(v)}});
  const{np,ns}=remap(uv);
  Object.entries(pg).forEach(([k,v])=>{if(np[k]==null&&uv.some(x=>String(x.id)===String(k)))np[k]=v});
  DATA={verbs:uv,stories:as};PROG=np;SRS=ns;saveData('import');saveProg();resetSession();render(false);closeModal();
  toast(`已取代為 ${uv.length} 個動詞、${as.length} 個故事`,{label:'復原',fn:undo})}
 PEND=null;$('#previewBox').hidden=true}
const readFile=f=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result));r.onerror=()=>rej(r.error);r.readAsText(f)});
$('#btnCancel').onclick=closeModal;
$('#modal').onclick=e=>{if(e.target.id==='modal')closeModal()};
$('#btnUndo').onclick=()=>{undo();closeModal()};
$('#btnSample').onclick=()=>{const s=clone(DEFAULT_DATA);s.verbs=s.verbs.slice(0,3);s.stories=s.stories.slice(0,1);
 $('#jsonBox').value=JSON.stringify(s,null,2)};
$('#btnReset').onclick=()=>{if(!confirm(`還原預設題庫（${DEFAULT_DATA.verbs.length} 個動詞＋${DEFAULT_DATA.stories.length} 個故事${EXT_BANK?'，來自 data/verbs.js':'，離線內嵌版'}）？目前題庫會被取代，學習進度依 ID／漢字沿用，並自動備份可復原。`))return;
 snap('還原預設題庫');const d=normalize(clone(DEFAULT_DATA),true);const{np,ns}=remap(d.verbs);
 DATA={verbs:d.verbs,stories:d.stories};PROG=np;SRS=ns;saveData('bank');LS.set('k2_ext_sig',bankSig(EXT_BANK));saveProg();resetSession();render(false);closeModal();
 toast('已還原預設題庫',{label:'復原',fn:undo})};
$('#btnPreview').onclick=()=>{try{const txt=$('#jsonBox').value.trim();if(!txt)throw new Error('請先貼上 JSON，或選擇 .json 檔案');
 let raw;try{raw=JSON.parse(txt)}catch(e){throw new Error('JSON 解析失敗：'+e.message)}
 const d=normalize(raw,true);setMsg('');showPreview([d],'貼上的 JSON');PEND.raw=raw}catch(e){setMsg(e.message,'err')}};
$('#btnFile').onclick=()=>$('#fileIn').click();
$('#fileIn').onchange=async e=>{const files=[...e.target.files];e.target.value='';if(!files.length)return;
 const items=[],errs=[];let last=null;
 for(const f of files){try{const txt=await readFile(f);if(txt.length>5*1024*1024)throw new Error('檔案超過 5MB');
  let raw;try{raw=JSON.parse(txt)}catch(x){throw new Error('JSON 解析失敗')}
  const d=normalize(raw,false);if(!d.verbs.length&&!d.stories.length)throw new Error('沒有可用的 verbs／stories');
  items.push(d);last=raw}catch(x){errs.push(`${f.name}：${x.message}`)}}
 setMsg(errs.length?errs.join('；'):'',errs.length?'err':'');
 if(items.length){showPreview(items,files.length+' 個檔案');PEND.raw=last}};
function dlBlob(blob,name){const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;
 document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2500)}
function buildVerbsJs(){const ver=(EXT_BANK&&EXT_BANK.version?Number(EXT_BANK.version):7);
 const assocLines=ASSOC.map(a=>`${a.kanji}|${a.kana}|${a.assoc.map(x=>`${x.word},${x.kana},${x.zh}`).join(';')}`);
 const payload={version:ver,verbs:DATA.verbs,stories:DATA.stories||[],assocRaw:assocLines};
 return`/* 訓讀動詞・音漢字訓練 — 外部題庫（由訓練器匯出） */\nwindow.JVT_BANK=${JSON.stringify(payload,null,1)};\n`}
function makeZip(entries){const enc=new TextEncoder();
 const tbl=new Uint32Array(256);for(let i=0;i<256;i++){let c=i;for(let k=0;k<8;k++)c=(c&1)?(0xEDB88320^(c>>>1)):(c>>>1);tbl[i]=c>>>0}
 const crc32=b=>{let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=tbl[(c^b[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0};
 const locals=[],centrals=[];let off=0;
 entries.forEach(({name,data})=>{const nb=enc.encode(name),db=typeof data==='string'?enc.encode(data):data,crc=crc32(db);
  const lh=new Uint8Array(30+nb.length),lv=new DataView(lh.buffer);
  lv.setUint32(0,0x04034b50,true);lv.setUint16(4,20,true);lv.setUint16(6,0x0800,true);lv.setUint16(8,0,true);
  lv.setUint32(14,crc,true);lv.setUint32(18,db.length,true);lv.setUint32(22,db.length,true);lv.setUint16(26,nb.length,true);
  lh.set(nb,30);locals.push(lh,db);
  const ch=new Uint8Array(46+nb.length),cv=new DataView(ch.buffer);
  cv.setUint32(0,0x02014b50,true);cv.setUint16(4,20,true);cv.setUint16(6,20,true);cv.setUint16(8,0x0800,true);cv.setUint16(10,0,true);
  cv.setUint32(16,crc,true);cv.setUint32(20,db.length,true);cv.setUint32(24,db.length,true);cv.setUint16(28,nb.length,true);
  cv.setUint32(42,off,true);ch.set(nb,46);centrals.push(ch);off+=lh.length+db.length});
 const csz=centrals.reduce((s,c)=>s+c.length,0),end=new Uint8Array(22),ev=new DataView(end.buffer);
 ev.setUint32(0,0x06054b50,true);ev.setUint16(8,entries.length,true);ev.setUint16(10,entries.length,true);
 ev.setUint32(12,csz,true);ev.setUint32(16,off,true);
 return new Blob([...locals,...centrals,end],{type:'application/zip'})}
$('#btnExport').onclick=()=>{const payload={app:'irasutoya-kunyomi-trainer',version:9,exported_at:new Date().toISOString(),
 verbs:DATA.verbs,stories:DATA.stories,progress:PROG,srs:SRS,sessions:SESS,settings:{rate:RATE,fontSize:FS,voiceName:VOICE,sfx:SFX,motion:MOTION,ro:S2RO}};
 const d=new Date(),p=n=>String(n).padStart(2,'0');
 const name=`kunyomi-irasutoya-${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}.json`;
 dlBlob(new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}),name);
 setMsg(`已匯出 ${DATA.verbs.length} 個動詞、${DATA.stories.length} 個故事、進度與統計（${name}）`,'ok')};
$('#btnExportJs').onclick=()=>{dlBlob(new Blob([buildVerbsJs()],{type:'application/javascript;charset=utf-8'}),'verbs.js');
 setMsg(`已匯出 verbs.js（${DATA.verbs.length} 個動詞、${(DATA.stories||[]).length} 個故事），放進 data/verbs.js 即可生效。`,'ok')};
$('#btnZip').onclick=async()=>{const btn=$('#btnZip');btn.disabled=true;setMsg('正在打包離線靜態檔案…');
 try{
  const getTxt=async(u)=>{const r=await fetch(u,{cache:'no-store'});if(!r.ok)throw new Error(u+' HTTP '+r.status);return await r.text()};
  const getBin=async(u)=>{const r=await fetch(u,{cache:'no-store'});if(!r.ok)throw new Error(u+' HTTP '+r.status);return new Uint8Array(await r.arrayBuffer())};
  let html=await getTxt('index.html');
  html=html.replace(/<script\s+type="module"\s+src="\/@vite\/client"><\/script>\s*/i,'');
  let vjs;try{vjs=await getTxt('data/verbs.js')}catch(e){vjs=buildVerbsJs()}
  const png192=await getBin('icon-192.png'),png512=await getBin('icon-512.png');
  const files=[
   {name:'index.html',data:html},
   {name:'manifest.json',data:await getTxt('manifest.json')},
   {name:'sw.js',data:await getTxt('sw.js')},
   {name:'icon-192.png',data:png192},
   {name:'icon-512.png',data:png512},
   {name:'data/verbs.js',data:vjs},
   {name:'css/style.css',data:await getTxt('css/style.css')}
  ];
  for(const name of ['shared.js','app-services.js','data-manager.js','audio.js','mode-card.js','mode-quiz.js','mode-story.js','mode-stats.js','app.js']){
   files.push({name:'js/'+name,data:await getTxt('js/'+name)});
  }
  for(const name of new Set(Object.values(ART_IMAGE_PATHS)))files.push({name,data:await getBin(name)});
  const zip=makeZip(files);
  dlBlob(zip,'kunyomi-offline-pack.zip');
  setMsg(`已下載離線包 kunyomi-offline-pack.zip（含 ${files.map(f=>f.name).join('、')}），解壓後可雙擊 index.html 離線使用，或放上網頁空間透過 PWABuilder 打包 APK。`,'ok');
 }catch(e){
  setMsg('下載離線包失敗：'+(e&&e.message?e.message:'未知錯誤'),'err');
 }finally{btn.disabled=false}};

registerAction('stage',b=>{const i=+b.dataset.st;if(!unlocked(i)){if(confirm(`第 ${i+1} 關尚未解鎖，要提前解鎖嗎？`)){MANUAL[i]=true;LS.set('k2_unlock',MANUAL);toast(`已提前解鎖第 ${i+1} 關`);stageBar()}return}if(i===STAGE)return;STAGE=i;LS.set('k2_stage',STAGE);resetSession();render(true)});
registerAction('unlock',b=>{const i=+b.dataset.st;MANUAL[i]=true;LS.set('k2_unlock',MANUAL);toast(`已提前解鎖第 ${i+1} 關`);sfx('win');stageBar()});