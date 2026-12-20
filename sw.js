const CACHE_NAME = "kunyomi-trainer-v34";
const CORE_ASSETS = [
	"./",
	"./index.html",
	"./css/style.css",
	"./js/shared.js",
	"./js/app-services.js",
	"./js/data-manager.js",
	"./js/audio.js",
	"./js/mode-card.js",
	"./js/mode-quiz.js",
	"./js/mode-story.js",
	"./js/mode-stats.js",
	"./js/app.js",
	"./manifest.json",
	"./icon.svg",
	"./icon-192.png",
	"./icon-512.png",
	"./data/verbs.js",
	"./img/v_001_taberu_small.jpg",
	"./img/v_002_nomu_small.jpg",
	"./img/v_003_iku_small.jpg",
	"./img/v_004_miru_small.jpg",
	"./img/v_005_kiku_small.jpg",
	"./img/v_006_hanasu_small.jpg",
	"./img/v_007_yomu_small.jpg",
	"./img/v_008_kaku_small.jpg",
	"./img/v_009_kau_small.jpg",
	"./img/v_010_uru_small.jpg",
	"./img/v_011_kuru_small.jpg",
	"./img/v_012_kaeru_small.jpg",
	"./img/v_013_okiru_small.jpg",
	"./img/v_014_neru_small.jpg",
	"./img/v_015_hataraku_small.jpg",
	"./img/v_016_yasumu_small.jpg",
	"./img/v_017_au_small.jpg",
	"./img/v_018_tsukuru_small.jpg",
	"./img/v_019_tsukau_small.jpg",
	"./img/v_020_matsu_small.jpg",
	"./img/v_021_motsu_small.jpg",
	"./img/v_022_toru_small.jpg",
	"./img/v_023_akeru_small.jpg",
	"./img/v_024_shimeru_small.jpg",
	"./img/v_025_hairu_small.jpg",
	"./img/v_026_deru_small.jpg",
	"./img/v_027_noru_small.jpg",
	"./img/v_028_oriru_small.jpg",
	"./img/v_029_aruku_small.jpg",
	"./img/v_030_hashiru_small.jpg",
	"./img/v_031_asobu_small.jpg",
	"./img/v_032_iu_small.jpg",
	"./img/v_033_omou_small.jpg",
	"./img/v_034_shiru_small.jpg",
	"./img/v_035_tatsu_small.jpg",
	"./img/v_036_suwaru_small.jpg",
	"./img/v_037_sumu_small.jpg",
	"./img/v_038_oyogu_small.jpg",
	"./img/v_039_arau_small.jpg",
	"./img/v_040_oshieru_small.jpg",
	"./img/v_041_narau_small.jpg",
	"./img/v_042_yobu_small.jpg",
	"./img/v_043_shinu_small.jpg",
	"./img/v_044_kiru_small.jpg",
	"./img/v_045_kiru_small.jpg",
	"./img/v_046_tsuku_small.jpg",
	"./img/v_047_suru_small.jpg",
	"./img/v_048_wakaru_small.jpg",
	"./img/v_049_utau_small.jpg",
	"./img/v_050_osu_small.jpg"
];
self.addEventListener("install", (event) => {
	event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS.map((asset) => new Request(asset, { cache: "reload" }))).then(() => self.skipWaiting())));
});
self.addEventListener("activate", (event) => {
	event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("message", (event) => {
	if (event.data && event.data.type === "SKIP_WAITING") {
		self.skipWaiting();
	}
});
self.addEventListener("fetch", (event) => {
	const req = event.request;
	if (req.method !== "GET") return;
	const url = new URL(req.url);
	if (url.origin !== self.location.origin) return;
	// Skip Vite dev-server internals so live preview HMR/client scripts are never cached
	if (url.pathname.startsWith("/@vite") || url.pathname.startsWith("/@fs") || url.pathname.startsWith("/node_modules")) {
		return;
	}
	// Network-first with cache fallback for HTML navigations & external data banks
	// so edits to data/verbs.js apply immediately when online,
	// while still working 100% offline from cache.
	const isNetworkFirst = req.mode === "navigate" || url.pathname.endsWith("/index.html") || url.pathname.endsWith("/") || url.pathname.endsWith("/manifest.json") || url.pathname.includes("/data/") || url.pathname.includes("/css/") || url.pathname.includes("/js/");
	if (isNetworkFirst) {
		event.respondWith(fetch(req).then((res) => {
			if (res && res.status === 200 && res.type === "basic") {
				const copy = res.clone();
				caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
			}
			return res;
		}).catch(() => caches.match(req, { ignoreSearch: true }).then((cached) => {
			if (cached) return cached;
			if (req.mode === "navigate") {
				return caches.match("./index.html") || caches.match("./");
			}
			return new Response("", {
				status: 503,
				statusText: "Offline"
			});
		})));
		return;
	}
	// Cache-first with background refresh for icons and other static assets
	event.respondWith(caches.match(req, { ignoreSearch: true }).then((cached) => {
		const fetchPromise = fetch(req).then((res) => {
			if (res && res.status === 200 && res.type === "basic") {
				const copy = res.clone();
				caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
			}
			return res;
		}).catch(() => null);
		return cached || fetchPromise;
	}));
});
