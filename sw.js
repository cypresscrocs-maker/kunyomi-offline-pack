const CACHE_NAME = "kunyomi-trainer-v29";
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
	const isNetworkFirst = req.mode === "navigate" || url.pathname.endsWith("/index.html") || url.pathname.endsWith("/") || url.pathname.endsWith("/manifest.json") || url.pathname.includes("/data/");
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

//# sourceMappingURL=data:application/json;base64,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Q0FBQztHQUM5RTtHQUNBLE9BQU87RUFDVCxDQUFDLENBQUMsQ0FDRCxZQUFZLElBQUk7RUFFbkIsT0FBTyxVQUFVO0NBQ25CLENBQUMsQ0FDSDtBQUNGLENBQUMiLCJuYW1lcyI6W10sInNvdXJjZXMiOlsic3cuanMiXSwidmVyc2lvbiI6Mywic291cmNlc0NvbnRlbnQiOlsiY29uc3QgQ0FDSEVfTkFNRSA9ICdrdW55b21pLXRyYWluZXItdjInO1xuY29uc3QgQ09SRV9BU1NFVFMgPSBbXG4gICcuLycsXG4gICcuL2luZGV4Lmh0bWwnLFxuICAnLi9tYW5pZmVzdC5qc29uJyxcbiAgJy4vaWNvbi5zdmcnLFxuICAnLi9pY29uLTE5Mi5wbmcnLFxuICAnLi9pY29uLTUxMi5wbmcnLFxuICAnLi9kYXRhL3ZlcmJzLmpzJyxcbiAgJy4vZGF0YS9hcnQuanMnXG5dO1xuXG5zZWxmLmFkZEV2ZW50TGlzdGVuZXIoJ2luc3RhbGwnLCAoZXZlbnQpID0+IHtcbiAgZXZlbnQud2FpdFVudGlsKFxuICAgIGNhY2hlcy5vcGVuKENBQ0hFX05BTUUpXG4gICAgICAudGhlbigoY2FjaGUpID0+XG4gICAgICAgIFByb21pc2UuYWxsKFxuICAgICAgICAgIENPUkVfQVNTRVRTLm1hcCgoYXNzZXQpID0+XG4gICAgICAgICAgICBjYWNoZS5hZGQobmV3IFJlcXVlc3QoYXNzZXQsIHsgY2FjaGU6ICdyZWxvYWQnIH0pKS5jYXRjaCgoKSA9PiBudWxsKVxuICAgICAgICAgIClcbiAgICAgICAgKVxuICAgICAgKVxuICAgICAgLnRoZW4oKCkgPT4gc2VsZi5za2lwV2FpdGluZygpKVxuICApO1xufSk7XG5cbnNlbGYuYWRkRXZlbnRMaXN0ZW5lcignYWN0aXZhdGUnLCAoZXZlbnQpID0+IHtcbiAgZXZlbnQud2FpdFVudGlsKFxuICAgIGNhY2hlcy5rZXlzKClcbiAgICAgIC50aGVuKChrZXlzKSA9PlxuICAgICAgICBQcm9taXNlLmFsbChcbiAgICAgICAgICBrZXlzLmZpbHRlcigoa2V5KSA9PiBrZXkgIT09IENBQ0hFX05BTUUpLm1hcCgoa2V5KSA9PiBjYWNoZXMuZGVsZXRlKGtleSkpXG4gICAgICAgIClcbiAgICAgIClcbiAgICAgIC50aGVuKCgpID0+IHNlbGYuY2xpZW50cy5jbGFpbSgpKVxuICApO1xufSk7XG5cbnNlbGYuYWRkRXZlbnRMaXN0ZW5lcignbWVzc2FnZScsIChldmVudCkgPT4ge1xuICBpZiAoZXZlbnQuZGF0YSAmJiBldmVudC5kYXRhLnR5cGUgPT09ICdTS0lQX1dBSVRJTkcnKSB7XG4gICAgc2VsZi5za2lwV2FpdGluZygpO1xuICB9XG59KTtcblxuc2VsZi5hZGRFdmVudExpc3RlbmVyKCdmZXRjaCcsIChldmVudCkgPT4ge1xuICBjb25zdCByZXEgPSBldmVudC5yZXF1ZXN0O1xuICBpZiAocmVxLm1ldGhvZCAhPT0gJ0dFVCcpIHJldHVybjtcblxuICBjb25zdCB1cmwgPSBuZXcgVVJMKHJlcS51cmwpO1xuICBpZiAodXJsLm9yaWdpbiAhPT0gc2VsZi5sb2NhdGlvbi5vcmlnaW4pIHJldHVybjtcblxuICAvLyBTa2lwIFZpdGUgZGV2LXNlcnZlciBpbnRlcm5hbHMgc28gbGl2ZSBwcmV2aWV3IEhNUi9jbGllbnQgc2NyaXB0cyBhcmUgbmV2ZXIgY2FjaGVkXG4gIGlmIChcbiAgICB1cmwucGF0aG5hbWUuc3RhcnRzV2l0aCgnL0B2aXRlJykgfHxcbiAgICB1cmwucGF0aG5hbWUuc3RhcnRzV2l0aCgnL0BmcycpIHx8XG4gICAgdXJsLnBhdGhuYW1lLnN0YXJ0c1dpdGgoJy9ub2RlX21vZHVsZXMnKVxuICApIHtcbiAgICByZXR1cm47XG4gIH1cblxuICAvLyBOZXR3b3JrLWZpcnN0IHdpdGggY2FjaGUgZmFsbGJhY2sgZm9yIEhUTUwgbmF2aWdhdGlvbnMgJiBleHRlcm5hbCBkYXRhIGJhbmtzXG4gIC8vIHNvIGVkaXRzIHRvIGRhdGEvdmVyYnMuanMgb3IgZGF0YS9hcnQuanMgYXBwbHkgaW1tZWRpYXRlbHkgd2hlbiBvbmxpbmUsXG4gIC8vIHdoaWxlIHN0aWxsIHdvcmtpbmcgMTAwJSBvZmZsaW5lIGZyb20gY2FjaGUuXG4gIGNvbnN0IGlzTmV0d29ya0ZpcnN0ID1cbiAgICByZXEubW9kZSA9PT0gJ25hdmlnYXRlJyB8fFxuICAgIHVybC5wYXRobmFtZS5lbmRzV2l0aCgnL2luZGV4Lmh0bWwnKSB8fFxuICAgIHVybC5wYXRobmFtZS5lbmRzV2l0aCgnLycpIHx8XG4gICAgdXJsLnBhdGhuYW1lLmVuZHNXaXRoKCcvbWFuaWZlc3QuanNvbicpIHx8XG4gICAgdXJsLnBhdGhuYW1lLmluY2x1ZGVzKCcvZGF0YS8nKTtcblxuICBpZiAoaXNOZXR3b3JrRmlyc3QpIHtcbiAgICBldmVudC5yZXNwb25kV2l0aChcbiAgICAgIGZldGNoKHJlcSlcbiAgICAgICAgLnRoZW4oKHJlcykgPT4ge1xuICAgICAgICAgIGlmIChyZXMgJiYgcmVzLnN0YXR1cyA9PT0gMjAwICYmIHJlcy50eXBlID09PSAnYmFzaWMnKSB7XG4gICAgICAgICAgICBjb25zdCBjb3B5ID0gcmVzLmNsb25lKCk7XG4gICAgICAgICAgICBjYWNoZXMub3BlbihDQUNIRV9OQU1FKS50aGVuKChjYWNoZSkgPT4gY2FjaGUucHV0KHJlcSwgY29weSkpLmNhdGNoKCgpID0+IHt9KTtcbiAgICAgICAgICB9XG4gICAgICAgICAgcmV0dXJuIHJlcztcbiAgICAgICAgfSlcbiAgICAgICAgLmNhdGNoKCgpID0+XG4gICAgICAgICAgY2FjaGVzLm1hdGNoKHJlcSwgeyBpZ25vcmVTZWFyY2g6IHRydWUgfSkudGhlbigoY2FjaGVkKSA9PiB7XG4gICAgICAgICAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgICAgICAgICAgaWYgKHJlcS5tb2RlID09PSAnbmF2aWdhdGUnKSB7XG4gICAgICAgICAgICAgIHJldHVybiBjYWNoZXMubWF0Y2goJy4vaW5kZXguaHRtbCcpIHx8IGNhY2hlcy5tYXRjaCgnLi8nKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJldHVybiBuZXcgUmVzcG9uc2UoJycsIHsgc3RhdHVzOiA1MDMsIHN0YXR1c1RleHQ6ICdPZmZsaW5lJyB9KTtcbiAgICAgICAgICB9KVxuICAgICAgICApXG4gICAgKTtcbiAgICByZXR1cm47XG4gIH1cblxuICAvLyBDYWNoZS1maXJzdCB3aXRoIGJhY2tncm91bmQgcmVmcmVzaCBmb3IgaWNvbnMgYW5kIG90aGVyIHN0YXRpYyBhc3NldHNcbiAgZXZlbnQucmVzcG9uZFdpdGgoXG4gICAgY2FjaGVzLm1hdGNoKHJlcSwgeyBpZ25vcmVTZWFyY2g6IHRydWUgfSkudGhlbigoY2FjaGVkKSA9PiB7XG4gICAgICBjb25zdCBmZXRjaFByb21pc2UgPSBmZXRjaChyZXEpXG4gICAgICAgIC50aGVuKChyZXMpID0+IHtcbiAgICAgICAgICBpZiAocmVzICYmIHJlcy5zdGF0dXMgPT09IDIwMCAmJiByZXMudHlwZSA9PT0gJ2Jhc2ljJykge1xuICAgICAgICAgICAgY29uc3QgY29weSA9IHJlcy5jbG9uZSgpO1xuICAgICAgICAgICAgY2FjaGVzLm9wZW4oQ0FDSEVfTkFNRSkudGhlbigoY2FjaGUpID0+IGNhY2hlLnB1dChyZXEsIGNvcHkpKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgICAgICAgfVxuICAgICAgICAgIHJldHVybiByZXM7XG4gICAgICAgIH0pXG4gICAgICAgIC5jYXRjaCgoKSA9PiBudWxsKTtcblxuICAgICAgcmV0dXJuIGNhY2hlZCB8fCBmZXRjaFByb21pc2U7XG4gICAgfSlcbiAgKTtcbn0pO1xuIl19