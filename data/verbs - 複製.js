/* 訓讀動詞・音漢字訓練 — 外部題庫 v7
每動詞：collocation（主短句，卡片顯示）＋ collocations（2 條擴充，膠囊②顯示）＝ 3 條高頻搭配 */
window.JVT_BANK = {
	version: 7,
	verbs: [
		{
			id: "v_001",
			art: "eat",
			emoji: "🍚",
			kanji: "食べる",
			kana: "たべる",
			romaji: "taberu",
			zh: "吃",
			group: "一段",
			jp_def: "おいしいものを口に入れること",
			jp_def_romaji: "oishii mono o kuchi ni ireru koto",
			jp_def_zh: "把好吃的東西放進嘴裡",
			etymology_sense: {
				origin: `1. 日文古語訓讀動詞語尾語解說

- **漢字與訓讀**：**食べる（たべる）**（下一段動詞）
- **古語源流**：公認源自古日語下二段動詞 **「賜ぶ（たぶ）」** 的延伸形 **「賜ぶる（たぶる）」**。
- **動詞語尾拆解**：
- **語根「た（ta）」**：語源學界有多種看法，**一說**與「手（た／て）」同源，帶有「用手拿取、遞交」的動作核心（另有一說源自「魂（たま）」，意指分賜生命力）。
- **語尾「〜ぶ（bu）→ 〜べる（beru）」**：古語中的「〜ぶ」帶有「展現動作、賦予」的語感；轉變為「〜べる」後，成為表示「將動作自然延續、完成」的下一段動詞語尾。
- **語感總結**：從「（神明或上位者）賞賜食物」，演變為謙遜地「領受食物」，最終定型為現代日語通用的「吃」。

---
2. 日文訓讀動詞「語尾語感」詞源解析

- **核心拆解公式**：**た（領受／一說與「手」相關）＋ べる（延續動作）＝ 食べる（吃）**
- **為什麼「吃」會跟「賞賜（賜ぶ）」有關？**
- 古代日本人認為食物是神明與大自然賜予的恩惠，因此把「吃東西」謙虛地稱為 **「賜ぶ（たぶ，領受恩賜）」**。
- 後來語尾從古語的「〜ぶ」軟化、拉長變成現代的 **「〜べる」**，口語聽起來更柔和，也從原本的謙讓語變成了日常單字。
- **同源親戚字（一起記更省力）**：
- **給う（たまう）**：賜予、給予（保留了向他人遞交、恩賜的原始意義）。
- **食う（くう）**：粗魯地吃（語尾「〜う」帶有「張口咬合、承受」的野性畫面，與「食べる」的禮貌感形成強烈對比）。`,
				nuance: `3. 看字尾猜畫面：古日語和語動詞語感圖鑑

- **字尾密碼**：**〜べる（beru）**
- **視覺動作畫面（記憶聯想）**：**「柔和地接受、順勢完成動作」**
- 想像雙手捧起碗，帶著感謝的心情把食物送入口中，整個過程平順、不費力。
- 只要看到以 **「〜べる」** 結尾的和語動詞，在記憶時可以聯想成**「伸手操作、整理、比較或順勢承接」**的柔和畫面。
- **同字尾畫面聯想（〜べる家族）**：
- **並べる（ならべる，排列）**：雙手把東西一個個順勢排整齊。
- **比べる（くらべる，比較）**：把兩樣東西拿在手上兩相對照。
- **調べる（しらべる，調查）**：仔細翻看、梳理出頭緒。`
			},
			pair: "飲む（のむ）：喝",
			collocation: {
				jp: "ご飯を食べる",
				kana: "ごはんをたべる",
				romaji: "gohan o taberu",
				zh: "吃飯"
			},
			collocations: [{
				jp: "朝ご飯を食べる",
				kana: "あさごはんをたべる",
				romaji: "asagohan o taberu",
				zh: "吃早餐"
			}, {
				jp: "たくさん食べる",
				kana: "たくさんたべる",
				romaji: "takusan taberu",
				zh: "吃很多"
			}],
			dialogue: [{
				who: "A",
				jp: "朝ご飯、食べた？",
				kana: "あさごはん、たべた？",
				romaji: "asagohan, tabeta?",
				zh: "早餐吃了嗎？"
			}, {
				who: "B",
				jp: "うん、パンを食べたよ。",
				kana: "うん、ぱんをたべたよ。",
				romaji: "un, pan o tabeta yo.",
				zh: "嗯，吃了麵包。"
			}]
		},
		{
			id: "v_002",
			art: "drink",
			emoji: "🥤",
			kanji: "飲む",
			kana: "のむ",
			romaji: "nomu",
			zh: "喝",
			group: "五段",
			jp_def: "水やお茶などを口に入れて、のどを通すこと",
			jp_def_romaji: "mizu ya ocha nado o kuchi ni irete, nodo o toosu koto",
			jp_def_zh: "把水或茶等放入口中，讓它通過喉嚨",
			etymology_sense: {
				origin: `1. 日文古語訓讀動詞語尾語解說

- **漢字與訓讀**：**飲む（のむ）**（五段動詞）
- **古語源流**：自上代日語起便以四段動詞 **「飲む（のむ）」** 存在。
- **動詞語尾拆解**：
- **語根「の（no）」**：語源學界有多種說法，**一說**與「咽喉（のど，古音為『のみと』，意即吞嚥的通道）」的字首同源，直接指向喉嚨吞嚥的生理部位。
- **語尾「〜む（mu）」**：古日語中「〜む」帶有「向內包覆、收縮、吞入」的動詞化語感，將「の（喉嚨）」轉化為「向內吞入」的動作。
- **語感總結**：核心意象是「不經咀嚼、直接順著喉嚨向內吞入」，因此在日文中除了喝水、喝茶之外，連「吞藥（薬を飲む）」、「吞口水」也都用「飲む」。
2. 日文訓讀動詞「語尾語感」詞源解析

- **核心拆解公式**：**の（喉嚨／一說與『のど』同源）＋ む（向內包覆吞入）＝ 飲む（喝、吞）**
- **為什麼吃藥在日文不說「食べる」，而說「飲む」？**
- 中文把「吃藥」歸類在吃，但日文的 **「飲む（のむ）」** 本質是「透過喉嚨直接吞進去」。藥丸或藥粉不用咬、直接配水吞下，完全符合「の＋む」的原始語感！
- 甚至連「吞下眼淚（涙を飲む）」、「接受條件（条件を飲む）」這類抽象用法，也是從「把東西一口吞進肚子裡」延伸出來的。
- **同源親戚字（一起記更省力）**：
- **喉（のど）**：喉嚨（古日語寫作「のみと」，字面意思就是「喝東西的門戶」）。
- **飲み込む（のみこむ）**：吞下、理解（加強「向內吞入並消化」的動作）。`,
				nuance: `3. 看字尾猜畫面：古日語和語動詞語感圖鑑

- **字尾密碼**：**〜む（mu）**
- **視覺動作畫面（記憶聯想）**：**「向內包覆、收進裡面、集中擠壓」**
- 發「む（mu）」這個音時，雙唇會自然閉合，就像把東西收進嘴巴或懷裡一樣。
- 在記憶時，只要看到以 **「〜む」** 結尾的動詞，通常都可以聯想成**「把外界事物收進內部、或向中心集中」**的畫面。
- **同字尾畫面聯想（〜む家族）**：
- **包む（つつむ，包裹）**：把東西層層包進裡面。
- **噛む（かむ，咬）**：上下牙齒向內閉合、擠壓食物。
- **住む（すむ，居住）**：人收進屋子裡安頓下來。`
			},
			pair: "食べる（たべる）：吃",
			collocation: {
				jp: "水を飲む",
				kana: "みずをのむ",
				romaji: "mizu o nomu",
				zh: "喝水"
			},
			collocations: [{
				jp: "お茶を飲む",
				kana: "おちゃをのむ",
				romaji: "ocha o nomu",
				zh: "喝茶"
			}, {
				jp: "薬を飲む",
				kana: "くすりをのむ",
				romaji: "kusuri o nomu",
				zh: "吃藥"
			}],
			dialogue: [{
				who: "A",
				jp: "何を飲む？",
				kana: "なにをのむ？",
				romaji: "nani o nomu?",
				zh: "要喝什麼？"
			}, {
				who: "B",
				jp: "お茶を飲みたい。",
				kana: "おちゃをのみたい。",
				romaji: "ocha o nomitai.",
				zh: "想喝茶。"
			}]
		},
		{
			id: "v_003",
			art: "go",
			emoji: "🚶",
			kanji: "行く",
			kana: "いく",
			romaji: "iku",
			zh: "去",
			group: "五段",
			jp_def: "今いる場所から、ほかの場所へ向かうこと",
			jp_def_romaji: "ima iru basho kara, hoka no basho e mukau koto",
			jp_def_zh: "從現在所在的地方前往其他地方",
			etymology_sense: {
				origin: `1. 日文古語訓讀動詞語尾語解說

- **漢字與訓讀**：**行く（いく）**（五段動詞，て形／た形發生特殊音便為「行って／行った」）
- **古語源流**：上代日語原本作 **「ゆく（往く・行く）」**，平安時代以後口語逐漸演變成 **「いく」**，現代日語兩種讀音並存（「いく」偏日常口語，「ゆく」偏書面、歌詞或慣用語）。
- **動詞語尾拆解**：
- **語根「い／ゆ（i / yu）」**：語源學界有多種看法，**一說**源自「搖動、移動（ゆらぐ的語根『ゆ』）」或「射出（いる，像箭一樣朝目標飛去）」，帶有「離開原地、朝某處推進」的動態核心。
- **語尾「〜く（ku）」**：古日語中「〜く」本身就是代表「往前行進、到達某處」的核心移動語尾（如「歩く（あるく）」的字尾也是這個「く」）。
- **語感總結**：核心意象是「從說話者所在的起點離開，朝著遠方或目標地點移動」，與「来る（くる，朝說話者靠近）」形成方向上的絕對對比。
2. 日文訓讀動詞「語尾語感」詞源解析

- **核心拆解公式**：**い／ゆ（離開起點、朝前推進）＋ く（移動行進）＝ 行く（去、前往）**
- **為什麼「行く」的て形不是「いいて」，而是「いって」？**
- 一般的「〜く」動詞（如「書く → 書いて」、「歩く → 歩いて」）都會變成「いて」；唯獨「行く」因為日常使用頻率極高，在歷史演變中發生了特殊的促音便，直接念成 **「行って（いって）」**，念起來更短促有力，就像「說走就走」的俐落感。
- **同源親戚字（一起記更省力）**：
- **行方（ゆくえ）**：去向、下落（保留了古音「ゆく」＋「へ（方向）」）。
- **歩く（あるく）**：走路（詞尾的「く」正是源自「行く」的移動概念）。`,
				nuance: `3. 看字尾猜畫面：古日語和語動詞語感圖鑑

- **字尾密碼**：**〜く（ku）**
- **視覺動作畫面（記憶聯想）**：**「朝著某個方向直線推進、移動或延伸」**
- 想像一個人背起書包走出家門，沿著筆直的道路一步步走向遠方的學校，視線與腳步都朝著前方延伸。
- 在記憶時，只要看到以 **「〜く」** 結尾的動詞，通常都可以聯想成**「力量或身體朝著特定方向移動、拉長或集中點出一擊」**的畫面。
- **同字尾畫面聯想（〜く家族）**：
- **歩く（あるく，走路）**：雙腳反覆朝前方移動。
- **引く（ひく，拉）**：把東西朝自己的方向直線拉過來。
- **着く（つく，抵達）**：移動之後終於碰觸到目的地。`
			},
			pair: "来る（くる）：來",
			collocation: {
				jp: "学校へ行く",
				kana: "がっこうへいく",
				romaji: "gakkou e iku",
				zh: "去學校"
			},
			collocations: [{
				jp: "会社に行く",
				kana: "かいしゃにいく",
				romaji: "kaisha ni iku",
				zh: "去公司"
			}, {
				jp: "旅行に行く",
				kana: "りょこうにいく",
				romaji: "ryokou ni iku",
				zh: "去旅行"
			}],
			dialogue: [{
				who: "A",
				jp: "明日、どこへ行く？",
				kana: "あした、どこへいく？",
				romaji: "ashita, doko e iku?",
				zh: "明天要去哪裡？"
			}, {
				who: "B",
				jp: "図書館へ行くよ。",
				kana: "としょかんへいくよ。",
				romaji: "toshokan e iku yo.",
				zh: "去圖書館喔。"
			}]
		},
		{
			id: "v_004",
			art: "see",
			emoji: "👀",
			kanji: "見る",
			kana: "みる",
			romaji: "miru",
			zh: "看",
			group: "一段",
			jp_def: "目を使って、ものやできごとを知ること",
			jp_def_romaji: "me o tsukatte, mono ya dekigoto o shiru koto",
			jp_def_zh: "用眼睛了解事物或發生的事情",
			pair: "聞く（きく）：聽",
			collocation: {
				jp: "映画を見る",
				kana: "えいがをみる",
				romaji: "eiga o miru",
				zh: "看電影"
			},
			collocations: [{
				jp: "テレビを見る",
				kana: "てれびをみる",
				romaji: "terebi o miru",
				zh: "看電視"
			}, {
				jp: "よく見る",
				kana: "よくみる",
				romaji: "yoku miru",
				zh: "仔細看"
			}],
			dialogue: [{
				who: "A",
				jp: "昨日、何を見た？",
				kana: "きのう、なにをみた？",
				romaji: "kinou, nani o mita?",
				zh: "昨天看了什麼？"
			}, {
				who: "B",
				jp: "新しい映画を見たよ。",
				kana: "あたらしいえいがをみたよ。",
				romaji: "atarashii eiga o mita yo.",
				zh: "看了新電影喔。"
			}]
		},
		{
			id: "v_005",
			art: "listen",
			emoji: "👂",
			kanji: "聞く",
			kana: "きく",
			romaji: "kiku",
			zh: "聽",
			group: "五段",
			jp_def: "耳で音や声を感じること",
			jp_def_romaji: "mimi de oto ya koe o kanjiru koto",
			jp_def_zh: "用耳朵感受聲音和人聲",
			pair: "話す（はなす）：說",
			collocation: {
				jp: "音楽を聞く",
				kana: "おんがくをきく",
				romaji: "ongaku o kiku",
				zh: "聽音樂"
			},
			collocations: [{
				jp: "話を聞く",
				kana: "はなしをきく",
				romaji: "hanashi o kiku",
				zh: "聽人說話"
			}, {
				jp: "先生に聞く",
				kana: "せんせいにきく",
				romaji: "sensei ni kiku",
				zh: "問老師"
			}],
			dialogue: [{
				who: "A",
				jp: "何を聞いてる？",
				kana: "なにをきいてる？",
				romaji: "nani o kiiteru?",
				zh: "在聽什麼？"
			}, {
				who: "B",
				jp: "好きな音楽を聞いてる。",
				kana: "すきなおんがくをきいてる。",
				romaji: "suki na ongaku o kiiteru.",
				zh: "在聽喜歡的音樂。"
			}]
		},
		{
			id: "v_006",
			art: "speak",
			emoji: "🗣️",
			kanji: "話す",
			kana: "はなす",
			romaji: "hanasu",
			zh: "說話",
			group: "五段",
			jp_def: "言葉を出して人に気持ちを伝えること",
			jp_def_romaji: "kotoba o dashite hito ni kimochi o tsutaeru koto",
			jp_def_zh: "說出話語，向別人傳達心情",
			pair: "聞く（きく）：聽",
			collocation: {
				jp: "日本語で話す",
				kana: "にほんごではなす",
				romaji: "nihongo de hanasu",
				zh: "用日語說話"
			},
			collocations: [{
				jp: "友達と話す",
				kana: "ともだちとはなす",
				romaji: "tomodachi to hanasu",
				zh: "和朋友聊天"
			}, {
				jp: "ゆっくり話す",
				kana: "ゆっくりはなす",
				romaji: "yukkuri hanasu",
				zh: "慢慢說"
			}],
			dialogue: [{
				who: "A",
				jp: "日本語で話そう。",
				kana: "にほんごではなそう。",
				romaji: "nihongo de hanasou.",
				zh: "用日語說吧。"
			}, {
				who: "B",
				jp: "うん、ゆっくり話すね。",
				kana: "うん、ゆっくりはなすね。",
				romaji: "un, yukkuri hanasu ne.",
				zh: "好，我會慢慢說。"
			}]
		},
		{
			id: "v_007",
			art: "read",
			emoji: "📖",
			kanji: "読む",
			kana: "よむ",
			romaji: "yomu",
			zh: "讀",
			group: "五段",
			jp_def: "文字を見て意味を理解すること",
			jp_def_romaji: "moji o mite imi o rikai suru koto",
			jp_def_zh: "看著文字，理解其意思",
			pair: "書く（かく）：寫",
			collocation: {
				jp: "本を読む",
				kana: "ほんをよむ",
				romaji: "hon o yomu",
				zh: "讀書"
			},
			collocations: [{
				jp: "新聞を読む",
				kana: "しんぶんをよむ",
				romaji: "shinbun o yomu",
				zh: "看報紙"
			}, {
				jp: "声に出して読む",
				kana: "こえにだしてよむ",
				romaji: "koe ni dashite yomu",
				zh: "朗讀"
			}],
			dialogue: [{
				who: "A",
				jp: "毎晩、本を読む？",
				kana: "まいばん、ほんをよむ？",
				romaji: "maiban, hon o yomu?",
				zh: "每晚都讀書嗎？"
			}, {
				who: "B",
				jp: "うん、寝る前に読むよ。",
				kana: "うん、ねるまえによむよ。",
				romaji: "un, neru mae ni yomu yo.",
				zh: "嗯，睡前讀。"
			}]
		},
		{
			id: "v_008",
			art: "write",
			emoji: "✍️",
			kanji: "書く",
			kana: "かく",
			romaji: "kaku",
			zh: "寫",
			group: "五段",
			jp_def: "ペンを使って紙に文字や絵を残すこと",
			jp_def_romaji: "pen o tsukatte kami ni moji ya e o nokosu koto",
			jp_def_zh: "用筆在紙上留下文字或圖畫",
			pair: "読む（よむ）：讀",
			collocation: {
				jp: "手紙を書く",
				kana: "てがみをかく",
				romaji: "tegami o kaku",
				zh: "寫信"
			},
			collocations: [{
				jp: "名前を書く",
				kana: "なまえをかく",
				romaji: "namae o kaku",
				zh: "寫名字"
			}, {
				jp: "漢字を書く",
				kana: "かんじをかく",
				romaji: "kanji o kaku",
				zh: "寫漢字"
			}],
			dialogue: [{
				who: "A",
				jp: "何を書いてる？",
				kana: "なにをかいてる？",
				romaji: "nani o kaiteru?",
				zh: "在寫什麼？"
			}, {
				who: "B",
				jp: "友達に手紙を書いてる。",
				kana: "ともだちにてがみをかいてる。",
				romaji: "tomodachi ni tegami o kaiteru.",
				zh: "在給朋友寫信。"
			}]
		},
		{
			id: "v_009",
			art: "buy",
			emoji: "🛒",
			kanji: "買う",
			kana: "かう",
			romaji: "kau",
			zh: "買",
			group: "五段",
			jp_def: "お金を払って物を自分のものにすること",
			jp_def_romaji: "okane o haratte mono o jibun no mono ni suru koto",
			jp_def_zh: "付錢，讓東西成為自己的",
			pair: "売る（うる）：賣",
			collocation: {
				jp: "本を買う",
				kana: "ほんをかう",
				romaji: "hon o kau",
				zh: "買書"
			},
			collocations: [{
				jp: "お土産を買う",
				kana: "おみやげをかう",
				romaji: "omiyage o kau",
				zh: "買伴手禮"
			}, {
				jp: "安く買う",
				kana: "やすくかう",
				romaji: "yasuku kau",
				zh: "便宜買"
			}],
			dialogue: [{
				who: "A",
				jp: "何を買うの？",
				kana: "なにをかうの？",
				romaji: "nani o kau no?",
				zh: "要買什麼？"
			}, {
				who: "B",
				jp: "新しい靴を買う。",
				kana: "あたらしいくつをかう。",
				romaji: "atarashii kutsu o kau.",
				zh: "買新鞋。"
			}]
		},
		{
			id: "v_010",
			art: "sell",
			emoji: "💰",
			kanji: "売る",
			kana: "うる",
			romaji: "uru",
			zh: "賣",
			group: "五段",
			jp_def: "お金をもらって物を人に渡すこと",
			jp_def_romaji: "okane o moratte mono o hito ni watasu koto",
			jp_def_zh: "收了錢，把東西交給別人",
			pair: "買う（かう）：買",
			collocation: {
				jp: "車を売る",
				kana: "くるまをうる",
				romaji: "kuruma o uru",
				zh: "賣車"
			},
			collocations: [{
				jp: "家を売る",
				kana: "いえをうる",
				romaji: "ie o uru",
				zh: "賣房子"
			}, {
				jp: "店で売る",
				kana: "みせでうる",
				romaji: "mise de uru",
				zh: "在店裡賣"
			}],
			dialogue: [{
				who: "A",
				jp: "古い車を売りたい。",
				kana: "ふるいくるまをうりたい。",
				romaji: "furui kuruma o uritai.",
				zh: "想賣掉舊車。"
			}, {
				who: "B",
				jp: "いくらで売る？",
				kana: "いくらでうる？",
				romaji: "ikura de uru?",
				zh: "要賣多少？"
			}]
		},
		{
			id: "v_011",
			art: "come",
			emoji: "👋",
			kanji: "来る",
			kana: "くる",
			romaji: "kuru",
			zh: "來",
			group: "カ変",
			jp_def: "別の場所から自分がいる場所へ近づくこと",
			jp_def_romaji: "betsu no basho kara jibun ga iru basho e chikazuku koto",
			jp_def_zh: "從別的地方靠近自己所在的地方",
			pair: "行く（いく）：去",
			collocation: {
				jp: "家に来る",
				kana: "いえにくる",
				romaji: "ie ni kuru",
				zh: "來家裡"
			},
			collocations: [{
				jp: "日本に来る",
				kana: "にほんにくる",
				romaji: "nihon ni kuru",
				zh: "來日本"
			}, {
				jp: "早く来る",
				kana: "はやくくる",
				romaji: "hayaku kuru",
				zh: "早點來"
			}],
			dialogue: [{
				who: "A",
				jp: "明日、家に来る？",
				kana: "あした、いえにくる？",
				romaji: "ashita, ie ni kuru?",
				zh: "明天來我家嗎？"
			}, {
				who: "B",
				jp: "うん、七時に来るよ。",
				kana: "うん、しちじにくるよ。",
				romaji: "un, shichiji ni kuru yo.",
				zh: "嗯，七點來。"
			}]
		},
		{
			id: "v_012",
			art: "home",
			emoji: "🏠",
			kanji: "帰る",
			kana: "かえる",
			romaji: "kaeru",
			zh: "回家",
			group: "五段",
			jp_def: "自分の家や元の場所へ戻ること",
			jp_def_romaji: "jibun no ie ya moto no basho e modoru koto",
			jp_def_zh: "回到自己的家或原本的地方",
			pair: "出る（でる）：出門",
			collocation: {
				jp: "家へ帰る",
				kana: "いえへかえる",
				romaji: "ie e kaeru",
				zh: "回家"
			},
			collocations: [{
				jp: "国へ帰る",
				kana: "くにへかえる",
				romaji: "kuni e kaeru",
				zh: "回國"
			}, {
				jp: "早く帰る",
				kana: "はやくかえる",
				romaji: "hayaku kaeru",
				zh: "早點回去"
			}],
			dialogue: [{
				who: "A",
				jp: "もう帰るの？",
				kana: "もうかえるの？",
				romaji: "mou kaeru no?",
				zh: "要回去了？"
			}, {
				who: "B",
				jp: "うん、明日も早いから。",
				kana: "うん、あしたもはやいから。",
				romaji: "un, ashita mo hayai kara.",
				zh: "嗯，明天也早起。"
			}]
		},
		{
			id: "v_013",
			art: "wake",
			emoji: "⏰",
			kanji: "起きる",
			kana: "おきる",
			romaji: "okiru",
			zh: "起床",
			group: "一段",
			jp_def: "朝になって眠りから目を覚ますこと",
			jp_def_romaji: "asa ni natte nemuri kara me o samasu koto",
			jp_def_zh: "到了早上，從睡夢中醒來",
			pair: "寝る（ねる）：睡",
			collocation: {
				jp: "早く起きる",
				kana: "はやくおきる",
				romaji: "hayaku okiru",
				zh: "早起"
			},
			collocations: [{
				jp: "六時に起きる",
				kana: "ろくじにおきる",
				romaji: "rokuji ni okiru",
				zh: "六點起床"
			}, {
				jp: "急に起きる",
				kana: "きゅうにおきる",
				romaji: "kyuu ni okiru",
				zh: "突然起身"
			}],
			dialogue: [{
				who: "A",
				jp: "何時に起きた？",
				kana: "なんじにおきた？",
				romaji: "nanji ni okita?",
				zh: "幾點起床？"
			}, {
				who: "B",
				jp: "六時に起きたよ。",
				kana: "ろくじにおきたよ。",
				romaji: "rokuji ni okita yo.",
				zh: "六點起的。"
			}]
		},
		{
			id: "v_014",
			art: "sleep",
			emoji: "😴",
			kanji: "寝る",
			kana: "ねる",
			romaji: "neru",
			zh: "睡覺",
			group: "一段",
			jp_def: "夜になって目を閉じて体を休めること",
			jp_def_romaji: "yoru ni natte me o tojite karada o yasumeru koto",
			jp_def_zh: "到了晚上，閉上眼睛讓身體休息",
			pair: "起きる（おきる）：起床",
			collocation: {
				jp: "早く寝る",
				kana: "はやくねる",
				romaji: "hayaku neru",
				zh: "早睡"
			},
			collocations: [{
				jp: "よく寝る",
				kana: "よくねる",
				romaji: "yoku neru",
				zh: "睡得好"
			}, {
				jp: "布団で寝る",
				kana: "ふとんでねる",
				romaji: "futon de neru",
				zh: "睡在被窩裡"
			}],
			dialogue: [{
				who: "A",
				jp: "もう寝る？",
				kana: "もうねる？",
				romaji: "mou neru?",
				zh: "要睡了？"
			}, {
				who: "B",
				jp: "うん、おやすみ。",
				kana: "うん、おやすみ。",
				romaji: "un, oyasumi.",
				zh: "嗯，晚安。"
			}]
		},
		{
			id: "v_015",
			art: "work",
			emoji: "💼",
			kanji: "働く",
			kana: "はたらく",
			romaji: "hataraku",
			zh: "工作",
			group: "五段",
			jp_def: "会社やお店で仕事をしてお金を得ること",
			jp_def_romaji: "kaisha ya omise de shigoto o shite okane o eru koto",
			jp_def_zh: "在公司或店裡工作，賺取金錢",
			pair: "休む（やすむ）：休息",
			collocation: {
				jp: "会社で働く",
				kana: "かいしゃではたらく",
				romaji: "kaisha de hataraku",
				zh: "在公司工作"
			},
			collocations: [{
				jp: "一生懸命働く",
				kana: "いっしょうけんめいはたらく",
				romaji: "isshoukenmei hataraku",
				zh: "努力工作"
			}, {
				jp: "銀行で働く",
				kana: "ぎんこうではたらく",
				romaji: "ginkou de hataraku",
				zh: "在銀行工作"
			}],
			dialogue: [{
				who: "A",
				jp: "どこで働いてる？",
				kana: "どこではたらいてる？",
				romaji: "doko de hataraiteru?",
				zh: "在哪工作？"
			}, {
				who: "B",
				jp: "会社で働いてるよ。",
				kana: "かいしゃではたらいてるよ。",
				romaji: "kaisha de hataraiteru yo.",
				zh: "在公司工作。"
			}]
		},
		{
			id: "v_016",
			art: "rest",
			emoji: "🍵",
			kanji: "休む",
			kana: "やすむ",
			romaji: "yasumu",
			zh: "休息",
			group: "五段",
			jp_def: "仕事や勉強を止めて体や心を楽にすること",
			jp_def_romaji: "shigoto ya benkyou o yamete karada ya kokoro o raku ni suru koto",
			jp_def_zh: "停下工作或學習，讓身心放鬆",
			pair: "働く（はたらく）：工作",
			collocation: {
				jp: "少し休む",
				kana: "すこしやすむ",
				romaji: "sukoshi yasumu",
				zh: "休息一下"
			},
			collocations: [{
				jp: "会社を休む",
				kana: "かいしゃをやすむ",
				romaji: "kaisha o yasumu",
				zh: "請假不上班"
			}, {
				jp: "体を休む",
				kana: "からだをやすむ",
				romaji: "karada o yasumu",
				zh: "讓身體休息"
			}],
			dialogue: [{
				who: "A",
				jp: "少し休まない？",
				kana: "すこしやすまない？",
				romaji: "sukoshi yasumanai?",
				zh: "休息一下？"
			}, {
				who: "B",
				jp: "うん、お茶を飲もう。",
				kana: "うん、おちゃをのもう。",
				romaji: "un, ocha o nomou.",
				zh: "好，喝茶吧。"
			}]
		},
		{
			id: "v_017",
			art: "meet",
			emoji: "🤝",
			kanji: "会う",
			kana: "あう",
			romaji: "au",
			zh: "見面",
			group: "五段",
			jp_def: "約束して人と直接顔を合わせること",
			jp_def_romaji: "yakusoku shite hito to chokusetsu kao o awaseru koto",
			jp_def_zh: "約好後，與人當面碰面",
			pair: "別れる（わかれる）：分開",
			collocation: {
				jp: "友達に会う",
				kana: "ともだちにあう",
				romaji: "tomodachi ni au",
				zh: "見朋友"
			},
			collocations: [{
				jp: "駅で会う",
				kana: "えきであう",
				romaji: "eki de au",
				zh: "約在車站見面"
			}, {
				jp: "また会う",
				kana: "またあう",
				romaji: "mata au",
				zh: "再見面"
			}],
			dialogue: [{
				who: "A",
				jp: "明日、友達に会う？",
				kana: "あした、ともだちにあう？",
				romaji: "ashita, tomodachi ni au?",
				zh: "明天見朋友？"
			}, {
				who: "B",
				jp: "うん、駅で会うよ。",
				kana: "うん、えきであうよ。",
				romaji: "un, eki de au yo.",
				zh: "嗯，約在車站。"
			}]
		},
		{
			id: "v_018",
			art: "make",
			emoji: "🍳",
			kanji: "作る",
			kana: "つくる",
			romaji: "tsukuru",
			zh: "製作",
			group: "五段",
			jp_def: "材料を使って新しい物や料理を生み出すこと",
			jp_def_romaji: "zairyou o tsukatte atarashii mono ya ryouri o umidasu koto",
			jp_def_zh: "用材料做出新的東西或料理",
			pair: "使う（つかう）：使用",
			collocation: {
				jp: "料理を作る",
				kana: "りょうりをつくる",
				romaji: "ryouri o tsukuru",
				zh: "做菜"
			},
			collocations: [{
				jp: "朝ご飯を作る",
				kana: "あさごはんをつくる",
				romaji: "asagohan o tsukuru",
				zh: "做早餐"
			}, {
				jp: "自分で作る",
				kana: "じぶんでつくる",
				romaji: "jibun de tsukuru",
				zh: "自己做"
			}],
			dialogue: [{
				who: "A",
				jp: "晩ご飯、何を作る？",
				kana: "ばんごはん、なにをつくる？",
				romaji: "bangohan, nani o tsukuru?",
				zh: "晚餐做什麼？"
			}, {
				who: "B",
				jp: "カレーを作るよ。",
				kana: "かれーをつくるよ。",
				romaji: "karee o tsukuru yo.",
				zh: "做咖哩。"
			}]
		},
		{
			id: "v_019",
			art: "use",
			emoji: "🥢",
			kanji: "使う",
			kana: "つかう",
			romaji: "tsukau",
			zh: "使用",
			group: "五段",
			jp_def: "道具やお金を役立てて何かをすること",
			jp_def_romaji: "dougu ya okane o yakudatete nanika o suru koto",
			jp_def_zh: "運用工具或金錢來做某件事",
			pair: "作る（つくる）：製作",
			collocation: {
				jp: "箸を使う",
				kana: "はしをつかう",
				romaji: "hashi o tsukau",
				zh: "用筷子"
			},
			collocations: [{
				jp: "辞書を使う",
				kana: "じしょをつかう",
				romaji: "jisho o tsukau",
				zh: "用字典"
			}, {
				jp: "毎日使う",
				kana: "まいにちつかう",
				romaji: "mainichi tsukau",
				zh: "每天使用"
			}],
			dialogue: [{
				who: "A",
				jp: "この箸、使う？",
				kana: "このはし、つかう？",
				romaji: "kono hashi, tsukau?",
				zh: "用這雙筷子？"
			}, {
				who: "B",
				jp: "うん、ありがとう。",
				kana: "うん、ありがとう。",
				romaji: "un, arigatou.",
				zh: "嗯，謝謝。"
			}]
		},
		{
			id: "v_020",
			art: "wait",
			emoji: "⏳",
			kanji: "待つ",
			kana: "まつ",
			romaji: "matsu",
			zh: "等待",
			group: "五段",
			jp_def: "人や時間が来るまでその場に留まること",
			jp_def_romaji: "hito ya jikan ga kuru made sono ba ni todomaru koto",
			jp_def_zh: "留在原地，直到人或時間到來",
			pair: "行く（いく）：去",
			collocation: {
				jp: "バスを待つ",
				kana: "ばすをまつ",
				romaji: "basu o matsu",
				zh: "等公車"
			},
			collocations: [{
				jp: "少し待つ",
				kana: "すこしまつ",
				romaji: "sukoshi matsu",
				zh: "等一下"
			}, {
				jp: "友達を待つ",
				kana: "ともだちをまつ",
				romaji: "tomodachi o matsu",
				zh: "等朋友"
			}],
			dialogue: [{
				who: "A",
				jp: "何を待ってる？",
				kana: "なにをまってる？",
				romaji: "nani o matteru?",
				zh: "在等什麼？"
			}, {
				who: "B",
				jp: "バスを待ってる。",
				kana: "ばすをまってる。",
				romaji: "basu o matteru.",
				zh: "等公車。"
			}]
		},
		{
			id: "v_021",
			art: "hold",
			emoji: "🎒",
			kanji: "持つ",
			kana: "もつ",
			romaji: "motsu",
			zh: "拿・持有",
			group: "五段",
			jp_def: "手で物を掴んで支えること",
			jp_def_romaji: "te de mono o tsukande sasaeru koto",
			jp_def_zh: "用手抓住東西並支撐著",
			pair: "置く（おく）：放置",
			collocation: {
				jp: "荷物を持つ",
				kana: "にもつをもつ",
				romaji: "nimotsu o motsu",
				zh: "拿行李"
			},
			collocations: [{
				jp: "傘を持つ",
				kana: "かさをもつ",
				romaji: "kasa o motsu",
				zh: "帶傘"
			}, {
				jp: "手を持つ",
				kana: "てをもつ",
				romaji: "te o motsu",
				zh: "牽手"
			}],
			dialogue: [{
				who: "A",
				jp: "荷物、持とうか？",
				kana: "にもつ、もとうか？",
				romaji: "nimotsu, motou ka?",
				zh: "幫你拿行李？"
			}, {
				who: "B",
				jp: "ありがとう、助かる。",
				kana: "ありがとう、たすかる。",
				romaji: "arigatou, tasukaru.",
				zh: "謝謝，幫大忙了。"
			}]
		},
		{
			id: "v_022",
			art: "take",
			emoji: "📷",
			kanji: "取る",
			kana: "とる",
			romaji: "toru",
			zh: "拿取",
			group: "五段",
			jp_def: "手を伸ばして物を自分の手に入れること",
			jp_def_romaji: "te o nobashite mono o jibun no te ni ireru koto",
			jp_def_zh: "伸出手，把東西拿到自己手上",
			pair: "渡す（わたす）：交給",
			collocation: {
				jp: "写真を取る",
				kana: "しゃしんをとる",
				romaji: "shashin o toru",
				zh: "拍照"
			},
			collocations: [{
				jp: "塩を取る",
				kana: "しおをとる",
				romaji: "shio o toru",
				zh: "拿鹽"
			}, {
				jp: "休みを取る",
				kana: "やすみをとる",
				romaji: "yasumi o toru",
				zh: "請假"
			}],
			dialogue: [{
				who: "A",
				jp: "写真を撮るよ。",
				kana: "しゃしんをとるよ。",
				romaji: "shashin o toru yo.",
				zh: "要拍照囉。"
			}, {
				who: "B",
				jp: "はい、チーズ！",
				kana: "はい、ちーず！",
				romaji: "hai, chiizu!",
				zh: "好，起司！"
			}]
		},
		{
			id: "v_023",
			art: "open",
			emoji: "🪟",
			kanji: "開ける",
			kana: "あける",
			romaji: "akeru",
			zh: "打開",
			group: "一段",
			jp_def: "閉まっているドアや窓を広げること",
			jp_def_romaji: "shimatte iru doa ya mado o hirogeru koto",
			jp_def_zh: "把關著的門或窗打開",
			pair: "閉める（しめる）：關",
			collocation: {
				jp: "窓を開ける",
				kana: "まどをあける",
				romaji: "mado o akeru",
				zh: "開窗"
			},
			collocations: [{
				jp: "ドアを開ける",
				kana: "どあをあける",
				romaji: "doa o akeru",
				zh: "開門"
			}, {
				jp: "箱を開ける",
				kana: "はこをあける",
				romaji: "hako o akeru",
				zh: "打開箱子"
			}],
			dialogue: [{
				who: "A",
				jp: "窓を開けてもいい？",
				kana: "まどをあけてもいい？",
				romaji: "mado o akete mo ii?",
				zh: "可以開窗嗎？"
			}, {
				who: "B",
				jp: "うん、暑いから。",
				kana: "うん、あついから。",
				romaji: "un, atsui kara.",
				zh: "嗯，好熱。"
			}]
		},
		{
			id: "v_024",
			art: "close",
			emoji: "🚪",
			kanji: "閉める",
			kana: "しめる",
			romaji: "shimeru",
			zh: "關閉",
			group: "一段",
			jp_def: "開いているドアや窓を塞ぐこと",
			jp_def_romaji: "aite iru doa ya mado o fusagu koto",
			jp_def_zh: "把開著的門或窗關起來",
			pair: "開ける（あける）：開",
			collocation: {
				jp: "ドアを閉める",
				kana: "どあをしめる",
				romaji: "doa o shimeru",
				zh: "關門"
			},
			collocations: [{
				jp: "窓を閉める",
				kana: "まどをしめる",
				romaji: "mado o shimeru",
				zh: "關窗"
			}, {
				jp: "目を閉める",
				kana: "めをしめる",
				romaji: "me o shimeru",
				zh: "閉上眼睛"
			}],
			dialogue: [{
				who: "A",
				jp: "ドアを閉めて。",
				kana: "どあをしめて。",
				romaji: "doa o shimete.",
				zh: "把門關上。"
			}, {
				who: "B",
				jp: "はーい。",
				kana: "はーい。",
				romaji: "haai.",
				zh: "好——。"
			}]
		},
		{
			id: "v_025",
			art: "enter",
			emoji: "🏢",
			kanji: "入る",
			kana: "はいる",
			romaji: "hairu",
			zh: "進入",
			group: "五段",
			jp_def: "外から部屋や建物の中へ移動すること",
			jp_def_romaji: "soto kara heya ya tatemono no naka e idou suru koto",
			jp_def_zh: "從外面移動到房間或建築物裡面",
			pair: "出る（でる）：出去",
			collocation: {
				jp: "部屋に入る",
				kana: "へやにはいる",
				romaji: "heya ni hairu",
				zh: "進房間"
			},
			collocations: [{
				jp: "お風呂に入る",
				kana: "おふろにはいる",
				romaji: "ofuro ni hairu",
				zh: "泡澡"
			}, {
				jp: "中に入る",
				kana: "なかにはいる",
				romaji: "naka ni hairu",
				zh: "進到裡面"
			}],
			dialogue: [{
				who: "A",
				jp: "部屋に入ってもいい？",
				kana: "へやにはいってもいい？",
				romaji: "heya ni haitte mo ii?",
				zh: "可以進房間嗎？"
			}, {
				who: "B",
				jp: "どうぞ。",
				kana: "どうぞ。",
				romaji: "douzo.",
				zh: "請進。"
			}]
		},
		{
			id: "v_026",
			art: "exit",
			emoji: "🏃",
			kanji: "出る",
			kana: "でる",
			romaji: "deru",
			zh: "出去",
			group: "一段",
			jp_def: "中から外へ移動すること",
			jp_def_romaji: "naka kara soto e idou suru koto",
			jp_def_zh: "從裡面移動到外面",
			pair: "入る（はいる）：進入",
			collocation: {
				jp: "家を出る",
				kana: "いえをでる",
				romaji: "ie o deru",
				zh: "出門"
			},
			collocations: [{
				jp: "外に出る",
				kana: "そとにでる",
				romaji: "soto ni deru",
				zh: "出去外面"
			}, {
				jp: "会社を出る",
				kana: "かいしゃをでる",
				romaji: "kaisha o deru",
				zh: "離開公司"
			}],
			dialogue: [{
				who: "A",
				jp: "もう家を出る？",
				kana: "もういえをでる？",
				romaji: "mou ie o deru?",
				zh: "要出門了？"
			}, {
				who: "B",
				jp: "うん、八時に出るよ。",
				kana: "うん、はちじにでるよ。",
				romaji: "un, hachiji ni deru yo.",
				zh: "嗯，八點出門。"
			}]
		},
		{
			id: "v_027",
			art: "board",
			emoji: "🚃",
			kanji: "乗る",
			kana: "のる",
			romaji: "noru",
			zh: "搭乘",
			group: "五段",
			jp_def: "電車や車などの中に入って移動すること",
			jp_def_romaji: "densha ya kuruma nado no naka ni haitte idou suru koto",
			jp_def_zh: "進到電車或汽車等裡面移動",
			pair: "降りる（おりる）：下車",
			collocation: {
				jp: "電車に乗る",
				kana: "でんしゃにのる",
				romaji: "densha ni noru",
				zh: "搭電車"
			},
			collocations: [{
				jp: "バスに乗る",
				kana: "ばすにのる",
				romaji: "basu ni noru",
				zh: "搭公車"
			}, {
				jp: "自転車に乗る",
				kana: "じてんしゃにのる",
				romaji: "jitensha ni noru",
				zh: "騎腳踏車"
			}],
			dialogue: [{
				who: "A",
				jp: "何に乗る？",
				kana: "なににのる？",
				romaji: "nani ni noru?",
				zh: "搭什麼？"
			}, {
				who: "B",
				jp: "電車に乗るよ。",
				kana: "でんしゃにのるよ。",
				romaji: "densha ni noru yo.",
				zh: "搭電車。"
			}]
		},
		{
			id: "v_028",
			art: "alight",
			emoji: "🚉",
			kanji: "降りる",
			kana: "おりる",
			romaji: "oriru",
			zh: "下車",
			group: "一段",
			jp_def: "乗っていた電車やバスから外へ出ること",
			jp_def_romaji: "notte ita densha ya basu kara soto e deru koto",
			jp_def_zh: "從搭乘的電車或公車出到外面",
			pair: "乗る（のる）：上車",
			collocation: {
				jp: "電車を降りる",
				kana: "でんしゃをおりる",
				romaji: "densha o oriru",
				zh: "下電車"
			},
			collocations: [{
				jp: "バスを降りる",
				kana: "ばすをおりる",
				romaji: "basu o oriru",
				zh: "下公車"
			}, {
				jp: "次の駅で降りる",
				kana: "つぎのえきでおりる",
				romaji: "tsugi no eki de oriru",
				zh: "下一站下車"
			}],
			dialogue: [{
				who: "A",
				jp: "次の駅で降りる？",
				kana: "つぎのえきでおりる？",
				romaji: "tsugi no eki de oriru?",
				zh: "下一站下車？"
			}, {
				who: "B",
				jp: "うん、そこで降りる。",
				kana: "うん、そこでおりる。",
				romaji: "un, soko de oriru.",
				zh: "嗯，在那下。"
			}]
		},
		{
			id: "v_029",
			art: "walk",
			emoji: "🚶‍♀️",
			kanji: "歩く",
			kana: "あるく",
			romaji: "aruku",
			zh: "走路",
			group: "五段",
			jp_def: "自分の足を交互に動かして進むこと",
			jp_def_romaji: "jibun no ashi o kougo ni ugokashite susumu koto",
			jp_def_zh: "讓雙腳交替移動，向前行進",
			pair: "走る（はしる）：跑",
			collocation: {
				jp: "駅まで歩く",
				kana: "えきまであるく",
				romaji: "eki made aruku",
				zh: "走到車站"
			},
			collocations: [{
				jp: "ゆっくり歩く",
				kana: "ゆっくりあるく",
				romaji: "yukkuri aruku",
				zh: "慢慢走"
			}, {
				jp: "道を歩く",
				kana: "みちをあるく",
				romaji: "michi o aruku",
				zh: "走在路上"
			}],
			dialogue: [{
				who: "A",
				jp: "駅まで歩く？",
				kana: "えきまであるく？",
				romaji: "eki made aruku?",
				zh: "走到車站？"
			}, {
				who: "B",
				jp: "うん、十分くらい。",
				kana: "うん、じゅっぷんくらい。",
				romaji: "un, juppun kurai.",
				zh: "嗯，大概十分鐘。"
			}]
		},
		{
			id: "v_030",
			art: "run",
			emoji: "🏃‍♂️",
			kanji: "走る",
			kana: "はしる",
			romaji: "hashiru",
			zh: "跑",
			group: "五段",
			jp_def: "歩くよりも速く足を動かして進むこと",
			jp_def_romaji: "aruku yori mo hayaku ashi o ugokashite susumu koto",
			jp_def_zh: "比走路更快地移動雙腳前進",
			pair: "歩く（あるく）：走",
			collocation: {
				jp: "公園を走る",
				kana: "こうえんをはしる",
				romaji: "kouen o hashiru",
				zh: "在公園跑步"
			},
			collocations: [{
				jp: "速く走る",
				kana: "はやくはしる",
				romaji: "hayaku hashiru",
				zh: "跑得快"
			}, {
				jp: "毎朝走る",
				kana: "まいあさはしる",
				romaji: "maiasa hashiru",
				zh: "每天早上跑步"
			}],
			dialogue: [{
				who: "A",
				jp: "毎朝、走る？",
				kana: "まいあさ、はしる？",
				romaji: "maiasa, hashiru?",
				zh: "每天早上跑步？"
			}, {
				who: "B",
				jp: "うん、公園を走るよ。",
				kana: "うん、こうえんをはしるよ。",
				romaji: "un, kouen o hashiru yo.",
				zh: "嗯，在公園跑。"
			}]
		},
		{
			id: "v_031",
			art: "play",
			emoji: "🎮",
			kanji: "遊ぶ",
			kana: "あそぶ",
			romaji: "asobu",
			zh: "玩",
			group: "五段",
			jp_def: "仕事や勉強を離れて楽しい時間を過ごすこと",
			jp_def_romaji: "shigoto ya benkyou o hanarete tanoshii jikan o sugosu koto",
			jp_def_zh: "離開工作或學習，度過愉快的時光",
			pair: "働く（はたらく）：工作",
			collocation: {
				jp: "友達と遊ぶ",
				kana: "ともだちとあそぶ",
				romaji: "tomodachi to asobu",
				zh: "和朋友玩"
			},
			collocations: [{
				jp: "外で遊ぶ",
				kana: "そとであそぶ",
				romaji: "soto de asobu",
				zh: "在外面玩"
			}, {
				jp: "ゲームで遊ぶ",
				kana: "げーむであそぶ",
				romaji: "geemu de asobu",
				zh: "玩遊戲"
			}],
			dialogue: [{
				who: "A",
				jp: "週末、一緒に遊ぼう。",
				kana: "しゅうまつ、いっしょにあそぼう。",
				romaji: "shuumatsu, issho ni asobou.",
				zh: "週末一起玩吧。"
			}, {
				who: "B",
				jp: "いいね、どこ行く？",
				kana: "いいね、どこいく？",
				romaji: "ii ne, doko iku?",
				zh: "好啊，去哪？"
			}]
		},
		{
			id: "v_032",
			art: "say",
			emoji: "💬",
			kanji: "言う",
			kana: "いう",
			romaji: "iu",
			zh: "說（一句話）",
			group: "五段",
			jp_def: "思ったことを短い言葉で表すこと",
			jp_def_romaji: "omotta koto o mijikai kotoba de arawasu koto",
			jp_def_zh: "把想到的事用簡短的話表達出來",
			pair: "思う（おもう）：想",
			collocation: {
				jp: "ありがとうと言う",
				kana: "ありがとうという",
				romaji: "arigatou to iu",
				zh: "說謝謝"
			},
			collocations: [{
				jp: "名前を言う",
				kana: "なまえをいう",
				romaji: "namae o iu",
				zh: "說名字"
			}, {
				jp: "はっきり言う",
				kana: "はっきりいう",
				romaji: "hakkiri iu",
				zh: "說清楚"
			}],
			dialogue: [{
				who: "A",
				jp: "何て言えばいい？",
				kana: "なんていえばいい？",
				romaji: "nante ieba ii?",
				zh: "該怎麼說？"
			}, {
				who: "B",
				jp: "「ありがとう」と言って。",
				kana: "「ありがとう」といって。",
				romaji: "「arigatou」 to itte.",
				zh: "說「謝謝」。"
			}]
		},
		{
			id: "v_033",
			art: "think",
			emoji: "💭",
			kanji: "思う",
			kana: "おもう",
			romaji: "omou",
			zh: "想・覺得",
			group: "五段",
			jp_def: "頭の中で考えたり感じたりすること",
			jp_def_romaji: "atama no naka de kangaetari kanjitari suru koto",
			jp_def_zh: "在腦中思考或感受",
			pair: "言う（いう）：說",
			collocation: {
				jp: "そうだと思う",
				kana: "そうだとおもう",
				romaji: "sou da to omou",
				zh: "我也這麼覺得"
			},
			collocations: [{
				jp: "面白いと思う",
				kana: "おもしろいとおもう",
				romaji: "omoshiroi to omou",
				zh: "覺得有趣"
			}, {
				jp: "何だと思う？",
				kana: "なにだとおもう？",
				romaji: "nani da to omou?",
				zh: "你覺得是什麼？"
			}],
			dialogue: [{
				who: "A",
				jp: "この映画、どう思う？",
				kana: "このえいが、どうおもう？",
				romaji: "kono eiga, dou omou?",
				zh: "這部電影你覺得如何？"
			}, {
				who: "B",
				jp: "面白いと思う。",
				kana: "おもしろいとおもう。",
				romaji: "omoshiroi to omou.",
				zh: "覺得很有趣。"
			}]
		},
		{
			id: "v_034",
			art: "know",
			emoji: "🧠",
			kanji: "知る",
			kana: "しる",
			romaji: "shiru",
			zh: "知道",
			group: "五段",
			jp_def: "新しい情報や事実を頭に入れること",
			jp_def_romaji: "atarashii jouhou ya jijitsu o atama ni ireru koto",
			jp_def_zh: "把新的資訊或事實記進腦中",
			pair: "忘れる（わすれる）：忘記",
			collocation: {
				jp: "名前を知る",
				kana: "なまえをしる",
				romaji: "namae o shiru",
				zh: "知道名字"
			},
			collocations: [{
				jp: "事実を知る",
				kana: "じじつをしる",
				romaji: "jijitsu o shiru",
				zh: "知道事實"
			}, {
				jp: "よく知る",
				kana: "よくしる",
				romaji: "yoku shiru",
				zh: "很了解"
			}],
			dialogue: [{
				who: "A",
				jp: "彼の名前、知ってる？",
				kana: "かれのなまえ、しってる？",
				romaji: "kare no namae, shitteru?",
				zh: "知道他名字嗎？"
			}, {
				who: "B",
				jp: "うん、知ってるよ。",
				kana: "うん、しってるよ。",
				romaji: "un, shitteru yo.",
				zh: "嗯，知道。"
			}]
		},
		{
			id: "v_035",
			art: "stand",
			emoji: "🧍",
			kanji: "立つ",
			kana: "たつ",
			romaji: "tatsu",
			zh: "站立",
			group: "五段",
			jp_def: "体をまっすぐにして足で支えること",
			jp_def_romaji: "karada o massugu ni shite ashi de sasaeru koto",
			jp_def_zh: "把身體打直，用雙腳支撐",
			pair: "座る（すわる）：坐",
			collocation: {
				jp: "ここに立つ",
				kana: "ここにたつ",
				romaji: "koko ni tatsu",
				zh: "站在這裡"
			},
			collocations: [{
				jp: "席を立つ",
				kana: "せきをたつ",
				romaji: "seki o tatsu",
				zh: "離席"
			}, {
				jp: "真っすぐ立つ",
				kana: "まっすぐたつ",
				romaji: "massugu tatsu",
				zh: "站直"
			}],
			dialogue: [{
				who: "A",
				jp: "ここに立って。",
				kana: "ここにたって。",
				romaji: "koko ni tatte.",
				zh: "站在這裡。"
			}, {
				who: "B",
				jp: "こう？",
				kana: "こう？",
				romaji: "kou?",
				zh: "這樣？"
			}]
		},
		{
			id: "v_036",
			art: "sit",
			emoji: "🪑",
			kanji: "座る",
			kana: "すわる",
			romaji: "suwaru",
			zh: "坐下",
			group: "五段",
			jp_def: "お尻を下ろして椅子などに体をつけること",
			jp_def_romaji: "oshiri o oroshite isu nado ni karada o tsukeru koto",
			jp_def_zh: "放下臀部，把身體靠在椅子等上面",
			pair: "立つ（たつ）：站",
			collocation: {
				jp: "椅子に座る",
				kana: "いすにすわる",
				romaji: "isu ni suwaru",
				zh: "坐椅子"
			},
			collocations: [{
				jp: "ここに座る",
				kana: "ここにすわる",
				romaji: "koko ni suwaru",
				zh: "坐這裡"
			}, {
				jp: "ゆっくり座る",
				kana: "ゆっくりすわる",
				romaji: "yukkuri suwaru",
				zh: "慢慢坐下"
			}],
			dialogue: [{
				who: "A",
				jp: "どうぞ、座って。",
				kana: "どうぞ、すわって。",
				romaji: "douzo, suwatte.",
				zh: "請坐。"
			}, {
				who: "B",
				jp: "ありがとう。",
				kana: "ありがとう。",
				romaji: "arigatou.",
				zh: "謝謝。"
			}]
		},
		{
			id: "v_037",
			art: "live",
			emoji: "🏙️",
			kanji: "住む",
			kana: "すむ",
			romaji: "sumu",
			zh: "居住",
			group: "五段",
			jp_def: "ある場所に家があって生活すること",
			jp_def_romaji: "aru basho ni ie ga atte seikatsu suru koto",
			jp_def_zh: "在某個地方有家並生活",
			pair: "泊まる（とまる）：過夜",
			collocation: {
				jp: "東京に住む",
				kana: "とうきょうにすむ",
				romaji: "toukyou ni sumu",
				zh: "住東京"
			},
			collocations: [{
				jp: "一人に住む",
				kana: "ひとりですむ",
				romaji: "hitori de sumu",
				zh: "一個人住"
			}, {
				jp: "長く住む",
				kana: "ながくすむ",
				romaji: "nagaku sumu",
				zh: "住很久"
			}],
			dialogue: [{
				who: "A",
				jp: "どこに住んでる？",
				kana: "どこにすんでる？",
				romaji: "doko ni sunderu?",
				zh: "住哪裡？"
			}, {
				who: "B",
				jp: "東京に住んでる。",
				kana: "とうきょうにすんでる。",
				romaji: "toukyou ni sunderu.",
				zh: "住東京。"
			}]
		},
		{
			id: "v_038",
			art: "swim",
			emoji: "🏊",
			kanji: "泳ぐ",
			kana: "およぐ",
			romaji: "oyogu",
			zh: "游泳",
			group: "五段",
			jp_def: "水の中で体を動かして進むこと",
			jp_def_romaji: "mizu no naka de karada o ugokashite susumu koto",
			jp_def_zh: "在水中擺動身體前進",
			pair: "歩く（あるく）：走",
			collocation: {
				jp: "海で泳ぐ",
				kana: "うみでおよぐ",
				romaji: "umi de oyogu",
				zh: "在海裡游泳"
			},
			collocations: [{
				jp: "プールで泳ぐ",
				kana: "ぷーるでおよぐ",
				romaji: "puuru de oyogu",
				zh: "在泳池游泳"
			}, {
				jp: "上手に泳ぐ",
				kana: "じょうずにおよぐ",
				romaji: "jouzu ni oyogu",
				zh: "游得好"
			}],
			dialogue: [{
				who: "A",
				jp: "海で泳ごう。",
				kana: "うみでおよごう。",
				romaji: "umi de oyogou.",
				zh: "去海裡游泳吧。"
			}, {
				who: "B",
				jp: "いいね！",
				kana: "いいね！",
				romaji: "ii ne!",
				zh: "好啊！"
			}]
		},
		{
			id: "v_039",
			art: "wash",
			emoji: "🧼",
			kanji: "洗う",
			kana: "あらう",
			romaji: "arau",
			zh: "洗",
			group: "五段",
			jp_def: "水や石鹸で汚れを落とすこと",
			jp_def_romaji: "mizu ya sekken de yogore o otosu koto",
			jp_def_zh: "用水或肥皂把污垢洗掉",
			pair: "拭く（ふく）：擦拭",
			collocation: {
				jp: "手を洗う",
				kana: "てをあらう",
				romaji: "te o arau",
				zh: "洗手"
			},
			collocations: [{
				jp: "顔を洗う",
				kana: "かおをあらう",
				romaji: "kao o arau",
				zh: "洗臉"
			}, {
				jp: "皿を洗う",
				kana: "さらをあらう",
				romaji: "sara o arau",
				zh: "洗碗"
			}],
			dialogue: [{
				who: "A",
				jp: "手を洗った？",
				kana: "てをあらった？",
				romaji: "te o aratta?",
				zh: "洗手了嗎？"
			}, {
				who: "B",
				jp: "うん、きれいだよ。",
				kana: "うん、きれいだよ。",
				romaji: "un, kirei da yo.",
				zh: "嗯，乾淨了。"
			}]
		},
		{
			id: "v_040",
			art: "teach",
			emoji: "👩‍🏫",
			kanji: "教える",
			kana: "おしえる",
			romaji: "oshieru",
			zh: "教",
			group: "一段",
			jp_def: "知らない人に知識や方法を伝えること",
			jp_def_romaji: "shiranai hito ni chishiki ya houhou o tsutaeru koto",
			jp_def_zh: "把知識或方法傳授給不知道的人",
			pair: "習う（ならう）：學習",
			collocation: {
				jp: "日本語を教える",
				kana: "にほんごをおしえる",
				romaji: "nihongo o oshieru",
				zh: "教日語"
			},
			collocations: [{
				jp: "道を教える",
				kana: "みちをおしえる",
				romaji: "michi o oshieru",
				zh: "指路"
			}, {
				jp: "教えてもらう",
				kana: "おしえてもらう",
				romaji: "oshiete morau",
				zh: "請別人教"
			}],
			dialogue: [{
				who: "A",
				jp: "日本語を教えて。",
				kana: "にほんごをおしえて。",
				romaji: "nihongo o oshiete.",
				zh: "教我日語。"
			}, {
				who: "B",
				jp: "いいよ、一緒に勉強しよう。",
				kana: "いいよ、いっしょにべんきょうしよう。",
				romaji: "ii yo, issho ni benkyou shiyou.",
				zh: "好啊，一起學吧。"
			}]
		},
		{
			id: "v_041",
			art: "learn",
			emoji: "📝",
			kanji: "習う",
			kana: "ならう",
			romaji: "narau",
			zh: "學習",
			group: "五段",
			jp_def: "先生から知識や技術を身につけること",
			jp_def_romaji: "sensei kara chishiki ya gijutsu o mi ni tsukeru koto",
			jp_def_zh: "跟老師學會知識或技術",
			pair: "教える（おしえる）：教",
			collocation: {
				jp: "先生に習う",
				kana: "せんせいにならう",
				romaji: "sensei ni narau",
				zh: "跟老師學"
			},
			collocations: [{
				jp: "ピアノを習う",
				kana: "ぴあのをならう",
				romaji: "piano o narau",
				zh: "學鋼琴"
			}, {
				jp: "日本語を習う",
				kana: "にほんごをならう",
				romaji: "nihongo o narau",
				zh: "學日語"
			}],
			dialogue: [{
				who: "A",
				jp: "何を習ってる？",
				kana: "なにをならってる？",
				romaji: "nani o naratteru?",
				zh: "在學什麼？"
			}, {
				who: "B",
				jp: "先生に日本語を習ってる。",
				kana: "せんせいににほんごをならってる。",
				romaji: "sensei ni nihongo o naratteru.",
				zh: "跟老師學日語。"
			}]
		},
		{
			id: "v_042",
			art: "call",
			emoji: "📣",
			kanji: "呼ぶ",
			kana: "よぶ",
			romaji: "yobu",
			zh: "呼叫",
			group: "五段",
			jp_def: "大きな声で名前を言って来てもらうこと",
			jp_def_romaji: "ookina koe de namae o itte kite morau koto",
			jp_def_zh: "大聲喊名字請對方過來",
			pair: "答える（こたえる）：回答",
			collocation: {
				jp: "名前を呼ぶ",
				kana: "なまえをよぶ",
				romaji: "namae o yobu",
				zh: "叫名字"
			},
			collocations: [{
				jp: "タクシーを呼ぶ",
				kana: "たくしーをよぶ",
				romaji: "takushii o yobu",
				zh: "叫計程車"
			}, {
				jp: "大声で呼ぶ",
				kana: "おおごえでよぶ",
				romaji: "oogoe de yobu",
				zh: "大聲喊"
			}],
			dialogue: [{
				who: "A",
				jp: "名前を呼ぶよ。",
				kana: "なまえをよぶよ。",
				romaji: "namae o yobu yo.",
				zh: "要唱名囉。"
			}, {
				who: "B",
				jp: "はーい！",
				kana: "はーい！",
				romaji: "haai!",
				zh: "有——！"
			}]
		},
		{
			id: "v_043",
			art: "die",
			emoji: "🥀",
			kanji: "死ぬ",
			kana: "しぬ",
			romaji: "shinu",
			zh: "死亡",
			group: "五段",
			jp_def: "命が終わること",
			jp_def_romaji: "inochi ga owaru koto",
			jp_def_zh: "生命結束",
			pair: "生きる（いきる）：活著",
			collocation: {
				jp: "死ぬほど忙しい",
				kana: "しぬほどいそがしい",
				romaji: "shinu hodo isogashii",
				zh: "忙死了"
			},
			collocations: [{
				jp: "死ぬほど疲れた",
				kana: "しぬほどつかれた",
				romaji: "shinu hodo tsukareta",
				zh: "累死了"
			}, {
				jp: "死にそう",
				kana: "しにそう",
				romaji: "shini sou",
				zh: "快死了（誇張說法）"
			}],
			dialogue: [{
				who: "A",
				jp: "死ぬほど忙しい。",
				kana: "しぬほどいそがしい。",
				romaji: "shinu hodo isogashii.",
				zh: "忙死了。"
			}, {
				who: "B",
				jp: "大丈夫？少し休んで。",
				kana: "だいじょうぶ？すこしやすんで。",
				romaji: "daijoubu? sukoshi yasunde.",
				zh: "還好嗎？休息一下吧。"
			}]
		},
		{
			id: "v_044",
			art: "cut",
			emoji: "✂️",
			kanji: "切る",
			kana: "きる",
			romaji: "kiru",
			zh: "切・剪",
			group: "五段",
			jp_def: "刃物で物を分けること",
			jp_def_romaji: "hamono de mono o wakeru koto",
			jp_def_zh: "用刀具把東西分開",
			pair: "着る（きる）：穿 ⚠同音不同字",
			collocation: {
				jp: "紙を切る",
				kana: "かみをきる",
				romaji: "kami o kiru",
				zh: "剪紙"
			},
			collocations: [{
				jp: "野菜を切る",
				kana: "やさいをきる",
				romaji: "yasai o kiru",
				zh: "切菜"
			}, {
				jp: "電話を切る",
				kana: "でんわをきる",
				romaji: "denwa o kiru",
				zh: "掛電話"
			}],
			dialogue: [{
				who: "A",
				jp: "紙を切るね。",
				kana: "かみをきるね。",
				romaji: "kami o kiru ne.",
				zh: "要剪紙囉。"
			}, {
				who: "B",
				jp: "はさみ、気をつけて。",
				kana: "はさみ、きをつけて。",
				romaji: "hasami, ki o tsukete.",
				zh: "剪刀小心點。"
			}]
		},
		{
			id: "v_045",
			art: "wear",
			emoji: "👕",
			kanji: "着る",
			kana: "きる",
			romaji: "kiru",
			zh: "穿（衣）",
			group: "一段",
			jp_def: "服を体につけること",
			jp_def_romaji: "fuku o karada ni tsukeru koto",
			jp_def_zh: "把衣服穿到身上",
			pair: "切る（きる）：切 ⚠同音不同字",
			collocation: {
				jp: "セーターを着る",
				kana: "せーたーをきる",
				romaji: "seetaa o kiru",
				zh: "穿毛衣"
			},
			collocations: [{
				jp: "シャツを着る",
				kana: "しゃつをきる",
				romaji: "shatsu o kiru",
				zh: "穿襯衫"
			}, {
				jp: "上着を着る",
				kana: "うわぎをきる",
				romaji: "uwagi o kiru",
				zh: "穿外套"
			}],
			dialogue: [{
				who: "A",
				jp: "何を着る？",
				kana: "なにをきる？",
				romaji: "nani o kiru?",
				zh: "要穿什麼？"
			}, {
				who: "B",
				jp: "セーターを着るよ。",
				kana: "せーたーをきるよ。",
				romaji: "seetaa o kiru yo.",
				zh: "穿毛衣。"
			}]
		},
		{
			id: "v_046",
			art: "arrive",
			emoji: "📍",
			kanji: "着く",
			kana: "つく",
			romaji: "tsuku",
			zh: "到達",
			group: "五段",
			jp_def: "移動が終わって目的地に来ること",
			jp_def_romaji: "idou ga owatte mokutekichi ni kuru koto",
			jp_def_zh: "移動結束，來到目的地",
			pair: "出る（でる）：出發",
			collocation: {
				jp: "駅に着く",
				kana: "えきにつく",
				romaji: "eki ni tsuku",
				zh: "到車站"
			},
			collocations: [{
				jp: "会社に着く",
				kana: "かいしゃにつく",
				romaji: "kaisha ni tsuku",
				zh: "到公司"
			}, {
				jp: "早く着く",
				kana: "はやくつく",
				romaji: "hayaku tsuku",
				zh: "早到"
			}],
			dialogue: [{
				who: "A",
				jp: "何時に着く？",
				kana: "なんじにつく？",
				romaji: "nanji ni tsuku?",
				zh: "幾點到？"
			}, {
				who: "B",
				jp: "九時に着くよ。",
				kana: "くじにつくよ。",
				romaji: "kuji ni tsuku yo.",
				zh: "九點到。"
			}]
		},
		{
			id: "v_047",
			art: "task",
			emoji: "✅",
			kanji: "する",
			kana: "する",
			romaji: "suru",
			zh: "做",
			group: "サ変",
			jp_def: "何かの行動をすること",
			jp_def_romaji: "nanika no koudou o suru koto",
			jp_def_zh: "進行某種行動",
			pair: "なる：變成（する＝做）",
			collocation: {
				jp: "勉強する",
				kana: "べんきょうする",
				romaji: "benkyou suru",
				zh: "讀書"
			},
			collocations: [{
				jp: "運動する",
				kana: "うんどうする",
				romaji: "undou suru",
				zh: "運動"
			}, {
				jp: "買い物する",
				kana: "かいものする",
				romaji: "kaimono suru",
				zh: "購物"
			}],
			dialogue: [{
				who: "A",
				jp: "今晩、何する？",
				kana: "こんばん、なにする？",
				romaji: "konban, nani suru?",
				zh: "今晚做什麼？"
			}, {
				who: "B",
				jp: "勉強するよ。",
				kana: "べんきょうするよ。",
				romaji: "benkyou suru yo.",
				zh: "讀書。"
			}]
		},
		{
			id: "v_048",
			art: "understand",
			emoji: "💡",
			kanji: "分かる",
			kana: "わかる",
			romaji: "wakaru",
			zh: "明白・懂",
			group: "五段",
			jp_def: "物事の意味や理由が頭に入ること",
			jp_def_romaji: "monogoto no imi ya riyuu ga atama ni hairu koto",
			jp_def_zh: "事物的意思或理由進入腦中",
			pair: "知る（しる）：知道",
			collocation: {
				jp: "意味が分かる",
				kana: "いみがわかる",
				romaji: "imi ga wakaru",
				zh: "懂意思"
			},
			collocations: [{
				jp: "日本語が分かる",
				kana: "にほんごがわかる",
				romaji: "nihongo ga wakaru",
				zh: "懂日語"
			}, {
				jp: "よく分かる",
				kana: "よくわかる",
				romaji: "yoku wakaru",
				zh: "很清楚"
			}],
			dialogue: [{
				who: "A",
				jp: "意味、分かる？",
				kana: "いみ、わかる？",
				romaji: "imi, wakaru?",
				zh: "懂意思嗎？"
			}, {
				who: "B",
				jp: "うん、分かった！",
				kana: "うん、わかった！",
				romaji: "un, wakatta!",
				zh: "嗯，懂了！"
			}]
		},
		{
			id: "v_049",
			art: "sing",
			emoji: "🎤",
			kanji: "歌う",
			kana: "うたう",
			romaji: "utau",
			zh: "唱歌",
			group: "五段",
			jp_def: "音楽に合わせて声を出すこと",
			jp_def_romaji: "ongaku ni awasete koe o dasu koto",
			jp_def_zh: "配合音樂發出歌聲",
			pair: "聞く（きく）：聽",
			collocation: {
				jp: "歌を歌う",
				kana: "うたをうたう",
				romaji: "uta o utau",
				zh: "唱歌"
			},
			collocations: [{
				jp: "大きな声で歌う",
				kana: "おおきなこえでうたう",
				romaji: "ookina koe de utau",
				zh: "大聲唱"
			}, {
				jp: "一緒に歌う",
				kana: "いっしょにうたう",
				romaji: "issho ni utau",
				zh: "一起唱"
			}],
			dialogue: [{
				who: "A",
				jp: "一緒に歌おう。",
				kana: "いっしょにうたおう。",
				romaji: "issho ni utaou.",
				zh: "一起唱吧。"
			}, {
				who: "B",
				jp: "うん、好きな歌を歌おう。",
				kana: "うん、すきなうたをうたおう。",
				romaji: "un, suki na uta o utaou.",
				zh: "嗯，唱喜歡的歌。"
			}]
		},
		{
			id: "v_050",
			art: "push",
			emoji: "🔘",
			kanji: "押す",
			kana: "おす",
			romaji: "osu",
			zh: "按・推",
			group: "五段",
			jp_def: "手や指で力を入れて物を動かすこと",
			jp_def_romaji: "te ya yubi de chikara o irete mono o ugokasu koto",
			jp_def_zh: "用手或手指施力移動物體",
			pair: "引く（ひく）：拉",
			collocation: {
				jp: "ボタンを押す",
				kana: "ぼたんをおす",
				romaji: "botan o osu",
				zh: "按按鈕"
			},
			collocations: [{
				jp: "ドアを押す",
				kana: "どあをおす",
				romaji: "doa o osu",
				zh: "推門"
			}, {
				jp: "強く押す",
				kana: "つよくおす",
				romaji: "tsuyoku osu",
				zh: "用力按"
			}],
			dialogue: [{
				who: "A",
				jp: "このボタン、押して？",
				kana: "このぼたん、おして？",
				romaji: "kono botan, oshite?",
				zh: "按一下這個按鈕？"
			}, {
				who: "B",
				jp: "こう？",
				kana: "こう？",
				romaji: "kou?",
				zh: "這樣？"
			}]
		}
	],
	stories: [
		{
			title: "平凡的一天",
			steps: [
				{
					emoji: "🍞",
					sentence_jp: "毎朝、パンを食べました。",
					blank_sentence: "毎朝、パンを＿＿＿。",
					target_kanji: "食べる",
					dict_form: "食べる",
					used_form: "食べました",
					options: [
						"食べる",
						"飲む",
						"見る",
						"行く"
					],
					zh: "每天早上吃了麵包。",
					romaji: "Maiasa, pan o tabemashita."
				},
				{
					emoji: "🏢",
					sentence_jp: "八時に会社へ行きます。",
					blank_sentence: "八時に会社へ＿＿＿。",
					target_kanji: "行く",
					dict_form: "行く",
					used_form: "行きます",
					options: [
						"行く",
						"見る",
						"食べる",
						"飲む"
					],
					zh: "八點去公司。",
					romaji: "Hachiji ni kaisha e ikimasu."
				},
				{
					emoji: "🍵",
					sentence_jp: "仕事のあとで、お茶を飲みました。",
					blank_sentence: "仕事のあとで、お茶を＿＿＿。",
					target_kanji: "飲む",
					dict_form: "飲む",
					used_form: "飲みました",
					options: [
						"飲む",
						"食べる",
						"行く",
						"見る"
					],
					zh: "下班後喝了茶。",
					romaji: "Shigoto no ato de, ocha o nomimashita."
				},
				{
					emoji: "🎬",
					sentence_jp: "夜は家で映画を見ました。",
					blank_sentence: "夜は家で映画を＿＿＿。",
					target_kanji: "見る",
					dict_form: "見る",
					used_form: "見ました",
					options: [
						"見る",
						"行く",
						"飲む",
						"食べる"
					],
					zh: "晚上在家看了電影。",
					romaji: "Yoru wa ie de eiga o mimashita."
				}
			]
		},
		{
			title: "週末的約會",
			steps: [
				{
					emoji: "⏰",
					sentence_jp: "朝七時に起きました。",
					blank_sentence: "朝七時に＿＿＿。",
					target_kanji: "起きる",
					dict_form: "起きる",
					used_form: "起きました",
					options: [
						"起きる",
						"寝る",
						"帰る",
						"出る"
					],
					zh: "早上七點起床。",
					romaji: "Asa shichiji ni okimashita."
				},
				{
					emoji: "🤝",
					sentence_jp: "駅で友達に会いました。",
					blank_sentence: "駅で友達に＿＿＿。",
					target_kanji: "会う",
					dict_form: "会う",
					used_form: "会いました",
					options: [
						"会う",
						"待つ",
						"話す",
						"行く"
					],
					zh: "在車站見了朋友。",
					romaji: "Eki de tomodachi ni aimashita."
				},
				{
					emoji: "🗣️",
					sentence_jp: "たくさん話しました。",
					blank_sentence: "たくさん＿＿＿。",
					target_kanji: "話す",
					dict_form: "話す",
					used_form: "話しました",
					options: [
						"話す",
						"聞く",
						"読む",
						"言う"
					],
					zh: "聊了很多。",
					romaji: "Takusan hanashimashita."
				},
				{
					emoji: "📚",
					sentence_jp: "新しい本を買いました。",
					blank_sentence: "新しい本を＿＿＿。",
					target_kanji: "買う",
					dict_form: "買う",
					used_form: "買いました",
					options: [
						"買う",
						"売る",
						"読む",
						"書く"
					],
					zh: "買了新書。",
					romaji: "Atarashii hon o kaimashita."
				},
				{
					emoji: "🍱",
					sentence_jp: "一緒に昼ご飯を食べました。",
					blank_sentence: "一緒に昼ご飯を＿＿＿。",
					target_kanji: "食べる",
					dict_form: "食べる",
					used_form: "食べました",
					options: [
						"食べる",
						"飲む",
						"作る",
						"見る"
					],
					zh: "一起吃了午餐。",
					romaji: "Issho ni hirugohan o tabemashita."
				},
				{
					emoji: "🏠",
					sentence_jp: "六時に家へ帰りました。",
					blank_sentence: "六時に家へ＿＿＿。",
					target_kanji: "帰る",
					dict_form: "帰る",
					used_form: "帰りました",
					options: [
						"帰る",
						"行く",
						"来る",
						"出る"
					],
					zh: "六點回家了。",
					romaji: "Rokuji ni ie e kaerimashita."
				}
			]
		},
		{
			title: "忙碌的早晨",
			steps: [
				{
					emoji: "☕",
					sentence_jp: "コーヒーを飲みました。",
					blank_sentence: "コーヒーを＿＿＿。",
					target_kanji: "飲む",
					dict_form: "飲む",
					used_form: "飲みました",
					options: [
						"飲む",
						"食べる",
						"作る",
						"買う"
					],
					zh: "喝了咖啡。",
					romaji: "Koohii o nomimashita."
				},
				{
					emoji: "📺",
					sentence_jp: "ニュースを見ました。",
					blank_sentence: "ニュースを＿＿＿。",
					target_kanji: "見る",
					dict_form: "見る",
					used_form: "見ました",
					options: [
						"見る",
						"聞く",
						"読む",
						"話す"
					],
					zh: "看了新聞。",
					romaji: "Nyuusu o mimashita."
				},
				{
					emoji: "🚪",
					sentence_jp: "八時に家を出ました。",
					blank_sentence: "八時に家を＿＿＿。",
					target_kanji: "出る",
					dict_form: "出る",
					used_form: "出ました",
					options: [
						"出る",
						"入る",
						"帰る",
						"行く"
					],
					zh: "八點出了門。",
					romaji: "Hachiji ni ie o demashita."
				},
				{
					emoji: "🚃",
					sentence_jp: "電車に乗りました。",
					blank_sentence: "電車に＿＿＿。",
					target_kanji: "乗る",
					dict_form: "乗る",
					used_form: "乗りました",
					options: [
						"乗る",
						"降りる",
						"待つ",
						"走る"
					],
					zh: "搭了電車。",
					romaji: "Densha ni norimashita."
				},
				{
					emoji: "📍",
					sentence_jp: "九時に会社に着きました。",
					blank_sentence: "九時に会社に＿＿＿。",
					target_kanji: "着く",
					dict_form: "着く",
					used_form: "着きました",
					options: [
						"着く",
						"行く",
						"来る",
						"出る"
					],
					zh: "九點到了公司。",
					romaji: "Kuji ni kaisha ni tsukimashita."
				},
				{
					emoji: "💼",
					sentence_jp: "今日よく働きました。",
					blank_sentence: "今日よく＿＿＿。",
					target_kanji: "働く",
					dict_form: "働く",
					used_form: "働きました",
					options: [
						"働く",
						"休む",
						"遊ぶ",
						"寝る"
					],
					zh: "今天很努力地工作了。",
					romaji: "Kyou yoku hatarakimashita."
				}
			]
		},
		{
			title: "學習日",
			steps: [
				{
					emoji: "📝",
					sentence_jp: "先生に日本語を習いました。",
					blank_sentence: "先生に日本語を＿＿＿。",
					target_kanji: "習う",
					dict_form: "習う",
					used_form: "習いました",
					options: [
						"習う",
						"教える",
						"話す",
						"聞く"
					],
					zh: "跟老師學了日語。",
					romaji: "Sensei ni nihongo o naraimashita."
				},
				{
					emoji: "📖",
					sentence_jp: "漢字の本を読みました。",
					blank_sentence: "漢字の本を＿＿＿。",
					target_kanji: "読む",
					dict_form: "読む",
					used_form: "読みました",
					options: [
						"読む",
						"書く",
						"見る",
						"買う"
					],
					zh: "讀了漢字書。",
					romaji: "Kanji no hon o yomimashita."
				},
				{
					emoji: "✍️",
					sentence_jp: "ノートに漢字を書きました。",
					blank_sentence: "ノートに漢字を＿＿＿。",
					target_kanji: "書く",
					dict_form: "書く",
					used_form: "書きました",
					options: [
						"書く",
						"読む",
						"見る",
						"取る"
					],
					zh: "在筆記本上寫了漢字。",
					romaji: "Nooto ni kanji o kakimashita."
				},
				{
					emoji: "💡",
					sentence_jp: "意味が分かりました。",
					blank_sentence: "意味が＿＿＿。",
					target_kanji: "分かる",
					dict_form: "分かる",
					used_form: "分かりました",
					options: [
						"分かる",
						"知る",
						"思う",
						"言う"
					],
					zh: "明白了意思。",
					romaji: "Imi ga wakarimashita."
				},
				{
					emoji: "👩‍🏫",
					sentence_jp: "友達に教えてあげました。",
					blank_sentence: "友達に＿＿＿あげました。",
					target_kanji: "教える",
					dict_form: "教える",
					used_form: "教えて",
					options: [
						"教える",
						"習う",
						"呼ぶ",
						"待つ"
					],
					zh: "教了朋友。",
					romaji: "Tomodachi ni oshiete agemashita."
				},
				{
					emoji: "🍵",
					sentence_jp: "少し休みました。",
					blank_sentence: "少し＿＿＿。",
					target_kanji: "休む",
					dict_form: "休む",
					used_form: "休みました",
					options: [
						"休む",
						"働く",
						"寝る",
						"遊ぶ"
					],
					zh: "休息了一下。",
					romaji: "Sukoshi yasumimashita."
				}
			]
		}
	],
	assocRaw: [
		"食べる|たべる|食べ物,たべもの,食物;食べ方,たべかた,吃法;食べ過ぎ,たべすぎ,吃太多",
		"飲む|のむ|飲み物,のみもの,飲料;飲み水,のみみず,飲用水;飲み会,のみかい,喝酒聚會",
		"行く|いく|行き方,いきかた,去的方法;行き先,いきさき,目的地;行き止まり,いきどまり,死路",
		"見る|みる|見方,みかた,看法;見送り,みおくり,送行;見つける,みつける,找到",
		"聞く|きく|聞こえる,きこえる,聽得見;聞き取り,ききとり,聽取;聞き手,ききて,聽者",
		"話す|はなす|話し合い,はなしあい,討論;話し方,はなしかた,說話方式;話し声,はなしごえ,說話聲",
		"読む|よむ|読み方,よみかた,讀法;読み物,よみもの,讀物;読み書き,よみかき,讀寫",
		"書く|かく|書き方,かきかた,寫法;書き取り,かきとり,聽寫;書き込み,かきこみ,寫入",
		"買う|かう|買い物,かいもの,購物;買い手,かいて,買方;買い方,かいかた,買法",
		"売る|うる|売り場,うりば,賣場;売り切れ,うりきれ,賣完;売り手,うりて,賣方",
		"来る|くる|出来る,できる,能夠;出来事,できごと,事件;出来上がる,できあがる,完成",
		"帰る|かえる|帰り道,かえりみち,回家的路;帰り際,かえりぎわ,臨走之際;日帰り,ひがえり,當天來回",
		"起きる|おきる|早起き,はやおき,早起;起き上がる,おきあがる,起身;寝起き,ねおき,剛睡醒",
		"寝る|ねる|寝坊,ねぼう,睡過頭;昼寝,ひるね,午睡;寝言,ねごと,夢話",
		"働く|はたらく|働き者,はたらきもの,勤勞的人;働き手,はたらきて,勞動力;働き方,はたらきかた,工作方式",
		"休む|やすむ|休み時間,やすみじかん,休息時間;夏休み,なつやすみ,暑假;昼休み,ひるやすみ,午休",
		"会う|あう|出会い,であい,相遇;巡り会う,めぐりあう,邂逅;立ち会い,たちあい,到場見證",
		"作る|つくる|手作り,てづくり,手工製作;作り方,つくりかた,做法;作り話,つくりばなし,編造的故事",
		"使う|つかう|使い方,つかいかた,用法;使い道,つかいみち,用途;使い捨て,つかいすて,用完即丟",
		"待つ|まつ|待ち合わせ,まちあわせ,約定碰面;待ち時間,まちじかん,等待時間;待ち人,まちびと,等候的人",
		"持つ|もつ|持ち物,もちもの,隨身物品;手持ち,てもち,手頭持有;気持ち,きもち,心情",
		"取る|とる|受け取る,うけとる,收下;取り消す,とりけす,取消;取り出す,とりだす,取出",
		"開ける|あける|開け閉め,あけしめ,開關;開く,ひらく,打開;見開く,みひらく,睜大",
		"閉める|しめる|閉まる,しまる,關上;閉じる,とじる,閉合;開け閉め,あけしめ,開關",
		"入る|はいる|入り口,いりぐち,入口;入れ物,いれもの,容器;手に入る,てにはいる,到手",
		"出る|でる|出口,でぐち,出口;出入り,でいり,出入;日の出,ひので,日出",
		"乗る|のる|乗り物,のりもの,交通工具;乗り場,のりば,乘車處;乗り換え,のりかえ,轉乘",
		"降りる|おりる|乗り降り,のりおり,上下車;降り口,おりぐち,下車口;降り場,おりば,下車處",
		"歩く|あるく|歩き方,あるきかた,走路方式;歩き回る,あるきまわる,走來走去;歩み寄る,あゆみよる,靠近",
		"走る|はしる|走り方,はしりかた,跑法;走り回る,はしりまわる,跑來跑去;走り書き,はしりがき,潦草書寫",
		"遊ぶ|あそぶ|遊び方,あそびかた,玩法;遊び場,あそびば,遊樂場;遊び相手,あそびあいて,玩伴",
		"言う|いう|言い方,いいかた,說法;言い訳,いいわけ,藉口;独り言,ひとりごと,自言自語",
		"思う|おもう|思い出,おもいで,回憶;思いやり,おもいやり,體貼;思い切り,おもいきり,盡情地",
		"知る|しる|知り合い,しりあい,熟人;物知り,ものしり,博學的人;知らせ,しらせ,通知",
		"立つ|たつ|立ち上がる,たちあがる,站起來;立ち止まる,たちどまる,停下腳步;役立つ,やくだつ,有用",
		"座る|すわる|座り方,すわりかた,坐法;座り込む,すわりこむ,坐下不動;座り心地,すわりごこち,坐起來的感覺",
		"住む|すむ|住まい,すまい,住處;住み心地,すみごこち,住起來的感覺;住み込み,すみこみ,住在工作處",
		"泳ぐ|およぐ|泳ぎ方,およぎかた,游法;泳ぎ手,およぎて,游泳者;横泳ぎ,よこおよぎ,側泳",
		"洗う|あらう|手洗い,てあらい,洗手;洗い物,あらいもの,待洗的東西;皿洗い,さらあらい,洗碗",
		"教える|おしえる|教え方,おしえかた,教法;教え子,おしえご,學生;教え込む,おしえこむ,灌輸",
		"習う|ならう|習い事,ならいごと,才藝課;習い始め,ならいはじめ,剛開始學;見習う,みならう,見習",
		"呼ぶ|よぶ|呼び出す,よびだす,叫出來;呼び止める,よびとめる,叫住;呼び名,よびな,稱呼",
		"死ぬ|しぬ|死に物狂い,しにものぐるい,拼命;死に際,しにぎわ,臨終;死に別れ,しにわかれ,死別",
		"切る|きる|切り取る,きりとる,剪下;切り替える,きりかえる,切換;切り花,きりばな,切花",
		"着る|きる|着物,きもの,和服;着替える,きがえる,換衣服;着こなし,きこなし,穿搭",
		"着く|つく|着き次第,つきしだい,一到就;行き着く,いきつく,抵達;落ち着く,おちつく,冷靜下來",
		"する|する|仕方,しかた,方法;仕事,しごと,工作;仕組み,しくみ,結構",
		"分かる|わかる|分け方,わけかた,分法;分かれ道,わかれみち,岔路;分かち合う,わかちあう,分享",
		"歌う|うたう|歌声,うたごえ,歌聲;歌い手,うたいて,歌手;歌い方,うたいかた,唱法",
		"押す|おす|押し入れ,おしいれ,壁櫥;押し付ける,おしつける,強加;押さえる,おさえる,按住"
	]
};

//# sourceMappingURL=data:application/json;base64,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LFdBQVU7S0FBUSxTQUFRO01BQUM7TUFBSztNQUFLO01BQUs7S0FBSTtLQUFFLElBQUc7S0FBUyxRQUFPO0lBQXdCO0dBQUM7RUFBQztDQUMxTDtDQUNBLFVBQVM7RUFDVDtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0NBQ0E7QUFDQSIsIm5hbWVzIjpbXSwic291cmNlcyI6WyJ2ZXJicy5qcyJdLCJ2ZXJzaW9uIjozLCJzb3VyY2VzQ29udGVudCI6WyIvKiDoqJPoroDli5XoqZ7jg7vpn7PmvKLlrZfoqJPnt7Qg4oCUIOWklumDqOmhjOW6qyB2N1xuICAg5q+P5YuV6Kme77yaY29sbG9jYXRpb27vvIjkuLvnn63lj6XvvIzljaHniYfpoa/npLrvvInvvIsgY29sbG9jYXRpb25z77yIMiDmop3mk7TlhYXvvIzohqDlm4rikaHpoa/npLrvvInvvJ0gMyDmop3pq5jpoLvmkK3phY0gKi9cbndpbmRvdy5KVlRfQkFOSz17XG52ZXJzaW9uOjcsXG52ZXJiczpbXG57aWQ6XCJ2XzAwMVwiLGFydDpcImVhdFwiLGVtb2ppOlwi8J+NmlwiLGthbmppOlwi6aOf44G544KLXCIsa2FuYTpcIuOBn+OBueOCi1wiLHJvbWFqaTpcInRhYmVydVwiLHpoOlwi5ZCDXCIsZ3JvdXA6XCLkuIDmrrVcIixqcF9kZWY6XCLjgYrjgYTjgZfjgYTjgoLjga7jgpLlj6PjgavlhaXjgozjgovjgZPjgahcIixqcF9kZWZfcm9tYWppOlwib2lzaGlpIG1vbm8gbyBrdWNoaSBuaSBpcmVydSBrb3RvXCIsanBfZGVmX3poOlwi5oqK5aW95ZCD55qE5p2x6KW/5pS+6YCy5Zi06KOhXCIscGFpcjpcIumjsuOCgO+8iOOBruOCgO+8ie+8muWWnVwiLFxuIGNvbGxvY2F0aW9uOntqcDpcIuOBlOmjr+OCkumjn+OBueOCi1wiLGthbmE6XCLjgZTjga/jgpPjgpLjgZ/jgbnjgotcIixyb21hamk6XCJnb2hhbiBvIHRhYmVydVwiLHpoOlwi5ZCD6aOvXCJ9LFxuIGNvbGxvY2F0aW9uczpbe2pwOlwi5pyd44GU6aOv44KS6aOf44G544KLXCIsa2FuYTpcIuOBguOBleOBlOOBr+OCk+OCkuOBn+OBueOCi1wiLHJvbWFqaTpcImFzYWdvaGFuIG8gdGFiZXJ1XCIsemg6XCLlkIPml6nppJBcIn0se2pwOlwi44Gf44GP44GV44KT6aOf44G544KLXCIsa2FuYTpcIuOBn+OBj+OBleOCk+OBn+OBueOCi1wiLHJvbWFqaTpcInRha3VzYW4gdGFiZXJ1XCIsemg6XCLlkIPlvojlpJpcIn1dLFxuIGRpYWxvZ3VlOlt7d2hvOlwiQVwiLGpwOlwi5pyd44GU6aOv44CB6aOf44G544Gf77yfXCIsa2FuYTpcIuOBguOBleOBlOOBr+OCk+OAgeOBn+OBueOBn++8n1wiLHJvbWFqaTpcImFzYWdvaGFuLCB0YWJldGE/XCIsemg6XCLml6nppJDlkIPkuobll47vvJ9cIn0se3dobzpcIkJcIixqcDpcIuOBhuOCk+OAgeODkeODs+OCkumjn+OBueOBn+OCiOOAglwiLGthbmE6XCLjgYbjgpPjgIHjgbHjgpPjgpLjgZ/jgbnjgZ/jgojjgIJcIixyb21hamk6XCJ1biwgcGFuIG8gdGFiZXRhIHlvLlwiLHpoOlwi5Zev77yM5ZCD5LqG6bq15YyF44CCXCJ9XX0sXG57aWQ6XCJ2XzAwMlwiLGFydDpcImRyaW5rXCIsZW1vamk6XCLwn6WkXCIsa2Fuamk6XCLpo7LjgoBcIixrYW5hOlwi44Gu44KAXCIscm9tYWppOlwibm9tdVwiLHpoOlwi5ZadXCIsZ3JvdXA6XCLkupTmrrVcIixqcF9kZWY6XCLmsLTjgoTjgYrojLbjgarjganjgpLlj6PjgavlhaXjgozjgabjgIHjga7jganjgpLpgJrjgZnjgZPjgahcIixqcF9kZWZfcm9tYWppOlwibWl6dSB5YSBvY2hhIG5hZG8gbyBrdWNoaSBuaSBpcmV0ZSwgbm9kbyBvIHRvb3N1IGtvdG9cIixqcF9kZWZfemg6XCLmiormsLTmiJbojLbnrYnmlL7lhaXlj6PkuK3vvIzorpPlroPpgJrpgY7llonlmqhcIixwYWlyOlwi6aOf44G544KL77yI44Gf44G544KL77yJ77ya5ZCDXCIsXG4gY29sbG9jYXRpb246e2pwOlwi5rC044KS6aOy44KAXCIsa2FuYTpcIuOBv+OBmuOCkuOBruOCgFwiLHJvbWFqaTpcIm1penUgbyBub211XCIsemg6XCLllp3msLRcIn0sXG4gY29sbG9jYXRpb25zOlt7anA6XCLjgYrojLbjgpLpo7LjgoBcIixrYW5hOlwi44GK44Gh44KD44KS44Gu44KAXCIscm9tYWppOlwib2NoYSBvIG5vbXVcIix6aDpcIuWWneiMtlwifSx7anA6XCLolqzjgpLpo7LjgoBcIixrYW5hOlwi44GP44GZ44KK44KS44Gu44KAXCIscm9tYWppOlwia3VzdXJpIG8gbm9tdVwiLHpoOlwi5ZCD6JelXCJ9XSxcbiBkaWFsb2d1ZTpbe3dobzpcIkFcIixqcDpcIuS9leOCkumjsuOCgO+8n1wiLGthbmE6XCLjgarjgavjgpLjga7jgoDvvJ9cIixyb21hamk6XCJuYW5pIG8gbm9tdT9cIix6aDpcIuimgeWWneS7gOm6vO+8n1wifSx7d2hvOlwiQlwiLGpwOlwi44GK6Iy244KS6aOy44G/44Gf44GE44CCXCIsa2FuYTpcIuOBiuOBoeOCg+OCkuOBruOBv+OBn+OBhOOAglwiLHJvbWFqaTpcIm9jaGEgbyBub21pdGFpLlwiLHpoOlwi5oOz5Zad6Iy244CCXCJ9XX0sXG57aWQ6XCJ2XzAwM1wiLGFydDpcImdvXCIsZW1vamk6XCLwn5q2XCIsa2Fuamk6XCLooYzjgY9cIixrYW5hOlwi44GE44GPXCIscm9tYWppOlwiaWt1XCIsemg6XCLljrtcIixncm91cDpcIuS6lOautVwiLGpwX2RlZjpcIuS7iuOBhOOCi+WgtOaJgOOBi+OCieOAgeOBu+OBi+OBruWgtOaJgOOBuOWQkeOBi+OBhuOBk+OBqFwiLGpwX2RlZl9yb21hamk6XCJpbWEgaXJ1IGJhc2hvIGthcmEsIGhva2Egbm8gYmFzaG8gZSBtdWthdSBrb3RvXCIsanBfZGVmX3poOlwi5b6e54++5Zyo5omA5Zyo55qE5Zyw5pa55YmN5b6A5YW25LuW5Zyw5pa5XCIscGFpcjpcIuadpeOCi++8iOOBj+OCi++8ie+8muS+hlwiLFxuIGNvbGxvY2F0aW9uOntqcDpcIuWtpuagoeOBuOihjOOBj1wiLGthbmE6XCLjgYzjgaPjgZPjgYbjgbjjgYTjgY9cIixyb21hamk6XCJnYWtrb3UgZSBpa3VcIix6aDpcIuWOu+WtuOagoVwifSxcbiBjb2xsb2NhdGlvbnM6W3tqcDpcIuS8muekvuOBq+ihjOOBj1wiLGthbmE6XCLjgYvjgYTjgZfjgoPjgavjgYTjgY9cIixyb21hamk6XCJrYWlzaGEgbmkgaWt1XCIsemg6XCLljrvlhazlj7hcIn0se2pwOlwi5peF6KGM44Gr6KGM44GPXCIsa2FuYTpcIuOCiuOCh+OBk+OBhuOBq+OBhOOBj1wiLHJvbWFqaTpcInJ5b2tvdSBuaSBpa3VcIix6aDpcIuWOu+aXheihjFwifV0sXG4gZGlhbG9ndWU6W3t3aG86XCJBXCIsanA6XCLmmI7ml6XjgIHjganjgZPjgbjooYzjgY/vvJ9cIixrYW5hOlwi44GC44GX44Gf44CB44Gp44GT44G444GE44GP77yfXCIscm9tYWppOlwiYXNoaXRhLCBkb2tvIGUgaWt1P1wiLHpoOlwi5piO5aSp6KaB5Y675ZOq6KOh77yfXCJ9LHt3aG86XCJCXCIsanA6XCLlm7Pmm7jppKjjgbjooYzjgY/jgojjgIJcIixrYW5hOlwi44Go44GX44KH44GL44KT44G444GE44GP44KI44CCXCIscm9tYWppOlwidG9zaG9rYW4gZSBpa3UgeW8uXCIsemg6XCLljrvlnJbmm7jppKjllpTjgIJcIn1dfSxcbntpZDpcInZfMDA0XCIsYXJ0Olwic2VlXCIsZW1vamk6XCLwn5GAXCIsa2Fuamk6XCLopovjgotcIixrYW5hOlwi44G/44KLXCIscm9tYWppOlwibWlydVwiLHpoOlwi55yLXCIsZ3JvdXA6XCLkuIDmrrVcIixqcF9kZWY6XCLnm67jgpLkvb/jgaPjgabjgIHjgoLjga7jgoTjgafjgY3jgZTjgajjgpLnn6XjgovjgZPjgahcIixqcF9kZWZfcm9tYWppOlwibWUgbyB0c3VrYXR0ZSwgbW9ubyB5YSBkZWtpZ290byBvIHNoaXJ1IGtvdG9cIixqcF9kZWZfemg6XCLnlKjnnLznnZvkuobop6PkuovnianmiJbnmbznlJ/nmoTkuovmg4VcIixwYWlyOlwi6IGe44GP77yI44GN44GP77yJ77ya6IG9XCIsXG4gY29sbG9jYXRpb246e2pwOlwi5pig55S744KS6KaL44KLXCIsa2FuYTpcIuOBiOOBhOOBjOOCkuOBv+OCi1wiLHJvbWFqaTpcImVpZ2EgbyBtaXJ1XCIsemg6XCLnnIvpm7vlvbFcIn0sXG4gY29sbG9jYXRpb25zOlt7anA6XCLjg4bjg6zjg5PjgpLopovjgotcIixrYW5hOlwi44Gm44KM44Gz44KS44G/44KLXCIscm9tYWppOlwidGVyZWJpIG8gbWlydVwiLHpoOlwi55yL6Zu76KaWXCJ9LHtqcDpcIuOCiOOBj+imi+OCi1wiLGthbmE6XCLjgojjgY/jgb/jgotcIixyb21hamk6XCJ5b2t1IG1pcnVcIix6aDpcIuS7lOe0sOeci1wifV0sXG4gZGlhbG9ndWU6W3t3aG86XCJBXCIsanA6XCLmmKjml6XjgIHkvZXjgpLopovjgZ/vvJ9cIixrYW5hOlwi44GN44Gu44GG44CB44Gq44Gr44KS44G/44Gf77yfXCIscm9tYWppOlwia2lub3UsIG5hbmkgbyBtaXRhP1wiLHpoOlwi5pio5aSp55yL5LqG5LuA6bq877yfXCJ9LHt3aG86XCJCXCIsanA6XCLmlrDjgZfjgYTmmKDnlLvjgpLopovjgZ/jgojjgIJcIixrYW5hOlwi44GC44Gf44KJ44GX44GE44GI44GE44GM44KS44G/44Gf44KI44CCXCIscm9tYWppOlwiYXRhcmFzaGlpIGVpZ2EgbyBtaXRhIHlvLlwiLHpoOlwi55yL5LqG5paw6Zu75b2x5ZaU44CCXCJ9XX0sXG57aWQ6XCJ2XzAwNVwiLGFydDpcImxpc3RlblwiLGVtb2ppOlwi8J+RglwiLGthbmppOlwi6IGe44GPXCIsa2FuYTpcIuOBjeOBj1wiLHJvbWFqaTpcImtpa3VcIix6aDpcIuiBvVwiLGdyb3VwOlwi5LqU5q61XCIsanBfZGVmOlwi6ICz44Gn6Z+z44KE5aOw44KS5oSf44GY44KL44GT44GoXCIsanBfZGVmX3JvbWFqaTpcIm1pbWkgZGUgb3RvIHlhIGtvZSBvIGthbmppcnUga290b1wiLGpwX2RlZl96aDpcIueUqOiAs+acteaEn+WPl+iBsumfs+WSjOS6uuiBslwiLHBhaXI6XCLoqbHjgZnvvIjjga/jgarjgZnvvInvvJroqqpcIixcbiBjb2xsb2NhdGlvbjp7anA6XCLpn7Pmpb3jgpLogZ7jgY9cIixrYW5hOlwi44GK44KT44GM44GP44KS44GN44GPXCIscm9tYWppOlwib25nYWt1IG8ga2lrdVwiLHpoOlwi6IG96Z+z5qiCXCJ9LFxuIGNvbGxvY2F0aW9uczpbe2pwOlwi6Kmx44KS6IGe44GPXCIsa2FuYTpcIuOBr+OBquOBl+OCkuOBjeOBj1wiLHJvbWFqaTpcImhhbmFzaGkgbyBraWt1XCIsemg6XCLogb3kurroqqroqbFcIn0se2pwOlwi5YWI55Sf44Gr6IGe44GPXCIsa2FuYTpcIuOBm+OCk+OBm+OBhOOBq+OBjeOBj1wiLHJvbWFqaTpcInNlbnNlaSBuaSBraWt1XCIsemg6XCLllY/ogIHluKtcIn1dLFxuIGRpYWxvZ3VlOlt7d2hvOlwiQVwiLGpwOlwi5L2V44KS6IGe44GE44Gm44KL77yfXCIsa2FuYTpcIuOBquOBq+OCkuOBjeOBhOOBpuOCi++8n1wiLHJvbWFqaTpcIm5hbmkgbyBraWl0ZXJ1P1wiLHpoOlwi5Zyo6IG95LuA6bq877yfXCJ9LHt3aG86XCJCXCIsanA6XCLlpb3jgY3jgarpn7Pmpb3jgpLogZ7jgYTjgabjgovjgIJcIixrYW5hOlwi44GZ44GN44Gq44GK44KT44GM44GP44KS44GN44GE44Gm44KL44CCXCIscm9tYWppOlwic3VraSBuYSBvbmdha3UgbyBraWl0ZXJ1LlwiLHpoOlwi5Zyo6IG95Zac5q2h55qE6Z+z5qiC44CCXCJ9XX0sXG57aWQ6XCJ2XzAwNlwiLGFydDpcInNwZWFrXCIsZW1vamk6XCLwn5ej77iPXCIsa2Fuamk6XCLoqbHjgZlcIixrYW5hOlwi44Gv44Gq44GZXCIscm9tYWppOlwiaGFuYXN1XCIsemg6XCLoqqroqbFcIixncm91cDpcIuS6lOautVwiLGpwX2RlZjpcIuiogOiRieOCkuWHuuOBl+OBpuS6uuOBq+awl+aMgeOBoeOCkuS8neOBiOOCi+OBk+OBqFwiLGpwX2RlZl9yb21hamk6XCJrb3RvYmEgbyBkYXNoaXRlIGhpdG8gbmkga2ltb2NoaSBvIHRzdXRhZXJ1IGtvdG9cIixqcF9kZWZfemg6XCLoqqrlh7roqbHoqp7vvIzlkJHliKXkurrlgrPpgZTlv4Pmg4VcIixwYWlyOlwi6IGe44GP77yI44GN44GP77yJ77ya6IG9XCIsXG4gY29sbG9jYXRpb246e2pwOlwi5pel5pys6Kqe44Gn6Kmx44GZXCIsa2FuYTpcIuOBq+OBu+OCk+OBlOOBp+OBr+OBquOBmVwiLHJvbWFqaTpcIm5paG9uZ28gZGUgaGFuYXN1XCIsemg6XCLnlKjml6Xoqp7oqqroqbFcIn0sXG4gY29sbG9jYXRpb25zOlt7anA6XCLlj4vpgZTjgajoqbHjgZlcIixrYW5hOlwi44Go44KC44Gg44Gh44Go44Gv44Gq44GZXCIscm9tYWppOlwidG9tb2RhY2hpIHRvIGhhbmFzdVwiLHpoOlwi5ZKM5pyL5Y+L6IGK5aSpXCJ9LHtqcDpcIuOChuOBo+OBj+OCiuipseOBmVwiLGthbmE6XCLjgobjgaPjgY/jgorjga/jgarjgZlcIixyb21hamk6XCJ5dWtrdXJpIGhhbmFzdVwiLHpoOlwi5oWi5oWi6KqqXCJ9XSxcbiBkaWFsb2d1ZTpbe3dobzpcIkFcIixqcDpcIuaXpeacrOiqnuOBp+ipseOBneOBhuOAglwiLGthbmE6XCLjgavjgbvjgpPjgZTjgafjga/jgarjgZ3jgYbjgIJcIixyb21hamk6XCJuaWhvbmdvIGRlIGhhbmFzb3UuXCIsemg6XCLnlKjml6Xoqp7oqqrlkKfjgIJcIn0se3dobzpcIkJcIixqcDpcIuOBhuOCk+OAgeOChuOBo+OBj+OCiuipseOBmeOBreOAglwiLGthbmE6XCLjgYbjgpPjgIHjgobjgaPjgY/jgorjga/jgarjgZnjga3jgIJcIixyb21hamk6XCJ1biwgeXVra3VyaSBoYW5hc3UgbmUuXCIsemg6XCLlpb3vvIzmiJHmnIPmhaLmhaLoqqrjgIJcIn1dfSxcbntpZDpcInZfMDA3XCIsYXJ0OlwicmVhZFwiLGVtb2ppOlwi8J+TllwiLGthbmppOlwi6Kqt44KAXCIsa2FuYTpcIuOCiOOCgFwiLHJvbWFqaTpcInlvbXVcIix6aDpcIuiugFwiLGdyb3VwOlwi5LqU5q61XCIsanBfZGVmOlwi5paH5a2X44KS6KaL44Gm5oSP5ZGz44KS55CG6Kej44GZ44KL44GT44GoXCIsanBfZGVmX3JvbWFqaTpcIm1vamkgbyBtaXRlIGltaSBvIHJpa2FpIHN1cnUga290b1wiLGpwX2RlZl96aDpcIueci+iRl+aWh+Wtl++8jOeQhuino+WFtuaEj+aAnVwiLHBhaXI6XCLmm7jjgY/vvIjjgYvjgY/vvInvvJrlr6tcIixcbiBjb2xsb2NhdGlvbjp7anA6XCLmnKzjgpLoqq3jgoBcIixrYW5hOlwi44G744KT44KS44KI44KAXCIscm9tYWppOlwiaG9uIG8geW9tdVwiLHpoOlwi6K6A5pu4XCJ9LFxuIGNvbGxvY2F0aW9uczpbe2pwOlwi5paw6IGe44KS6Kqt44KAXCIsa2FuYTpcIuOBl+OCk+OBtuOCk+OCkuOCiOOCgFwiLHJvbWFqaTpcInNoaW5idW4gbyB5b211XCIsemg6XCLnnIvloLHntJlcIn0se2pwOlwi5aOw44Gr5Ye644GX44Gm6Kqt44KAXCIsa2FuYTpcIuOBk+OBiOOBq+OBoOOBl+OBpuOCiOOCgFwiLHJvbWFqaTpcImtvZSBuaSBkYXNoaXRlIHlvbXVcIix6aDpcIuacl+iugFwifV0sXG4gZGlhbG9ndWU6W3t3aG86XCJBXCIsanA6XCLmr47mmanjgIHmnKzjgpLoqq3jgoDvvJ9cIixrYW5hOlwi44G+44GE44Gw44KT44CB44G744KT44KS44KI44KA77yfXCIscm9tYWppOlwibWFpYmFuLCBob24gbyB5b211P1wiLHpoOlwi5q+P5pma6YO96K6A5pu45ZeO77yfXCJ9LHt3aG86XCJCXCIsanA6XCLjgYbjgpPjgIHlr53jgovliY3jgavoqq3jgoDjgojjgIJcIixrYW5hOlwi44GG44KT44CB44Gt44KL44G+44GI44Gr44KI44KA44KI44CCXCIscm9tYWppOlwidW4sIG5lcnUgbWFlIG5pIHlvbXUgeW8uXCIsemg6XCLll6/vvIznnaHliY3oroDjgIJcIn1dfSxcbntpZDpcInZfMDA4XCIsYXJ0Olwid3JpdGVcIixlbW9qaTpcIuKcje+4j1wiLGthbmppOlwi5pu444GPXCIsa2FuYTpcIuOBi+OBj1wiLHJvbWFqaTpcImtha3VcIix6aDpcIuWvq1wiLGdyb3VwOlwi5LqU5q61XCIsanBfZGVmOlwi44Oa44Oz44KS5L2/44Gj44Gm57SZ44Gr5paH5a2X44KE57W144KS5q6L44GZ44GT44GoXCIsanBfZGVmX3JvbWFqaTpcInBlbiBvIHRzdWthdHRlIGthbWkgbmkgbW9qaSB5YSBlIG8gbm9rb3N1IGtvdG9cIixqcF9kZWZfemg6XCLnlKjnrYblnKjntJnkuIrnlZnkuIvmloflrZfmiJblnJbnlatcIixwYWlyOlwi6Kqt44KA77yI44KI44KA77yJ77ya6K6AXCIsXG4gY29sbG9jYXRpb246e2pwOlwi5omL57SZ44KS5pu444GPXCIsa2FuYTpcIuOBpuOBjOOBv+OCkuOBi+OBj1wiLHJvbWFqaTpcInRlZ2FtaSBvIGtha3VcIix6aDpcIuWvq+S/oVwifSxcbiBjb2xsb2NhdGlvbnM6W3tqcDpcIuWQjeWJjeOCkuabuOOBj1wiLGthbmE6XCLjgarjgb7jgYjjgpLjgYvjgY9cIixyb21hamk6XCJuYW1hZSBvIGtha3VcIix6aDpcIuWvq+WQjeWtl1wifSx7anA6XCLmvKLlrZfjgpLmm7jjgY9cIixrYW5hOlwi44GL44KT44GY44KS44GL44GPXCIscm9tYWppOlwia2FuamkgbyBrYWt1XCIsemg6XCLlr6vmvKLlrZdcIn1dLFxuIGRpYWxvZ3VlOlt7d2hvOlwiQVwiLGpwOlwi5L2V44KS5pu444GE44Gm44KL77yfXCIsa2FuYTpcIuOBquOBq+OCkuOBi+OBhOOBpuOCi++8n1wiLHJvbWFqaTpcIm5hbmkgbyBrYWl0ZXJ1P1wiLHpoOlwi5Zyo5a+r5LuA6bq877yfXCJ9LHt3aG86XCJCXCIsanA6XCLlj4vpgZTjgavmiYvntJnjgpLmm7jjgYTjgabjgovjgIJcIixrYW5hOlwi44Go44KC44Gg44Gh44Gr44Gm44GM44G/44KS44GL44GE44Gm44KL44CCXCIscm9tYWppOlwidG9tb2RhY2hpIG5pIHRlZ2FtaSBvIGthaXRlcnUuXCIsemg6XCLlnKjntabmnIvlj4vlr6vkv6HjgIJcIn1dfSxcbntpZDpcInZfMDA5XCIsYXJ0OlwiYnV5XCIsZW1vamk6XCLwn5uSXCIsa2Fuamk6XCLosrfjgYZcIixrYW5hOlwi44GL44GGXCIscm9tYWppOlwia2F1XCIsemg6XCLosrdcIixncm91cDpcIuS6lOautVwiLGpwX2RlZjpcIuOBiumHkeOCkuaJleOBo+OBpueJqeOCkuiHquWIhuOBruOCguOBruOBq+OBmeOCi+OBk+OBqFwiLGpwX2RlZl9yb21hamk6XCJva2FuZSBvIGhhcmF0dGUgbW9ubyBvIGppYnVuIG5vIG1vbm8gbmkgc3VydSBrb3RvXCIsanBfZGVmX3poOlwi5LuY6Yyi77yM6K6T5p2x6KW/5oiQ54K66Ieq5bex55qEXCIscGFpcjpcIuWjsuOCi++8iOOBhuOCi++8ie+8muizo1wiLFxuIGNvbGxvY2F0aW9uOntqcDpcIuacrOOCkuiyt+OBhlwiLGthbmE6XCLjgbvjgpPjgpLjgYvjgYZcIixyb21hamk6XCJob24gbyBrYXVcIix6aDpcIuiyt+abuFwifSxcbiBjb2xsb2NhdGlvbnM6W3tqcDpcIuOBiuWcn+eUo+OCkuiyt+OBhlwiLGthbmE6XCLjgYrjgb/jgoTjgZLjgpLjgYvjgYZcIixyb21hamk6XCJvbWl5YWdlIG8ga2F1XCIsemg6XCLosrfkvLTmiYvnpq5cIn0se2pwOlwi5a6J44GP6LK344GGXCIsa2FuYTpcIuOChOOBmeOBj+OBi+OBhlwiLHJvbWFqaTpcInlhc3VrdSBrYXVcIix6aDpcIuS+v+WunOiyt1wifV0sXG4gZGlhbG9ndWU6W3t3aG86XCJBXCIsanA6XCLkvZXjgpLosrfjgYbjga7vvJ9cIixrYW5hOlwi44Gq44Gr44KS44GL44GG44Gu77yfXCIscm9tYWppOlwibmFuaSBvIGthdSBubz9cIix6aDpcIuimgeiyt+S7gOm6vO+8n1wifSx7d2hvOlwiQlwiLGpwOlwi5paw44GX44GE6Z2044KS6LK344GG44CCXCIsa2FuYTpcIuOBguOBn+OCieOBl+OBhOOBj+OBpOOCkuOBi+OBhuOAglwiLHJvbWFqaTpcImF0YXJhc2hpaSBrdXRzdSBvIGthdS5cIix6aDpcIuiyt+aWsOmei+OAglwifV19LFxue2lkOlwidl8wMTBcIixhcnQ6XCJzZWxsXCIsZW1vamk6XCLwn5KwXCIsa2Fuamk6XCLlo7LjgotcIixrYW5hOlwi44GG44KLXCIscm9tYWppOlwidXJ1XCIsemg6XCLos6NcIixncm91cDpcIuS6lOautVwiLGpwX2RlZjpcIuOBiumHkeOCkuOCguOCieOBo+OBpueJqeOCkuS6uuOBq+a4oeOBmeOBk+OBqFwiLGpwX2RlZl9yb21hamk6XCJva2FuZSBvIG1vcmF0dGUgbW9ubyBvIGhpdG8gbmkgd2F0YXN1IGtvdG9cIixqcF9kZWZfemg6XCLmlLbkuobpjKLvvIzmiormnbHopb/kuqTntabliKXkurpcIixwYWlyOlwi6LK344GG77yI44GL44GG77yJ77ya6LK3XCIsXG4gY29sbG9jYXRpb246e2pwOlwi6LuK44KS5aOy44KLXCIsa2FuYTpcIuOBj+OCi+OBvuOCkuOBhuOCi1wiLHJvbWFqaTpcImt1cnVtYSBvIHVydVwiLHpoOlwi6LOj6LuKXCJ9LFxuIGNvbGxvY2F0aW9uczpbe2pwOlwi5a6244KS5aOy44KLXCIsa2FuYTpcIuOBhOOBiOOCkuOBhuOCi1wiLHJvbWFqaTpcImllIG8gdXJ1XCIsemg6XCLos6PmiL/lrZBcIn0se2pwOlwi5bqX44Gn5aOy44KLXCIsa2FuYTpcIuOBv+OBm+OBp+OBhuOCi1wiLHJvbWFqaTpcIm1pc2UgZGUgdXJ1XCIsemg6XCLlnKjlupfoo6Hos6NcIn1dLFxuIGRpYWxvZ3VlOlt7d2hvOlwiQVwiLGpwOlwi5Y+k44GE6LuK44KS5aOy44KK44Gf44GE44CCXCIsa2FuYTpcIuOBteOCi+OBhOOBj+OCi+OBvuOCkuOBhuOCiuOBn+OBhOOAglwiLHJvbWFqaTpcImZ1cnVpIGt1cnVtYSBvIHVyaXRhaS5cIix6aDpcIuaDs+izo+aOieiIiui7iuOAglwifSx7d2hvOlwiQlwiLGpwOlwi44GE44GP44KJ44Gn5aOy44KL77yfXCIsa2FuYTpcIuOBhOOBj+OCieOBp+OBhuOCi++8n1wiLHJvbWFqaTpcImlrdXJhIGRlIHVydT9cIix6aDpcIuimgeizo+WkmuWwke+8n1wifV19LFxue2lkOlwidl8wMTFcIixhcnQ6XCJjb21lXCIsZW1vamk6XCLwn5GLXCIsa2Fuamk6XCLmnaXjgotcIixrYW5hOlwi44GP44KLXCIscm9tYWppOlwia3VydVwiLHpoOlwi5L6GXCIsZ3JvdXA6XCLjgqvlpIlcIixqcF9kZWY6XCLliKXjga7loLTmiYDjgYvjgonoh6rliIbjgYzjgYTjgovloLTmiYDjgbjov5HjgaXjgY/jgZPjgahcIixqcF9kZWZfcm9tYWppOlwiYmV0c3Ugbm8gYmFzaG8ga2FyYSBqaWJ1biBnYSBpcnUgYmFzaG8gZSBjaGlrYXp1a3Uga290b1wiLGpwX2RlZl96aDpcIuW+nuWIpeeahOWcsOaWuemdoOi/keiHquW3seaJgOWcqOeahOWcsOaWuVwiLHBhaXI6XCLooYzjgY/vvIjjgYTjgY/vvInvvJrljrtcIixcbiBjb2xsb2NhdGlvbjp7anA6XCLlrrbjgavmnaXjgotcIixrYW5hOlwi44GE44GI44Gr44GP44KLXCIscm9tYWppOlwiaWUgbmkga3VydVwiLHpoOlwi5L6G5a626KOhXCJ9LFxuIGNvbGxvY2F0aW9uczpbe2pwOlwi5pel5pys44Gr5p2l44KLXCIsa2FuYTpcIuOBq+OBu+OCk+OBq+OBj+OCi1wiLHJvbWFqaTpcIm5paG9uIG5pIGt1cnVcIix6aDpcIuS+huaXpeacrFwifSx7anA6XCLml6njgY/mnaXjgotcIixrYW5hOlwi44Gv44KE44GP44GP44KLXCIscm9tYWppOlwiaGF5YWt1IGt1cnVcIix6aDpcIuaXqem7nuS+hlwifV0sXG4gZGlhbG9ndWU6W3t3aG86XCJBXCIsanA6XCLmmI7ml6XjgIHlrrbjgavmnaXjgovvvJ9cIixrYW5hOlwi44GC44GX44Gf44CB44GE44GI44Gr44GP44KL77yfXCIscm9tYWppOlwiYXNoaXRhLCBpZSBuaSBrdXJ1P1wiLHpoOlwi5piO5aSp5L6G5oiR5a625ZeO77yfXCJ9LHt3aG86XCJCXCIsanA6XCLjgYbjgpPjgIHkuIPmmYLjgavmnaXjgovjgojjgIJcIixrYW5hOlwi44GG44KT44CB44GX44Gh44GY44Gr44GP44KL44KI44CCXCIscm9tYWppOlwidW4sIHNoaWNoaWppIG5pIGt1cnUgeW8uXCIsemg6XCLll6/vvIzkuIPpu57kvobjgIJcIn1dfSxcbntpZDpcInZfMDEyXCIsYXJ0OlwiaG9tZVwiLGVtb2ppOlwi8J+PoFwiLGthbmppOlwi5biw44KLXCIsa2FuYTpcIuOBi+OBiOOCi1wiLHJvbWFqaTpcImthZXJ1XCIsemg6XCLlm57lrrZcIixncm91cDpcIuS6lOautVwiLGpwX2RlZjpcIuiHquWIhuOBruWutuOChOWFg+OBruWgtOaJgOOBuOaIu+OCi+OBk+OBqFwiLGpwX2RlZl9yb21hamk6XCJqaWJ1biBubyBpZSB5YSBtb3RvIG5vIGJhc2hvIGUgbW9kb3J1IGtvdG9cIixqcF9kZWZfemg6XCLlm57liLDoh6rlt7HnmoTlrrbmiJbljp/mnKznmoTlnLDmlrlcIixwYWlyOlwi5Ye644KL77yI44Gn44KL77yJ77ya5Ye66ZaAXCIsXG4gY29sbG9jYXRpb246e2pwOlwi5a6244G45biw44KLXCIsa2FuYTpcIuOBhOOBiOOBuOOBi+OBiOOCi1wiLHJvbWFqaTpcImllIGUga2FlcnVcIix6aDpcIuWbnuWutlwifSxcbiBjb2xsb2NhdGlvbnM6W3tqcDpcIuWbveOBuOW4sOOCi1wiLGthbmE6XCLjgY/jgavjgbjjgYvjgYjjgotcIixyb21hamk6XCJrdW5pIGUga2FlcnVcIix6aDpcIuWbnuWci1wifSx7anA6XCLml6njgY/luLDjgotcIixrYW5hOlwi44Gv44KE44GP44GL44GI44KLXCIscm9tYWppOlwiaGF5YWt1IGthZXJ1XCIsemg6XCLml6npu57lm57ljrtcIn1dLFxuIGRpYWxvZ3VlOlt7d2hvOlwiQVwiLGpwOlwi44KC44GG5biw44KL44Gu77yfXCIsa2FuYTpcIuOCguOBhuOBi+OBiOOCi+OBru+8n1wiLHJvbWFqaTpcIm1vdSBrYWVydSBubz9cIix6aDpcIuimgeWbnuWOu+S6hu+8n1wifSx7d2hvOlwiQlwiLGpwOlwi44GG44KT44CB5piO5pel44KC5pep44GE44GL44KJ44CCXCIsa2FuYTpcIuOBhuOCk+OAgeOBguOBl+OBn+OCguOBr+OChOOBhOOBi+OCieOAglwiLHJvbWFqaTpcInVuLCBhc2hpdGEgbW8gaGF5YWkga2FyYS5cIix6aDpcIuWXr++8jOaYjuWkqeS5n+aXqei1t+OAglwifV19LFxue2lkOlwidl8wMTNcIixhcnQ6XCJ3YWtlXCIsZW1vamk6XCLij7BcIixrYW5qaTpcIui1t+OBjeOCi1wiLGthbmE6XCLjgYrjgY3jgotcIixyb21hamk6XCJva2lydVwiLHpoOlwi6LW35bqKXCIsZ3JvdXA6XCLkuIDmrrVcIixqcF9kZWY6XCLmnJ3jgavjgarjgaPjgabnnKDjgorjgYvjgonnm67jgpLopprjgb7jgZnjgZPjgahcIixqcF9kZWZfcm9tYWppOlwiYXNhIG5pIG5hdHRlIG5lbXVyaSBrYXJhIG1lIG8gc2FtYXN1IGtvdG9cIixqcF9kZWZfemg6XCLliLDkuobml6nkuIrvvIzlvp7nnaHlpKLkuK3phpLkvoZcIixwYWlyOlwi5a+d44KL77yI44Gt44KL77yJ77ya552hXCIsXG4gY29sbG9jYXRpb246e2pwOlwi5pep44GP6LW344GN44KLXCIsa2FuYTpcIuOBr+OChOOBj+OBiuOBjeOCi1wiLHJvbWFqaTpcImhheWFrdSBva2lydVwiLHpoOlwi5pep6LW3XCJ9LFxuIGNvbGxvY2F0aW9uczpbe2pwOlwi5YWt5pmC44Gr6LW344GN44KLXCIsa2FuYTpcIuOCjeOBj+OBmOOBq+OBiuOBjeOCi1wiLHJvbWFqaTpcInJva3VqaSBuaSBva2lydVwiLHpoOlwi5YWt6bue6LW35bqKXCJ9LHtqcDpcIuaApeOBq+i1t+OBjeOCi1wiLGthbmE6XCLjgY3jgoXjgYbjgavjgYrjgY3jgotcIixyb21hamk6XCJreXV1IG5pIG9raXJ1XCIsemg6XCLnqoHnhLbotbfouqtcIn1dLFxuIGRpYWxvZ3VlOlt7d2hvOlwiQVwiLGpwOlwi5L2V5pmC44Gr6LW344GN44Gf77yfXCIsa2FuYTpcIuOBquOCk+OBmOOBq+OBiuOBjeOBn++8n1wiLHJvbWFqaTpcIm5hbmppIG5pIG9raXRhP1wiLHpoOlwi5bm+6bue6LW35bqK77yfXCJ9LHt3aG86XCJCXCIsanA6XCLlha3mmYLjgavotbfjgY3jgZ/jgojjgIJcIixrYW5hOlwi44KN44GP44GY44Gr44GK44GN44Gf44KI44CCXCIscm9tYWppOlwicm9rdWppIG5pIG9raXRhIHlvLlwiLHpoOlwi5YWt6bue6LW355qE44CCXCJ9XX0sXG57aWQ6XCJ2XzAxNFwiLGFydDpcInNsZWVwXCIsZW1vamk6XCLwn5i0XCIsa2Fuamk6XCLlr53jgotcIixrYW5hOlwi44Gt44KLXCIscm9tYWppOlwibmVydVwiLHpoOlwi552h6Ka6XCIsZ3JvdXA6XCLkuIDmrrVcIixqcF9kZWY6XCLlpJzjgavjgarjgaPjgabnm67jgpLplonjgZjjgabkvZPjgpLkvJHjgoHjgovjgZPjgahcIixqcF9kZWZfcm9tYWppOlwieW9ydSBuaSBuYXR0ZSBtZSBvIHRvaml0ZSBrYXJhZGEgbyB5YXN1bWVydSBrb3RvXCIsanBfZGVmX3poOlwi5Yiw5LqG5pma5LiK77yM6ZaJ5LiK55y8552b6K6T6Lqr6auU5LyR5oGvXCIscGFpcjpcIui1t+OBjeOCi++8iOOBiuOBjeOCi++8ie+8mui1t+W6ilwiLFxuIGNvbGxvY2F0aW9uOntqcDpcIuaXqeOBj+WvneOCi1wiLGthbmE6XCLjga/jgoTjgY/jga3jgotcIixyb21hamk6XCJoYXlha3UgbmVydVwiLHpoOlwi5pep552hXCJ9LFxuIGNvbGxvY2F0aW9uczpbe2pwOlwi44KI44GP5a+d44KLXCIsa2FuYTpcIuOCiOOBj+OBreOCi1wiLHJvbWFqaTpcInlva3UgbmVydVwiLHpoOlwi552h5b6X5aW9XCJ9LHtqcDpcIuW4g+Wbo+OBp+WvneOCi1wiLGthbmE6XCLjgbXjgajjgpPjgafjga3jgotcIixyb21hamk6XCJmdXRvbiBkZSBuZXJ1XCIsemg6XCLnnaHlnKjooqvnqqnoo6FcIn1dLFxuIGRpYWxvZ3VlOlt7d2hvOlwiQVwiLGpwOlwi44KC44GG5a+d44KL77yfXCIsa2FuYTpcIuOCguOBhuOBreOCi++8n1wiLHJvbWFqaTpcIm1vdSBuZXJ1P1wiLHpoOlwi6KaB552h5LqG77yfXCJ9LHt3aG86XCJCXCIsanA6XCLjgYbjgpPjgIHjgYrjgoTjgZnjgb/jgIJcIixrYW5hOlwi44GG44KT44CB44GK44KE44GZ44G/44CCXCIscm9tYWppOlwidW4sIG95YXN1bWkuXCIsemg6XCLll6/vvIzmmZrlronjgIJcIn1dfSxcbntpZDpcInZfMDE1XCIsYXJ0Olwid29ya1wiLGVtb2ppOlwi8J+SvFwiLGthbmppOlwi5YON44GPXCIsa2FuYTpcIuOBr+OBn+OCieOBj1wiLHJvbWFqaTpcImhhdGFyYWt1XCIsemg6XCLlt6XkvZxcIixncm91cDpcIuS6lOautVwiLGpwX2RlZjpcIuS8muekvuOChOOBiuW6l+OBp+S7leS6i+OCkuOBl+OBpuOBiumHkeOCkuW+l+OCi+OBk+OBqFwiLGpwX2RlZl9yb21hamk6XCJrYWlzaGEgeWEgb21pc2UgZGUgc2hpZ290byBvIHNoaXRlIG9rYW5lIG8gZXJ1IGtvdG9cIixqcF9kZWZfemg6XCLlnKjlhazlj7jmiJblupfoo6Hlt6XkvZzvvIzos7rlj5bph5HpjKJcIixwYWlyOlwi5LyR44KA77yI44KE44GZ44KA77yJ77ya5LyR5oGvXCIsXG4gY29sbG9jYXRpb246e2pwOlwi5Lya56S+44Gn5YON44GPXCIsa2FuYTpcIuOBi+OBhOOBl+OCg+OBp+OBr+OBn+OCieOBj1wiLHJvbWFqaTpcImthaXNoYSBkZSBoYXRhcmFrdVwiLHpoOlwi5Zyo5YWs5Y+45bel5L2cXCJ9LFxuIGNvbGxvY2F0aW9uczpbe2pwOlwi5LiA55Sf5oe45ZG95YON44GPXCIsa2FuYTpcIuOBhOOBo+OBl+OCh+OBhuOBkeOCk+OCgeOBhOOBr+OBn+OCieOBj1wiLHJvbWFqaTpcImlzc2hvdWtlbm1laSBoYXRhcmFrdVwiLHpoOlwi5Yqq5Yqb5bel5L2cXCJ9LHtqcDpcIumKgOihjOOBp+WDjeOBj1wiLGthbmE6XCLjgY7jgpPjgZPjgYbjgafjga/jgZ/jgonjgY9cIixyb21hamk6XCJnaW5rb3UgZGUgaGF0YXJha3VcIix6aDpcIuWcqOmKgOihjOW3peS9nFwifV0sXG4gZGlhbG9ndWU6W3t3aG86XCJBXCIsanA6XCLjganjgZPjgaflg43jgYTjgabjgovvvJ9cIixrYW5hOlwi44Gp44GT44Gn44Gv44Gf44KJ44GE44Gm44KL77yfXCIscm9tYWppOlwiZG9rbyBkZSBoYXRhcmFpdGVydT9cIix6aDpcIuWcqOWTquW3peS9nO+8n1wifSx7d2hvOlwiQlwiLGpwOlwi5Lya56S+44Gn5YON44GE44Gm44KL44KI44CCXCIsa2FuYTpcIuOBi+OBhOOBl+OCg+OBp+OBr+OBn+OCieOBhOOBpuOCi+OCiOOAglwiLHJvbWFqaTpcImthaXNoYSBkZSBoYXRhcmFpdGVydSB5by5cIix6aDpcIuWcqOWFrOWPuOW3peS9nOOAglwifV19LFxue2lkOlwidl8wMTZcIixhcnQ6XCJyZXN0XCIsZW1vamk6XCLwn421XCIsa2Fuamk6XCLkvJHjgoBcIixrYW5hOlwi44KE44GZ44KAXCIscm9tYWppOlwieWFzdW11XCIsemg6XCLkvJHmga9cIixncm91cDpcIuS6lOautVwiLGpwX2RlZjpcIuS7leS6i+OChOWLieW8t+OCkuatouOCgeOBpuS9k+OChOW/g+OCkualveOBq+OBmeOCi+OBk+OBqFwiLGpwX2RlZl9yb21hamk6XCJzaGlnb3RvIHlhIGJlbmt5b3UgbyB5YW1ldGUga2FyYWRhIHlhIGtva29ybyBvIHJha3Ugbmkgc3VydSBrb3RvXCIsanBfZGVmX3poOlwi5YGc5LiL5bel5L2c5oiW5a2457+S77yM6K6T6Lqr5b+D5pS+6ayGXCIscGFpcjpcIuWDjeOBj++8iOOBr+OBn+OCieOBj++8ie+8muW3peS9nFwiLFxuIGNvbGxvY2F0aW9uOntqcDpcIuWwkeOBl+S8keOCgFwiLGthbmE6XCLjgZnjgZPjgZfjgoTjgZnjgoBcIixyb21hamk6XCJzdWtvc2hpIHlhc3VtdVwiLHpoOlwi5LyR5oGv5LiA5LiLXCJ9LFxuIGNvbGxvY2F0aW9uczpbe2pwOlwi5Lya56S+44KS5LyR44KAXCIsa2FuYTpcIuOBi+OBhOOBl+OCg+OCkuOChOOBmeOCgFwiLHJvbWFqaTpcImthaXNoYSBvIHlhc3VtdVwiLHpoOlwi6KuL5YGH5LiN5LiK54+tXCJ9LHtqcDpcIuS9k+OCkuS8keOCgFwiLGthbmE6XCLjgYvjgonjgaDjgpLjgoTjgZnjgoBcIixyb21hamk6XCJrYXJhZGEgbyB5YXN1bXVcIix6aDpcIuiuk+i6q+mrlOS8keaBr1wifV0sXG4gZGlhbG9ndWU6W3t3aG86XCJBXCIsanA6XCLlsJHjgZfkvJHjgb7jgarjgYTvvJ9cIixrYW5hOlwi44GZ44GT44GX44KE44GZ44G+44Gq44GE77yfXCIscm9tYWppOlwic3Vrb3NoaSB5YXN1bWFuYWk/XCIsemg6XCLkvJHmga/kuIDkuIvvvJ9cIn0se3dobzpcIkJcIixqcDpcIuOBhuOCk+OAgeOBiuiMtuOCkumjsuOCguOBhuOAglwiLGthbmE6XCLjgYbjgpPjgIHjgYrjgaHjgoPjgpLjga7jgoLjgYbjgIJcIixyb21hamk6XCJ1biwgb2NoYSBvIG5vbW91LlwiLHpoOlwi5aW977yM5Zad6Iy25ZCn44CCXCJ9XX0sXG57aWQ6XCJ2XzAxN1wiLGFydDpcIm1lZXRcIixlbW9qaTpcIvCfpJ1cIixrYW5qaTpcIuS8muOBhlwiLGthbmE6XCLjgYLjgYZcIixyb21hamk6XCJhdVwiLHpoOlwi6KaL6Z2iXCIsZ3JvdXA6XCLkupTmrrVcIixqcF9kZWY6XCLntITmnZ/jgZfjgabkurrjgajnm7TmjqXpoZTjgpLlkIjjgo/jgZvjgovjgZPjgahcIixqcF9kZWZfcm9tYWppOlwieWFrdXNva3Ugc2hpdGUgaGl0byB0byBjaG9rdXNldHN1IGthbyBvIGF3YXNlcnUga290b1wiLGpwX2RlZl96aDpcIue0hOWlveW+jO+8jOiIh+S6uueVtumdoueisOmdolwiLHBhaXI6XCLliKXjgozjgovvvIjjgo/jgYvjgozjgovvvInvvJrliIbplotcIixcbiBjb2xsb2NhdGlvbjp7anA6XCLlj4vpgZTjgavkvJrjgYZcIixrYW5hOlwi44Go44KC44Gg44Gh44Gr44GC44GGXCIscm9tYWppOlwidG9tb2RhY2hpIG5pIGF1XCIsemg6XCLopovmnIvlj4tcIn0sXG4gY29sbG9jYXRpb25zOlt7anA6XCLpp4XjgafkvJrjgYZcIixrYW5hOlwi44GI44GN44Gn44GC44GGXCIscm9tYWppOlwiZWtpIGRlIGF1XCIsemg6XCLntITlnKjou4rnq5nopovpnaJcIn0se2pwOlwi44G+44Gf5Lya44GGXCIsa2FuYTpcIuOBvuOBn+OBguOBhlwiLHJvbWFqaTpcIm1hdGEgYXVcIix6aDpcIuWGjeimi+mdolwifV0sXG4gZGlhbG9ndWU6W3t3aG86XCJBXCIsanA6XCLmmI7ml6XjgIHlj4vpgZTjgavkvJrjgYbvvJ9cIixrYW5hOlwi44GC44GX44Gf44CB44Go44KC44Gg44Gh44Gr44GC44GG77yfXCIscm9tYWppOlwiYXNoaXRhLCB0b21vZGFjaGkgbmkgYXU/XCIsemg6XCLmmI7lpKnopovmnIvlj4vvvJ9cIn0se3dobzpcIkJcIixqcDpcIuOBhuOCk+OAgemnheOBp+S8muOBhuOCiOOAglwiLGthbmE6XCLjgYbjgpPjgIHjgYjjgY3jgafjgYLjgYbjgojjgIJcIixyb21hamk6XCJ1biwgZWtpIGRlIGF1IHlvLlwiLHpoOlwi5Zev77yM57SE5Zyo6LuK56uZ44CCXCJ9XX0sXG57aWQ6XCJ2XzAxOFwiLGFydDpcIm1ha2VcIixlbW9qaTpcIvCfjbNcIixrYW5qaTpcIuS9nOOCi1wiLGthbmE6XCLjgaTjgY/jgotcIixyb21hamk6XCJ0c3VrdXJ1XCIsemg6XCLoo73kvZxcIixncm91cDpcIuS6lOautVwiLGpwX2RlZjpcIuadkOaWmeOCkuS9v+OBo+OBpuaWsOOBl+OBhOeJqeOChOaWmeeQhuOCkueUn+OBv+WHuuOBmeOBk+OBqFwiLGpwX2RlZl9yb21hamk6XCJ6YWlyeW91IG8gdHN1a2F0dGUgYXRhcmFzaGlpIG1vbm8geWEgcnlvdXJpIG8gdW1pZGFzdSBrb3RvXCIsanBfZGVmX3poOlwi55So5p2Q5paZ5YGa5Ye65paw55qE5p2x6KW/5oiW5paZ55CGXCIscGFpcjpcIuS9v+OBhu+8iOOBpOOBi+OBhu+8ie+8muS9v+eUqFwiLFxuIGNvbGxvY2F0aW9uOntqcDpcIuaWmeeQhuOCkuS9nOOCi1wiLGthbmE6XCLjgorjgofjgYbjgorjgpLjgaTjgY/jgotcIixyb21hamk6XCJyeW91cmkgbyB0c3VrdXJ1XCIsemg6XCLlgZroj5xcIn0sXG4gY29sbG9jYXRpb25zOlt7anA6XCLmnJ3jgZTpo6/jgpLkvZzjgotcIixrYW5hOlwi44GC44GV44GU44Gv44KT44KS44Gk44GP44KLXCIscm9tYWppOlwiYXNhZ29oYW4gbyB0c3VrdXJ1XCIsemg6XCLlgZrml6nppJBcIn0se2pwOlwi6Ieq5YiG44Gn5L2c44KLXCIsa2FuYTpcIuOBmOOBtuOCk+OBp+OBpOOBj+OCi1wiLHJvbWFqaTpcImppYnVuIGRlIHRzdWt1cnVcIix6aDpcIuiHquW3seWBmlwifV0sXG4gZGlhbG9ndWU6W3t3aG86XCJBXCIsanA6XCLmmanjgZTpo6/jgIHkvZXjgpLkvZzjgovvvJ9cIixrYW5hOlwi44Gw44KT44GU44Gv44KT44CB44Gq44Gr44KS44Gk44GP44KL77yfXCIscm9tYWppOlwiYmFuZ29oYW4sIG5hbmkgbyB0c3VrdXJ1P1wiLHpoOlwi5pma6aSQ5YGa5LuA6bq877yfXCJ9LHt3aG86XCJCXCIsanA6XCLjgqvjg6zjg7zjgpLkvZzjgovjgojjgIJcIixrYW5hOlwi44GL44KM44O844KS44Gk44GP44KL44KI44CCXCIscm9tYWppOlwia2FyZWUgbyB0c3VrdXJ1IHlvLlwiLHpoOlwi5YGa5ZKW5ZOp44CCXCJ9XX0sXG57aWQ6XCJ2XzAxOVwiLGFydDpcInVzZVwiLGVtb2ppOlwi8J+lolwiLGthbmppOlwi5L2/44GGXCIsa2FuYTpcIuOBpOOBi+OBhlwiLHJvbWFqaTpcInRzdWthdVwiLHpoOlwi5L2/55SoXCIsZ3JvdXA6XCLkupTmrrVcIixqcF9kZWY6XCLpgZPlhbfjgoTjgYrph5HjgpLlvbnnq4vjgabjgabkvZXjgYvjgpLjgZnjgovjgZPjgahcIixqcF9kZWZfcm9tYWppOlwiZG91Z3UgeWEgb2thbmUgbyB5YWt1ZGF0ZXRlIG5hbmlrYSBvIHN1cnUga290b1wiLGpwX2RlZl96aDpcIumBi+eUqOW3peWFt+aIlumHkemMouS+huWBmuafkOS7tuS6i1wiLHBhaXI6XCLkvZzjgovvvIjjgaTjgY/jgovvvInvvJroo73kvZxcIixcbiBjb2xsb2NhdGlvbjp7anA6XCLnrrjjgpLkvb/jgYZcIixrYW5hOlwi44Gv44GX44KS44Gk44GL44GGXCIscm9tYWppOlwiaGFzaGkgbyB0c3VrYXVcIix6aDpcIueUqOett+WtkFwifSxcbiBjb2xsb2NhdGlvbnM6W3tqcDpcIui+nuabuOOCkuS9v+OBhlwiLGthbmE6XCLjgZjjgZfjgofjgpLjgaTjgYvjgYZcIixyb21hamk6XCJqaXNobyBvIHRzdWthdVwiLHpoOlwi55So5a2X5YW4XCJ9LHtqcDpcIuavjuaXpeS9v+OBhlwiLGthbmE6XCLjgb7jgYTjgavjgaHjgaTjgYvjgYZcIixyb21hamk6XCJtYWluaWNoaSB0c3VrYXVcIix6aDpcIuavj+WkqeS9v+eUqFwifV0sXG4gZGlhbG9ndWU6W3t3aG86XCJBXCIsanA6XCLjgZPjga7nrrjjgIHkvb/jgYbvvJ9cIixrYW5hOlwi44GT44Gu44Gv44GX44CB44Gk44GL44GG77yfXCIscm9tYWppOlwia29ubyBoYXNoaSwgdHN1a2F1P1wiLHpoOlwi55So6YCZ6ZuZ56235a2Q77yfXCJ9LHt3aG86XCJCXCIsanA6XCLjgYbjgpPjgIHjgYLjgorjgYzjgajjgYbjgIJcIixrYW5hOlwi44GG44KT44CB44GC44KK44GM44Go44GG44CCXCIscm9tYWppOlwidW4sIGFyaWdhdG91LlwiLHpoOlwi5Zev77yM6Kyd6Kyd44CCXCJ9XX0sXG57aWQ6XCJ2XzAyMFwiLGFydDpcIndhaXRcIixlbW9qaTpcIuKPs1wiLGthbmppOlwi5b6F44GkXCIsa2FuYTpcIuOBvuOBpFwiLHJvbWFqaTpcIm1hdHN1XCIsemg6XCLnrYnlvoVcIixncm91cDpcIuS6lOautVwiLGpwX2RlZjpcIuS6uuOChOaZgumWk+OBjOadpeOCi+OBvuOBp+OBneOBruWgtOOBq+eVmeOBvuOCi+OBk+OBqFwiLGpwX2RlZl9yb21hamk6XCJoaXRvIHlhIGppa2FuIGdhIGt1cnUgbWFkZSBzb25vIGJhIG5pIHRvZG9tYXJ1IGtvdG9cIixqcF9kZWZfemg6XCLnlZnlnKjljp/lnLDvvIznm7TliLDkurrmiJbmmYLplpPliLDkvoZcIixwYWlyOlwi6KGM44GP77yI44GE44GP77yJ77ya5Y67XCIsXG4gY29sbG9jYXRpb246e2pwOlwi44OQ44K544KS5b6F44GkXCIsa2FuYTpcIuOBsOOBmeOCkuOBvuOBpFwiLHJvbWFqaTpcImJhc3UgbyBtYXRzdVwiLHpoOlwi562J5YWs6LuKXCJ9LFxuIGNvbGxvY2F0aW9uczpbe2pwOlwi5bCR44GX5b6F44GkXCIsa2FuYTpcIuOBmeOBk+OBl+OBvuOBpFwiLHJvbWFqaTpcInN1a29zaGkgbWF0c3VcIix6aDpcIuetieS4gOS4i1wifSx7anA6XCLlj4vpgZTjgpLlvoXjgaRcIixrYW5hOlwi44Go44KC44Gg44Gh44KS44G+44GkXCIscm9tYWppOlwidG9tb2RhY2hpIG8gbWF0c3VcIix6aDpcIuetieaci+WPi1wifV0sXG4gZGlhbG9ndWU6W3t3aG86XCJBXCIsanA6XCLkvZXjgpLlvoXjgaPjgabjgovvvJ9cIixrYW5hOlwi44Gq44Gr44KS44G+44Gj44Gm44KL77yfXCIscm9tYWppOlwibmFuaSBvIG1hdHRlcnU/XCIsemg6XCLlnKjnrYnku4DpurzvvJ9cIn0se3dobzpcIkJcIixqcDpcIuODkOOCueOCkuW+heOBo+OBpuOCi+OAglwiLGthbmE6XCLjgbDjgZnjgpLjgb7jgaPjgabjgovjgIJcIixyb21hamk6XCJiYXN1IG8gbWF0dGVydS5cIix6aDpcIuetieWFrOi7iuOAglwifV19LFxue2lkOlwidl8wMjFcIixhcnQ6XCJob2xkXCIsZW1vamk6XCLwn46SXCIsa2Fuamk6XCLmjIHjgaRcIixrYW5hOlwi44KC44GkXCIscm9tYWppOlwibW90c3VcIix6aDpcIuaLv+ODu+aMgeaciVwiLGdyb3VwOlwi5LqU5q61XCIsanBfZGVmOlwi5omL44Gn54mp44KS5o6044KT44Gn5pSv44GI44KL44GT44GoXCIsanBfZGVmX3JvbWFqaTpcInRlIGRlIG1vbm8gbyB0c3VrYW5kZSBzYXNhZXJ1IGtvdG9cIixqcF9kZWZfemg6XCLnlKjmiYvmipPkvY/mnbHopb/kuKbmlK/mkpDokZdcIixwYWlyOlwi572u44GP77yI44GK44GP77yJ77ya5pS+572uXCIsXG4gY29sbG9jYXRpb246e2pwOlwi6I2354mp44KS5oyB44GkXCIsa2FuYTpcIuOBq+OCguOBpOOCkuOCguOBpFwiLHJvbWFqaTpcIm5pbW90c3UgbyBtb3RzdVwiLHpoOlwi5ou/6KGM5p2OXCJ9LFxuIGNvbGxvY2F0aW9uczpbe2pwOlwi5YKY44KS5oyB44GkXCIsa2FuYTpcIuOBi+OBleOCkuOCguOBpFwiLHJvbWFqaTpcImthc2EgbyBtb3RzdVwiLHpoOlwi5bi25YKYXCJ9LHtqcDpcIuaJi+OCkuaMgeOBpFwiLGthbmE6XCLjgabjgpLjgoLjgaRcIixyb21hamk6XCJ0ZSBvIG1vdHN1XCIsemg6XCLnib3miYtcIn1dLFxuIGRpYWxvZ3VlOlt7d2hvOlwiQVwiLGpwOlwi6I2354mp44CB5oyB44Go44GG44GL77yfXCIsa2FuYTpcIuOBq+OCguOBpOOAgeOCguOBqOOBhuOBi++8n1wiLHJvbWFqaTpcIm5pbW90c3UsIG1vdG91IGthP1wiLHpoOlwi5bmr5L2g5ou/6KGM5p2O77yfXCJ9LHt3aG86XCJCXCIsanA6XCLjgYLjgorjgYzjgajjgYbjgIHliqnjgYvjgovjgIJcIixrYW5hOlwi44GC44KK44GM44Go44GG44CB44Gf44GZ44GL44KL44CCXCIscm9tYWppOlwiYXJpZ2F0b3UsIHRhc3VrYXJ1LlwiLHpoOlwi6Kyd6Kyd77yM5bmr5aSn5b+Z5LqG44CCXCJ9XX0sXG57aWQ6XCJ2XzAyMlwiLGFydDpcInRha2VcIixlbW9qaTpcIvCfk7dcIixrYW5qaTpcIuWPluOCi1wiLGthbmE6XCLjgajjgotcIixyb21hamk6XCJ0b3J1XCIsemg6XCLmi7/lj5ZcIixncm91cDpcIuS6lOautVwiLGpwX2RlZjpcIuaJi+OCkuS8uOOBsOOBl+OBpueJqeOCkuiHquWIhuOBruaJi+OBq+WFpeOCjOOCi+OBk+OBqFwiLGpwX2RlZl9yb21hamk6XCJ0ZSBvIG5vYmFzaGl0ZSBtb25vIG8gamlidW4gbm8gdGUgbmkgaXJlcnUga290b1wiLGpwX2RlZl96aDpcIuS8uOWHuuaJi++8jOaKiuadseilv+aLv+WIsOiHquW3seaJi+S4ilwiLHBhaXI6XCLmuKHjgZnvvIjjgo/jgZ/jgZnvvInvvJrkuqTntaZcIixcbiBjb2xsb2NhdGlvbjp7anA6XCLlhpnnnJ/jgpLlj5bjgotcIixrYW5hOlwi44GX44KD44GX44KT44KS44Go44KLXCIscm9tYWppOlwic2hhc2hpbiBvIHRvcnVcIix6aDpcIuaLjeeFp1wifSxcbiBjb2xsb2NhdGlvbnM6W3tqcDpcIuWhqeOCkuWPluOCi1wiLGthbmE6XCLjgZfjgYrjgpLjgajjgotcIixyb21hamk6XCJzaGlvIG8gdG9ydVwiLHpoOlwi5ou/6bm9XCJ9LHtqcDpcIuS8keOBv+OCkuWPluOCi1wiLGthbmE6XCLjgoTjgZnjgb/jgpLjgajjgotcIixyb21hamk6XCJ5YXN1bWkgbyB0b3J1XCIsemg6XCLoq4vlgYdcIn1dLFxuIGRpYWxvZ3VlOlt7d2hvOlwiQVwiLGpwOlwi5YaZ55yf44KS5pKu44KL44KI44CCXCIsa2FuYTpcIuOBl+OCg+OBl+OCk+OCkuOBqOOCi+OCiOOAglwiLHJvbWFqaTpcInNoYXNoaW4gbyB0b3J1IHlvLlwiLHpoOlwi6KaB5ouN54Wn5ZuJ44CCXCJ9LHt3aG86XCJCXCIsanA6XCLjga/jgYTjgIHjg4Hjg7zjgrrvvIFcIixrYW5hOlwi44Gv44GE44CB44Gh44O844Ga77yBXCIscm9tYWppOlwiaGFpLCBjaGlpenUhXCIsemg6XCLlpb3vvIzotbflj7jvvIFcIn1dfSxcbntpZDpcInZfMDIzXCIsYXJ0Olwib3BlblwiLGVtb2ppOlwi8J+qn1wiLGthbmppOlwi6ZaL44GR44KLXCIsa2FuYTpcIuOBguOBkeOCi1wiLHJvbWFqaTpcImFrZXJ1XCIsemg6XCLmiZPplotcIixncm91cDpcIuS4gOautVwiLGpwX2RlZjpcIumWieOBvuOBo+OBpuOBhOOCi+ODieOCouOChOeqk+OCkuW6g+OBkuOCi+OBk+OBqFwiLGpwX2RlZl9yb21hamk6XCJzaGltYXR0ZSBpcnUgZG9hIHlhIG1hZG8gbyBoaXJvZ2VydSBrb3RvXCIsanBfZGVmX3poOlwi5oqK6Zec6JGX55qE6ZaA5oiW56qX5omT6ZaLXCIscGFpcjpcIumWieOCgeOCi++8iOOBl+OCgeOCi++8ie+8mumXnFwiLFxuIGNvbGxvY2F0aW9uOntqcDpcIueqk+OCkumWi+OBkeOCi1wiLGthbmE6XCLjgb7jganjgpLjgYLjgZHjgotcIixyb21hamk6XCJtYWRvIG8gYWtlcnVcIix6aDpcIumWi+eql1wifSxcbiBjb2xsb2NhdGlvbnM6W3tqcDpcIuODieOCouOCkumWi+OBkeOCi1wiLGthbmE6XCLjganjgYLjgpLjgYLjgZHjgotcIixyb21hamk6XCJkb2EgbyBha2VydVwiLHpoOlwi6ZaL6ZaAXCJ9LHtqcDpcIueuseOCkumWi+OBkeOCi1wiLGthbmE6XCLjga/jgZPjgpLjgYLjgZHjgotcIixyb21hamk6XCJoYWtvIG8gYWtlcnVcIix6aDpcIuaJk+mWi+euseWtkFwifV0sXG4gZGlhbG9ndWU6W3t3aG86XCJBXCIsanA6XCLnqpPjgpLplovjgZHjgabjgoLjgYTjgYTvvJ9cIixrYW5hOlwi44G+44Gp44KS44GC44GR44Gm44KC44GE44GE77yfXCIscm9tYWppOlwibWFkbyBvIGFrZXRlIG1vIGlpP1wiLHpoOlwi5Y+v5Lul6ZaL56qX5ZeO77yfXCJ9LHt3aG86XCJCXCIsanA6XCLjgYbjgpPjgIHmmpHjgYTjgYvjgonjgIJcIixrYW5hOlwi44GG44KT44CB44GC44Gk44GE44GL44KJ44CCXCIscm9tYWppOlwidW4sIGF0c3VpIGthcmEuXCIsemg6XCLll6/vvIzlpb3nhrHjgIJcIn1dfSxcbntpZDpcInZfMDI0XCIsYXJ0OlwiY2xvc2VcIixlbW9qaTpcIvCfmqpcIixrYW5qaTpcIumWieOCgeOCi1wiLGthbmE6XCLjgZfjgoHjgotcIixyb21hamk6XCJzaGltZXJ1XCIsemg6XCLpl5zplolcIixncm91cDpcIuS4gOautVwiLGpwX2RlZjpcIumWi+OBhOOBpuOBhOOCi+ODieOCouOChOeqk+OCkuWhnuOBkOOBk+OBqFwiLGpwX2RlZl9yb21hamk6XCJhaXRlIGlydSBkb2EgeWEgbWFkbyBvIGZ1c2FndSBrb3RvXCIsanBfZGVmX3poOlwi5oqK6ZaL6JGX55qE6ZaA5oiW56qX6Zec6LW35L6GXCIscGFpcjpcIumWi+OBkeOCi++8iOOBguOBkeOCi++8ie+8mumWi1wiLFxuIGNvbGxvY2F0aW9uOntqcDpcIuODieOCouOCkumWieOCgeOCi1wiLGthbmE6XCLjganjgYLjgpLjgZfjgoHjgotcIixyb21hamk6XCJkb2EgbyBzaGltZXJ1XCIsemg6XCLpl5zploBcIn0sXG4gY29sbG9jYXRpb25zOlt7anA6XCLnqpPjgpLplonjgoHjgotcIixrYW5hOlwi44G+44Gp44KS44GX44KB44KLXCIscm9tYWppOlwibWFkbyBvIHNoaW1lcnVcIix6aDpcIumXnOeql1wifSx7anA6XCLnm67jgpLplonjgoHjgotcIixrYW5hOlwi44KB44KS44GX44KB44KLXCIscm9tYWppOlwibWUgbyBzaGltZXJ1XCIsemg6XCLplonkuIrnnLznnZtcIn1dLFxuIGRpYWxvZ3VlOlt7d2hvOlwiQVwiLGpwOlwi44OJ44Ki44KS6ZaJ44KB44Gm44CCXCIsa2FuYTpcIuOBqeOBguOCkuOBl+OCgeOBpuOAglwiLHJvbWFqaTpcImRvYSBvIHNoaW1ldGUuXCIsemg6XCLmiorploDpl5zkuIrjgIJcIn0se3dobzpcIkJcIixqcDpcIuOBr+ODvOOBhOOAglwiLGthbmE6XCLjga/jg7zjgYTjgIJcIixyb21hamk6XCJoYWFpLlwiLHpoOlwi5aW94oCU4oCU44CCXCJ9XX0sXG57aWQ6XCJ2XzAyNVwiLGFydDpcImVudGVyXCIsZW1vamk6XCLwn4+iXCIsa2Fuamk6XCLlhaXjgotcIixrYW5hOlwi44Gv44GE44KLXCIscm9tYWppOlwiaGFpcnVcIix6aDpcIumAsuWFpVwiLGdyb3VwOlwi5LqU5q61XCIsanBfZGVmOlwi5aSW44GL44KJ6YOo5bGL44KE5bu654mp44Gu5Lit44G456e75YuV44GZ44KL44GT44GoXCIsanBfZGVmX3JvbWFqaTpcInNvdG8ga2FyYSBoZXlhIHlhIHRhdGVtb25vIG5vIG5ha2EgZSBpZG91IHN1cnUga290b1wiLGpwX2RlZl96aDpcIuW+nuWklumdouenu+WLleWIsOaIv+mWk+aIluW7uuevieeJqeijoemdolwiLHBhaXI6XCLlh7rjgovvvIjjgafjgovvvInvvJrlh7rljrtcIixcbiBjb2xsb2NhdGlvbjp7anA6XCLpg6jlsYvjgavlhaXjgotcIixrYW5hOlwi44G444KE44Gr44Gv44GE44KLXCIscm9tYWppOlwiaGV5YSBuaSBoYWlydVwiLHpoOlwi6YCy5oi/6ZaTXCJ9LFxuIGNvbGxvY2F0aW9uczpbe2pwOlwi44GK6aKo5ZGC44Gr5YWl44KLXCIsa2FuYTpcIuOBiuOBteOCjeOBq+OBr+OBhOOCi1wiLHJvbWFqaTpcIm9mdXJvIG5pIGhhaXJ1XCIsemg6XCLms6HmvqFcIn0se2pwOlwi5Lit44Gr5YWl44KLXCIsa2FuYTpcIuOBquOBi+OBq+OBr+OBhOOCi1wiLHJvbWFqaTpcIm5ha2EgbmkgaGFpcnVcIix6aDpcIumAsuWIsOijoemdolwifV0sXG4gZGlhbG9ndWU6W3t3aG86XCJBXCIsanA6XCLpg6jlsYvjgavlhaXjgaPjgabjgoLjgYTjgYTvvJ9cIixrYW5hOlwi44G444KE44Gr44Gv44GE44Gj44Gm44KC44GE44GE77yfXCIscm9tYWppOlwiaGV5YSBuaSBoYWl0dGUgbW8gaWk/XCIsemg6XCLlj6/ku6XpgLLmiL/plpPll47vvJ9cIn0se3dobzpcIkJcIixqcDpcIuOBqeOBhuOBnuOAglwiLGthbmE6XCLjganjgYbjgZ7jgIJcIixyb21hamk6XCJkb3V6by5cIix6aDpcIuiri+mAsuOAglwifV19LFxue2lkOlwidl8wMjZcIixhcnQ6XCJleGl0XCIsZW1vamk6XCLwn4+DXCIsa2Fuamk6XCLlh7rjgotcIixrYW5hOlwi44Gn44KLXCIscm9tYWppOlwiZGVydVwiLHpoOlwi5Ye65Y67XCIsZ3JvdXA6XCLkuIDmrrVcIixqcF9kZWY6XCLkuK3jgYvjgonlpJbjgbjnp7vli5XjgZnjgovjgZPjgahcIixqcF9kZWZfcm9tYWppOlwibmFrYSBrYXJhIHNvdG8gZSBpZG91IHN1cnUga290b1wiLGpwX2RlZl96aDpcIuW+nuijoemdouenu+WLleWIsOWklumdolwiLHBhaXI6XCLlhaXjgovvvIjjga/jgYTjgovvvInvvJrpgLLlhaVcIixcbiBjb2xsb2NhdGlvbjp7anA6XCLlrrbjgpLlh7rjgotcIixrYW5hOlwi44GE44GI44KS44Gn44KLXCIscm9tYWppOlwiaWUgbyBkZXJ1XCIsemg6XCLlh7rploBcIn0sXG4gY29sbG9jYXRpb25zOlt7anA6XCLlpJbjgavlh7rjgotcIixrYW5hOlwi44Gd44Go44Gr44Gn44KLXCIscm9tYWppOlwic290byBuaSBkZXJ1XCIsemg6XCLlh7rljrvlpJbpnaJcIn0se2pwOlwi5Lya56S+44KS5Ye644KLXCIsa2FuYTpcIuOBi+OBhOOBl+OCg+OCkuOBp+OCi1wiLHJvbWFqaTpcImthaXNoYSBvIGRlcnVcIix6aDpcIumboumWi+WFrOWPuFwifV0sXG4gZGlhbG9ndWU6W3t3aG86XCJBXCIsanA6XCLjgoLjgYblrrbjgpLlh7rjgovvvJ9cIixrYW5hOlwi44KC44GG44GE44GI44KS44Gn44KL77yfXCIscm9tYWppOlwibW91IGllIG8gZGVydT9cIix6aDpcIuimgeWHuumWgOS6hu+8n1wifSx7d2hvOlwiQlwiLGpwOlwi44GG44KT44CB5YWr5pmC44Gr5Ye644KL44KI44CCXCIsa2FuYTpcIuOBhuOCk+OAgeOBr+OBoeOBmOOBq+OBp+OCi+OCiOOAglwiLHJvbWFqaTpcInVuLCBoYWNoaWppIG5pIGRlcnUgeW8uXCIsemg6XCLll6/vvIzlhavpu57lh7rploDjgIJcIn1dfSxcbntpZDpcInZfMDI3XCIsYXJ0OlwiYm9hcmRcIixlbW9qaTpcIvCfmoNcIixrYW5qaTpcIuS5l+OCi1wiLGthbmE6XCLjga7jgotcIixyb21hamk6XCJub3J1XCIsemg6XCLmkK3kuZhcIixncm91cDpcIuS6lOautVwiLGpwX2RlZjpcIumbu+i7iuOChOi7iuOBquOBqeOBruS4reOBq+WFpeOBo+OBpuenu+WLleOBmeOCi+OBk+OBqFwiLGpwX2RlZl9yb21hamk6XCJkZW5zaGEgeWEga3VydW1hIG5hZG8gbm8gbmFrYSBuaSBoYWl0dGUgaWRvdSBzdXJ1IGtvdG9cIixqcF9kZWZfemg6XCLpgLLliLDpm7vou4rmiJbmsb3ou4rnrYnoo6HpnaLnp7vli5VcIixwYWlyOlwi6ZmN44KK44KL77yI44GK44KK44KL77yJ77ya5LiL6LuKXCIsXG4gY29sbG9jYXRpb246e2pwOlwi6Zu76LuK44Gr5LmX44KLXCIsa2FuYTpcIuOBp+OCk+OBl+OCg+OBq+OBruOCi1wiLHJvbWFqaTpcImRlbnNoYSBuaSBub3J1XCIsemg6XCLmkK3pm7vou4pcIn0sXG4gY29sbG9jYXRpb25zOlt7anA6XCLjg5DjgrnjgavkuZfjgotcIixrYW5hOlwi44Gw44GZ44Gr44Gu44KLXCIscm9tYWppOlwiYmFzdSBuaSBub3J1XCIsemg6XCLmkK3lhazou4pcIn0se2pwOlwi6Ieq6Lui6LuK44Gr5LmX44KLXCIsa2FuYTpcIuOBmOOBpuOCk+OBl+OCg+OBq+OBruOCi1wiLHJvbWFqaTpcImppdGVuc2hhIG5pIG5vcnVcIix6aDpcIumojuiFs+i4j+i7ilwifV0sXG4gZGlhbG9ndWU6W3t3aG86XCJBXCIsanA6XCLkvZXjgavkuZfjgovvvJ9cIixrYW5hOlwi44Gq44Gr44Gr44Gu44KL77yfXCIscm9tYWppOlwibmFuaSBuaSBub3J1P1wiLHpoOlwi5pCt5LuA6bq877yfXCJ9LHt3aG86XCJCXCIsanA6XCLpm7vou4rjgavkuZfjgovjgojjgIJcIixrYW5hOlwi44Gn44KT44GX44KD44Gr44Gu44KL44KI44CCXCIscm9tYWppOlwiZGVuc2hhIG5pIG5vcnUgeW8uXCIsemg6XCLmkK3pm7vou4rjgIJcIn1dfSxcbntpZDpcInZfMDI4XCIsYXJ0OlwiYWxpZ2h0XCIsZW1vamk6XCLwn5qJXCIsa2Fuamk6XCLpmY3jgorjgotcIixrYW5hOlwi44GK44KK44KLXCIscm9tYWppOlwib3JpcnVcIix6aDpcIuS4i+i7ilwiLGdyb3VwOlwi5LiA5q61XCIsanBfZGVmOlwi5LmX44Gj44Gm44GE44Gf6Zu76LuK44KE44OQ44K544GL44KJ5aSW44G45Ye644KL44GT44GoXCIsanBfZGVmX3JvbWFqaTpcIm5vdHRlIGl0YSBkZW5zaGEgeWEgYmFzdSBrYXJhIHNvdG8gZSBkZXJ1IGtvdG9cIixqcF9kZWZfemg6XCLlvp7mkK3kuZjnmoTpm7vou4rmiJblhazou4rlh7rliLDlpJbpnaJcIixwYWlyOlwi5LmX44KL77yI44Gu44KL77yJ77ya5LiK6LuKXCIsXG4gY29sbG9jYXRpb246e2pwOlwi6Zu76LuK44KS6ZmN44KK44KLXCIsa2FuYTpcIuOBp+OCk+OBl+OCg+OCkuOBiuOCiuOCi1wiLHJvbWFqaTpcImRlbnNoYSBvIG9yaXJ1XCIsemg6XCLkuIvpm7vou4pcIn0sXG4gY29sbG9jYXRpb25zOlt7anA6XCLjg5DjgrnjgpLpmY3jgorjgotcIixrYW5hOlwi44Gw44GZ44KS44GK44KK44KLXCIscm9tYWppOlwiYmFzdSBvIG9yaXJ1XCIsemg6XCLkuIvlhazou4pcIn0se2pwOlwi5qyh44Gu6aeF44Gn6ZmN44KK44KLXCIsa2FuYTpcIuOBpOOBjuOBruOBiOOBjeOBp+OBiuOCiuOCi1wiLHJvbWFqaTpcInRzdWdpIG5vIGVraSBkZSBvcmlydVwiLHpoOlwi5LiL5LiA56uZ5LiL6LuKXCJ9XSxcbiBkaWFsb2d1ZTpbe3dobzpcIkFcIixqcDpcIuasoeOBrumnheOBp+mZjeOCiuOCi++8n1wiLGthbmE6XCLjgaTjgY7jga7jgYjjgY3jgafjgYrjgorjgovvvJ9cIixyb21hamk6XCJ0c3VnaSBubyBla2kgZGUgb3JpcnU/XCIsemg6XCLkuIvkuIDnq5nkuIvou4rvvJ9cIn0se3dobzpcIkJcIixqcDpcIuOBhuOCk+OAgeOBneOBk+OBp+mZjeOCiuOCi+OAglwiLGthbmE6XCLjgYbjgpPjgIHjgZ3jgZPjgafjgYrjgorjgovjgIJcIixyb21hamk6XCJ1biwgc29rbyBkZSBvcmlydS5cIix6aDpcIuWXr++8jOWcqOmCo+S4i+OAglwifV19LFxue2lkOlwidl8wMjlcIixhcnQ6XCJ3YWxrXCIsZW1vamk6XCLwn5q24oCN4pmA77iPXCIsa2Fuamk6XCLmranjgY9cIixrYW5hOlwi44GC44KL44GPXCIscm9tYWppOlwiYXJ1a3VcIix6aDpcIui1sOi3r1wiLGdyb3VwOlwi5LqU5q61XCIsanBfZGVmOlwi6Ieq5YiG44Gu6Laz44KS5Lqk5LqS44Gr5YuV44GL44GX44Gm6YCy44KA44GT44GoXCIsanBfZGVmX3JvbWFqaTpcImppYnVuIG5vIGFzaGkgbyBrb3VnbyBuaSB1Z29rYXNoaXRlIHN1c3VtdSBrb3RvXCIsanBfZGVmX3poOlwi6K6T6ZuZ6IWz5Lqk5pu/56e75YuV77yM5ZCR5YmN6KGM6YCyXCIscGFpcjpcIui1sOOCi++8iOOBr+OBl+OCi++8ie+8mui3kVwiLFxuIGNvbGxvY2F0aW9uOntqcDpcIumnheOBvuOBp+atqeOBj1wiLGthbmE6XCLjgYjjgY3jgb7jgafjgYLjgovjgY9cIixyb21hamk6XCJla2kgbWFkZSBhcnVrdVwiLHpoOlwi6LWw5Yiw6LuK56uZXCJ9LFxuIGNvbGxvY2F0aW9uczpbe2pwOlwi44KG44Gj44GP44KK5q2p44GPXCIsa2FuYTpcIuOChuOBo+OBj+OCiuOBguOCi+OBj1wiLHJvbWFqaTpcInl1a2t1cmkgYXJ1a3VcIix6aDpcIuaFouaFoui1sFwifSx7anA6XCLpgZPjgpLmranjgY9cIixrYW5hOlwi44G/44Gh44KS44GC44KL44GPXCIscm9tYWppOlwibWljaGkgbyBhcnVrdVwiLHpoOlwi6LWw5Zyo6Lev5LiKXCJ9XSxcbiBkaWFsb2d1ZTpbe3dobzpcIkFcIixqcDpcIumnheOBvuOBp+atqeOBj++8n1wiLGthbmE6XCLjgYjjgY3jgb7jgafjgYLjgovjgY/vvJ9cIixyb21hamk6XCJla2kgbWFkZSBhcnVrdT9cIix6aDpcIui1sOWIsOi7iuerme+8n1wifSx7d2hvOlwiQlwiLGpwOlwi44GG44KT44CB5Y2B5YiG44GP44KJ44GE44CCXCIsa2FuYTpcIuOBhuOCk+OAgeOBmOOCheOBo+OBt+OCk+OBj+OCieOBhOOAglwiLHJvbWFqaTpcInVuLCBqdXBwdW4ga3VyYWkuXCIsemg6XCLll6/vvIzlpKfmpoLljYHliIbpkJjjgIJcIn1dfSxcbntpZDpcInZfMDMwXCIsYXJ0OlwicnVuXCIsZW1vamk6XCLwn4+D4oCN4pmC77iPXCIsa2Fuamk6XCLotbDjgotcIixrYW5hOlwi44Gv44GX44KLXCIscm9tYWppOlwiaGFzaGlydVwiLHpoOlwi6LeRXCIsZ3JvdXA6XCLkupTmrrVcIixqcF9kZWY6XCLmranjgY/jgojjgorjgoLpgJ/jgY/otrPjgpLli5XjgYvjgZfjgabpgLLjgoDjgZPjgahcIixqcF9kZWZfcm9tYWppOlwiYXJ1a3UgeW9yaSBtbyBoYXlha3UgYXNoaSBvIHVnb2thc2hpdGUgc3VzdW11IGtvdG9cIixqcF9kZWZfemg6XCLmr5TotbDot6/mm7Tlv6vlnLDnp7vli5Xpm5nohbPliY3pgLJcIixwYWlyOlwi5q2p44GP77yI44GC44KL44GP77yJ77ya6LWwXCIsXG4gY29sbG9jYXRpb246e2pwOlwi5YWs5ZyS44KS6LWw44KLXCIsa2FuYTpcIuOBk+OBhuOBiOOCk+OCkuOBr+OBl+OCi1wiLHJvbWFqaTpcImtvdWVuIG8gaGFzaGlydVwiLHpoOlwi5Zyo5YWs5ZyS6LeR5q2lXCJ9LFxuIGNvbGxvY2F0aW9uczpbe2pwOlwi6YCf44GP6LWw44KLXCIsa2FuYTpcIuOBr+OChOOBj+OBr+OBl+OCi1wiLHJvbWFqaTpcImhheWFrdSBoYXNoaXJ1XCIsemg6XCLot5Hlvpflv6tcIn0se2pwOlwi5q+O5pyd6LWw44KLXCIsa2FuYTpcIuOBvuOBhOOBguOBleOBr+OBl+OCi1wiLHJvbWFqaTpcIm1haWFzYSBoYXNoaXJ1XCIsemg6XCLmr4/lpKnml6nkuIrot5HmraVcIn1dLFxuIGRpYWxvZ3VlOlt7d2hvOlwiQVwiLGpwOlwi5q+O5pyd44CB6LWw44KL77yfXCIsa2FuYTpcIuOBvuOBhOOBguOBleOAgeOBr+OBl+OCi++8n1wiLHJvbWFqaTpcIm1haWFzYSwgaGFzaGlydT9cIix6aDpcIuavj+WkqeaXqeS4iui3keatpe+8n1wifSx7d2hvOlwiQlwiLGpwOlwi44GG44KT44CB5YWs5ZyS44KS6LWw44KL44KI44CCXCIsa2FuYTpcIuOBhuOCk+OAgeOBk+OBhuOBiOOCk+OCkuOBr+OBl+OCi+OCiOOAglwiLHJvbWFqaTpcInVuLCBrb3VlbiBvIGhhc2hpcnUgeW8uXCIsemg6XCLll6/vvIzlnKjlhazlnJLot5HjgIJcIn1dfSxcbntpZDpcInZfMDMxXCIsYXJ0OlwicGxheVwiLGVtb2ppOlwi8J+OrlwiLGthbmppOlwi6YGK44G2XCIsa2FuYTpcIuOBguOBneOBtlwiLHJvbWFqaTpcImFzb2J1XCIsemg6XCLnjqlcIixncm91cDpcIuS6lOautVwiLGpwX2RlZjpcIuS7leS6i+OChOWLieW8t+OCkumbouOCjOOBpualveOBl+OBhOaZgumWk+OCkumBjuOBlOOBmeOBk+OBqFwiLGpwX2RlZl9yb21hamk6XCJzaGlnb3RvIHlhIGJlbmt5b3UgbyBoYW5hcmV0ZSB0YW5vc2hpaSBqaWthbiBvIHN1Z29zdSBrb3RvXCIsanBfZGVmX3poOlwi6Zui6ZaL5bel5L2c5oiW5a2457+S77yM5bqm6YGO5oSJ5b+r55qE5pmC5YWJXCIscGFpcjpcIuWDjeOBj++8iOOBr+OBn+OCieOBj++8ie+8muW3peS9nFwiLFxuIGNvbGxvY2F0aW9uOntqcDpcIuWPi+mBlOOBqOmBiuOBtlwiLGthbmE6XCLjgajjgoLjgaDjgaHjgajjgYLjgZ3jgbZcIixyb21hamk6XCJ0b21vZGFjaGkgdG8gYXNvYnVcIix6aDpcIuWSjOaci+WPi+eOqVwifSxcbiBjb2xsb2NhdGlvbnM6W3tqcDpcIuWkluOBp+mBiuOBtlwiLGthbmE6XCLjgZ3jgajjgafjgYLjgZ3jgbZcIixyb21hamk6XCJzb3RvIGRlIGFzb2J1XCIsemg6XCLlnKjlpJbpnaLnjqlcIn0se2pwOlwi44Ky44O844Og44Gn6YGK44G2XCIsa2FuYTpcIuOBkuODvOOCgOOBp+OBguOBneOBtlwiLHJvbWFqaTpcImdlZW11IGRlIGFzb2J1XCIsemg6XCLnjqnpgYrmiLJcIn1dLFxuIGRpYWxvZ3VlOlt7d2hvOlwiQVwiLGpwOlwi6YCx5pyr44CB5LiA57eS44Gr6YGK44G844GG44CCXCIsa2FuYTpcIuOBl+OCheOBhuOBvuOBpOOAgeOBhOOBo+OBl+OCh+OBq+OBguOBneOBvOOBhuOAglwiLHJvbWFqaTpcInNodXVtYXRzdSwgaXNzaG8gbmkgYXNvYm91LlwiLHpoOlwi6YCx5pyr5LiA6LW3546p5ZCn44CCXCJ9LHt3aG86XCJCXCIsanA6XCLjgYTjgYTjga3jgIHjganjgZPooYzjgY/vvJ9cIixrYW5hOlwi44GE44GE44Gt44CB44Gp44GT44GE44GP77yfXCIscm9tYWppOlwiaWkgbmUsIGRva28gaWt1P1wiLHpoOlwi5aW95ZWK77yM5Y675ZOq77yfXCJ9XX0sXG57aWQ6XCJ2XzAzMlwiLGFydDpcInNheVwiLGVtb2ppOlwi8J+SrFwiLGthbmppOlwi6KiA44GGXCIsa2FuYTpcIuOBhOOBhlwiLHJvbWFqaTpcIml1XCIsemg6XCLoqqrvvIjkuIDlj6XoqbHvvIlcIixncm91cDpcIuS6lOautVwiLGpwX2RlZjpcIuaAneOBo+OBn+OBk+OBqOOCkuefreOBhOiogOiRieOBp+ihqOOBmeOBk+OBqFwiLGpwX2RlZl9yb21hamk6XCJvbW90dGEga290byBvIG1pamlrYWkga290b2JhIGRlIGFyYXdhc3Uga290b1wiLGpwX2RlZl96aDpcIuaKiuaDs+WIsOeahOS6i+eUqOewoeefreeahOipseihqOmBlOWHuuS+hlwiLHBhaXI6XCLmgJ3jgYbvvIjjgYrjgoLjgYbvvInvvJrmg7NcIixcbiBjb2xsb2NhdGlvbjp7anA6XCLjgYLjgorjgYzjgajjgYbjgajoqIDjgYZcIixrYW5hOlwi44GC44KK44GM44Go44GG44Go44GE44GGXCIscm9tYWppOlwiYXJpZ2F0b3UgdG8gaXVcIix6aDpcIuiqquisneisnVwifSxcbiBjb2xsb2NhdGlvbnM6W3tqcDpcIuWQjeWJjeOCkuiogOOBhlwiLGthbmE6XCLjgarjgb7jgYjjgpLjgYTjgYZcIixyb21hamk6XCJuYW1hZSBvIGl1XCIsemg6XCLoqqrlkI3lrZdcIn0se2pwOlwi44Gv44Gj44GN44KK6KiA44GGXCIsa2FuYTpcIuOBr+OBo+OBjeOCiuOBhOOBhlwiLHJvbWFqaTpcImhha2tpcmkgaXVcIix6aDpcIuiqqua4healmlwifV0sXG4gZGlhbG9ndWU6W3t3aG86XCJBXCIsanA6XCLkvZXjgaboqIDjgYjjgbDjgYTjgYTvvJ9cIixrYW5hOlwi44Gq44KT44Gm44GE44GI44Gw44GE44GE77yfXCIscm9tYWppOlwibmFudGUgaWViYSBpaT9cIix6aDpcIuipsuaAjum6vOiqqu+8n1wifSx7d2hvOlwiQlwiLGpwOlwi44CM44GC44KK44GM44Go44GG44CN44Go6KiA44Gj44Gm44CCXCIsa2FuYTpcIuOAjOOBguOCiuOBjOOBqOOBhuOAjeOBqOOBhOOBo+OBpuOAglwiLHJvbWFqaTpcIuOAjGFyaWdhdG9144CNIHRvIGl0dGUuXCIsemg6XCLoqqrjgIzorJ3orJ3jgI3jgIJcIn1dfSxcbntpZDpcInZfMDMzXCIsYXJ0OlwidGhpbmtcIixlbW9qaTpcIvCfkq1cIixrYW5qaTpcIuaAneOBhlwiLGthbmE6XCLjgYrjgoLjgYZcIixyb21hamk6XCJvbW91XCIsemg6XCLmg7Pjg7voprrlvpdcIixncm91cDpcIuS6lOautVwiLGpwX2RlZjpcIumgreOBruS4reOBp+iAg+OBiOOBn+OCiuaEn+OBmOOBn+OCiuOBmeOCi+OBk+OBqFwiLGpwX2RlZl9yb21hamk6XCJhdGFtYSBubyBuYWthIGRlIGthbmdhZXRhcmkga2Fuaml0YXJpIHN1cnUga290b1wiLGpwX2RlZl96aDpcIuWcqOiFpuS4reaAneiAg+aIluaEn+WPl1wiLHBhaXI6XCLoqIDjgYbvvIjjgYTjgYbvvInvvJroqqpcIixcbiBjb2xsb2NhdGlvbjp7anA6XCLjgZ3jgYbjgaDjgajmgJ3jgYZcIixrYW5hOlwi44Gd44GG44Gg44Go44GK44KC44GGXCIscm9tYWppOlwic291IGRhIHRvIG9tb3VcIix6aDpcIuaIkeS5n+mAmem6vOimuuW+l1wifSxcbiBjb2xsb2NhdGlvbnM6W3tqcDpcIumdoueZveOBhOOBqOaAneOBhlwiLGthbmE6XCLjgYrjgoLjgZfjgo3jgYTjgajjgYrjgoLjgYZcIixyb21hamk6XCJvbW9zaGlyb2kgdG8gb21vdVwiLHpoOlwi6Ka65b6X5pyJ6LajXCJ9LHtqcDpcIuS9leOBoOOBqOaAneOBhu+8n1wiLGthbmE6XCLjgarjgavjgaDjgajjgYrjgoLjgYbvvJ9cIixyb21hamk6XCJuYW5pIGRhIHRvIG9tb3U/XCIsemg6XCLkvaDoprrlvpfmmK/ku4DpurzvvJ9cIn1dLFxuIGRpYWxvZ3VlOlt7d2hvOlwiQVwiLGpwOlwi44GT44Gu5pig55S744CB44Gp44GG5oCd44GG77yfXCIsa2FuYTpcIuOBk+OBruOBiOOBhOOBjOOAgeOBqeOBhuOBiuOCguOBhu+8n1wiLHJvbWFqaTpcImtvbm8gZWlnYSwgZG91IG9tb3U/XCIsemg6XCLpgJnpg6jpm7vlvbHkvaDoprrlvpflpoLkvZXvvJ9cIn0se3dobzpcIkJcIixqcDpcIumdoueZveOBhOOBqOaAneOBhuOAglwiLGthbmE6XCLjgYrjgoLjgZfjgo3jgYTjgajjgYrjgoLjgYbjgIJcIixyb21hamk6XCJvbW9zaGlyb2kgdG8gb21vdS5cIix6aDpcIuimuuW+l+W+iOaciei2o+OAglwifV19LFxue2lkOlwidl8wMzRcIixhcnQ6XCJrbm93XCIsZW1vamk6XCLwn6egXCIsa2Fuamk6XCLnn6XjgotcIixrYW5hOlwi44GX44KLXCIscm9tYWppOlwic2hpcnVcIix6aDpcIuefpemBk1wiLGdyb3VwOlwi5LqU5q61XCIsanBfZGVmOlwi5paw44GX44GE5oOF5aCx44KE5LqL5a6f44KS6aCt44Gr5YWl44KM44KL44GT44GoXCIsanBfZGVmX3JvbWFqaTpcImF0YXJhc2hpaSBqb3Vob3UgeWEgamlqaXRzdSBvIGF0YW1hIG5pIGlyZXJ1IGtvdG9cIixqcF9kZWZfemg6XCLmiormlrDnmoTos4foqIrmiJbkuovlr6boqJjpgLLohabkuK1cIixwYWlyOlwi5b+Y44KM44KL77yI44KP44GZ44KM44KL77yJ77ya5b+Y6KiYXCIsXG4gY29sbG9jYXRpb246e2pwOlwi5ZCN5YmN44KS55+l44KLXCIsa2FuYTpcIuOBquOBvuOBiOOCkuOBl+OCi1wiLHJvbWFqaTpcIm5hbWFlIG8gc2hpcnVcIix6aDpcIuefpemBk+WQjeWtl1wifSxcbiBjb2xsb2NhdGlvbnM6W3tqcDpcIuS6i+Wun+OCkuefpeOCi1wiLGthbmE6XCLjgZjjgZjjgaTjgpLjgZfjgotcIixyb21hamk6XCJqaWppdHN1IG8gc2hpcnVcIix6aDpcIuefpemBk+S6i+WvplwifSx7anA6XCLjgojjgY/nn6XjgotcIixrYW5hOlwi44KI44GP44GX44KLXCIscm9tYWppOlwieW9rdSBzaGlydVwiLHpoOlwi5b6I5LqG6KejXCJ9XSxcbiBkaWFsb2d1ZTpbe3dobzpcIkFcIixqcDpcIuW9vOOBruWQjeWJjeOAgeefpeOBo+OBpuOCi++8n1wiLGthbmE6XCLjgYvjgozjga7jgarjgb7jgYjjgIHjgZfjgaPjgabjgovvvJ9cIixyb21hamk6XCJrYXJlIG5vIG5hbWFlLCBzaGl0dGVydT9cIix6aDpcIuefpemBk+S7luWQjeWtl+WXju+8n1wifSx7d2hvOlwiQlwiLGpwOlwi44GG44KT44CB55+l44Gj44Gm44KL44KI44CCXCIsa2FuYTpcIuOBhuOCk+OAgeOBl+OBo+OBpuOCi+OCiOOAglwiLHJvbWFqaTpcInVuLCBzaGl0dGVydSB5by5cIix6aDpcIuWXr++8jOefpemBk+OAglwifV19LFxue2lkOlwidl8wMzVcIixhcnQ6XCJzdGFuZFwiLGVtb2ppOlwi8J+njVwiLGthbmppOlwi56uL44GkXCIsa2FuYTpcIuOBn+OBpFwiLHJvbWFqaTpcInRhdHN1XCIsemg6XCLnq5nnq4tcIixncm91cDpcIuS6lOautVwiLGpwX2RlZjpcIuS9k+OCkuOBvuOBo+OBmeOBkOOBq+OBl+OBpui2s+OBp+aUr+OBiOOCi+OBk+OBqFwiLGpwX2RlZl9yb21hamk6XCJrYXJhZGEgbyBtYXNzdWd1IG5pIHNoaXRlIGFzaGkgZGUgc2FzYWVydSBrb3RvXCIsanBfZGVmX3poOlwi5oqK6Lqr6auU5omT55u077yM55So6ZuZ6IWz5pSv5pKQXCIscGFpcjpcIuW6p+OCi++8iOOBmeOCj+OCi++8ie+8muWdkFwiLFxuIGNvbGxvY2F0aW9uOntqcDpcIuOBk+OBk+OBq+eri+OBpFwiLGthbmE6XCLjgZPjgZPjgavjgZ/jgaRcIixyb21hamk6XCJrb2tvIG5pIHRhdHN1XCIsemg6XCLnq5nlnKjpgJnoo6FcIn0sXG4gY29sbG9jYXRpb25zOlt7anA6XCLluK3jgpLnq4vjgaRcIixrYW5hOlwi44Gb44GN44KS44Gf44GkXCIscm9tYWppOlwic2VraSBvIHRhdHN1XCIsemg6XCLpm6LluK1cIn0se2pwOlwi55yf44Gj44GZ44GQ56uL44GkXCIsa2FuYTpcIuOBvuOBo+OBmeOBkOOBn+OBpFwiLHJvbWFqaTpcIm1hc3N1Z3UgdGF0c3VcIix6aDpcIuermeebtFwifV0sXG4gZGlhbG9ndWU6W3t3aG86XCJBXCIsanA6XCLjgZPjgZPjgavnq4vjgaPjgabjgIJcIixrYW5hOlwi44GT44GT44Gr44Gf44Gj44Gm44CCXCIscm9tYWppOlwia29rbyBuaSB0YXR0ZS5cIix6aDpcIuermeWcqOmAmeijoeOAglwifSx7d2hvOlwiQlwiLGpwOlwi44GT44GG77yfXCIsa2FuYTpcIuOBk+OBhu+8n1wiLHJvbWFqaTpcImtvdT9cIix6aDpcIumAmeaoo++8n1wifV19LFxue2lkOlwidl8wMzZcIixhcnQ6XCJzaXRcIixlbW9qaTpcIvCfqpFcIixrYW5qaTpcIuW6p+OCi1wiLGthbmE6XCLjgZnjgo/jgotcIixyb21hamk6XCJzdXdhcnVcIix6aDpcIuWdkOS4i1wiLGdyb3VwOlwi5LqU5q61XCIsanBfZGVmOlwi44GK5bC744KS5LiL44KN44GX44Gm5qSF5a2Q44Gq44Gp44Gr5L2T44KS44Gk44GR44KL44GT44GoXCIsanBfZGVmX3JvbWFqaTpcIm9zaGlyaSBvIG9yb3NoaXRlIGlzdSBuYWRvIG5pIGthcmFkYSBvIHRzdWtlcnUga290b1wiLGpwX2RlZl96aDpcIuaUvuS4i+iHgOmDqO+8jOaKiui6q+mrlOmdoOWcqOakheWtkOetieS4iumdolwiLHBhaXI6XCLnq4vjgaTvvIjjgZ/jgaTvvInvvJrnq5lcIixcbiBjb2xsb2NhdGlvbjp7anA6XCLmpIXlrZDjgavluqfjgotcIixrYW5hOlwi44GE44GZ44Gr44GZ44KP44KLXCIscm9tYWppOlwiaXN1IG5pIHN1d2FydVwiLHpoOlwi5Z2Q5qSF5a2QXCJ9LFxuIGNvbGxvY2F0aW9uczpbe2pwOlwi44GT44GT44Gr5bqn44KLXCIsa2FuYTpcIuOBk+OBk+OBq+OBmeOCj+OCi1wiLHJvbWFqaTpcImtva28gbmkgc3V3YXJ1XCIsemg6XCLlnZDpgJnoo6FcIn0se2pwOlwi44KG44Gj44GP44KK5bqn44KLXCIsa2FuYTpcIuOChuOBo+OBj+OCiuOBmeOCj+OCi1wiLHJvbWFqaTpcInl1a2t1cmkgc3V3YXJ1XCIsemg6XCLmhaLmhaLlnZDkuItcIn1dLFxuIGRpYWxvZ3VlOlt7d2hvOlwiQVwiLGpwOlwi44Gp44GG44Ge44CB5bqn44Gj44Gm44CCXCIsa2FuYTpcIuOBqeOBhuOBnuOAgeOBmeOCj+OBo+OBpuOAglwiLHJvbWFqaTpcImRvdXpvLCBzdXdhdHRlLlwiLHpoOlwi6KuL5Z2Q44CCXCJ9LHt3aG86XCJCXCIsanA6XCLjgYLjgorjgYzjgajjgYbjgIJcIixrYW5hOlwi44GC44KK44GM44Go44GG44CCXCIscm9tYWppOlwiYXJpZ2F0b3UuXCIsemg6XCLorJ3orJ3jgIJcIn1dfSxcbntpZDpcInZfMDM3XCIsYXJ0OlwibGl2ZVwiLGVtb2ppOlwi8J+Pme+4j1wiLGthbmppOlwi5L2P44KAXCIsa2FuYTpcIuOBmeOCgFwiLHJvbWFqaTpcInN1bXVcIix6aDpcIuWxheS9j1wiLGdyb3VwOlwi5LqU5q61XCIsanBfZGVmOlwi44GC44KL5aC05omA44Gr5a6244GM44GC44Gj44Gm55Sf5rS744GZ44KL44GT44GoXCIsanBfZGVmX3JvbWFqaTpcImFydSBiYXNobyBuaSBpZSBnYSBhdHRlIHNlaWthdHN1IHN1cnUga290b1wiLGpwX2RlZl96aDpcIuWcqOafkOWAi+WcsOaWueacieWutuS4pueUn+a0u1wiLHBhaXI6XCLms4rjgb7jgovvvIjjgajjgb7jgovvvInvvJrpgY7lpJxcIixcbiBjb2xsb2NhdGlvbjp7anA6XCLmnbHkuqzjgavkvY/jgoBcIixrYW5hOlwi44Go44GG44GN44KH44GG44Gr44GZ44KAXCIscm9tYWppOlwidG91a3lvdSBuaSBzdW11XCIsemg6XCLkvY/mnbHkuqxcIn0sXG4gY29sbG9jYXRpb25zOlt7anA6XCLkuIDkurrjgavkvY/jgoBcIixrYW5hOlwi44Gy44Go44KK44Gn44GZ44KAXCIscm9tYWppOlwiaGl0b3JpIGRlIHN1bXVcIix6aDpcIuS4gOWAi+S6uuS9j1wifSx7anA6XCLplbfjgY/kvY/jgoBcIixrYW5hOlwi44Gq44GM44GP44GZ44KAXCIscm9tYWppOlwibmFnYWt1IHN1bXVcIix6aDpcIuS9j+W+iOS5hVwifV0sXG4gZGlhbG9ndWU6W3t3aG86XCJBXCIsanA6XCLjganjgZPjgavkvY/jgpPjgafjgovvvJ9cIixrYW5hOlwi44Gp44GT44Gr44GZ44KT44Gn44KL77yfXCIscm9tYWppOlwiZG9rbyBuaSBzdW5kZXJ1P1wiLHpoOlwi5L2P5ZOq6KOh77yfXCJ9LHt3aG86XCJCXCIsanA6XCLmnbHkuqzjgavkvY/jgpPjgafjgovjgIJcIixrYW5hOlwi44Go44GG44GN44KH44GG44Gr44GZ44KT44Gn44KL44CCXCIscm9tYWppOlwidG91a3lvdSBuaSBzdW5kZXJ1LlwiLHpoOlwi5L2P5p2x5Lqs44CCXCJ9XX0sXG57aWQ6XCJ2XzAzOFwiLGFydDpcInN3aW1cIixlbW9qaTpcIvCfj4pcIixrYW5qaTpcIuazs+OBkFwiLGthbmE6XCLjgYrjgojjgZBcIixyb21hamk6XCJveW9ndVwiLHpoOlwi5ri45rOzXCIsZ3JvdXA6XCLkupTmrrVcIixqcF9kZWY6XCLmsLTjga7kuK3jgafkvZPjgpLli5XjgYvjgZfjgabpgLLjgoDjgZPjgahcIixqcF9kZWZfcm9tYWppOlwibWl6dSBubyBuYWthIGRlIGthcmFkYSBvIHVnb2thc2hpdGUgc3VzdW11IGtvdG9cIixqcF9kZWZfemg6XCLlnKjmsLTkuK3mk7rli5Xouqvpq5TliY3pgLJcIixwYWlyOlwi5q2p44GP77yI44GC44KL44GP77yJ77ya6LWwXCIsXG4gY29sbG9jYXRpb246e2pwOlwi5rW344Gn5rOz44GQXCIsa2FuYTpcIuOBhuOBv+OBp+OBiuOCiOOBkFwiLHJvbWFqaTpcInVtaSBkZSBveW9ndVwiLHpoOlwi5Zyo5rW36KOh5ri45rOzXCJ9LFxuIGNvbGxvY2F0aW9uczpbe2pwOlwi44OX44O844Or44Gn5rOz44GQXCIsa2FuYTpcIuOBt+ODvOOCi+OBp+OBiuOCiOOBkFwiLHJvbWFqaTpcInB1dXJ1IGRlIG95b2d1XCIsemg6XCLlnKjms7PmsaDmuLjms7NcIn0se2pwOlwi5LiK5omL44Gr5rOz44GQXCIsa2FuYTpcIuOBmOOCh+OBhuOBmuOBq+OBiuOCiOOBkFwiLHJvbWFqaTpcImpvdXp1IG5pIG95b2d1XCIsemg6XCLmuLjlvpflpb1cIn1dLFxuIGRpYWxvZ3VlOlt7d2hvOlwiQVwiLGpwOlwi5rW344Gn5rOz44GU44GG44CCXCIsa2FuYTpcIuOBhuOBv+OBp+OBiuOCiOOBlOOBhuOAglwiLHJvbWFqaTpcInVtaSBkZSBveW9nb3UuXCIsemg6XCLljrvmtbfoo6HmuLjms7PlkKfjgIJcIn0se3dobzpcIkJcIixqcDpcIuOBhOOBhOOBre+8gVwiLGthbmE6XCLjgYTjgYTjga3vvIFcIixyb21hamk6XCJpaSBuZSFcIix6aDpcIuWlveWViu+8gVwifV19LFxue2lkOlwidl8wMzlcIixhcnQ6XCJ3YXNoXCIsZW1vamk6XCLwn6e8XCIsa2Fuamk6XCLmtJfjgYZcIixrYW5hOlwi44GC44KJ44GGXCIscm9tYWppOlwiYXJhdVwiLHpoOlwi5rSXXCIsZ3JvdXA6XCLkupTmrrVcIixqcF9kZWY6XCLmsLTjgoTnn7PpubjjgafmsZrjgozjgpLokL3jgajjgZnjgZPjgahcIixqcF9kZWZfcm9tYWppOlwibWl6dSB5YSBzZWtrZW4gZGUgeW9nb3JlIG8gb3Rvc3Uga290b1wiLGpwX2RlZl96aDpcIueUqOawtOaIluiCpeeaguaKiuaxoeWeoua0l+aOiVwiLHBhaXI6XCLmi63jgY/vvIjjgbXjgY/vvInvvJrmk6bmi61cIixcbiBjb2xsb2NhdGlvbjp7anA6XCLmiYvjgpLmtJfjgYZcIixrYW5hOlwi44Gm44KS44GC44KJ44GGXCIscm9tYWppOlwidGUgbyBhcmF1XCIsemg6XCLmtJfmiYtcIn0sXG4gY29sbG9jYXRpb25zOlt7anA6XCLpoZTjgpLmtJfjgYZcIixrYW5hOlwi44GL44GK44KS44GC44KJ44GGXCIscm9tYWppOlwia2FvIG8gYXJhdVwiLHpoOlwi5rSX6IeJXCJ9LHtqcDpcIueav+OCkua0l+OBhlwiLGthbmE6XCLjgZXjgonjgpLjgYLjgonjgYZcIixyb21hamk6XCJzYXJhIG8gYXJhdVwiLHpoOlwi5rSX56KXXCJ9XSxcbiBkaWFsb2d1ZTpbe3dobzpcIkFcIixqcDpcIuaJi+OCkua0l+OBo+OBn++8n1wiLGthbmE6XCLjgabjgpLjgYLjgonjgaPjgZ/vvJ9cIixyb21hamk6XCJ0ZSBvIGFyYXR0YT9cIix6aDpcIua0l+aJi+S6huWXju+8n1wifSx7d2hvOlwiQlwiLGpwOlwi44GG44KT44CB44GN44KM44GE44Gg44KI44CCXCIsa2FuYTpcIuOBhuOCk+OAgeOBjeOCjOOBhOOBoOOCiOOAglwiLHJvbWFqaTpcInVuLCBraXJlaSBkYSB5by5cIix6aDpcIuWXr++8jOS5vua3qOS6huOAglwifV19LFxue2lkOlwidl8wNDBcIixhcnQ6XCJ0ZWFjaFwiLGVtb2ppOlwi8J+RqeKAjfCfj6tcIixrYW5qaTpcIuaVmeOBiOOCi1wiLGthbmE6XCLjgYrjgZfjgYjjgotcIixyb21hamk6XCJvc2hpZXJ1XCIsemg6XCLmlZlcIixncm91cDpcIuS4gOautVwiLGpwX2RlZjpcIuefpeOCieOBquOBhOS6uuOBq+efpeitmOOChOaWueazleOCkuS8neOBiOOCi+OBk+OBqFwiLGpwX2RlZl9yb21hamk6XCJzaGlyYW5haSBoaXRvIG5pIGNoaXNoaWtpIHlhIGhvdWhvdSBvIHRzdXRhZXJ1IGtvdG9cIixqcF9kZWZfemg6XCLmiornn6XorZjmiJbmlrnms5XlgrPmjojntabkuI3nn6XpgZPnmoTkurpcIixwYWlyOlwi57+S44GG77yI44Gq44KJ44GG77yJ77ya5a2457+SXCIsXG4gY29sbG9jYXRpb246e2pwOlwi5pel5pys6Kqe44KS5pWZ44GI44KLXCIsa2FuYTpcIuOBq+OBu+OCk+OBlOOCkuOBiuOBl+OBiOOCi1wiLHJvbWFqaTpcIm5paG9uZ28gbyBvc2hpZXJ1XCIsemg6XCLmlZnml6Xoqp5cIn0sXG4gY29sbG9jYXRpb25zOlt7anA6XCLpgZPjgpLmlZnjgYjjgotcIixrYW5hOlwi44G/44Gh44KS44GK44GX44GI44KLXCIscm9tYWppOlwibWljaGkgbyBvc2hpZXJ1XCIsemg6XCLmjIfot69cIn0se2pwOlwi5pWZ44GI44Gm44KC44KJ44GGXCIsa2FuYTpcIuOBiuOBl+OBiOOBpuOCguOCieOBhlwiLHJvbWFqaTpcIm9zaGlldGUgbW9yYXVcIix6aDpcIuiri+WIpeS6uuaVmVwifV0sXG4gZGlhbG9ndWU6W3t3aG86XCJBXCIsanA6XCLml6XmnKzoqp7jgpLmlZnjgYjjgabjgIJcIixrYW5hOlwi44Gr44G744KT44GU44KS44GK44GX44GI44Gm44CCXCIscm9tYWppOlwibmlob25nbyBvIG9zaGlldGUuXCIsemg6XCLmlZnmiJHml6Xoqp7jgIJcIn0se3dobzpcIkJcIixqcDpcIuOBhOOBhOOCiOOAgeS4gOe3kuOBq+WLieW8t+OBl+OCiOOBhuOAglwiLGthbmE6XCLjgYTjgYTjgojjgIHjgYTjgaPjgZfjgofjgavjgbnjgpPjgY3jgofjgYbjgZfjgojjgYbjgIJcIixyb21hamk6XCJpaSB5bywgaXNzaG8gbmkgYmVua3lvdSBzaGl5b3UuXCIsemg6XCLlpb3llYrvvIzkuIDotbflrbjlkKfjgIJcIn1dfSxcbntpZDpcInZfMDQxXCIsYXJ0OlwibGVhcm5cIixlbW9qaTpcIvCfk51cIixrYW5qaTpcIue/kuOBhlwiLGthbmE6XCLjgarjgonjgYZcIixyb21hamk6XCJuYXJhdVwiLHpoOlwi5a2457+SXCIsZ3JvdXA6XCLkupTmrrVcIixqcF9kZWY6XCLlhYjnlJ/jgYvjgonnn6XorZjjgoTmioDooZPjgpLouqvjgavjgaTjgZHjgovjgZPjgahcIixqcF9kZWZfcm9tYWppOlwic2Vuc2VpIGthcmEgY2hpc2hpa2kgeWEgZ2lqdXRzdSBvIG1pIG5pIHRzdWtlcnUga290b1wiLGpwX2RlZl96aDpcIui3n+iAgeW4q+WtuOacg+efpeitmOaIluaKgOihk1wiLHBhaXI6XCLmlZnjgYjjgovvvIjjgYrjgZfjgYjjgovvvInvvJrmlZlcIixcbiBjb2xsb2NhdGlvbjp7anA6XCLlhYjnlJ/jgavnv5LjgYZcIixrYW5hOlwi44Gb44KT44Gb44GE44Gr44Gq44KJ44GGXCIscm9tYWppOlwic2Vuc2VpIG5pIG5hcmF1XCIsemg6XCLot5/ogIHluKvlrbhcIn0sXG4gY29sbG9jYXRpb25zOlt7anA6XCLjg5TjgqLjg47jgpLnv5LjgYZcIixrYW5hOlwi44G044GC44Gu44KS44Gq44KJ44GGXCIscm9tYWppOlwicGlhbm8gbyBuYXJhdVwiLHpoOlwi5a246Yu855C0XCJ9LHtqcDpcIuaXpeacrOiqnuOCkue/kuOBhlwiLGthbmE6XCLjgavjgbvjgpPjgZTjgpLjgarjgonjgYZcIixyb21hamk6XCJuaWhvbmdvIG8gbmFyYXVcIix6aDpcIuWtuOaXpeiqnlwifV0sXG4gZGlhbG9ndWU6W3t3aG86XCJBXCIsanA6XCLkvZXjgpLnv5LjgaPjgabjgovvvJ9cIixrYW5hOlwi44Gq44Gr44KS44Gq44KJ44Gj44Gm44KL77yfXCIscm9tYWppOlwibmFuaSBvIG5hcmF0dGVydT9cIix6aDpcIuWcqOWtuOS7gOm6vO+8n1wifSx7d2hvOlwiQlwiLGpwOlwi5YWI55Sf44Gr5pel5pys6Kqe44KS57+S44Gj44Gm44KL44CCXCIsa2FuYTpcIuOBm+OCk+OBm+OBhOOBq+OBq+OBu+OCk+OBlOOCkuOBquOCieOBo+OBpuOCi+OAglwiLHJvbWFqaTpcInNlbnNlaSBuaSBuaWhvbmdvIG8gbmFyYXR0ZXJ1LlwiLHpoOlwi6Lef6ICB5bir5a245pel6Kqe44CCXCJ9XX0sXG57aWQ6XCJ2XzA0MlwiLGFydDpcImNhbGxcIixlbW9qaTpcIvCfk6NcIixrYW5qaTpcIuWRvOOBtlwiLGthbmE6XCLjgojjgbZcIixyb21hamk6XCJ5b2J1XCIsemg6XCLlkbzlj6tcIixncm91cDpcIuS6lOautVwiLGpwX2RlZjpcIuWkp+OBjeOBquWjsOOBp+WQjeWJjeOCkuiogOOBo+OBpuadpeOBpuOCguOCieOBhuOBk+OBqFwiLGpwX2RlZl9yb21hamk6XCJvb2tpbmEga29lIGRlIG5hbWFlIG8gaXR0ZSBraXRlIG1vcmF1IGtvdG9cIixqcF9kZWZfemg6XCLlpKfogbLllorlkI3lrZfoq4vlsI3mlrnpgY7kvoZcIixwYWlyOlwi562U44GI44KL77yI44GT44Gf44GI44KL77yJ77ya5Zue562UXCIsXG4gY29sbG9jYXRpb246e2pwOlwi5ZCN5YmN44KS5ZG844G2XCIsa2FuYTpcIuOBquOBvuOBiOOCkuOCiOOBtlwiLHJvbWFqaTpcIm5hbWFlIG8geW9idVwiLHpoOlwi5Y+r5ZCN5a2XXCJ9LFxuIGNvbGxvY2F0aW9uczpbe2pwOlwi44K/44Kv44K344O844KS5ZG844G2XCIsa2FuYTpcIuOBn+OBj+OBl+ODvOOCkuOCiOOBtlwiLHJvbWFqaTpcInRha3VzaGlpIG8geW9idVwiLHpoOlwi5Y+r6KiI56iL6LuKXCJ9LHtqcDpcIuWkp+WjsOOBp+WRvOOBtlwiLGthbmE6XCLjgYrjgYrjgZTjgYjjgafjgojjgbZcIixyb21hamk6XCJvb2dvZSBkZSB5b2J1XCIsemg6XCLlpKfogbLllopcIn1dLFxuIGRpYWxvZ3VlOlt7d2hvOlwiQVwiLGpwOlwi5ZCN5YmN44KS5ZG844G244KI44CCXCIsa2FuYTpcIuOBquOBvuOBiOOCkuOCiOOBtuOCiOOAglwiLHJvbWFqaTpcIm5hbWFlIG8geW9idSB5by5cIix6aDpcIuimgeWUseWQjeWbieOAglwifSx7d2hvOlwiQlwiLGpwOlwi44Gv44O844GE77yBXCIsa2FuYTpcIuOBr+ODvOOBhO+8gVwiLHJvbWFqaTpcImhhYWkhXCIsemg6XCLmnInigJTigJTvvIFcIn1dfSxcbntpZDpcInZfMDQzXCIsYXJ0OlwiZGllXCIsZW1vamk6XCLwn6WAXCIsa2Fuamk6XCLmrbvjgaxcIixrYW5hOlwi44GX44GsXCIscm9tYWppOlwic2hpbnVcIix6aDpcIuatu+S6oVwiLGdyb3VwOlwi5LqU5q61XCIsanBfZGVmOlwi5ZG944GM57WC44KP44KL44GT44GoXCIsanBfZGVmX3JvbWFqaTpcImlub2NoaSBnYSBvd2FydSBrb3RvXCIsanBfZGVmX3poOlwi55Sf5ZG957WQ5p2fXCIscGFpcjpcIueUn+OBjeOCi++8iOOBhOOBjeOCi++8ie+8mua0u+iRl1wiLFxuIGNvbGxvY2F0aW9uOntqcDpcIuatu+OBrOOBu+OBqeW/meOBl+OBhFwiLGthbmE6XCLjgZfjgazjgbvjganjgYTjgZ3jgYzjgZfjgYRcIixyb21hamk6XCJzaGludSBob2RvIGlzb2dhc2hpaVwiLHpoOlwi5b+Z5q275LqGXCJ9LFxuIGNvbGxvY2F0aW9uczpbe2pwOlwi5q2744Gs44G744Gp55ay44KM44GfXCIsa2FuYTpcIuOBl+OBrOOBu+OBqeOBpOOBi+OCjOOBn1wiLHJvbWFqaTpcInNoaW51IGhvZG8gdHN1a2FyZXRhXCIsemg6XCLntK/mrbvkuoZcIn0se2pwOlwi5q2744Gr44Gd44GGXCIsa2FuYTpcIuOBl+OBq+OBneOBhlwiLHJvbWFqaTpcInNoaW5pIHNvdVwiLHpoOlwi5b+r5q275LqG77yI6KqH5by16Kqq5rOV77yJXCJ9XSxcbiBkaWFsb2d1ZTpbe3dobzpcIkFcIixqcDpcIuatu+OBrOOBu+OBqeW/meOBl+OBhOOAglwiLGthbmE6XCLjgZfjgazjgbvjganjgYTjgZ3jgYzjgZfjgYTjgIJcIixyb21hamk6XCJzaGludSBob2RvIGlzb2dhc2hpaS5cIix6aDpcIuW/meatu+S6huOAglwifSx7d2hvOlwiQlwiLGpwOlwi5aSn5LiI5aSr77yf5bCR44GX5LyR44KT44Gn44CCXCIsa2FuYTpcIuOBoOOBhOOBmOOCh+OBhuOBtu+8n+OBmeOBk+OBl+OChOOBmeOCk+OBp+OAglwiLHJvbWFqaTpcImRhaWpvdWJ1PyBzdWtvc2hpIHlhc3VuZGUuXCIsemg6XCLpgoTlpb3ll47vvJ/kvJHmga/kuIDkuIvlkKfjgIJcIn1dfSxcbntpZDpcInZfMDQ0XCIsYXJ0OlwiY3V0XCIsZW1vamk6XCLinILvuI9cIixrYW5qaTpcIuWIh+OCi1wiLGthbmE6XCLjgY3jgotcIixyb21hamk6XCJraXJ1XCIsemg6XCLliIfjg7vliapcIixncm91cDpcIuS6lOautVwiLGpwX2RlZjpcIuWIg+eJqeOBp+eJqeOCkuWIhuOBkeOCi+OBk+OBqFwiLGpwX2RlZl9yb21hamk6XCJoYW1vbm8gZGUgbW9ubyBvIHdha2VydSBrb3RvXCIsanBfZGVmX3poOlwi55So5YiA5YW35oqK5p2x6KW/5YiG6ZaLXCIscGFpcjpcIuedgOOCi++8iOOBjeOCi++8ie+8muepvyDimqDlkIzpn7PkuI3lkIzlrZdcIixcbiBjb2xsb2NhdGlvbjp7anA6XCLntJnjgpLliIfjgotcIixrYW5hOlwi44GL44G/44KS44GN44KLXCIscm9tYWppOlwia2FtaSBvIGtpcnVcIix6aDpcIuWJque0mVwifSxcbiBjb2xsb2NhdGlvbnM6W3tqcDpcIumHjuiPnOOCkuWIh+OCi1wiLGthbmE6XCLjgoTjgZXjgYTjgpLjgY3jgotcIixyb21hamk6XCJ5YXNhaSBvIGtpcnVcIix6aDpcIuWIh+iPnFwifSx7anA6XCLpm7voqbHjgpLliIfjgotcIixrYW5hOlwi44Gn44KT44KP44KS44GN44KLXCIscm9tYWppOlwiZGVud2EgbyBraXJ1XCIsemg6XCLmjpvpm7voqbFcIn1dLFxuIGRpYWxvZ3VlOlt7d2hvOlwiQVwiLGpwOlwi57SZ44KS5YiH44KL44Gt44CCXCIsa2FuYTpcIuOBi+OBv+OCkuOBjeOCi+OBreOAglwiLHJvbWFqaTpcImthbWkgbyBraXJ1IG5lLlwiLHpoOlwi6KaB5Ymq57SZ5ZuJ44CCXCJ9LHt3aG86XCJCXCIsanA6XCLjga/jgZXjgb/jgIHmsJfjgpLjgaTjgZHjgabjgIJcIixrYW5hOlwi44Gv44GV44G/44CB44GN44KS44Gk44GR44Gm44CCXCIscm9tYWppOlwiaGFzYW1pLCBraSBvIHRzdWtldGUuXCIsemg6XCLliarliIDlsI/lv4Ppu57jgIJcIn1dfSxcbntpZDpcInZfMDQ1XCIsYXJ0Olwid2VhclwiLGVtb2ppOlwi8J+RlVwiLGthbmppOlwi552A44KLXCIsa2FuYTpcIuOBjeOCi1wiLHJvbWFqaTpcImtpcnVcIix6aDpcIuepv++8iOiho++8iVwiLGdyb3VwOlwi5LiA5q61XCIsanBfZGVmOlwi5pyN44KS5L2T44Gr44Gk44GR44KL44GT44GoXCIsanBfZGVmX3JvbWFqaTpcImZ1a3UgbyBrYXJhZGEgbmkgdHN1a2VydSBrb3RvXCIsanBfZGVmX3poOlwi5oqK6KGj5pyN56m/5Yiw6Lqr5LiKXCIscGFpcjpcIuWIh+OCi++8iOOBjeOCi++8ie+8muWIhyDimqDlkIzpn7PkuI3lkIzlrZdcIixcbiBjb2xsb2NhdGlvbjp7anA6XCLjgrvjg7zjgr/jg7zjgpLnnYDjgotcIixrYW5hOlwi44Gb44O844Gf44O844KS44GN44KLXCIscm9tYWppOlwic2VldGFhIG8ga2lydVwiLHpoOlwi56m/5q+b6KGjXCJ9LFxuIGNvbGxvY2F0aW9uczpbe2pwOlwi44K344Oj44OE44KS552A44KLXCIsa2FuYTpcIuOBl+OCg+OBpOOCkuOBjeOCi1wiLHJvbWFqaTpcInNoYXRzdSBvIGtpcnVcIix6aDpcIuepv+ilr+ihq1wifSx7anA6XCLkuIrnnYDjgpLnnYDjgotcIixrYW5hOlwi44GG44KP44GO44KS44GN44KLXCIscm9tYWppOlwidXdhZ2kgbyBraXJ1XCIsemg6XCLnqb/lpJblpZdcIn1dLFxuIGRpYWxvZ3VlOlt7d2hvOlwiQVwiLGpwOlwi5L2V44KS552A44KL77yfXCIsa2FuYTpcIuOBquOBq+OCkuOBjeOCi++8n1wiLHJvbWFqaTpcIm5hbmkgbyBraXJ1P1wiLHpoOlwi6KaB56m/5LuA6bq877yfXCJ9LHt3aG86XCJCXCIsanA6XCLjgrvjg7zjgr/jg7zjgpLnnYDjgovjgojjgIJcIixrYW5hOlwi44Gb44O844Gf44O844KS44GN44KL44KI44CCXCIscm9tYWppOlwic2VldGFhIG8ga2lydSB5by5cIix6aDpcIuepv+avm+iho+OAglwifV19LFxue2lkOlwidl8wNDZcIixhcnQ6XCJhcnJpdmVcIixlbW9qaTpcIvCfk41cIixrYW5qaTpcIuedgOOBj1wiLGthbmE6XCLjgaTjgY9cIixyb21hamk6XCJ0c3VrdVwiLHpoOlwi5Yiw6YGUXCIsZ3JvdXA6XCLkupTmrrVcIixqcF9kZWY6XCLnp7vli5XjgYzntYLjgo/jgaPjgabnm67nmoTlnLDjgavmnaXjgovjgZPjgahcIixqcF9kZWZfcm9tYWppOlwiaWRvdSBnYSBvd2F0dGUgbW9rdXRla2ljaGkgbmkga3VydSBrb3RvXCIsanBfZGVmX3poOlwi56e75YuV57WQ5p2f77yM5L6G5Yiw55uu55qE5ZywXCIscGFpcjpcIuWHuuOCi++8iOOBp+OCi++8ie+8muWHuueZvFwiLFxuIGNvbGxvY2F0aW9uOntqcDpcIumnheOBq+edgOOBj1wiLGthbmE6XCLjgYjjgY3jgavjgaTjgY9cIixyb21hamk6XCJla2kgbmkgdHN1a3VcIix6aDpcIuWIsOi7iuermVwifSxcbiBjb2xsb2NhdGlvbnM6W3tqcDpcIuS8muekvuOBq+edgOOBj1wiLGthbmE6XCLjgYvjgYTjgZfjgoPjgavjgaTjgY9cIixyb21hamk6XCJrYWlzaGEgbmkgdHN1a3VcIix6aDpcIuWIsOWFrOWPuFwifSx7anA6XCLml6njgY/nnYDjgY9cIixrYW5hOlwi44Gv44KE44GP44Gk44GPXCIscm9tYWppOlwiaGF5YWt1IHRzdWt1XCIsemg6XCLml6nliLBcIn1dLFxuIGRpYWxvZ3VlOlt7d2hvOlwiQVwiLGpwOlwi5L2V5pmC44Gr552A44GP77yfXCIsa2FuYTpcIuOBquOCk+OBmOOBq+OBpOOBj++8n1wiLHJvbWFqaTpcIm5hbmppIG5pIHRzdWt1P1wiLHpoOlwi5bm+6bue5Yiw77yfXCJ9LHt3aG86XCJCXCIsanA6XCLkuZ3mmYLjgavnnYDjgY/jgojjgIJcIixrYW5hOlwi44GP44GY44Gr44Gk44GP44KI44CCXCIscm9tYWppOlwia3VqaSBuaSB0c3VrdSB5by5cIix6aDpcIuS5nem7nuWIsOOAglwifV19LFxue2lkOlwidl8wNDdcIixhcnQ6XCJ0YXNrXCIsZW1vamk6XCLinIVcIixrYW5qaTpcIuOBmeOCi1wiLGthbmE6XCLjgZnjgotcIixyb21hamk6XCJzdXJ1XCIsemg6XCLlgZpcIixncm91cDpcIuOCteWkiVwiLGpwX2RlZjpcIuS9leOBi+OBruihjOWLleOCkuOBmeOCi+OBk+OBqFwiLGpwX2RlZl9yb21hamk6XCJuYW5pa2Egbm8ga291ZG91IG8gc3VydSBrb3RvXCIsanBfZGVmX3poOlwi6YCy6KGM5p+Q56iu6KGM5YuVXCIscGFpcjpcIuOBquOCi++8muiuiuaIkO+8iOOBmeOCi++8neWBmu+8iVwiLFxuIGNvbGxvY2F0aW9uOntqcDpcIuWLieW8t+OBmeOCi1wiLGthbmE6XCLjgbnjgpPjgY3jgofjgYbjgZnjgotcIixyb21hamk6XCJiZW5reW91IHN1cnVcIix6aDpcIuiugOabuFwifSxcbiBjb2xsb2NhdGlvbnM6W3tqcDpcIumBi+WLleOBmeOCi1wiLGthbmE6XCLjgYbjgpPjganjgYbjgZnjgotcIixyb21hamk6XCJ1bmRvdSBzdXJ1XCIsemg6XCLpgYvli5VcIn0se2pwOlwi6LK344GE54mp44GZ44KLXCIsa2FuYTpcIuOBi+OBhOOCguOBruOBmeOCi1wiLHJvbWFqaTpcImthaW1vbm8gc3VydVwiLHpoOlwi6LO854mpXCJ9XSxcbiBkaWFsb2d1ZTpbe3dobzpcIkFcIixqcDpcIuS7iuaZqeOAgeS9leOBmeOCi++8n1wiLGthbmE6XCLjgZPjgpPjgbDjgpPjgIHjgarjgavjgZnjgovvvJ9cIixyb21hamk6XCJrb25iYW4sIG5hbmkgc3VydT9cIix6aDpcIuS7iuaZmuWBmuS7gOm6vO+8n1wifSx7d2hvOlwiQlwiLGpwOlwi5YuJ5by344GZ44KL44KI44CCXCIsa2FuYTpcIuOBueOCk+OBjeOCh+OBhuOBmeOCi+OCiOOAglwiLHJvbWFqaTpcImJlbmt5b3Ugc3VydSB5by5cIix6aDpcIuiugOabuOOAglwifV19LFxue2lkOlwidl8wNDhcIixhcnQ6XCJ1bmRlcnN0YW5kXCIsZW1vamk6XCLwn5KhXCIsa2Fuamk6XCLliIbjgYvjgotcIixrYW5hOlwi44KP44GL44KLXCIscm9tYWppOlwid2FrYXJ1XCIsemg6XCLmmI7nmb3jg7vmh4JcIixncm91cDpcIuS6lOautVwiLGpwX2RlZjpcIueJqeS6i+OBruaEj+WRs+OChOeQhueUseOBjOmgreOBq+WFpeOCi+OBk+OBqFwiLGpwX2RlZl9yb21hamk6XCJtb25vZ290byBubyBpbWkgeWEgcml5dXUgZ2EgYXRhbWEgbmkgaGFpcnUga290b1wiLGpwX2RlZl96aDpcIuS6i+eJqeeahOaEj+aAneaIlueQhueUsemAsuWFpeiFpuS4rVwiLHBhaXI6XCLnn6XjgovvvIjjgZfjgovvvInvvJrnn6XpgZNcIixcbiBjb2xsb2NhdGlvbjp7anA6XCLmhI/lkbPjgYzliIbjgYvjgotcIixrYW5hOlwi44GE44G/44GM44KP44GL44KLXCIscm9tYWppOlwiaW1pIGdhIHdha2FydVwiLHpoOlwi5oeC5oSP5oCdXCJ9LFxuIGNvbGxvY2F0aW9uczpbe2pwOlwi5pel5pys6Kqe44GM5YiG44GL44KLXCIsa2FuYTpcIuOBq+OBu+OCk+OBlOOBjOOCj+OBi+OCi1wiLHJvbWFqaTpcIm5paG9uZ28gZ2Egd2FrYXJ1XCIsemg6XCLmh4Lml6Xoqp5cIn0se2pwOlwi44KI44GP5YiG44GL44KLXCIsa2FuYTpcIuOCiOOBj+OCj+OBi+OCi1wiLHJvbWFqaTpcInlva3Ugd2FrYXJ1XCIsemg6XCLlvojmuIXmpZpcIn1dLFxuIGRpYWxvZ3VlOlt7d2hvOlwiQVwiLGpwOlwi5oSP5ZGz44CB5YiG44GL44KL77yfXCIsa2FuYTpcIuOBhOOBv+OAgeOCj+OBi+OCi++8n1wiLHJvbWFqaTpcImltaSwgd2FrYXJ1P1wiLHpoOlwi5oeC5oSP5oCd5ZeO77yfXCJ9LHt3aG86XCJCXCIsanA6XCLjgYbjgpPjgIHliIbjgYvjgaPjgZ/vvIFcIixrYW5hOlwi44GG44KT44CB44KP44GL44Gj44Gf77yBXCIscm9tYWppOlwidW4sIHdha2F0dGEhXCIsemg6XCLll6/vvIzmh4LkuobvvIFcIn1dfSxcbntpZDpcInZfMDQ5XCIsYXJ0Olwic2luZ1wiLGVtb2ppOlwi8J+OpFwiLGthbmppOlwi5q2M44GGXCIsa2FuYTpcIuOBhuOBn+OBhlwiLHJvbWFqaTpcInV0YXVcIix6aDpcIuWUseatjFwiLGdyb3VwOlwi5LqU5q61XCIsanBfZGVmOlwi6Z+z5qW944Gr5ZCI44KP44Gb44Gm5aOw44KS5Ye644GZ44GT44GoXCIsanBfZGVmX3JvbWFqaTpcIm9uZ2FrdSBuaSBhd2FzZXRlIGtvZSBvIGRhc3Uga290b1wiLGpwX2RlZl96aDpcIumFjeWQiOmfs+aogueZvOWHuuatjOiBslwiLHBhaXI6XCLogZ7jgY/vvIjjgY3jgY/vvInvvJrogb1cIixcbiBjb2xsb2NhdGlvbjp7anA6XCLmrYzjgpLmrYzjgYZcIixrYW5hOlwi44GG44Gf44KS44GG44Gf44GGXCIscm9tYWppOlwidXRhIG8gdXRhdVwiLHpoOlwi5ZSx5q2MXCJ9LFxuIGNvbGxvY2F0aW9uczpbe2pwOlwi5aSn44GN44Gq5aOw44Gn5q2M44GGXCIsa2FuYTpcIuOBiuOBiuOBjeOBquOBk+OBiOOBp+OBhuOBn+OBhlwiLHJvbWFqaTpcIm9va2luYSBrb2UgZGUgdXRhdVwiLHpoOlwi5aSn6IGy5ZSxXCJ9LHtqcDpcIuS4gOe3kuOBq+atjOOBhlwiLGthbmE6XCLjgYTjgaPjgZfjgofjgavjgYbjgZ/jgYZcIixyb21hamk6XCJpc3NobyBuaSB1dGF1XCIsemg6XCLkuIDotbfllLFcIn1dLFxuIGRpYWxvZ3VlOlt7d2hvOlwiQVwiLGpwOlwi5LiA57eS44Gr5q2M44GK44GG44CCXCIsa2FuYTpcIuOBhOOBo+OBl+OCh+OBq+OBhuOBn+OBiuOBhuOAglwiLHJvbWFqaTpcImlzc2hvIG5pIHV0YW91LlwiLHpoOlwi5LiA6LW35ZSx5ZCn44CCXCJ9LHt3aG86XCJCXCIsanA6XCLjgYbjgpPjgIHlpb3jgY3jgarmrYzjgpLmrYzjgYrjgYbjgIJcIixrYW5hOlwi44GG44KT44CB44GZ44GN44Gq44GG44Gf44KS44GG44Gf44GK44GG44CCXCIscm9tYWppOlwidW4sIHN1a2kgbmEgdXRhIG8gdXRhb3UuXCIsemg6XCLll6/vvIzllLHllpzmraHnmoTmrYzjgIJcIn1dfSxcbntpZDpcInZfMDUwXCIsYXJ0OlwicHVzaFwiLGVtb2ppOlwi8J+UmFwiLGthbmppOlwi5oq844GZXCIsa2FuYTpcIuOBiuOBmVwiLHJvbWFqaTpcIm9zdVwiLHpoOlwi5oyJ44O75o6oXCIsZ3JvdXA6XCLkupTmrrVcIixqcF9kZWY6XCLmiYvjgoTmjIfjgaflipvjgpLlhaXjgozjgabnianjgpLli5XjgYvjgZnjgZPjgahcIixqcF9kZWZfcm9tYWppOlwidGUgeWEgeXViaSBkZSBjaGlrYXJhIG8gaXJldGUgbW9ubyBvIHVnb2thc3Uga290b1wiLGpwX2RlZl96aDpcIueUqOaJi+aIluaJi+aMh+aWveWKm+enu+WLleeJqemrlFwiLHBhaXI6XCLlvJXjgY/vvIjjgbLjgY/vvInvvJrmi4lcIixcbiBjb2xsb2NhdGlvbjp7anA6XCLjg5zjgr/jg7PjgpLmirzjgZlcIixrYW5hOlwi44G844Gf44KT44KS44GK44GZXCIscm9tYWppOlwiYm90YW4gbyBvc3VcIix6aDpcIuaMieaMiemIlVwifSxcbiBjb2xsb2NhdGlvbnM6W3tqcDpcIuODieOCouOCkuaKvOOBmVwiLGthbmE6XCLjganjgYLjgpLjgYrjgZlcIixyb21hamk6XCJkb2EgbyBvc3VcIix6aDpcIuaOqOmWgFwifSx7anA6XCLlvLfjgY/mirzjgZlcIixrYW5hOlwi44Gk44KI44GP44GK44GZXCIscm9tYWppOlwidHN1eW9rdSBvc3VcIix6aDpcIueUqOWKm+aMiVwifV0sXG4gZGlhbG9ndWU6W3t3aG86XCJBXCIsanA6XCLjgZPjga7jg5zjgr/jg7PjgIHmirzjgZfjgabvvJ9cIixrYW5hOlwi44GT44Gu44G844Gf44KT44CB44GK44GX44Gm77yfXCIscm9tYWppOlwia29ubyBib3Rhbiwgb3NoaXRlP1wiLHpoOlwi5oyJ5LiA5LiL6YCZ5YCL5oyJ6YiV77yfXCJ9LHt3aG86XCJCXCIsanA6XCLjgZPjgYbvvJ9cIixrYW5hOlwi44GT44GG77yfXCIscm9tYWppOlwia291P1wiLHpoOlwi6YCZ5qij77yfXCJ9XX1cbl0sXG5zdG9yaWVzOltcbnt0aXRsZTpcIuW5s+WHoeeahOS4gOWkqVwiLHN0ZXBzOltcbiB7ZW1vamk6XCLwn42eXCIsc2VudGVuY2VfanA6XCLmr47mnJ3jgIHjg5Hjg7PjgpLpo5/jgbnjgb7jgZfjgZ/jgIJcIixibGFua19zZW50ZW5jZTpcIuavjuacneOAgeODkeODs+OCku+8v++8v++8v+OAglwiLHRhcmdldF9rYW5qaTpcIumjn+OBueOCi1wiLGRpY3RfZm9ybTpcIumjn+OBueOCi1wiLHVzZWRfZm9ybTpcIumjn+OBueOBvuOBl+OBn1wiLG9wdGlvbnM6W1wi6aOf44G544KLXCIsXCLpo7LjgoBcIixcIuimi+OCi1wiLFwi6KGM44GPXCJdLHpoOlwi5q+P5aSp5pep5LiK5ZCD5LqG6bq15YyF44CCXCIscm9tYWppOlwiTWFpYXNhLCBwYW4gbyB0YWJlbWFzaGl0YS5cIn0sXG4ge2Vtb2ppOlwi8J+PolwiLHNlbnRlbmNlX2pwOlwi5YWr5pmC44Gr5Lya56S+44G46KGM44GN44G+44GZ44CCXCIsYmxhbmtfc2VudGVuY2U6XCLlhavmmYLjgavkvJrnpL7jgbjvvL/vvL/vvL/jgIJcIix0YXJnZXRfa2Fuamk6XCLooYzjgY9cIixkaWN0X2Zvcm06XCLooYzjgY9cIix1c2VkX2Zvcm06XCLooYzjgY3jgb7jgZlcIixvcHRpb25zOltcIuihjOOBj1wiLFwi6KaL44KLXCIsXCLpo5/jgbnjgotcIixcIumjsuOCgFwiXSx6aDpcIuWFq+m7nuWOu+WFrOWPuOOAglwiLHJvbWFqaTpcIkhhY2hpamkgbmkga2Fpc2hhIGUgaWtpbWFzdS5cIn0sXG4ge2Vtb2ppOlwi8J+NtVwiLHNlbnRlbmNlX2pwOlwi5LuV5LqL44Gu44GC44Go44Gn44CB44GK6Iy244KS6aOy44G/44G+44GX44Gf44CCXCIsYmxhbmtfc2VudGVuY2U6XCLku5Xkuovjga7jgYLjgajjgafjgIHjgYrojLbjgpLvvL/vvL/vvL/jgIJcIix0YXJnZXRfa2Fuamk6XCLpo7LjgoBcIixkaWN0X2Zvcm06XCLpo7LjgoBcIix1c2VkX2Zvcm06XCLpo7Ljgb/jgb7jgZfjgZ9cIixvcHRpb25zOltcIumjsuOCgFwiLFwi6aOf44G544KLXCIsXCLooYzjgY9cIixcIuimi+OCi1wiXSx6aDpcIuS4i+ePreW+jOWWneS6huiMtuOAglwiLHJvbWFqaTpcIlNoaWdvdG8gbm8gYXRvIGRlLCBvY2hhIG8gbm9taW1hc2hpdGEuXCJ9LFxuIHtlbW9qaTpcIvCfjqxcIixzZW50ZW5jZV9qcDpcIuWknOOBr+WutuOBp+aYoOeUu+OCkuimi+OBvuOBl+OBn+OAglwiLGJsYW5rX3NlbnRlbmNlOlwi5aSc44Gv5a6244Gn5pig55S744KS77y/77y/77y/44CCXCIsdGFyZ2V0X2thbmppOlwi6KaL44KLXCIsZGljdF9mb3JtOlwi6KaL44KLXCIsdXNlZF9mb3JtOlwi6KaL44G+44GX44GfXCIsb3B0aW9uczpbXCLopovjgotcIixcIuihjOOBj1wiLFwi6aOy44KAXCIsXCLpo5/jgbnjgotcIl0semg6XCLmmZrkuIrlnKjlrrbnnIvkuobpm7vlvbHjgIJcIixyb21hamk6XCJZb3J1IHdhIGllIGRlIGVpZ2EgbyBtaW1hc2hpdGEuXCJ9XX0sXG57dGl0bGU6XCLpgLHmnKvnmoTntITmnINcIixzdGVwczpbXG4ge2Vtb2ppOlwi4o+wXCIsc2VudGVuY2VfanA6XCLmnJ3kuIPmmYLjgavotbfjgY3jgb7jgZfjgZ/jgIJcIixibGFua19zZW50ZW5jZTpcIuacneS4g+aZguOBq++8v++8v++8v+OAglwiLHRhcmdldF9rYW5qaTpcIui1t+OBjeOCi1wiLGRpY3RfZm9ybTpcIui1t+OBjeOCi1wiLHVzZWRfZm9ybTpcIui1t+OBjeOBvuOBl+OBn1wiLG9wdGlvbnM6W1wi6LW344GN44KLXCIsXCLlr53jgotcIixcIuW4sOOCi1wiLFwi5Ye644KLXCJdLHpoOlwi5pep5LiK5LiD6bue6LW35bqK44CCXCIscm9tYWppOlwiQXNhIHNoaWNoaWppIG5pIG9raW1hc2hpdGEuXCJ9LFxuIHtlbW9qaTpcIvCfpJ1cIixzZW50ZW5jZV9qcDpcIumnheOBp+WPi+mBlOOBq+S8muOBhOOBvuOBl+OBn+OAglwiLGJsYW5rX3NlbnRlbmNlOlwi6aeF44Gn5Y+L6YGU44Gr77y/77y/77y/44CCXCIsdGFyZ2V0X2thbmppOlwi5Lya44GGXCIsZGljdF9mb3JtOlwi5Lya44GGXCIsdXNlZF9mb3JtOlwi5Lya44GE44G+44GX44GfXCIsb3B0aW9uczpbXCLkvJrjgYZcIixcIuW+heOBpFwiLFwi6Kmx44GZXCIsXCLooYzjgY9cIl0semg6XCLlnKjou4rnq5nopovkuobmnIvlj4vjgIJcIixyb21hamk6XCJFa2kgZGUgdG9tb2RhY2hpIG5pIGFpbWFzaGl0YS5cIn0sXG4ge2Vtb2ppOlwi8J+Xo++4j1wiLHNlbnRlbmNlX2pwOlwi44Gf44GP44GV44KT6Kmx44GX44G+44GX44Gf44CCXCIsYmxhbmtfc2VudGVuY2U6XCLjgZ/jgY/jgZXjgpPvvL/vvL/vvL/jgIJcIix0YXJnZXRfa2Fuamk6XCLoqbHjgZlcIixkaWN0X2Zvcm06XCLoqbHjgZlcIix1c2VkX2Zvcm06XCLoqbHjgZfjgb7jgZfjgZ9cIixvcHRpb25zOltcIuipseOBmVwiLFwi6IGe44GPXCIsXCLoqq3jgoBcIixcIuiogOOBhlwiXSx6aDpcIuiBiuS6huW+iOWkmuOAglwiLHJvbWFqaTpcIlRha3VzYW4gaGFuYXNoaW1hc2hpdGEuXCJ9LFxuIHtlbW9qaTpcIvCfk5pcIixzZW50ZW5jZV9qcDpcIuaWsOOBl+OBhOacrOOCkuiyt+OBhOOBvuOBl+OBn+OAglwiLGJsYW5rX3NlbnRlbmNlOlwi5paw44GX44GE5pys44KS77y/77y/77y/44CCXCIsdGFyZ2V0X2thbmppOlwi6LK344GGXCIsZGljdF9mb3JtOlwi6LK344GGXCIsdXNlZF9mb3JtOlwi6LK344GE44G+44GX44GfXCIsb3B0aW9uczpbXCLosrfjgYZcIixcIuWjsuOCi1wiLFwi6Kqt44KAXCIsXCLmm7jjgY9cIl0semg6XCLosrfkuobmlrDmm7jjgIJcIixyb21hamk6XCJBdGFyYXNoaWkgaG9uIG8ga2FpbWFzaGl0YS5cIn0sXG4ge2Vtb2ppOlwi8J+NsVwiLHNlbnRlbmNlX2pwOlwi5LiA57eS44Gr5pi844GU6aOv44KS6aOf44G544G+44GX44Gf44CCXCIsYmxhbmtfc2VudGVuY2U6XCLkuIDnt5LjgavmmLzjgZTpo6/jgpLvvL/vvL/vvL/jgIJcIix0YXJnZXRfa2Fuamk6XCLpo5/jgbnjgotcIixkaWN0X2Zvcm06XCLpo5/jgbnjgotcIix1c2VkX2Zvcm06XCLpo5/jgbnjgb7jgZfjgZ9cIixvcHRpb25zOltcIumjn+OBueOCi1wiLFwi6aOy44KAXCIsXCLkvZzjgotcIixcIuimi+OCi1wiXSx6aDpcIuS4gOi1t+WQg+S6huWNiOmkkOOAglwiLHJvbWFqaTpcIklzc2hvIG5pIGhpcnVnb2hhbiBvIHRhYmVtYXNoaXRhLlwifSxcbiB7ZW1vamk6XCLwn4+gXCIsc2VudGVuY2VfanA6XCLlha3mmYLjgavlrrbjgbjluLDjgorjgb7jgZfjgZ/jgIJcIixibGFua19zZW50ZW5jZTpcIuWFreaZguOBq+WutuOBuO+8v++8v++8v+OAglwiLHRhcmdldF9rYW5qaTpcIuW4sOOCi1wiLGRpY3RfZm9ybTpcIuW4sOOCi1wiLHVzZWRfZm9ybTpcIuW4sOOCiuOBvuOBl+OBn1wiLG9wdGlvbnM6W1wi5biw44KLXCIsXCLooYzjgY9cIixcIuadpeOCi1wiLFwi5Ye644KLXCJdLHpoOlwi5YWt6bue5Zue5a625LqG44CCXCIscm9tYWppOlwiUm9rdWppIG5pIGllIGUga2FlcmltYXNoaXRhLlwifV19LFxue3RpdGxlOlwi5b+Z56KM55qE5pep5pmoXCIsc3RlcHM6W1xuIHtlbW9qaTpcIuKYlVwiLHNlbnRlbmNlX2pwOlwi44Kz44O844OS44O844KS6aOy44G/44G+44GX44Gf44CCXCIsYmxhbmtfc2VudGVuY2U6XCLjgrPjg7zjg5Ljg7zjgpLvvL/vvL/vvL/jgIJcIix0YXJnZXRfa2Fuamk6XCLpo7LjgoBcIixkaWN0X2Zvcm06XCLpo7LjgoBcIix1c2VkX2Zvcm06XCLpo7Ljgb/jgb7jgZfjgZ9cIixvcHRpb25zOltcIumjsuOCgFwiLFwi6aOf44G544KLXCIsXCLkvZzjgotcIixcIuiyt+OBhlwiXSx6aDpcIuWWneS6huWSluWVoeOAglwiLHJvbWFqaTpcIktvb2hpaSBvIG5vbWltYXNoaXRhLlwifSxcbiB7ZW1vamk6XCLwn5O6XCIsc2VudGVuY2VfanA6XCLjg4vjg6Xjg7zjgrnjgpLopovjgb7jgZfjgZ/jgIJcIixibGFua19zZW50ZW5jZTpcIuODi+ODpeODvOOCueOCku+8v++8v++8v+OAglwiLHRhcmdldF9rYW5qaTpcIuimi+OCi1wiLGRpY3RfZm9ybTpcIuimi+OCi1wiLHVzZWRfZm9ybTpcIuimi+OBvuOBl+OBn1wiLG9wdGlvbnM6W1wi6KaL44KLXCIsXCLogZ7jgY9cIixcIuiqreOCgFwiLFwi6Kmx44GZXCJdLHpoOlwi55yL5LqG5paw6IGe44CCXCIscm9tYWppOlwiTnl1dXN1IG8gbWltYXNoaXRhLlwifSxcbiB7ZW1vamk6XCLwn5qqXCIsc2VudGVuY2VfanA6XCLlhavmmYLjgavlrrbjgpLlh7rjgb7jgZfjgZ/jgIJcIixibGFua19zZW50ZW5jZTpcIuWFq+aZguOBq+WutuOCku+8v++8v++8v+OAglwiLHRhcmdldF9rYW5qaTpcIuWHuuOCi1wiLGRpY3RfZm9ybTpcIuWHuuOCi1wiLHVzZWRfZm9ybTpcIuWHuuOBvuOBl+OBn1wiLG9wdGlvbnM6W1wi5Ye644KLXCIsXCLlhaXjgotcIixcIuW4sOOCi1wiLFwi6KGM44GPXCJdLHpoOlwi5YWr6bue5Ye65LqG6ZaA44CCXCIscm9tYWppOlwiSGFjaGlqaSBuaSBpZSBvIGRlbWFzaGl0YS5cIn0sXG4ge2Vtb2ppOlwi8J+ag1wiLHNlbnRlbmNlX2pwOlwi6Zu76LuK44Gr5LmX44KK44G+44GX44Gf44CCXCIsYmxhbmtfc2VudGVuY2U6XCLpm7vou4rjgavvvL/vvL/vvL/jgIJcIix0YXJnZXRfa2Fuamk6XCLkuZfjgotcIixkaWN0X2Zvcm06XCLkuZfjgotcIix1c2VkX2Zvcm06XCLkuZfjgorjgb7jgZfjgZ9cIixvcHRpb25zOltcIuS5l+OCi1wiLFwi6ZmN44KK44KLXCIsXCLlvoXjgaRcIixcIui1sOOCi1wiXSx6aDpcIuaQreS6humbu+i7iuOAglwiLHJvbWFqaTpcIkRlbnNoYSBuaSBub3JpbWFzaGl0YS5cIn0sXG4ge2Vtb2ppOlwi8J+TjVwiLHNlbnRlbmNlX2pwOlwi5Lmd5pmC44Gr5Lya56S+44Gr552A44GN44G+44GX44Gf44CCXCIsYmxhbmtfc2VudGVuY2U6XCLkuZ3mmYLjgavkvJrnpL7jgavvvL/vvL/vvL/jgIJcIix0YXJnZXRfa2Fuamk6XCLnnYDjgY9cIixkaWN0X2Zvcm06XCLnnYDjgY9cIix1c2VkX2Zvcm06XCLnnYDjgY3jgb7jgZfjgZ9cIixvcHRpb25zOltcIuedgOOBj1wiLFwi6KGM44GPXCIsXCLmnaXjgotcIixcIuWHuuOCi1wiXSx6aDpcIuS5nem7nuWIsOS6huWFrOWPuOOAglwiLHJvbWFqaTpcIkt1amkgbmkga2Fpc2hhIG5pIHRzdWtpbWFzaGl0YS5cIn0sXG4ge2Vtb2ppOlwi8J+SvFwiLHNlbnRlbmNlX2pwOlwi5LuK5pel44KI44GP5YON44GN44G+44GX44Gf44CCXCIsYmxhbmtfc2VudGVuY2U6XCLku4rml6XjgojjgY/vvL/vvL/vvL/jgIJcIix0YXJnZXRfa2Fuamk6XCLlg43jgY9cIixkaWN0X2Zvcm06XCLlg43jgY9cIix1c2VkX2Zvcm06XCLlg43jgY3jgb7jgZfjgZ9cIixvcHRpb25zOltcIuWDjeOBj1wiLFwi5LyR44KAXCIsXCLpgYrjgbZcIixcIuWvneOCi1wiXSx6aDpcIuS7iuWkqeW+iOWKquWKm+WcsOW3peS9nOS6huOAglwiLHJvbWFqaTpcIkt5b3UgeW9rdSBoYXRhcmFraW1hc2hpdGEuXCJ9XX0sXG57dGl0bGU6XCLlrbjnv5Lml6VcIixzdGVwczpbXG4ge2Vtb2ppOlwi8J+TnVwiLHNlbnRlbmNlX2pwOlwi5YWI55Sf44Gr5pel5pys6Kqe44KS57+S44GE44G+44GX44Gf44CCXCIsYmxhbmtfc2VudGVuY2U6XCLlhYjnlJ/jgavml6XmnKzoqp7jgpLvvL/vvL/vvL/jgIJcIix0YXJnZXRfa2Fuamk6XCLnv5LjgYZcIixkaWN0X2Zvcm06XCLnv5LjgYZcIix1c2VkX2Zvcm06XCLnv5LjgYTjgb7jgZfjgZ9cIixvcHRpb25zOltcIue/kuOBhlwiLFwi5pWZ44GI44KLXCIsXCLoqbHjgZlcIixcIuiBnuOBj1wiXSx6aDpcIui3n+iAgeW4q+WtuOS6huaXpeiqnuOAglwiLHJvbWFqaTpcIlNlbnNlaSBuaSBuaWhvbmdvIG8gbmFyYWltYXNoaXRhLlwifSxcbiB7ZW1vamk6XCLwn5OWXCIsc2VudGVuY2VfanA6XCLmvKLlrZfjga7mnKzjgpLoqq3jgb/jgb7jgZfjgZ/jgIJcIixibGFua19zZW50ZW5jZTpcIua8ouWtl+OBruacrOOCku+8v++8v++8v+OAglwiLHRhcmdldF9rYW5qaTpcIuiqreOCgFwiLGRpY3RfZm9ybTpcIuiqreOCgFwiLHVzZWRfZm9ybTpcIuiqreOBv+OBvuOBl+OBn1wiLG9wdGlvbnM6W1wi6Kqt44KAXCIsXCLmm7jjgY9cIixcIuimi+OCi1wiLFwi6LK344GGXCJdLHpoOlwi6K6A5LqG5ryi5a2X5pu444CCXCIscm9tYWppOlwiS2Fuamkgbm8gaG9uIG8geW9taW1hc2hpdGEuXCJ9LFxuIHtlbW9qaTpcIuKcje+4j1wiLHNlbnRlbmNlX2pwOlwi44OO44O844OI44Gr5ryi5a2X44KS5pu444GN44G+44GX44Gf44CCXCIsYmxhbmtfc2VudGVuY2U6XCLjg47jg7zjg4jjgavmvKLlrZfjgpLvvL/vvL/vvL/jgIJcIix0YXJnZXRfa2Fuamk6XCLmm7jjgY9cIixkaWN0X2Zvcm06XCLmm7jjgY9cIix1c2VkX2Zvcm06XCLmm7jjgY3jgb7jgZfjgZ9cIixvcHRpb25zOltcIuabuOOBj1wiLFwi6Kqt44KAXCIsXCLopovjgotcIixcIuWPluOCi1wiXSx6aDpcIuWcqOethuiomOacrOS4iuWvq+S6hua8ouWtl+OAglwiLHJvbWFqaTpcIk5vb3RvIG5pIGthbmppIG8ga2FraW1hc2hpdGEuXCJ9LFxuIHtlbW9qaTpcIvCfkqFcIixzZW50ZW5jZV9qcDpcIuaEj+WRs+OBjOWIhuOBi+OCiuOBvuOBl+OBn+OAglwiLGJsYW5rX3NlbnRlbmNlOlwi5oSP5ZGz44GM77y/77y/77y/44CCXCIsdGFyZ2V0X2thbmppOlwi5YiG44GL44KLXCIsZGljdF9mb3JtOlwi5YiG44GL44KLXCIsdXNlZF9mb3JtOlwi5YiG44GL44KK44G+44GX44GfXCIsb3B0aW9uczpbXCLliIbjgYvjgotcIixcIuefpeOCi1wiLFwi5oCd44GGXCIsXCLoqIDjgYZcIl0semg6XCLmmI7nmb3kuobmhI/mgJ3jgIJcIixyb21hamk6XCJJbWkgZ2Egd2FrYXJpbWFzaGl0YS5cIn0sXG4ge2Vtb2ppOlwi8J+RqeKAjfCfj6tcIixzZW50ZW5jZV9qcDpcIuWPi+mBlOOBq+aVmeOBiOOBpuOBguOBkuOBvuOBl+OBn+OAglwiLGJsYW5rX3NlbnRlbmNlOlwi5Y+L6YGU44Gr77y/77y/77y/44GC44GS44G+44GX44Gf44CCXCIsdGFyZ2V0X2thbmppOlwi5pWZ44GI44KLXCIsZGljdF9mb3JtOlwi5pWZ44GI44KLXCIsdXNlZF9mb3JtOlwi5pWZ44GI44GmXCIsb3B0aW9uczpbXCLmlZnjgYjjgotcIixcIue/kuOBhlwiLFwi5ZG844G2XCIsXCLlvoXjgaRcIl0semg6XCLmlZnkuobmnIvlj4vjgIJcIixyb21hamk6XCJUb21vZGFjaGkgbmkgb3NoaWV0ZSBhZ2VtYXNoaXRhLlwifSxcbiB7ZW1vamk6XCLwn421XCIsc2VudGVuY2VfanA6XCLlsJHjgZfkvJHjgb/jgb7jgZfjgZ/jgIJcIixibGFua19zZW50ZW5jZTpcIuWwkeOBl++8v++8v++8v+OAglwiLHRhcmdldF9rYW5qaTpcIuS8keOCgFwiLGRpY3RfZm9ybTpcIuS8keOCgFwiLHVzZWRfZm9ybTpcIuS8keOBv+OBvuOBl+OBn1wiLG9wdGlvbnM6W1wi5LyR44KAXCIsXCLlg43jgY9cIixcIuWvneOCi1wiLFwi6YGK44G2XCJdLHpoOlwi5LyR5oGv5LqG5LiA5LiL44CCXCIscm9tYWppOlwiU3Vrb3NoaSB5YXN1bWltYXNoaXRhLlwifV19XG5dLFxuYXNzb2NSYXc6W1xuXCLpo5/jgbnjgot844Gf44G544KLfOmjn+OBueeJqSzjgZ/jgbnjgoLjga4s6aOf54mpO+mjn+OBueaWuSzjgZ/jgbnjgYvjgZ8s5ZCD5rOVO+mjn+OBuemBjuOBjizjgZ/jgbnjgZnjgY4s5ZCD5aSq5aSaXCIsXG5cIumjsuOCgHzjga7jgoB86aOy44G/54mpLOOBruOBv+OCguOBrizpo7Lmlpk76aOy44G/5rC0LOOBruOBv+OBv+OBmizpo7LnlKjmsLQ76aOy44G/5LyaLOOBruOBv+OBi+OBhCzllp3phZLogZrmnINcIixcblwi6KGM44GPfOOBhOOBj3zooYzjgY3mlrks44GE44GN44GL44GfLOWOu+eahOaWueazlTvooYzjgY3lhYgs44GE44GN44GV44GNLOebrueahOWcsDvooYzjgY3mraLjgb7jgoos44GE44GN44Gp44G+44KKLOatu+i3r1wiLFxuXCLopovjgot844G/44KLfOimi+aWuSzjgb/jgYvjgZ8s55yL5rOVO+imi+mAgeOCiizjgb/jgYrjgY/jgoos6YCB6KGMO+imi+OBpOOBkeOCiyzjgb/jgaTjgZHjgoss5om+5YiwXCIsXG5cIuiBnuOBj3zjgY3jgY986IGe44GT44GI44KLLOOBjeOBk+OBiOOCiyzogb3lvpfopos76IGe44GN5Y+W44KKLOOBjeOBjeOBqOOCiizogb3lj5Y76IGe44GN5omLLOOBjeOBjeOBpizogb3ogIVcIixcblwi6Kmx44GZfOOBr+OBquOBmXzoqbHjgZflkIjjgYQs44Gv44Gq44GX44GC44GELOiojuirljvoqbHjgZfmlrks44Gv44Gq44GX44GL44GfLOiqquipseaWueW8jzvoqbHjgZflo7As44Gv44Gq44GX44GU44GILOiqquipseiBslwiLFxuXCLoqq3jgoB844KI44KAfOiqreOBv+aWuSzjgojjgb/jgYvjgZ8s6K6A5rOVO+iqreOBv+eJqSzjgojjgb/jgoLjga4s6K6A54mpO+iqreOBv+abuOOBjSzjgojjgb/jgYvjgY0s6K6A5a+rXCIsXG5cIuabuOOBj3zjgYvjgY985pu444GN5pa5LOOBi+OBjeOBi+OBnyzlr6vms5U75pu444GN5Y+W44KKLOOBi+OBjeOBqOOCiizogb3lr6s75pu444GN6L6844G/LOOBi+OBjeOBk+OBvyzlr6vlhaVcIixcblwi6LK344GGfOOBi+OBhnzosrfjgYTniaks44GL44GE44KC44GuLOizvOeJqTvosrfjgYTmiYss44GL44GE44GmLOiyt+aWuTvosrfjgYTmlrks44GL44GE44GL44GfLOiyt+azlVwiLFxuXCLlo7Ljgot844GG44KLfOWjsuOCiuWgtCzjgYbjgorjgbAs6LOj5aC0O+WjsuOCiuWIh+OCjCzjgYbjgorjgY3jgows6LOj5a6MO+WjsuOCiuaJiyzjgYbjgorjgaYs6LOj5pa5XCIsXG5cIuadpeOCi3zjgY/jgot85Ye65p2l44KLLOOBp+OBjeOCiyzog73lpKA75Ye65p2l5LqLLOOBp+OBjeOBlOOBqCzkuovku7Y75Ye65p2l5LiK44GM44KLLOOBp+OBjeOBguOBjOOCiyzlrozmiJBcIixcblwi5biw44KLfOOBi+OBiOOCi3zluLDjgorpgZMs44GL44GI44KK44G/44GhLOWbnuWutueahOi3rzvluLDjgorpmpss44GL44GI44KK44GO44KPLOiHqOi1sOS5i+mamzvml6XluLDjgoos44Gy44GM44GI44KKLOeVtuWkqeS+huWbnlwiLFxuXCLotbfjgY3jgot844GK44GN44KLfOaXqei1t+OBjSzjga/jgoTjgYrjgY0s5pep6LW3O+i1t+OBjeS4iuOBjOOCiyzjgYrjgY3jgYLjgYzjgoss6LW36LqrO+Wvnei1t+OBjSzjga3jgYrjgY0s5Ymb552h6YaSXCIsXG5cIuWvneOCi3zjga3jgot85a+d5Z2KLOOBreOBvOOBhiznnaHpgY7poK075pi85a+dLOOBsuOCi+OBrSzljYjnnaE75a+d6KiALOOBreOBlOOBqCzlpKLoqbFcIixcblwi5YON44GPfOOBr+OBn+OCieOBj3zlg43jgY3ogIUs44Gv44Gf44KJ44GN44KC44GuLOWLpOWLnueahOS6ujvlg43jgY3miYss44Gv44Gf44KJ44GN44GmLOWLnuWLleWKmzvlg43jgY3mlrks44Gv44Gf44KJ44GN44GL44GfLOW3peS9nOaWueW8j1wiLFxuXCLkvJHjgoB844KE44GZ44KAfOS8keOBv+aZgumWkyzjgoTjgZnjgb/jgZjjgYvjgpMs5LyR5oGv5pmC6ZaTO+Wkj+S8keOBvyzjgarjgaTjgoTjgZnjgb8s5pqR5YGHO+aYvOS8keOBvyzjgbLjgovjgoTjgZnjgb8s5Y2I5LyRXCIsXG5cIuS8muOBhnzjgYLjgYZ85Ye65Lya44GELOOBp+OBguOBhCznm7jpgYc75beh44KK5Lya44GGLOOCgeOBkOOCiuOBguOBhizpgoLpgIU756uL44Gh5Lya44GELOOBn+OBoeOBguOBhCzliLDloLTopovorYlcIixcblwi5L2c44KLfOOBpOOBj+OCi3zmiYvkvZzjgoos44Gm44Gl44GP44KKLOaJi+W3peijveS9nDvkvZzjgormlrks44Gk44GP44KK44GL44GfLOWBmuazlTvkvZzjgoroqbEs44Gk44GP44KK44Gw44Gq44GXLOe3qOmAoOeahOaVheS6i1wiLFxuXCLkvb/jgYZ844Gk44GL44GGfOS9v+OBhOaWuSzjgaTjgYvjgYTjgYvjgZ8s55So5rOVO+S9v+OBhOmBkyzjgaTjgYvjgYTjgb/jgaEs55So6YCUO+S9v+OBhOaNqOOBpizjgaTjgYvjgYTjgZnjgaYs55So5a6M5Y2z5LifXCIsXG5cIuW+heOBpHzjgb7jgaR85b6F44Gh5ZCI44KP44GbLOOBvuOBoeOBguOCj+OBmyzntITlrprnorDpnaI75b6F44Gh5pmC6ZaTLOOBvuOBoeOBmOOBi+OCkyznrYnlvoXmmYLplpM75b6F44Gh5Lq6LOOBvuOBoeOBs+OBqCznrYnlgJnnmoTkurpcIixcblwi5oyB44GkfOOCguOBpHzmjIHjgaHniaks44KC44Gh44KC44GuLOmaqOi6q+eJqeWTgTvmiYvmjIHjgaEs44Gm44KC44GhLOaJi+mgreaMgeaciTvmsJfmjIHjgaEs44GN44KC44GhLOW/g+aDhVwiLFxuXCLlj5bjgot844Go44KLfOWPl+OBkeWPluOCiyzjgYbjgZHjgajjgoss5pS25LiLO+WPluOCiua2iOOBmSzjgajjgorjgZHjgZks5Y+W5raIO+WPluOCiuWHuuOBmSzjgajjgorjgaDjgZks5Y+W5Ye6XCIsXG5cIumWi+OBkeOCi3zjgYLjgZHjgot86ZaL44GR6ZaJ44KBLOOBguOBkeOBl+OCgSzplovpl5w76ZaL44GPLOOBsuOCieOBjyzmiZPplos76KaL6ZaL44GPLOOBv+OBsuOCieOBjyznnZzlpKdcIixcblwi6ZaJ44KB44KLfOOBl+OCgeOCi3zplonjgb7jgoss44GX44G+44KLLOmXnOS4ijvplonjgZjjgoss44Go44GY44KLLOmWieWQiDvplovjgZHplonjgoEs44GC44GR44GX44KBLOmWi+mXnFwiLFxuXCLlhaXjgot844Gv44GE44KLfOWFpeOCiuWPoyzjgYTjgorjgZDjgaEs5YWl5Y+jO+WFpeOCjOeJqSzjgYTjgozjgoLjga4s5a655ZmoO+aJi+OBq+WFpeOCiyzjgabjgavjga/jgYTjgoss5Yiw5omLXCIsXG5cIuWHuuOCi3zjgafjgot85Ye65Y+jLOOBp+OBkOOBoSzlh7rlj6M75Ye65YWl44KKLOOBp+OBhOOCiizlh7rlhaU75pel44Gu5Ye6LOOBsuOBruOBpyzml6Xlh7pcIixcblwi5LmX44KLfOOBruOCi3zkuZfjgorniaks44Gu44KK44KC44GuLOS6pOmAmuW3peWFtzvkuZfjgorloLQs44Gu44KK44GwLOS5mOi7iuiZlTvkuZfjgormj5vjgYgs44Gu44KK44GL44GILOi9ieS5mFwiLFxuXCLpmY3jgorjgot844GK44KK44KLfOS5l+OCiumZjeOCiizjga7jgorjgYrjgoos5LiK5LiL6LuKO+mZjeOCiuWPoyzjgYrjgorjgZDjgaEs5LiL6LuK5Y+jO+mZjeOCiuWgtCzjgYrjgorjgbAs5LiL6LuK6JmVXCIsXG5cIuatqeOBj3zjgYLjgovjgY985q2p44GN5pa5LOOBguOCi+OBjeOBi+OBnyzotbDot6/mlrnlvI875q2p44GN5Zue44KLLOOBguOCi+OBjeOBvuOCj+OCiyzotbDkvobotbDljrs75q2p44G/5a+E44KLLOOBguOChuOBv+OCiOOCiyzpnaDov5FcIixcblwi6LWw44KLfOOBr+OBl+OCi3zotbDjgormlrks44Gv44GX44KK44GL44GfLOi3keazlTvotbDjgorlm57jgoss44Gv44GX44KK44G+44KP44KLLOi3keS+hui3keWOuzvotbDjgormm7jjgY0s44Gv44GX44KK44GM44GNLOa9puiNieabuOWvq1wiLFxuXCLpgYrjgbZ844GC44Gd44G2fOmBiuOBs+aWuSzjgYLjgZ3jgbPjgYvjgZ8s546p5rOVO+mBiuOBs+WgtCzjgYLjgZ3jgbPjgbAs6YGK5qiC5aC0O+mBiuOBs+ebuOaJiyzjgYLjgZ3jgbPjgYLjgYTjgaYs546p5Ly0XCIsXG5cIuiogOOBhnzjgYTjgYZ86KiA44GE5pa5LOOBhOOBhOOBi+OBnyzoqqrms5U76KiA44GE6KizLOOBhOOBhOOCj+OBkSzol4nlj6M754us44KK6KiALOOBsuOBqOOCiuOBlOOBqCzoh6roqIDoh6roqp5cIixcblwi5oCd44GGfOOBiuOCguOBhnzmgJ3jgYTlh7os44GK44KC44GE44GnLOWbnuaGtjvmgJ3jgYTjgoTjgoos44GK44KC44GE44KE44KKLOmrlOiyvDvmgJ3jgYTliIfjgoos44GK44KC44GE44GN44KKLOeboeaDheWcsFwiLFxuXCLnn6Xjgot844GX44KLfOefpeOCiuWQiOOBhCzjgZfjgorjgYLjgYQs54af5Lq6O+eJqeefpeOCiizjgoLjga7jgZfjgoos5Y2a5a2455qE5Lq6O+efpeOCieOBmyzjgZfjgonjgZss6YCa55+lXCIsXG5cIueri+OBpHzjgZ/jgaR856uL44Gh5LiK44GM44KLLOOBn+OBoeOBguOBjOOCiyznq5notbfkvoY756uL44Gh5q2i44G+44KLLOOBn+OBoeOBqeOBvuOCiyzlgZzkuIvohbPmraU75b2556uL44GkLOOChOOBj+OBoOOBpCzmnInnlKhcIixcblwi5bqn44KLfOOBmeOCj+OCi3zluqfjgormlrks44GZ44KP44KK44GL44GfLOWdkOazlTvluqfjgorovrzjgoAs44GZ44KP44KK44GT44KALOWdkOS4i+S4jeWLlTvluqfjgorlv4PlnLAs44GZ44KP44KK44GU44GT44GhLOWdkOi1t+S+hueahOaEn+imulwiLFxuXCLkvY/jgoB844GZ44KAfOS9j+OBvuOBhCzjgZnjgb7jgYQs5L2P6JmVO+S9j+OBv+W/g+WcsCzjgZnjgb/jgZTjgZPjgaEs5L2P6LW35L6G55qE5oSf6Ka6O+S9j+OBv+i+vOOBvyzjgZnjgb/jgZPjgb8s5L2P5Zyo5bel5L2c6JmVXCIsXG5cIuazs+OBkHzjgYrjgojjgZB85rOz44GO5pa5LOOBiuOCiOOBjuOBi+OBnyzmuLjms5U75rOz44GO5omLLOOBiuOCiOOBjuOBpizmuLjms7PogIU75qiq5rOz44GOLOOCiOOBk+OBiuOCiOOBjizlgbTms7NcIixcblwi5rSX44GGfOOBguOCieOBhnzmiYvmtJfjgYQs44Gm44GC44KJ44GELOa0l+aJizvmtJfjgYTniaks44GC44KJ44GE44KC44GuLOW+hea0l+eahOadseilvzvnmr/mtJfjgYQs44GV44KJ44GC44KJ44GELOa0l+eil1wiLFxuXCLmlZnjgYjjgot844GK44GX44GI44KLfOaVmeOBiOaWuSzjgYrjgZfjgYjjgYvjgZ8s5pWZ5rOVO+aVmeOBiOWtkCzjgYrjgZfjgYjjgZQs5a2455SfO+aVmeOBiOi+vOOCgCzjgYrjgZfjgYjjgZPjgoAs54GM6Ly4XCIsXG5cIue/kuOBhnzjgarjgonjgYZ857+S44GE5LqLLOOBquOCieOBhOOBlOOBqCzmiY3ol53oqrI757+S44GE5aeL44KBLOOBquOCieOBhOOBr+OBmOOCgSzliZvplovlp4vlrbg76KaL57+S44GGLOOBv+OBquOCieOBhizopovnv5JcIixcblwi5ZG844G2fOOCiOOBtnzlkbzjgbPlh7rjgZks44KI44Gz44Gg44GZLOWPq+WHuuS+hjvlkbzjgbPmraLjgoHjgoss44KI44Gz44Go44KB44KLLOWPq+S9jzvlkbzjgbPlkI0s44KI44Gz44GqLOeoseWRvFwiLFxuXCLmrbvjgax844GX44GsfOatu+OBq+eJqeeLguOBhCzjgZfjgavjgoLjga7jgZDjgovjgYQs5ou85ZG9O+atu+OBq+mamyzjgZfjgavjgY7jgo8s6Ieo57WCO+atu+OBq+WIpeOCjCzjgZfjgavjgo/jgYvjgows5q275YilXCIsXG5cIuWIh+OCi3zjgY3jgot85YiH44KK5Y+W44KLLOOBjeOCiuOBqOOCiyzliarkuIs75YiH44KK5pu/44GI44KLLOOBjeOCiuOBi+OBiOOCiyzliIfmj5s75YiH44KK6IqxLOOBjeOCiuOBsOOBqizliIfoirFcIixcblwi552A44KLfOOBjeOCi3znnYDniaks44GN44KC44GuLOWSjOacjTvnnYDmm7/jgYjjgoss44GN44GM44GI44KLLOaPm+iho+acjTvnnYDjgZPjgarjgZcs44GN44GT44Gq44GXLOepv+aQrVwiLFxuXCLnnYDjgY9844Gk44GPfOedgOOBjeasoeesrCzjgaTjgY3jgZfjgaDjgYQs5LiA5Yiw5bCxO+ihjOOBjeedgOOBjyzjgYTjgY3jgaTjgY8s5oq16YGUO+iQveOBoeedgOOBjyzjgYrjgaHjgaTjgY8s5Ya36Z2c5LiL5L6GXCIsXG5cIuOBmeOCi3zjgZnjgot85LuV5pa5LOOBl+OBi+OBnyzmlrnms5U75LuV5LqLLOOBl+OBlOOBqCzlt6XkvZw75LuV57WE44G/LOOBl+OBj+OBvyzntZDmp4tcIixcblwi5YiG44GL44KLfOOCj+OBi+OCi3zliIbjgZHmlrks44KP44GR44GL44GfLOWIhuazlTvliIbjgYvjgozpgZMs44KP44GL44KM44G/44GhLOWylOi3rzvliIbjgYvjgaHlkIjjgYYs44KP44GL44Gh44GC44GGLOWIhuS6q1wiLFxuXCLmrYzjgYZ844GG44Gf44GGfOatjOWjsCzjgYbjgZ/jgZTjgYgs5q2M6IGyO+atjOOBhOaJiyzjgYbjgZ/jgYTjgaYs5q2M5omLO+atjOOBhOaWuSzjgYbjgZ/jgYTjgYvjgZ8s5ZSx5rOVXCIsXG5cIuaKvOOBmXzjgYrjgZl85oq844GX5YWl44KMLOOBiuOBl+OBhOOCjCzlo4Hmq6U75oq844GX5LuY44GR44KLLOOBiuOBl+OBpOOBkeOCiyzlvLfliqA75oq844GV44GI44KLLOOBiuOBleOBiOOCiyzmjInkvY9cIlxuXVxufTsiXX0=