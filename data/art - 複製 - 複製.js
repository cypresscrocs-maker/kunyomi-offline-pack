/* 訓讀動詞・音漢字訓練 — 手繪動作插圖引擎 v1
統一人物系統：同一個簡筆小人演出 50 個動詞的「動作」。
由 index.html 以 <script src="data/art.js"> 載入（file:// 可用）。 */
(function() {
	"use strict";
	var CSS = `
.jart{--ai:#2B2724;--ab:#4E6B7C;--ar:#F7F2E4;--as:#F0D9C0;--aw:#B98A4E;--av:#C8503C;--am:#D99A2B;--ag:#6E8F5E;--at:#4F8A86;--ap:#FBF9F4;--st:#9AA7AE;
  display:block;width:100%;height:100%;overflow:visible}
.jart .ln{fill:none;stroke:var(--ai);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.jart .tk{stroke-width:5}
.jart .th{stroke-width:1.9}
.jart .skin{fill:var(--as);stroke:var(--ai);stroke-width:3}
.jart .inkf{fill:var(--ai)}
.jart .cloth{fill:var(--ab);fill-opacity:.18;stroke:var(--ai);stroke-width:3;stroke-linejoin:round}
.jart .blush{fill:var(--av);opacity:.22}
.jart .halo{fill:var(--ab);opacity:.10}
.jart .rice{fill:var(--ar);stroke:var(--ai);stroke-width:1.9;stroke-linejoin:round}
.jart .wood{stroke:var(--aw);stroke-width:2.6}
.jart .woodf{fill:var(--aw);stroke:var(--ai);stroke-width:2.4}
.jart .bowlf{fill:var(--ab);stroke:var(--ai);stroke-width:3;stroke-linejoin:round}
.jart .papf{fill:var(--ap);stroke:var(--ai);stroke-width:2.6;stroke-linejoin:round}
.jart .metf{fill:var(--st);stroke:var(--ai);stroke-width:2.4;stroke-linejoin:round}
.jart .liq{fill:var(--at);opacity:.75}
.jart .redf{fill:var(--av)}
.jart .warmf{fill:var(--am)}
.jart .grnf{fill:var(--ag)}
.jart .warm{stroke:var(--am)}
.jart .red{stroke:var(--av)}
.jart .blue{stroke:var(--ab)}
.jart .green{stroke:var(--ag)}
.jart .teal{stroke:var(--at)}
.jart .soft{opacity:.45}
.jart .dash{stroke-dasharray:5 7}
.jart .m-bob{animation:jbob var(--d,2.6s) ease-in-out infinite}
.jart .m-bob2{animation:jbob2 var(--d,2.6s) ease-in-out infinite}
.jart .m-swing{transform-box:view-box;transform-origin:var(--o);animation:jswing var(--d,2.6s) ease-in-out infinite}
.jart .m-bite{animation:jbite var(--d,2.6s) linear infinite}
.jart .m-chew{transform-box:fill-box;transform-origin:center;animation:jchew var(--d,2.6s) ease-in-out infinite}
.jart .m-tilt{transform-box:fill-box;transform-origin:bottom center;animation:jtilt var(--d,2.6s) ease-in-out infinite}
.jart .m-float{transform-box:fill-box;transform-origin:center;animation:jfloat var(--d,2.6s) ease-out infinite}
.jart .m-rise{transform-box:fill-box;transform-origin:bottom center;animation:jrise var(--d,2.6s) ease-out infinite}
.jart .m-pop{transform-box:fill-box;transform-origin:center;animation:jpop var(--d,2.6s) ease-out infinite}
.jart .m-flow{animation:jflow var(--d,2.6s) linear infinite}
.jart .m-slide{transform-box:view-box;animation:jslide var(--d,2.6s) ease-in-out infinite}
.jart .m-in{transform-box:view-box;animation:jin var(--d,2.6s) ease-in-out infinite}
.jart .m-out{transform-box:view-box;animation:jout var(--d,2.6s) ease-in-out infinite}
.jart .m-legL{transform-box:view-box;transform-origin:var(--o);animation:jleg var(--d,2.6s) ease-in-out infinite}
.jart .m-legR{transform-box:view-box;transform-origin:var(--o);animation:jleg var(--d,2.6s) ease-in-out infinite;animation-delay:calc(var(--d,2.6s) / -2)}
.jart .m-wave{transform-box:fill-box;transform-origin:center;animation:jwave var(--d,2.6s) ease-in-out infinite}
.jart .m-open{transform-box:view-box;transform-origin:var(--o);animation:jopen var(--d,2.6s) ease-in-out infinite}
.jart .m-shut{transform-box:view-box;transform-origin:var(--o);animation:jshut var(--d,2.6s) ease-in-out infinite}
.jart .m-press{transform-box:view-box;animation:jpress var(--d,2.6s) ease-in-out infinite}
.jart .m-down{transform-box:view-box;animation:jdown var(--d,2.6s) ease-in-out infinite}
.jart .m-up{transform-box:view-box;animation:jup var(--d,2.6s) ease-in-out infinite}
.jart .m-spin{transform-box:fill-box;transform-origin:center;animation:jspin calc(var(--d,2.6s)*2) linear infinite}
.jart .m-draw{stroke-dasharray:60;stroke-dashoffset:60;animation:jdraw var(--d,2.6s) ease-in-out infinite}
.jart .m-blink{animation:jblink var(--d,2.6s) ease-in-out infinite}
.jart .m-sway{transform-box:fill-box;transform-origin:top center;animation:jsway var(--d,2.6s) ease-in-out infinite}
.jart .d1{animation-delay:calc(var(--d,2.6s) * -.2)}
.jart .d2{animation-delay:calc(var(--d,2.6s) * -.4)}
.jart .d3{animation-delay:calc(var(--d,2.6s) * -.6)}
.jart .d4{animation-delay:calc(var(--d,2.6s) * -.8)}
@keyframes jbob{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
@keyframes jbob2{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@keyframes jswing{0%,24%{transform:rotate(var(--a0))}52%,70%{transform:rotate(0deg)}92%,100%{transform:rotate(var(--a0))}}
@keyframes jbite{0%,22%{opacity:0}28%,63%{opacity:1}69%,100%{opacity:0}}
@keyframes jchew{0%,54%{transform:scaleY(1)}60%,66%{transform:scaleY(3)}72%{transform:scaleY(1.3)}78%{transform:scaleY(2.2)}84%,100%{transform:scaleY(1)}}
@keyframes jtilt{0%,20%{transform:rotate(0deg)}45%,68%{transform:rotate(-42deg)}90%,100%{transform:rotate(0deg)}}
@keyframes jfloat{0%{opacity:0;transform:translateY(6px) scale(.8)}25%{opacity:1}100%{opacity:0;transform:translateY(-26px) scale(1.1)}}
@keyframes jrise{0%{opacity:0;transform:translateY(8px) scaleX(.85)}30%{opacity:.55}100%{opacity:0;transform:translateY(-26px) scaleX(1.2)}}
@keyframes jpop{0%,55%{opacity:0;transform:scale(.4)}70%{opacity:1;transform:scale(1)}88%,100%{opacity:0;transform:scale(1.35)}}
@keyframes jflow{to{stroke-dashoffset:-48}}
@keyframes jslide{0%,100%{transform:translateX(0)}50%{transform:translateX(var(--tx,10px))}}
@keyframes jin{0%{transform:translate(var(--fx,-40px),var(--fy,0)) scale(.7);opacity:.35}55%,100%{transform:translate(0,0) scale(1);opacity:1}}
@keyframes jout{0%,45%{transform:translate(0,0) scale(1);opacity:1}100%{transform:translate(var(--fx,40px),var(--fy,0)) scale(.7);opacity:.25}}
@keyframes jleg{0%,100%{transform:rotate(-20deg)}50%{transform:rotate(20deg)}}
@keyframes jwave{0%,100%{transform:translateX(-4px)}50%{transform:translateX(4px)}}
@keyframes jopen{0%,18%{transform:rotate(0deg)}50%,74%{transform:rotate(var(--a,-62deg))}96%,100%{transform:rotate(0deg)}}
@keyframes jshut{0%,18%{transform:rotate(var(--a,-62deg))}50%,74%{transform:rotate(0deg)}96%,100%{transform:rotate(var(--a,-62deg))}}
@keyframes jpress{0%,30%{transform:translateY(0)}45%,62%{transform:translateY(7px)}80%,100%{transform:translateY(0)}}
@keyframes jdown{0%,20%{transform:translateY(-26px)}55%,78%{transform:translateY(0)}100%{transform:translateY(-26px)}}
@keyframes jup{0%,20%{transform:translateY(0)}55%,78%{transform:translateY(-26px)}100%{transform:translateY(0)}}
@keyframes jspin{to{transform:rotate(360deg)}}
@keyframes jdraw{0%,15%{stroke-dashoffset:60}55%,80%{stroke-dashoffset:0}100%{stroke-dashoffset:0;opacity:.25}}
@keyframes jblink{0%,40%{opacity:.25}55%,75%{opacity:1}100%{opacity:.25}}
@keyframes jsway{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
@media (prefers-reduced-motion:reduce){.jart *{animation-duration:6s!important}}
.artwrap{width:132px!important;height:132px!important}
.artwrap .jart{filter:drop-shadow(0 2px 6px rgba(54,54,51,.10))}
.artwrap.pop .jart{animation:jartpop .7s cubic-bezier(.3,1.5,.5,1) 1}
@keyframes jartpop{0%{transform:scale(.86)}40%{transform:scale(1.1)}70%{transform:scale(.97)}100%{transform:scale(1)}}
`;
	var st = document.createElement("style");
	st.id = "jvt-art-css";
	st.textContent = CSS;
	(document.head || document.documentElement).appendChild(st);
	/* ---------- 幾何工具 ---------- */
	function A(sx, sy, hx, hy, b) {
		var mx = (sx + hx) / 2, my = (sy + hy) / 2, dx = hx - sx, dy = hy - sy, L = Math.hypot(dx, dy) || 1;
		return "M" + sx + " " + sy + " Q" + (mx - dy / L * b).toFixed(1) + " " + (my + dx / L * b).toFixed(1) + " " + hx + " " + hy;
	}
	function G(x, y, inner, cls, style) {
		return "<g transform=\"translate(" + x + "," + y + ")\"" + (cls ? " class=\"" + cls + "\"" : "") + (style ? " style=\"" + style + "\"" : "") + ">" + inner + "</g>";
	}
	var halo = function(c) {
		return "<circle class=\"halo\" cx=\"" + (c && c[0] || 120) + "\" cy=\"" + (c && c[1] || 100) + "\" r=\"" + (c && c[2] || 80) + "\"/>";
	};
	/* ---------- 人物系統 ---------- */
	var NECK = "<path class=\"skin\" d=\"M-11 26 L-11 54 L11 54 L11 26 Z\"/>";
	var TORSO = "<path class=\"cloth\" d=\"M-38 60 C-44 84,-50 104,-52 128 L52 128 C50 104,44 84,38 60 C24 52,-24 52,-38 60 Z\"/><path class=\"ln\" d=\"M-15 50 L0 74 L15 50\"/>";
	var LEGS = "<path class=\"ln tk\" d=\"M-20 128 L-22 170\"/><path class=\"ln tk\" d=\"M20 128 L22 170\"/><path class=\"ln tk\" d=\"M-31 171 H-13\"/><path class=\"ln tk\" d=\"M13 171 H31\"/>";
	var POSE = {
		down: {
			L: [
				-46,
				116,
				-14
			],
			R: [
				46,
				116,
				14
			]
		},
		hold: {
			L: [
				-17,
				104,
				-16
			],
			R: [
				17,
				104,
				16
			]
		},
		up: {
			L: [
				-54,
				16,
				-22
			],
			R: [
				54,
				16,
				22
			]
		},
		point: {
			L: [
				-46,
				116,
				-14
			],
			R: [
				76,
				60,
				12
			]
		},
		reach: {
			L: [
				-46,
				116,
				-14
			],
			R: [
				72,
				88,
				14
			]
		},
		hip: {
			L: [
				-40,
				100,
				-24
			],
			R: [
				40,
				100,
				24
			]
		},
		carry: {
			L: [
				-30,
				110,
				-18
			],
			R: [
				30,
				110,
				18
			]
		},
		mouth: {
			L: [
				-30,
				110,
				-16
			],
			R: [
				30,
				112,
				18
			]
		},
		cover: {
			L: [
				-20,
				-4,
				-32
			],
			R: [
				24,
				-2,
				32
			]
		},
		wide: {
			L: [
				-70,
				80,
				-18
			],
			R: [
				70,
				80,
				18
			]
		}
	};
	function head(expr) {
		var eyes, mouth;
		if (expr === "focus") eyes = "<circle class=\"inkf\" cx=\"-13\" cy=\"2\" r=\"3.2\"/><circle class=\"inkf\" cx=\"13\" cy=\"2\" r=\"3.2\"/>";
		else if (expr === "closed" || expr === "sleep") eyes = "<path class=\"ln\" d=\"M-19 2 Q-13 8 -7 2\"/><path class=\"ln\" d=\"M7 2 Q13 8 19 2\"/>";
		else eyes = "<path class=\"ln\" d=\"M-19 3 Q-13 -6 -7 3\"/><path class=\"ln\" d=\"M7 3 Q13 -6 19 3\"/>";
		if (expr === "eat") mouth = "<ellipse class=\"inkf m-chew\" cx=\"0\" cy=\"21\" rx=\"7\" ry=\"2.4\"/>";
		else if (expr === "open") mouth = "<ellipse class=\"inkf\" cx=\"0\" cy=\"21\" rx=\"7.5\" ry=\"6\"/>";
		else if (expr === "flat") mouth = "<path class=\"ln\" d=\"M-6 21 H6\"/>";
		else if (expr === "sleep") mouth = "<ellipse class=\"inkf\" cx=\"0\" cy=\"21\" rx=\"4\" ry=\"3\"/>";
		else mouth = "<path class=\"ln\" d=\"M-7 19 Q0 26 7 19\"/>";
		return "<g class=\"hd\"><circle class=\"skin\" cx=\"0\" cy=\"0\" r=\"34\"/>" + "<path class=\"inkf\" d=\"M-36 -2 C-38 -34,38 -34,36 -2 C30 -18,20 -25,0 -25 C-20 -25,-30 -18,-36 -2 Z\"/>" + "<path class=\"ln th\" d=\"M-4 -32 C0 -41,10 -41,12 -34\"/>" + "<path class=\"ln th\" d=\"M-34 4 C-40 2,-40 12,-34 12\"/><path class=\"ln th\" d=\"M34 4 C40 2,40 12,34 12\"/>" + "<ellipse class=\"blush\" cx=\"-21\" cy=\"14\" rx=\"7\" ry=\"4.2\"/><ellipse class=\"blush\" cx=\"21\" cy=\"14\" rx=\"7\" ry=\"4.2\"/>" + eyes + mouth + "</g>";
	}
	function fig(o) {
		o = o || {};
		var x = o.x == null ? 120 : o.x, y = o.y == null ? 70 : o.y, s = o.s == null ? 1 : o.s, f = o.flip ? -1 : 1;
		var p = POSE[o.pose || "down"] || POSE.down;
		var arms = "<path class=\"ln tk\" d=\"" + A(-38, 62, p.L[0], p.L[1], p.L[2]) + "\"/><ellipse class=\"skin\" cx=\"" + p.L[0] + "\" cy=\"" + p.L[1] + "\" rx=\"9\" ry=\"7\"/>" + "<path class=\"ln tk\" d=\"" + A(38, 62, p.R[0], p.R[1], p.R[2]) + "\"/><ellipse class=\"skin\" cx=\"" + p.R[0] + "\" cy=\"" + p.R[1] + "\" rx=\"9\" ry=\"7\"/>";
		return "<g class=\"" + (o.cls || "") + "\" transform=\"translate(" + x + "," + y + ") scale(" + s * f + "," + s + ")\">" + (o.legs ? LEGS : "") + NECK + TORSO + arms + head(o.expr || "happy") + "</g>";
	}
	function walker(x, y, s, fast, flip) {
		var d = fast ? "1s" : "2.2s";
		return "<g transform=\"translate(" + x + "," + y + ") scale(" + (flip ? -s : s) + "," + s + ")\" style=\"--d:" + d + "\">" + "<g class=\"m-legL\" style=\"--o:-18px 128px\"><path class=\"ln tk\" d=\"M-18 128 L-22 170\"/><path class=\"ln tk\" d=\"M-31 171 H-13\"/></g>" + "<g class=\"m-legR\" style=\"--o:18px 128px\"><path class=\"ln tk\" d=\"M18 128 L22 170\"/><path class=\"ln tk\" d=\"M13 171 H31\"/></g>" + NECK + TORSO + "<g class=\"m-legR\" style=\"--o:-38px 62px\"><path class=\"ln tk\" d=\"" + A(-38, 62, -46, 112, -14) + "\"/><ellipse class=\"skin\" cx=\"-46\" cy=\"114\" rx=\"9\" ry=\"7\"/></g>" + "<g class=\"m-legL\" style=\"--o:38px 62px\"><path class=\"ln tk\" d=\"" + A(38, 62, 46, 112, 14) + "\"/><ellipse class=\"skin\" cx=\"46\" cy=\"114\" rx=\"9\" ry=\"7\"/></g>" + head(fast ? "focus" : "happy") + "</g>";
	}
	/* ---------- 道具庫 ---------- */
	function bowl(x, y) {
		return G(x, y, "<path class=\"bowlf\" d=\"M-32 0 C-30 22,-16 32,0 32 C16 32,30 22,32 0 Z\"/>" + "<ellipse class=\"bowlf\" cx=\"0\" cy=\"0\" rx=\"32\" ry=\"8\"/>" + "<path class=\"ln\" d=\"M-10 31 L-10 37 L10 37 L10 31\"/>" + "<path class=\"rice\" d=\"M-28 -2 C-24 -17,-12 -23,0 -23 C12 -23,24 -17,28 -2 C16 4,-16 4,-28 -2 Z\"/>" + "<ellipse class=\"ln th soft\" cx=\"-12\" cy=\"-10\" rx=\"3.4\" ry=\"2.2\"/><ellipse class=\"ln th soft\" cx=\"2\" cy=\"-15\" rx=\"3.4\" ry=\"2.2\"/><ellipse class=\"ln th soft\" cx=\"14\" cy=\"-9\" rx=\"3.4\" ry=\"2.2\"/>");
	}
	function steam(x, y, n) {
		var h = "";
		for (var i = 0; i < (n || 3); i++) {
			h += "<path class=\"ln blue m-rise d" + (i + 1) + "\" d=\"M" + (i * 14 - 14) + " 0 C" + (i * 14 - 20) + " -10," + (i * 14 - 8) + " -16," + (i * 14 - 14) + " -26\"/>";
		}
		return G(x, y, h);
	}
	function cup(x, y, tilt) {
		return G(x, y, "<path class=\"papf\" d=\"M-16 -22 L-12 18 L12 18 L16 -22 Z\"/>" + "<path class=\"liq\" d=\"M-13 -8 L-11 16 L11 16 L13 -8 Z\"/>" + "<ellipse class=\"papf\" cx=\"0\" cy=\"-22\" rx=\"16\" ry=\"5\"/>", tilt ? "m-tilt" : "");
	}
	function book(x, y) {
		return G(x, y, "<path class=\"papf\" d=\"M-40 0 C-30 -8,-10 -8,0 -2 C10 -8,30 -8,40 0 L40 24 C30 16,10 16,0 22 C-10 16,-30 16,-40 24 Z\"/>" + "<path class=\"ln th\" d=\"M0 -2 V22\"/><path class=\"ln th soft\" d=\"M-30 4 H-10M-30 10 H-10M10 4 H30M10 10 H30\"/>");
	}
	function paper(x, y, w, h) {
		w = w || 46;
		h = h || 56;
		return G(x, y, "<rect class=\"papf\" x=\"" + -w / 2 + "\" y=\"" + -h / 2 + "\" width=\"" + w + "\" height=\"" + h + "\" rx=\"4\"/>");
	}
	function doorFrame(x, y) {
		return G(x, y, "<path class=\"ln tk\" d=\"M-44 62 V-62 H44 V62\"/><path class=\"ln th soft\" d=\"M-52 62 H52\"/>");
	}
	function doorPanel(open, shut) {
		var cls = open ? "m-open" : shut ? "m-shut" : "";
		return "<g class=\"" + cls + "\" style=\"--o:-38px 0px;--a:-58deg\">" + "<path class=\"papf\" d=\"M-38 -58 L38 -50 L38 50 L-38 58 Z\"/>" + "<circle class=\"inkf\" cx=\"26\" cy=\"0\" r=\"3.6\"/></g>";
	}
	function train(x, y) {
		return G(x, y, "<rect class=\"bowlf\" x=\"-62\" y=\"-40\" width=\"124\" height=\"72\" rx=\"12\"/>" + "<rect class=\"papf\" x=\"-48\" y=\"-28\" width=\"34\" height=\"26\" rx=\"5\"/><rect class=\"papf\" x=\"-6\" y=\"-28\" width=\"34\" height=\"26\" rx=\"5\"/>" + "<path class=\"ln th\" d=\"M-62 12 H62\"/><circle class=\"inkf\" cx=\"-34\" cy=\"38\" r=\"8\"/><circle class=\"inkf\" cx=\"34\" cy=\"38\" r=\"8\"/>");
	}
	function house(x, y, s) {
		return G(x, y, "<path class=\"redf\" d=\"M-52 0 L0 -40 L52 0 Z\" stroke=\"#2B2724\" stroke-width=\"3\" stroke-linejoin=\"round\"/>" + "<rect class=\"papf\" x=\"-40\" y=\"0\" width=\"80\" height=\"52\" rx=\"3\"/>" + "<rect class=\"bowlf\" x=\"-12\" y=\"18\" width=\"24\" height=\"34\" rx=\"2\"/>" + "<rect class=\"papf\" x=\"-32\" y=\"10\" width=\"16\" height=\"14\" rx=\"2\"/><rect class=\"papf\" x=\"16\" y=\"10\" width=\"16\" height=\"14\" rx=\"2\"/>", "", s ? "transform:scale(" + s + ")" : "");
	}
	function chair(x, y) {
		return G(x, y, "<path class=\"woodf\" d=\"M-26 -6 H26 V4 H-26 Z\"/><path class=\"woodf\" d=\"M20 -46 H30 V-6 H20 Z\"/>" + "<path class=\"ln tk\" d=\"M-22 4 V34M22 4 V34\"/>");
	}
	function futon(x, y) {
		return G(x, y, "<rect class=\"papf\" x=\"-76\" y=\"-10\" width=\"152\" height=\"30\" rx=\"10\"/>" + "<rect class=\"bowlf\" x=\"-70\" y=\"-22\" width=\"40\" height=\"18\" rx=\"8\"/>");
	}
	function ball(x, y, r) {
		return G(x, y, "<circle class=\"warmf\" cx=\"0\" cy=\"0\" r=\"" + (r || 20) + "\" stroke=\"#2B2724\" stroke-width=\"3\"/>" + "<path class=\"ln th\" d=\"M-" + (r || 20) + " 0 H" + (r || 20) + "M0 -" + (r || 20) + " V" + (r || 20) + "\"/>", "m-bob2");
	}
	function mic(x, y) {
		return G(x, y, "<rect class=\"metf\" x=\"-11\" y=\"-34\" width=\"22\" height=\"40\" rx=\"11\"/>" + "<path class=\"ln\" d=\"M-18 -2 A18 18 0 0 0 18 -2\"/><path class=\"ln tk\" d=\"M0 16 V32\"/><path class=\"ln tk\" d=\"M-14 32 H14\"/>");
	}
	function notes(x, y) {
		return G(x, y, "<g class=\"m-float\"><path class=\"ln warm\" d=\"M0 0 V-18 L12 -22 V-4\"/><ellipse class=\"warmf\" cx=\"-4\" cy=\"0\" rx=\"5\" ry=\"4\"/><ellipse class=\"warmf\" cx=\"8\" cy=\"-4\" rx=\"5\" ry=\"4\"/></g>" + "<g class=\"m-float d2\"><path class=\"ln warm\" d=\"M26 -8 V-26 L38 -30 V-12\"/><ellipse class=\"warmf\" cx=\"22\" cy=\"-8\" rx=\"5\" ry=\"4\"/></g>" + "<g class=\"m-float d3\"><path class=\"ln warm\" d=\"M-28 -6 V-24\"/><ellipse class=\"warmf\" cx=\"-32\" cy=\"-6\" rx=\"5\" ry=\"4\"/></g>");
	}
	function speech(x, y, w, h, tail) {
		return G(x, y, "<path class=\"papf\" d=\"M" + -w / 2 + " " + -h / 2 + " h" + w + " a8 8 0 0 1 8 8 v" + (h - 16) + " a8 8 0 0 1 -8 8 h" + (-w + 22) + " l" + (tail || "-10 14") + " v-14 h-14 a8 8 0 0 1 -8 -8 v" + (-h + 16) + " a8 8 0 0 1 8 -8 Z\"/>" + "<path class=\"ln th soft\" d=\"M" + (-w / 2 + 10) + " " + (-h / 2 + 13) + " h" + (w - 24) + "M" + (-w / 2 + 10) + " " + (-h / 2 + 24) + " h" + (w - 34) + "\"/>", "m-bob");
	}
	function thought(x, y) {
		return G(x, y, "<circle class=\"papf\" cx=\"0\" cy=\"0\" r=\"26\"/><circle class=\"papf\" cx=\"-20\" cy=\"10\" r=\"14\"/><circle class=\"papf\" cx=\"18\" cy=\"12\" r=\"12\"/>" + "<circle class=\"papf\" cx=\"-30\" cy=\"30\" r=\"6\"/><circle class=\"papf\" cx=\"-40\" cy=\"42\" r=\"4\"/>", "m-bob");
	}
	function bulb(x, y, on) {
		return G(x, y, "<path class=\"" + (on ? "warmf" : "papf") + "\" d=\"M0 -26 A20 20 0 0 1 12 8 L-12 8 A20 20 0 0 1 0 -26 Z\" stroke=\"#2B2724\" stroke-width=\"2.6\"/>" + "<path class=\"ln th\" d=\"M-8 12 H8M-7 18 H7\"/>" + (on ? "<g class=\"m-pop\"><path class=\"ln warm th\" d=\"M-30 -26 L-24 -20M30 -26 L24 -20M0 -44 V-36M-36 0 H-28M36 0 H28\"/></g>" : ""), "m-blink");
	}
	function clock(x, y) {
		return G(x, y, "<circle class=\"papf\" cx=\"0\" cy=\"0\" r=\"24\"/><path class=\"ln\" d=\"M0 0 V-14\"/>" + "<g class=\"m-spin\"><path class=\"ln th red\" d=\"M0 0 L12 6\"/></g><circle class=\"inkf\" cx=\"0\" cy=\"0\" r=\"2.6\"/>");
	}
	function bag(x, y) {
		return G(x, y, "<path class=\"ln\" d=\"M-12 -18 A12 12 0 0 1 12 -18\"/>" + "<rect class=\"bowlf\" x=\"-22\" y=\"-18\" width=\"44\" height=\"40\" rx=\"6\"/>", "m-sway");
	}
	function coin(x, y, cls) {
		return G(x, y, "<circle class=\"warmf\" cx=\"0\" cy=\"0\" r=\"15\" stroke=\"#2B2724\" stroke-width=\"2.6\"/>" + "<path class=\"ln th\" d=\"M-6 -7 L0 0 L6 -7M0 0 V8M-6 1 H6M-6 5 H6\"/>", cls);
	}
	function arrow(d, cls, color) {
		return "<path class=\"ln " + (color || "blue") + " dash m-flow " + (cls || "") + "\" d=\"" + d + "\"/>";
	}
	function arrowHead(x, y, rot, color) {
		return G(x, y, "<path class=\"ln " + (color || "blue") + "\" d=\"M-9 -8 L0 0 L-9 8\"/>", "", "transform:rotate(" + (rot || 0) + "deg)");
	}
	function pin(x, y) {
		return G(x, y, "<path class=\"redf\" d=\"M0 24 C-16 4,-18 -4,-18 -10 A18 18 0 0 1 18 -10 C18 -4,16 4,0 24 Z\" stroke=\"#2B2724\" stroke-width=\"2.6\"/>" + "<circle class=\"papf\" cx=\"0\" cy=\"-11\" r=\"6\"/>", "m-bob");
	}
	function flag(x, y) {
		return G(x, y, "<path class=\"ln tk\" d=\"M0 40 V-34\"/><path class=\"grnf\" d=\"M0 -34 L34 -24 L0 -14 Z\" stroke=\"#2B2724\" stroke-width=\"2.4\"/>", "m-sway");
	}
	function sun(x, y) {
		return G(x, y, "<circle class=\"warmf\" cx=\"0\" cy=\"0\" r=\"18\" stroke=\"#2B2724\" stroke-width=\"2.6\"/>" + "<g class=\"m-spin\"><path class=\"ln warm th\" d=\"M0 -28 V-34M0 28 V34M-28 0 H-34M28 0 H34M-20 -20 L-25 -25M20 20 L25 25M20 -20 L25 -25M-20 20 L-25 25\"/></g>");
	}
	function moon(x, y) {
		return G(x, y, "<path class=\"warmf\" d=\"M8 -22 A22 22 0 1 0 8 22 A17 17 0 0 1 8 -22 Z\" stroke=\"#2B2724\" stroke-width=\"2.6\"/>", "m-bob");
	}
	function zzz(x, y) {
		return G(x, y, "<g class=\"m-float\"><path class=\"ln blue\" d=\"M0 0 H14 L0 14 H14\"/></g>" + "<g class=\"m-float d2\"><path class=\"ln blue th\" d=\"M22 -16 H32 L22 -6 H32\"/></g>" + "<g class=\"m-float d3\"><path class=\"ln blue th\" d=\"M40 -30 H48 L40 -22 H48\"/></g>");
	}
	function speed(x, y) {
		return G(x, y, "<path class=\"ln blue th m-slide\" d=\"M0 0 H30M-6 14 H24M4 28 H32\"/>", "--tx:-14px");
	}
	function waves(x, y) {
		return G(x, y, "<path class=\"ln teal m-wave\" d=\"M-90 0 q15 -10 30 0 t30 0 t30 0 t30 0 t30 0 t30 0\"/>" + "<path class=\"ln teal m-wave d2 soft\" d=\"M-90 18 q15 -10 30 0 t30 0 t30 0 t30 0 t30 0 t30 0\"/>" + "<path class=\"ln teal m-wave d3 soft\" d=\"M-90 36 q15 -10 30 0 t30 0 t30 0 t30 0 t30 0 t30 0\"/>");
	}
	function bubbles(x, y) {
		return G(x, y, "<circle class=\"ln teal m-float\" cx=\"-16\" cy=\"0\" r=\"7\"/><circle class=\"ln teal m-float d2\" cx=\"4\" cy=\"6\" r=\"5\"/>" + "<circle class=\"ln teal m-float d3\" cx=\"20\" cy=\"-2\" r=\"8\"/><circle class=\"ln teal m-float d4\" cx=\"-2\" cy=\"-8\" r=\"4\"/>");
	}
	function desk(x, y) {
		return G(x, y, "<rect class=\"woodf\" x=\"-70\" y=\"-6\" width=\"140\" height=\"12\" rx=\"4\"/><path class=\"ln tk\" d=\"M-58 6 V44M58 6 V44\"/>");
	}
	function board(x, y) {
		return G(x, y, "<rect class=\"papf\" x=\"-46\" y=\"-34\" width=\"92\" height=\"62\" rx=\"4\"/>" + "<path class=\"ln th soft\" d=\"M-32 -18 H24M-32 -6 H12M-32 6 H28\"/><path class=\"ln tk\" d=\"M0 28 V44\"/>");
	}
	function spark(x, y, c) {
		return G(x, y, "<g class=\"m-pop\"><path class=\"ln " + (c || "warm") + "\" d=\"M0 -12 V12M-12 0 H12M-8 -8 L8 8M8 -8 L-8 8\"/></g>");
	}
	function scissors(x, y) {
		return G(x, y, "<g class=\"m-tilt\"><path class=\"ln tk\" d=\"M-6 6 L34 -22\"/><path class=\"ln tk\" d=\"M-6 -6 L34 22\"/>" + "<circle class=\"ln\" cx=\"-16\" cy=\"14\" r=\"9\"/><circle class=\"ln\" cx=\"-16\" cy=\"-14\" r=\"9\"/></g>");
	}
	/* ---------- 50 個動作場景 ---------- */
	var S = {
		eat: function() {
			return halo() + fig({
				x: 120,
				y: 74,
				pose: "mouth",
				expr: "eat",
				cls: "m-bob"
			}) + bowl(104, 170) + steam(104, 142) + "<g class=\"m-swing\" style=\"--o:158px 136px;--a0:-70deg\"><path class=\"ln tk\" d=\"" + A(158, 136, 150, 116, 14) + "\"/>" + "<ellipse class=\"skin\" cx=\"150\" cy=\"116\" rx=\"9\" ry=\"7\"/><path class=\"ln wood\" d=\"M156 122 L124 94\"/><path class=\"ln wood\" d=\"M160 118 L128 90\"/>" + "<g class=\"m-bite\"><ellipse class=\"rice\" cx=\"124\" cy=\"93\" rx=\"4.2\" ry=\"3.1\"/><ellipse class=\"rice\" cx=\"120\" cy=\"90\" rx=\"3\" ry=\"2.3\"/></g></g>" + arrow("M104 156 C106 126 112 106 122 96");
		},
		drink: function() {
			return halo() + fig({
				x: 112,
				y: 74,
				pose: "mouth",
				expr: "eat",
				cls: "m-bob"
			}) + "<g class=\"m-swing\" style=\"--o:150px 136px;--a0:-46deg\"><path class=\"ln tk\" d=\"" + A(150, 136, 146, 112, 12) + "\"/>" + "<ellipse class=\"skin\" cx=\"146\" cy=\"112\" rx=\"9\" ry=\"7\"/>" + cup(126, 96, true) + "</g>" + "<g class=\"m-float\"><path class=\"ln teal th\" d=\"M96 108 q6 8 0 14\"/></g>" + arrow("M150 150 C144 126 136 112 128 104");
		},
		go: function() {
			return halo([
				130,
				110,
				84
			]) + walker(104, 64, .62, false) + flag(196, 110) + arrow("M40 196 H170") + arrowHead(178, 196, 0) + "<path class=\"ln th soft\" d=\"M30 208 H190\"/>";
		},
		see: function() {
			return halo() + fig({
				x: 88,
				y: 76,
				pose: "point",
				expr: "focus",
				cls: "m-bob"
			}) + G(184, 110, "<rect class=\"bowlf\" x=\"-34\" y=\"-26\" width=\"68\" height=\"52\" rx=\"6\"/><rect class=\"papf\" x=\"-27\" y=\"-19\" width=\"54\" height=\"38\" rx=\"3\"/>" + "<path class=\"ln th soft\" d=\"M-18 -6 H16M-18 4 H8\"/>") + "<path class=\"ln warm dash m-flow\" d=\"M118 78 L150 96\"/><path class=\"ln warm dash m-flow d2\" d=\"M118 86 L150 112\"/>" + spark(150, 66, "warm");
		},
		listen: function() {
			return halo() + fig({
				x: 132,
				y: 76,
				pose: "down",
				expr: "closed",
				cls: "m-bob"
			}) + "<path class=\"ln warm m-blink\" d=\"M60 60 A34 34 0 0 1 60 116\"/><path class=\"ln warm m-blink d2\" d=\"M44 48 A50 50 0 0 1 44 128\"/>" + "<path class=\"ln warm m-blink d3\" d=\"M28 36 A66 66 0 0 1 28 140\"/>" + "<path class=\"ln th\" d=\"M96 74 C88 70,88 86,96 88\"/>";
		},
		speak: function() {
			return halo() + fig({
				x: 86,
				y: 80,
				pose: "down",
				expr: "open",
				cls: "m-bob"
			}) + speech(174, 74, 84, 58) + "<path class=\"ln warm m-blink\" d=\"M124 96 q10 -6 18 0\"/>";
		},
		read: function() {
			return halo() + fig({
				x: 120,
				y: 66,
				pose: "hold",
				expr: "focus",
				cls: "m-bob"
			}) + book(120, 168) + "<path class=\"ln th soft\" d=\"M104 100 L110 140M136 100 L130 140\"/>" + "<g class=\"m-sway\"><path class=\"papf\" d=\"M120 166 C132 160,150 160,158 166 L158 186 C150 180,132 180,120 186 Z\"/></g>";
		},
		write: function() {
			return halo() + fig({
				x: 96,
				y: 70,
				pose: "reach",
				expr: "focus",
				cls: "m-bob"
			}) + paper(160, 164, 72, 60) + "<path class=\"ln th m-draw\" d=\"M140 150 H182\"/><path class=\"ln th m-draw d2\" d=\"M140 164 H176\"/><path class=\"ln th m-draw d3\" d=\"M140 178 H184\"/>" + "<g class=\"m-slide\" style=\"--tx:14px\"><path class=\"ln tk wood\" d=\"M146 128 L172 100\"/><path class=\"inkf\" d=\"M144 130 L150 126 L148 134 Z\"/>" + "<ellipse class=\"skin\" cx=\"176\" cy=\"96\" rx=\"9\" ry=\"7\"/></g>";
		},
		buy: function() {
			return halo() + coin(66, 80, "m-slide") + "<path class=\"ln tk\" d=\"" + A(60, 190, 110, 150, -16) + "\"/><ellipse class=\"skin\" cx=\"114\" cy=\"148\" rx=\"12\" ry=\"9\"/>" + "<path class=\"ln tk\" d=\"" + A(196, 190, 150, 150, 16) + "\"/><ellipse class=\"skin\" cx=\"146\" cy=\"148\" rx=\"12\" ry=\"9\"/>" + G(130, 132, "<rect class=\"bowlf\" x=\"-22\" y=\"-16\" width=\"44\" height=\"34\" rx=\"5\"/><path class=\"ln th\" d=\"M-22 -4 H22\"/>", "m-bob") + arrow("M70 100 C90 118 100 130 112 140") + arrowHead(118, 146, 40);
		},
		sell: function() {
			return halo() + G(78, 126, "<rect class=\"bowlf\" x=\"-22\" y=\"-16\" width=\"44\" height=\"34\" rx=\"5\"/><path class=\"ln th\" d=\"M-22 -4 H22\"/>", "m-out", "--fx:-46px") + coin(180, 90, "m-in") + "<path class=\"ln tk\" d=\"" + A(52, 196, 96, 152, -16) + "\"/><ellipse class=\"skin\" cx=\"100\" cy=\"150\" rx=\"12\" ry=\"9\"/>" + "<path class=\"ln tk\" d=\"" + A(200, 196, 158, 152, 16) + "\"/><ellipse class=\"skin\" cx=\"154\" cy=\"150\" rx=\"12\" ry=\"9\"/>" + arrow("M110 126 H60") + arrowHead(52, 126, 180) + arrow("M172 110 L160 140") + arrowHead(156, 148, 120, "warm");
		},
		come: function() {
			return halo([
				120,
				110,
				86
			]) + house(196, 96) + "<g class=\"m-in\" style=\"--fx:-70px;--fy:14px\">" + walker(96, 66, .6, false, true) + "</g>" + arrow("M26 200 H150") + arrowHead(158, 200, 0);
		},
		home: function() {
			return halo([
				130,
				110,
				84
			]) + house(190, 100) + walker(92, 66, .6, false) + arrow("M28 198 H158") + arrowHead(166, 198, 0) + spark(190, 52, "warm");
		},
		wake: function() {
			return halo([
				120,
				130,
				88
			]) + sun(196, 54) + clock(44, 66) + futon(120, 190) + "<g class=\"m-up\">" + fig({
				x: 118,
				y: 104,
				s: .66,
				pose: "up",
				expr: "open"
			}) + "</g>" + "<path class=\"ln warm m-blink\" d=\"M150 92 L162 80M158 108 L174 102\"/>";
		},
		sleep: function() {
			return halo([
				120,
				130,
				88
			]) + moon(196, 56) + futon(120, 190) + "<g transform=\"translate(112,158) rotate(-90) scale(.62)\">" + NECK + TORSO + "<path class=\"ln tk\" d=\"" + A(-38, 62, -40, 104, -14) + "\"/><path class=\"ln tk\" d=\"" + A(38, 62, 40, 104, 14) + "\"/>" + head("sleep") + "</g>" + zzz(150, 110);
		},
		work: function() {
			return halo() + desk(120, 176) + fig({
				x: 112,
				y: 74,
				s: .82,
				pose: "reach",
				expr: "focus",
				cls: "m-bob"
			}) + paper(170, 158, 44, 32) + "<path class=\"ln th m-draw\" d=\"M156 152 H184\"/><path class=\"ln th m-draw d2\" d=\"M156 162 H178\"/>" + G(56, 150, "<rect class=\"papf\" x=\"-18\" y=\"-12\" width=\"36\" height=\"24\" rx=\"3\"/><rect class=\"papf\" x=\"-14\" y=\"-18\" width=\"36\" height=\"24\" rx=\"3\"/>", "m-bob") + spark(196, 64, "warm");
		},
		rest: function() {
			return halo() + "<g transform=\"translate(112,96) rotate(-12)\">" + fig({
				x: 0,
				y: 0,
				s: .9,
				pose: "hip",
				expr: "closed"
			}) + "</g>" + cup(184, 168) + steam(184, 140, 2) + "<path class=\"ln th soft\" d=\"M40 208 H200\"/>" + zzz(168, 60);
		},
		meet: function() {
			return halo([
				120,
				110,
				88
			]) + fig({
				x: 66,
				y: 78,
				s: .68,
				pose: "reach",
				expr: "happy",
				cls: "m-bob"
			}) + fig({
				x: 174,
				y: 78,
				s: .68,
				pose: "reach",
				expr: "happy",
				flip: true,
				cls: "m-bob d2"
			}) + spark(120, 140, "warm") + "<path class=\"ln warm dash m-flow\" d=\"M92 148 H148\"/>";
		},
		make: function() {
			return halo() + fig({
				x: 82,
				y: 70,
				s: .86,
				pose: "point",
				expr: "happy",
				cls: "m-bob"
			}) + G(160, 170, "<ellipse class=\"metf\" cx=\"0\" cy=\"0\" rx=\"42\" ry=\"14\"/><path class=\"metf\" d=\"M-42 0 C-40 24,-20 34,0 34 C20 34,40 24,42 0 Z\"/>" + "<path class=\"ln tk\" d=\"M42 -2 H76\"/>") + "<g class=\"m-float\"><circle class=\"grnf\" cx=\"148\" cy=\"126\" r=\"7\"/></g>" + "<g class=\"m-float d2\"><circle class=\"redf\" cx=\"168\" cy=\"120\" r=\"6\"/></g>" + "<g class=\"m-float d3\"><circle class=\"warmf\" cx=\"182\" cy=\"128\" r=\"5\"/></g>" + steam(160, 136, 2);
		},
		use: function() {
			return halo() + fig({
				x: 96,
				y: 74,
				pose: "reach",
				expr: "focus",
				cls: "m-bob"
			}) + "<g class=\"m-swing\" style=\"--o:170px 132px;--a0:-24deg\"><path class=\"ln tk wood\" d=\"M172 136 L206 106\"/><path class=\"ln tk wood\" d=\"M178 142 L212 112\"/>" + "<ellipse class=\"skin\" cx=\"168\" cy=\"132\" rx=\"10\" ry=\"8\"/></g>" + bowl(196, 182) + spark(150, 60, "warm");
		},
		wait: function() {
			return halo() + clock(180, 72) + fig({
				x: 100,
				y: 72,
				s: .9,
				pose: "hip",
				expr: "flat",
				cls: "m-bob"
			}) + G(180, 164, "<path class=\"papf\" d=\"M-18 -26 H18 L4 0 L18 26 H-18 L-4 0 Z\"/>" + "<path class=\"warmf\" d=\"M-13 -22 H13 L2 -2 H-2 Z\"/>", "m-bob") + "<path class=\"ln th soft\" d=\"M34 210 H206\"/>";
		},
		hold: function() {
			return halo() + fig({
				x: 120,
				y: 64,
				s: .86,
				pose: "carry",
				expr: "happy",
				legs: true,
				cls: "m-bob"
			}) + bag(120, 168) + "<path class=\"ln th soft\" d=\"M40 214 H200\"/>";
		},
		take: function() {
			return halo() + G(178, 120, "<rect class=\"bowlf\" x=\"-20\" y=\"-16\" width=\"40\" height=\"32\" rx=\"5\"/>", "m-bob") + "<g class=\"m-slide\" style=\"--tx:26px\"><path class=\"ln tk\" d=\"" + A(56, 168, 132, 132, -20) + "\"/>" + "<ellipse class=\"skin\" cx=\"138\" cy=\"130\" rx=\"12\" ry=\"9\"/><path class=\"ln th\" d=\"M144 122 L152 116M146 132 L156 130\"/></g>" + arrow("M74 150 C104 138 124 132 140 130") + arrowHead(148, 130, 10);
		},
		open: function() {
			return halo([
				120,
				120,
				86
			]) + doorFrame(120, 120) + doorPanel(true, false) + arrow("M96 120 H40") + arrowHead(32, 120, 180, "warm") + spark(178, 62, "warm");
		},
		close: function() {
			return halo([
				120,
				120,
				86
			]) + doorFrame(120, 120) + doorPanel(false, true) + arrow("M40 120 H92") + arrowHead(100, 120, 0, "warm");
		},
		enter: function() {
			return halo([
				120,
				120,
				86
			]) + doorFrame(140, 120) + "<path class=\"papf\" d=\"M102 62 L178 70 L178 170 L102 178 Z\"/>" + "<g class=\"m-in\" style=\"--fx:-72px\">" + walker(96, 74, .5, false) + "</g>" + arrow("M22 196 H120") + arrowHead(128, 196, 0);
		},
		exit: function() {
			return halo([
				120,
				120,
				86
			]) + doorFrame(140, 120) + "<path class=\"papf\" d=\"M102 62 L178 70 L178 170 L102 178 Z\"/>" + "<g class=\"m-out\" style=\"--fx:-76px\">" + walker(120, 74, .5, false, true) + "</g>" + arrow("M120 196 H30") + arrowHead(22, 196, 180);
		},
		board: function() {
			return halo([
				120,
				120,
				88
			]) + train(150, 116) + "<g class=\"m-up\">" + walker(56, 86, .46, false) + "</g>" + arrow("M56 196 V132") + arrowHead(56, 124, -90, "warm") + "<path class=\"ln tk\" d=\"M20 200 H96\"/>";
		},
		alight: function() {
			return halo([
				120,
				120,
				88
			]) + train(150, 116) + "<g class=\"m-down\">" + walker(56, 60, .46, false, true) + "</g>" + arrow("M56 128 V192") + arrowHead(56, 200, 90, "warm") + "<path class=\"ln tk\" d=\"M20 200 H96\"/>";
		},
		walk: function() {
			return halo([
				120,
				110,
				84
			]) + walker(120, 60, .66, false) + "<path class=\"ln th soft\" d=\"M24 208 H216\"/>" + "<g class=\"m-blink\"><ellipse class=\"ln th soft\" cx=\"60\" cy=\"212\" rx=\"7\" ry=\"3\"/><ellipse class=\"ln th soft\" cx=\"92\" cy=\"212\" rx=\"7\" ry=\"3\"/></g>" + arrow("M150 200 H196") + arrowHead(204, 200, 0);
		},
		run: function() {
			return halo([
				120,
				110,
				84
			]) + "<g transform=\"translate(126,58) rotate(9)\">" + walker(0, 0, .66, true).replace(/^<g[^>]*>/, "<g style=\"--d:.85s\">") + "</g>" + speed(24, 110) + speed(30, 150) + "<path class=\"ln th soft\" d=\"M20 208 H220\"/>";
		},
		play: function() {
			return halo() + fig({
				x: 96,
				y: 70,
				s: .86,
				pose: "up",
				expr: "happy",
				legs: true,
				cls: "m-bob"
			}) + ball(184, 150, 22) + spark(184, 102, "warm") + "<path class=\"ln th soft\" d=\"M28 214 H212\"/>";
		},
		say: function() {
			return halo() + fig({
				x: 92,
				y: 82,
				pose: "down",
				expr: "open",
				cls: "m-bob"
			}) + G(176, 72, "<path class=\"papf\" d=\"M-38 -24 h76 a8 8 0 0 1 8 8 v28 a8 8 0 0 1 -8 8 h-48 l-10 14 v-14 h-18 a8 8 0 0 1 -8 -8 v-28 a8 8 0 0 1 8 -8 Z\"/>" + "<path class=\"ln warm\" d=\"M-14 -4 H18\"/>", "m-bob") + "<path class=\"ln warm m-blink\" d=\"M126 100 q10 -6 18 0\"/>";
		},
		think: function() {
			return halo() + fig({
				x: 96,
				y: 96,
				pose: "hip",
				expr: "closed",
				cls: "m-bob"
			}) + thought(176, 66) + G(176, 66, "<path class=\"ln th red\" d=\"M-8 -4 A8 8 0 0 1 8 -4 C8 2,0 2,0 8\"/><circle class=\"inkf\" cx=\"0\" cy=\"14\" r=\"2.2\"/>");
		},
		know: function() {
			return halo() + fig({
				x: 132,
				y: 88,
				pose: "down",
				expr: "focus",
				cls: "m-bob"
			}) + book(52, 150) + "<path class=\"ln warm dash m-flow\" d=\"M74 138 C96 122 108 108 118 96\"/>" + "<path class=\"ln warm dash m-flow d2\" d=\"M80 152 C104 140 116 124 124 110\"/>" + bulb(196, 56, true);
		},
		stand: function() {
			return halo([
				120,
				120,
				84
			]) + "<g class=\"m-up\">" + fig({
				x: 120,
				y: 52,
				s: .66,
				pose: "hip",
				expr: "happy",
				legs: true
			}) + "</g>" + arrow("M186 196 V128") + arrowHead(186, 120, -90, "warm") + "<path class=\"ln th soft\" d=\"M30 214 H210\"/>";
		},
		sit: function() {
			return halo([
				120,
				120,
				84
			]) + chair(126, 178) + "<g class=\"m-down\">" + fig({
				x: 118,
				y: 56,
				s: .66,
				pose: "hold",
				expr: "happy"
			}) + "</g>" + arrow("M190 128 V192") + arrowHead(190, 200, 90, "warm");
		},
		live: function() {
			return halo([
				120,
				116,
				88
			]) + house(120, 96) + fig({
				x: 120,
				y: 132,
				s: .34,
				pose: "down",
				expr: "happy",
				cls: "m-bob"
			}) + G(160, 50, "<path class=\"ln th soft m-rise\" d=\"M0 0 C-6 -10,6 -16,0 -26\"/><path class=\"ln th soft m-rise d2\" d=\"M12 4 C6 -6,18 -12,12 -22\"/>") + "<path class=\"ln th soft\" d=\"M24 200 H216\"/>";
		},
		swim: function() {
			return halo([
				120,
				130,
				88
			]) + "<g transform=\"translate(116,120) rotate(-8) scale(.62)\">" + NECK + TORSO + "<g class=\"m-legL\" style=\"--o:-38px 62px\"><path class=\"ln tk\" d=\"" + A(-38, 62, -70, 20, -20) + "\"/><ellipse class=\"skin\" cx=\"-70\" cy=\"18\" rx=\"9\" ry=\"7\"/></g>" + "<g class=\"m-legR\" style=\"--o:38px 62px\"><path class=\"ln tk\" d=\"" + A(38, 62, 70, 20, 20) + "\"/><ellipse class=\"skin\" cx=\"70\" cy=\"18\" rx=\"9\" ry=\"7\"/></g>" + head("focus") + "</g>" + waves(120, 168) + "<g class=\"m-float\"><circle class=\"ln teal\" cx=\"184\" cy=\"120\" r=\"5\"/></g>";
		},
		wash: function() {
			return halo() + "<path class=\"ln tk teal\" d=\"M120 30 V70\"/><path class=\"ln teal m-flow dash\" d=\"M112 34 V72M128 34 V72\"/>" + "<g class=\"m-sway\"><path class=\"ln tk\" d=\"" + A(66, 180, 110, 124, -18) + "\"/><ellipse class=\"skin\" cx=\"114\" cy=\"120\" rx=\"13\" ry=\"10\"/></g>" + "<g class=\"m-sway d2\"><path class=\"ln tk\" d=\"" + A(178, 180, 134, 124, 18) + "\"/><ellipse class=\"skin\" cx=\"130\" cy=\"120\" rx=\"13\" ry=\"10\"/></g>" + bubbles(122, 104) + G(120, 196, "<path class=\"bowlf\" d=\"M-46 0 C-44 20,-22 30,0 30 C22 30,44 20,46 0 Z\"/><ellipse class=\"bowlf\" cx=\"0\" cy=\"0\" rx=\"46\" ry=\"10\"/>");
		},
		teach: function() {
			return halo() + board(160, 86) + fig({
				x: 66,
				y: 80,
				s: .7,
				pose: "point",
				expr: "happy",
				cls: "m-bob"
			}) + fig({
				x: 150,
				y: 176,
				s: .4,
				pose: "down",
				expr: "focus",
				cls: "m-bob d2"
			}) + "<path class=\"ln warm dash m-flow\" d=\"M104 96 L128 88\"/>" + spark(206, 44, "warm");
		},
		learn: function() {
			return halo() + desk(120, 182) + fig({
				x: 110,
				y: 80,
				s: .78,
				pose: "hold",
				expr: "focus",
				cls: "m-bob"
			}) + book(120, 166) + "<path class=\"ln th m-draw\" d=\"M154 150 H184\"/>" + "<path class=\"ln tk warm\" d=\"M206 60 L166 108\"/><ellipse class=\"skin\" cx=\"210\" cy=\"56\" rx=\"9\" ry=\"7\"/>" + bulb(52, 58, true);
		},
		call: function() {
			return halo() + fig({
				x: 104,
				y: 80,
				pose: "cover",
				expr: "open",
				cls: "m-bob"
			}) + "<path class=\"ln warm m-blink\" d=\"M158 62 A38 38 0 0 1 158 122\"/><path class=\"ln warm m-blink d2\" d=\"M176 48 A56 56 0 0 1 176 136\"/>" + "<path class=\"ln warm m-blink d3\" d=\"M194 34 A74 74 0 0 1 194 150\"/>";
		},
		die: function() {
			return halo([
				120,
				120,
				84
			]) + G(120, 196, "<path class=\"bowlf\" d=\"M-26 0 L-20 34 H20 L26 0 Z\"/><ellipse class=\"bowlf\" cx=\"0\" cy=\"0\" rx=\"26\" ry=\"7\"/>") + "<path class=\"ln tk green\" d=\"M120 194 C118 160,126 140,140 126\"/>" + "<g class=\"m-sway\"><path class=\"ln th green\" d=\"M124 164 C108 158,104 146,110 138\"/>" + "<path class=\"redf\" d=\"M140 126 C128 116,130 100,142 96 C154 100,158 116,146 126 Z\" stroke=\"#2B2724\" stroke-width=\"2.4\" opacity=\".55\"/></g>" + "<g class=\"m-float\"><ellipse class=\"redf\" cx=\"164\" cy=\"150\" rx=\"6\" ry=\"4\" opacity=\".5\"/></g>" + "<g class=\"m-float d2\"><ellipse class=\"redf\" cx=\"150\" cy=\"166\" rx=\"5\" ry=\"3.4\" opacity=\".4\"/></g>";
		},
		cut: function() {
			return halo() + paper(150, 150, 96, 72) + "<path class=\"ln th red dash m-flow\" d=\"M104 150 H196\"/>" + scissors(84, 150) + "<g class=\"m-float\"><path class=\"papf\" d=\"M150 152 L196 152 L196 186 L150 186 Z\"/></g>" + spark(200, 96, "warm");
		},
		wear: function() {
			return halo() + fig({
				x: 120,
				y: 92,
				pose: "up",
				expr: "closed",
				cls: "m-bob"
			}) + "<g class=\"m-down\"><path class=\"bowlf\" d=\"M-46 0 L-30 -18 L-14 -8 L14 -8 L30 -18 L46 0 L34 14 L34 56 L-34 56 L-34 14 Z\" transform=\"translate(120,58)\"/>" + "<path class=\"ln th\" d=\"M106 50 L134 50\"/></g>" + arrow("M196 60 V116") + arrowHead(196, 124, 90, "warm");
		},
		arrive: function() {
			return halo([
				120,
				116,
				86
			]) + pin(160, 96) + flag(196, 150) + "<g class=\"m-in\" style=\"--fx:-64px\">" + walker(80, 74, .56, false) + "</g>" + spark(160, 52, "warm") + "<path class=\"ln th soft\" d=\"M24 210 H216\"/>";
		},
		task: function() {
			return halo() + fig({
				x: 88,
				y: 76,
				s: .86,
				pose: "point",
				expr: "happy",
				cls: "m-bob"
			}) + G(172, 120, "<rect class=\"papf\" x=\"-38\" y=\"-48\" width=\"76\" height=\"96\" rx=\"6\"/>" + "<path class=\"ln th soft\" d=\"M-24 -30 H22M-24 -12 H22M-24 6 H22\"/>" + "<rect class=\"ln th\" x=\"-30\" y=\"-36\" width=\"10\" height=\"10\" rx=\"2\"/><rect class=\"ln th\" x=\"-30\" y=\"-18\" width=\"10\" height=\"10\" rx=\"2\"/>" + "<path class=\"ln green m-draw\" d=\"M-29 -31 L-26 -27 L-20 -35\"/><path class=\"ln green m-draw d2\" d=\"M-29 -13 L-26 -9 L-20 -17\"/>") + spark(206, 56, "green");
		},
		understand: function() {
			return halo() + fig({
				x: 104,
				y: 96,
				pose: "hip",
				expr: "open",
				cls: "m-bob"
			}) + "<g class=\"m-blink\"><path class=\"ln th red\" d=\"M52 60 A11 11 0 0 1 74 60 C74 70,62 70,62 80\"/><circle class=\"inkf\" cx=\"62\" cy=\"88\" r=\"2.6\"/></g>" + bulb(184, 66, true) + "<path class=\"ln warm dash m-flow\" d=\"M84 74 C118 56 148 56 166 62\"/>";
		},
		sing: function() {
			return halo() + fig({
				x: 96,
				y: 80,
				pose: "hold",
				expr: "open",
				cls: "m-bob"
			}) + mic(150, 140) + notes(178, 84) + "<path class=\"ln warm m-blink\" d=\"M124 98 q10 -6 18 0\"/>";
		},
		push: function() {
			return halo([
				120,
				130,
				86
			]) + G(120, 176, "<rect class=\"metf\" x=\"-52\" y=\"-8\" width=\"104\" height=\"30\" rx=\"8\"/>") + "<g class=\"m-press\"><rect class=\"redf\" x=\"-34\" y=\"-16\" width=\"68\" height=\"26\" rx=\"9\" transform=\"translate(120,164)\" stroke=\"#2B2724\" stroke-width=\"3\"/>" + "<path class=\"ln tk\" d=\"M120 60 V132\"/><ellipse class=\"skin\" cx=\"120\" cy=\"142\" rx=\"14\" ry=\"11\"/>" + "<path class=\"ln th\" d=\"M110 136 H130\"/></g>" + "<g class=\"m-pop\"><circle class=\"ln warm\" cx=\"120\" cy=\"164\" r=\"46\" fill=\"none\"/></g>" + spark(190, 110, "warm");
		}
	};
	var BY_KANJI = {};
	[
		["食べる", "eat"],
		["飲む", "drink"],
		["行く", "go"],
		["見る", "see"],
		["聞く", "listen"],
		["話す", "speak"],
		["読む", "read"],
		["書く", "write"],
		["買う", "buy"],
		["売る", "sell"],
		["来る", "come"],
		["帰る", "home"],
		["起きる", "wake"],
		["寝る", "sleep"],
		["働く", "work"],
		["休む", "rest"],
		["会う", "meet"],
		["作る", "make"],
		["使う", "use"],
		["待つ", "wait"],
		["持つ", "hold"],
		["取る", "take"],
		["開ける", "open"],
		["閉める", "close"],
		["入る", "enter"],
		["出る", "exit"],
		["乗る", "board"],
		["降りる", "alight"],
		["歩く", "walk"],
		["走る", "run"],
		["遊ぶ", "play"],
		["言う", "say"],
		["思う", "think"],
		["知る", "know"],
		["立つ", "stand"],
		["座る", "sit"],
		["住む", "live"],
		["泳ぐ", "swim"],
		["洗う", "wash"],
		["教える", "teach"],
		["習う", "learn"],
		["呼ぶ", "call"],
		["死ぬ", "die"],
		["切る", "cut"],
		["着る", "wear"],
		["着く", "arrive"],
		["する", "task"],
		["分かる", "understand"],
		["歌う", "sing"],
		["押す", "push"]
	].forEach(function(p) {
		BY_KANJI[p[0]] = p[1];
	});
	function keyOf(v) {
		if (!v) return null;
		if (v.art && S[v.art]) return v.art;
		if (v.kanji && BY_KANJI[v.kanji]) return BY_KANJI[v.kanji];
		if (v.target_kanji && BY_KANJI[v.target_kanji]) return BY_KANJI[v.target_kanji];
		return null;
	}
	window.JVT_ART = {
		has: function(v) {
			return !!keyOf(v);
		},
		keys: Object.keys(S),
		render: function(v) {
			var k = keyOf(v);
			if (!k) return "";
			var body;
			try {
				body = S[k]();
			} catch (e) {
				return "";
			}
			return "<svg class=\"jart\" viewBox=\"0 0 240 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"" + String(v.kanji || v.target_kanji || "") + " 動作插圖\">" + body + "</svg>";
		}
	};
})();

//# sourceMappingURL=data:application/json;base64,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LENBQUMsTUFBSyxNQUFNO0VBQUUsQ0FBQyxNQUFLLEtBQUs7RUFBRSxDQUFDLE1BQUssS0FBSztFQUFFLENBQUMsTUFBSyxNQUFNO0VBQUUsQ0FBQyxNQUFLLFFBQVE7RUFBRSxDQUFDLE1BQUssTUFBTTtFQUFFLENBQUMsT0FBTSxZQUFZO0VBQ3RILENBQUMsTUFBSyxNQUFNO0VBQUUsQ0FBQyxNQUFLLE1BQU07Q0FBQyxDQUFDLENBQUMsUUFBUSxTQUFTLEdBQUU7RUFBQyxTQUFTLEVBQUUsTUFBSSxFQUFFO0NBQUcsQ0FBQztDQUV2RSxTQUFTLE1BQU0sR0FBRTtFQUNmLElBQUcsQ0FBQyxHQUFFLE9BQU87RUFDYixJQUFHLEVBQUUsT0FBSyxFQUFFLEVBQUUsTUFBSyxPQUFPLEVBQUU7RUFDNUIsSUFBRyxFQUFFLFNBQU8sU0FBUyxFQUFFLFFBQU8sT0FBTyxTQUFTLEVBQUU7RUFDaEQsSUFBRyxFQUFFLGdCQUFjLFNBQVMsRUFBRSxlQUFjLE9BQU8sU0FBUyxFQUFFO0VBQzlELE9BQU87Q0FDVDtDQUNBLE9BQU8sVUFBUTtFQUNiLEtBQUksU0FBUyxHQUFFO0dBQUMsT0FBTyxDQUFDLENBQUMsTUFBTSxDQUFDO0VBQUU7RUFDbEMsTUFBSyxPQUFPLEtBQUssQ0FBQztFQUNsQixRQUFPLFNBQVMsR0FBRTtHQUNoQixJQUFJLElBQUUsTUFBTSxDQUFDO0dBQUUsSUFBRyxDQUFDLEdBQUUsT0FBTztHQUM1QixJQUFJO0dBQUssSUFBRztJQUFDLE9BQUssRUFBRSxFQUFFLENBQUM7R0FBRSxTQUFPLEdBQUU7SUFBQyxPQUFPO0dBQUc7R0FDN0MsT0FBTyxnSEFDTCxPQUFPLEVBQUUsU0FBTyxFQUFFLGdCQUFjLEVBQUUsSUFBRSxhQUFVLE9BQUs7RUFDdkQ7Q0FDRjtBQUNBLEVBQUMsQ0FBRSIsIm5hbWVzIjpbXSwic291cmNlcyI6WyJhcnQuanMiXSwidmVyc2lvbiI6Mywic291cmNlc0NvbnRlbnQiOlsiLyog6KiT6K6A5YuV6Kme44O76Z+z5ryi5a2X6KiT57e0IOKAlCDmiYvnuarli5XkvZzmj5LlnJblvJXmk44gdjFcbiAgIOe1seS4gOS6uueJqeezu+e1se+8muWQjOS4gOWAi+ewoeethuWwj+S6uua8lOWHuiA1MCDlgIvli5XoqZ7nmoTjgIzli5XkvZzjgI3jgIJcbiAgIOeUsSBpbmRleC5odG1sIOS7pSA8c2NyaXB0IHNyYz1cImRhdGEvYXJ0LmpzXCI+IOi8ieWFpe+8iGZpbGU6Ly8g5Y+v55So77yJ44CCICovXG4oZnVuY3Rpb24oKXtcbid1c2Ugc3RyaWN0JztcbnZhciBDU1M9YFxuLmphcnR7LS1haTojMkIyNzI0Oy0tYWI6IzRFNkI3QzstLWFyOiNGN0YyRTQ7LS1hczojRjBEOUMwOy0tYXc6I0I5OEE0RTstLWF2OiNDODUwM0M7LS1hbTojRDk5QTJCOy0tYWc6IzZFOEY1RTstLWF0OiM0RjhBODY7LS1hcDojRkJGOUY0Oy0tc3Q6IzlBQTdBRTtcbiAgZGlzcGxheTpibG9jazt3aWR0aDoxMDAlO2hlaWdodDoxMDAlO292ZXJmbG93OnZpc2libGV9XG4uamFydCAubG57ZmlsbDpub25lO3N0cm9rZTp2YXIoLS1haSk7c3Ryb2tlLXdpZHRoOjM7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kfVxuLmphcnQgLnRre3N0cm9rZS13aWR0aDo1fVxuLmphcnQgLnRoe3N0cm9rZS13aWR0aDoxLjl9XG4uamFydCAuc2tpbntmaWxsOnZhcigtLWFzKTtzdHJva2U6dmFyKC0tYWkpO3N0cm9rZS13aWR0aDozfVxuLmphcnQgLmlua2Z7ZmlsbDp2YXIoLS1haSl9XG4uamFydCAuY2xvdGh7ZmlsbDp2YXIoLS1hYik7ZmlsbC1vcGFjaXR5Oi4xODtzdHJva2U6dmFyKC0tYWkpO3N0cm9rZS13aWR0aDozO3N0cm9rZS1saW5lam9pbjpyb3VuZH1cbi5qYXJ0IC5ibHVzaHtmaWxsOnZhcigtLWF2KTtvcGFjaXR5Oi4yMn1cbi5qYXJ0IC5oYWxve2ZpbGw6dmFyKC0tYWIpO29wYWNpdHk6LjEwfVxuLmphcnQgLnJpY2V7ZmlsbDp2YXIoLS1hcik7c3Ryb2tlOnZhcigtLWFpKTtzdHJva2Utd2lkdGg6MS45O3N0cm9rZS1saW5lam9pbjpyb3VuZH1cbi5qYXJ0IC53b29ke3N0cm9rZTp2YXIoLS1hdyk7c3Ryb2tlLXdpZHRoOjIuNn1cbi5qYXJ0IC53b29kZntmaWxsOnZhcigtLWF3KTtzdHJva2U6dmFyKC0tYWkpO3N0cm9rZS13aWR0aDoyLjR9XG4uamFydCAuYm93bGZ7ZmlsbDp2YXIoLS1hYik7c3Ryb2tlOnZhcigtLWFpKTtzdHJva2Utd2lkdGg6MztzdHJva2UtbGluZWpvaW46cm91bmR9XG4uamFydCAucGFwZntmaWxsOnZhcigtLWFwKTtzdHJva2U6dmFyKC0tYWkpO3N0cm9rZS13aWR0aDoyLjY7c3Ryb2tlLWxpbmVqb2luOnJvdW5kfVxuLmphcnQgLm1ldGZ7ZmlsbDp2YXIoLS1zdCk7c3Ryb2tlOnZhcigtLWFpKTtzdHJva2Utd2lkdGg6Mi40O3N0cm9rZS1saW5lam9pbjpyb3VuZH1cbi5qYXJ0IC5saXF7ZmlsbDp2YXIoLS1hdCk7b3BhY2l0eTouNzV9XG4uamFydCAucmVkZntmaWxsOnZhcigtLWF2KX1cbi5qYXJ0IC53YXJtZntmaWxsOnZhcigtLWFtKX1cbi5qYXJ0IC5ncm5me2ZpbGw6dmFyKC0tYWcpfVxuLmphcnQgLndhcm17c3Ryb2tlOnZhcigtLWFtKX1cbi5qYXJ0IC5yZWR7c3Ryb2tlOnZhcigtLWF2KX1cbi5qYXJ0IC5ibHVle3N0cm9rZTp2YXIoLS1hYil9XG4uamFydCAuZ3JlZW57c3Ryb2tlOnZhcigtLWFnKX1cbi5qYXJ0IC50ZWFse3N0cm9rZTp2YXIoLS1hdCl9XG4uamFydCAuc29mdHtvcGFjaXR5Oi40NX1cbi5qYXJ0IC5kYXNoe3N0cm9rZS1kYXNoYXJyYXk6NSA3fVxuLmphcnQgLm0tYm9ie2FuaW1hdGlvbjpqYm9iIHZhcigtLWQsMi42cykgZWFzZS1pbi1vdXQgaW5maW5pdGV9XG4uamFydCAubS1ib2Iye2FuaW1hdGlvbjpqYm9iMiB2YXIoLS1kLDIuNnMpIGVhc2UtaW4tb3V0IGluZmluaXRlfVxuLmphcnQgLm0tc3dpbmd7dHJhbnNmb3JtLWJveDp2aWV3LWJveDt0cmFuc2Zvcm0tb3JpZ2luOnZhcigtLW8pO2FuaW1hdGlvbjpqc3dpbmcgdmFyKC0tZCwyLjZzKSBlYXNlLWluLW91dCBpbmZpbml0ZX1cbi5qYXJ0IC5tLWJpdGV7YW5pbWF0aW9uOmpiaXRlIHZhcigtLWQsMi42cykgbGluZWFyIGluZmluaXRlfVxuLmphcnQgLm0tY2hld3t0cmFuc2Zvcm0tYm94OmZpbGwtYm94O3RyYW5zZm9ybS1vcmlnaW46Y2VudGVyO2FuaW1hdGlvbjpqY2hldyB2YXIoLS1kLDIuNnMpIGVhc2UtaW4tb3V0IGluZmluaXRlfVxuLmphcnQgLm0tdGlsdHt0cmFuc2Zvcm0tYm94OmZpbGwtYm94O3RyYW5zZm9ybS1vcmlnaW46Ym90dG9tIGNlbnRlcjthbmltYXRpb246anRpbHQgdmFyKC0tZCwyLjZzKSBlYXNlLWluLW91dCBpbmZpbml0ZX1cbi5qYXJ0IC5tLWZsb2F0e3RyYW5zZm9ybS1ib3g6ZmlsbC1ib3g7dHJhbnNmb3JtLW9yaWdpbjpjZW50ZXI7YW5pbWF0aW9uOmpmbG9hdCB2YXIoLS1kLDIuNnMpIGVhc2Utb3V0IGluZmluaXRlfVxuLmphcnQgLm0tcmlzZXt0cmFuc2Zvcm0tYm94OmZpbGwtYm94O3RyYW5zZm9ybS1vcmlnaW46Ym90dG9tIGNlbnRlcjthbmltYXRpb246anJpc2UgdmFyKC0tZCwyLjZzKSBlYXNlLW91dCBpbmZpbml0ZX1cbi5qYXJ0IC5tLXBvcHt0cmFuc2Zvcm0tYm94OmZpbGwtYm94O3RyYW5zZm9ybS1vcmlnaW46Y2VudGVyO2FuaW1hdGlvbjpqcG9wIHZhcigtLWQsMi42cykgZWFzZS1vdXQgaW5maW5pdGV9XG4uamFydCAubS1mbG93e2FuaW1hdGlvbjpqZmxvdyB2YXIoLS1kLDIuNnMpIGxpbmVhciBpbmZpbml0ZX1cbi5qYXJ0IC5tLXNsaWRle3RyYW5zZm9ybS1ib3g6dmlldy1ib3g7YW5pbWF0aW9uOmpzbGlkZSB2YXIoLS1kLDIuNnMpIGVhc2UtaW4tb3V0IGluZmluaXRlfVxuLmphcnQgLm0taW57dHJhbnNmb3JtLWJveDp2aWV3LWJveDthbmltYXRpb246amluIHZhcigtLWQsMi42cykgZWFzZS1pbi1vdXQgaW5maW5pdGV9XG4uamFydCAubS1vdXR7dHJhbnNmb3JtLWJveDp2aWV3LWJveDthbmltYXRpb246am91dCB2YXIoLS1kLDIuNnMpIGVhc2UtaW4tb3V0IGluZmluaXRlfVxuLmphcnQgLm0tbGVnTHt0cmFuc2Zvcm0tYm94OnZpZXctYm94O3RyYW5zZm9ybS1vcmlnaW46dmFyKC0tbyk7YW5pbWF0aW9uOmpsZWcgdmFyKC0tZCwyLjZzKSBlYXNlLWluLW91dCBpbmZpbml0ZX1cbi5qYXJ0IC5tLWxlZ1J7dHJhbnNmb3JtLWJveDp2aWV3LWJveDt0cmFuc2Zvcm0tb3JpZ2luOnZhcigtLW8pO2FuaW1hdGlvbjpqbGVnIHZhcigtLWQsMi42cykgZWFzZS1pbi1vdXQgaW5maW5pdGU7YW5pbWF0aW9uLWRlbGF5OmNhbGModmFyKC0tZCwyLjZzKSAvIC0yKX1cbi5qYXJ0IC5tLXdhdmV7dHJhbnNmb3JtLWJveDpmaWxsLWJveDt0cmFuc2Zvcm0tb3JpZ2luOmNlbnRlcjthbmltYXRpb246andhdmUgdmFyKC0tZCwyLjZzKSBlYXNlLWluLW91dCBpbmZpbml0ZX1cbi5qYXJ0IC5tLW9wZW57dHJhbnNmb3JtLWJveDp2aWV3LWJveDt0cmFuc2Zvcm0tb3JpZ2luOnZhcigtLW8pO2FuaW1hdGlvbjpqb3BlbiB2YXIoLS1kLDIuNnMpIGVhc2UtaW4tb3V0IGluZmluaXRlfVxuLmphcnQgLm0tc2h1dHt0cmFuc2Zvcm0tYm94OnZpZXctYm94O3RyYW5zZm9ybS1vcmlnaW46dmFyKC0tbyk7YW5pbWF0aW9uOmpzaHV0IHZhcigtLWQsMi42cykgZWFzZS1pbi1vdXQgaW5maW5pdGV9XG4uamFydCAubS1wcmVzc3t0cmFuc2Zvcm0tYm94OnZpZXctYm94O2FuaW1hdGlvbjpqcHJlc3MgdmFyKC0tZCwyLjZzKSBlYXNlLWluLW91dCBpbmZpbml0ZX1cbi5qYXJ0IC5tLWRvd257dHJhbnNmb3JtLWJveDp2aWV3LWJveDthbmltYXRpb246amRvd24gdmFyKC0tZCwyLjZzKSBlYXNlLWluLW91dCBpbmZpbml0ZX1cbi5qYXJ0IC5tLXVwe3RyYW5zZm9ybS1ib3g6dmlldy1ib3g7YW5pbWF0aW9uOmp1cCB2YXIoLS1kLDIuNnMpIGVhc2UtaW4tb3V0IGluZmluaXRlfVxuLmphcnQgLm0tc3Bpbnt0cmFuc2Zvcm0tYm94OmZpbGwtYm94O3RyYW5zZm9ybS1vcmlnaW46Y2VudGVyO2FuaW1hdGlvbjpqc3BpbiBjYWxjKHZhcigtLWQsMi42cykqMikgbGluZWFyIGluZmluaXRlfVxuLmphcnQgLm0tZHJhd3tzdHJva2UtZGFzaGFycmF5OjYwO3N0cm9rZS1kYXNob2Zmc2V0OjYwO2FuaW1hdGlvbjpqZHJhdyB2YXIoLS1kLDIuNnMpIGVhc2UtaW4tb3V0IGluZmluaXRlfVxuLmphcnQgLm0tYmxpbmt7YW5pbWF0aW9uOmpibGluayB2YXIoLS1kLDIuNnMpIGVhc2UtaW4tb3V0IGluZmluaXRlfVxuLmphcnQgLm0tc3dheXt0cmFuc2Zvcm0tYm94OmZpbGwtYm94O3RyYW5zZm9ybS1vcmlnaW46dG9wIGNlbnRlcjthbmltYXRpb246anN3YXkgdmFyKC0tZCwyLjZzKSBlYXNlLWluLW91dCBpbmZpbml0ZX1cbi5qYXJ0IC5kMXthbmltYXRpb24tZGVsYXk6Y2FsYyh2YXIoLS1kLDIuNnMpICogLS4yKX1cbi5qYXJ0IC5kMnthbmltYXRpb24tZGVsYXk6Y2FsYyh2YXIoLS1kLDIuNnMpICogLS40KX1cbi5qYXJ0IC5kM3thbmltYXRpb24tZGVsYXk6Y2FsYyh2YXIoLS1kLDIuNnMpICogLS42KX1cbi5qYXJ0IC5kNHthbmltYXRpb24tZGVsYXk6Y2FsYyh2YXIoLS1kLDIuNnMpICogLS44KX1cbkBrZXlmcmFtZXMgamJvYnswJSwxMDAle3RyYW5zZm9ybTp0cmFuc2xhdGVZKDApfTUwJXt0cmFuc2Zvcm06dHJhbnNsYXRlWSgtM3B4KX19XG5Aa2V5ZnJhbWVzIGpib2IyezAlLDEwMCV7dHJhbnNmb3JtOnRyYW5zbGF0ZVkoMCl9NTAle3RyYW5zZm9ybTp0cmFuc2xhdGVZKC02cHgpfX1cbkBrZXlmcmFtZXMganN3aW5nezAlLDI0JXt0cmFuc2Zvcm06cm90YXRlKHZhcigtLWEwKSl9NTIlLDcwJXt0cmFuc2Zvcm06cm90YXRlKDBkZWcpfTkyJSwxMDAle3RyYW5zZm9ybTpyb3RhdGUodmFyKC0tYTApKX19XG5Aa2V5ZnJhbWVzIGpiaXRlezAlLDIyJXtvcGFjaXR5OjB9MjglLDYzJXtvcGFjaXR5OjF9NjklLDEwMCV7b3BhY2l0eTowfX1cbkBrZXlmcmFtZXMgamNoZXd7MCUsNTQle3RyYW5zZm9ybTpzY2FsZVkoMSl9NjAlLDY2JXt0cmFuc2Zvcm06c2NhbGVZKDMpfTcyJXt0cmFuc2Zvcm06c2NhbGVZKDEuMyl9Nzgle3RyYW5zZm9ybTpzY2FsZVkoMi4yKX04NCUsMTAwJXt0cmFuc2Zvcm06c2NhbGVZKDEpfX1cbkBrZXlmcmFtZXMganRpbHR7MCUsMjAle3RyYW5zZm9ybTpyb3RhdGUoMGRlZyl9NDUlLDY4JXt0cmFuc2Zvcm06cm90YXRlKC00MmRlZyl9OTAlLDEwMCV7dHJhbnNmb3JtOnJvdGF0ZSgwZGVnKX19XG5Aa2V5ZnJhbWVzIGpmbG9hdHswJXtvcGFjaXR5OjA7dHJhbnNmb3JtOnRyYW5zbGF0ZVkoNnB4KSBzY2FsZSguOCl9MjUle29wYWNpdHk6MX0xMDAle29wYWNpdHk6MDt0cmFuc2Zvcm06dHJhbnNsYXRlWSgtMjZweCkgc2NhbGUoMS4xKX19XG5Aa2V5ZnJhbWVzIGpyaXNlezAle29wYWNpdHk6MDt0cmFuc2Zvcm06dHJhbnNsYXRlWSg4cHgpIHNjYWxlWCguODUpfTMwJXtvcGFjaXR5Oi41NX0xMDAle29wYWNpdHk6MDt0cmFuc2Zvcm06dHJhbnNsYXRlWSgtMjZweCkgc2NhbGVYKDEuMil9fVxuQGtleWZyYW1lcyBqcG9wezAlLDU1JXtvcGFjaXR5OjA7dHJhbnNmb3JtOnNjYWxlKC40KX03MCV7b3BhY2l0eToxO3RyYW5zZm9ybTpzY2FsZSgxKX04OCUsMTAwJXtvcGFjaXR5OjA7dHJhbnNmb3JtOnNjYWxlKDEuMzUpfX1cbkBrZXlmcmFtZXMgamZsb3d7dG97c3Ryb2tlLWRhc2hvZmZzZXQ6LTQ4fX1cbkBrZXlmcmFtZXMganNsaWRlezAlLDEwMCV7dHJhbnNmb3JtOnRyYW5zbGF0ZVgoMCl9NTAle3RyYW5zZm9ybTp0cmFuc2xhdGVYKHZhcigtLXR4LDEwcHgpKX19XG5Aa2V5ZnJhbWVzIGppbnswJXt0cmFuc2Zvcm06dHJhbnNsYXRlKHZhcigtLWZ4LC00MHB4KSx2YXIoLS1meSwwKSkgc2NhbGUoLjcpO29wYWNpdHk6LjM1fTU1JSwxMDAle3RyYW5zZm9ybTp0cmFuc2xhdGUoMCwwKSBzY2FsZSgxKTtvcGFjaXR5OjF9fVxuQGtleWZyYW1lcyBqb3V0ezAlLDQ1JXt0cmFuc2Zvcm06dHJhbnNsYXRlKDAsMCkgc2NhbGUoMSk7b3BhY2l0eToxfTEwMCV7dHJhbnNmb3JtOnRyYW5zbGF0ZSh2YXIoLS1meCw0MHB4KSx2YXIoLS1meSwwKSkgc2NhbGUoLjcpO29wYWNpdHk6LjI1fX1cbkBrZXlmcmFtZXMgamxlZ3swJSwxMDAle3RyYW5zZm9ybTpyb3RhdGUoLTIwZGVnKX01MCV7dHJhbnNmb3JtOnJvdGF0ZSgyMGRlZyl9fVxuQGtleWZyYW1lcyBqd2F2ZXswJSwxMDAle3RyYW5zZm9ybTp0cmFuc2xhdGVYKC00cHgpfTUwJXt0cmFuc2Zvcm06dHJhbnNsYXRlWCg0cHgpfX1cbkBrZXlmcmFtZXMgam9wZW57MCUsMTgle3RyYW5zZm9ybTpyb3RhdGUoMGRlZyl9NTAlLDc0JXt0cmFuc2Zvcm06cm90YXRlKHZhcigtLWEsLTYyZGVnKSl9OTYlLDEwMCV7dHJhbnNmb3JtOnJvdGF0ZSgwZGVnKX19XG5Aa2V5ZnJhbWVzIGpzaHV0ezAlLDE4JXt0cmFuc2Zvcm06cm90YXRlKHZhcigtLWEsLTYyZGVnKSl9NTAlLDc0JXt0cmFuc2Zvcm06cm90YXRlKDBkZWcpfTk2JSwxMDAle3RyYW5zZm9ybTpyb3RhdGUodmFyKC0tYSwtNjJkZWcpKX19XG5Aa2V5ZnJhbWVzIGpwcmVzc3swJSwzMCV7dHJhbnNmb3JtOnRyYW5zbGF0ZVkoMCl9NDUlLDYyJXt0cmFuc2Zvcm06dHJhbnNsYXRlWSg3cHgpfTgwJSwxMDAle3RyYW5zZm9ybTp0cmFuc2xhdGVZKDApfX1cbkBrZXlmcmFtZXMgamRvd257MCUsMjAle3RyYW5zZm9ybTp0cmFuc2xhdGVZKC0yNnB4KX01NSUsNzgle3RyYW5zZm9ybTp0cmFuc2xhdGVZKDApfTEwMCV7dHJhbnNmb3JtOnRyYW5zbGF0ZVkoLTI2cHgpfX1cbkBrZXlmcmFtZXMganVwezAlLDIwJXt0cmFuc2Zvcm06dHJhbnNsYXRlWSgwKX01NSUsNzgle3RyYW5zZm9ybTp0cmFuc2xhdGVZKC0yNnB4KX0xMDAle3RyYW5zZm9ybTp0cmFuc2xhdGVZKDApfX1cbkBrZXlmcmFtZXMganNwaW57dG97dHJhbnNmb3JtOnJvdGF0ZSgzNjBkZWcpfX1cbkBrZXlmcmFtZXMgamRyYXd7MCUsMTUle3N0cm9rZS1kYXNob2Zmc2V0OjYwfTU1JSw4MCV7c3Ryb2tlLWRhc2hvZmZzZXQ6MH0xMDAle3N0cm9rZS1kYXNob2Zmc2V0OjA7b3BhY2l0eTouMjV9fVxuQGtleWZyYW1lcyBqYmxpbmt7MCUsNDAle29wYWNpdHk6LjI1fTU1JSw3NSV7b3BhY2l0eToxfTEwMCV7b3BhY2l0eTouMjV9fVxuQGtleWZyYW1lcyBqc3dheXswJSwxMDAle3RyYW5zZm9ybTpyb3RhdGUoLTRkZWcpfTUwJXt0cmFuc2Zvcm06cm90YXRlKDRkZWcpfX1cbkBtZWRpYSAocHJlZmVycy1yZWR1Y2VkLW1vdGlvbjpyZWR1Y2Upey5qYXJ0ICp7YW5pbWF0aW9uLWR1cmF0aW9uOjZzIWltcG9ydGFudH19XG4uYXJ0d3JhcHt3aWR0aDoxMzJweCFpbXBvcnRhbnQ7aGVpZ2h0OjEzMnB4IWltcG9ydGFudH1cbi5hcnR3cmFwIC5qYXJ0e2ZpbHRlcjpkcm9wLXNoYWRvdygwIDJweCA2cHggcmdiYSg1NCw1NCw1MSwuMTApKX1cbi5hcnR3cmFwLnBvcCAuamFydHthbmltYXRpb246amFydHBvcCAuN3MgY3ViaWMtYmV6aWVyKC4zLDEuNSwuNSwxKSAxfVxuQGtleWZyYW1lcyBqYXJ0cG9wezAle3RyYW5zZm9ybTpzY2FsZSguODYpfTQwJXt0cmFuc2Zvcm06c2NhbGUoMS4xKX03MCV7dHJhbnNmb3JtOnNjYWxlKC45Nyl9MTAwJXt0cmFuc2Zvcm06c2NhbGUoMSl9fVxuYDtcbnZhciBzdD1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzdHlsZScpO3N0LmlkPSdqdnQtYXJ0LWNzcyc7c3QudGV4dENvbnRlbnQ9Q1NTO1xuKGRvY3VtZW50LmhlYWR8fGRvY3VtZW50LmRvY3VtZW50RWxlbWVudCkuYXBwZW5kQ2hpbGQoc3QpO1xuXG4vKiAtLS0tLS0tLS0tIOW5vuS9leW3peWFtyAtLS0tLS0tLS0tICovXG5mdW5jdGlvbiBBKHN4LHN5LGh4LGh5LGIpe1xuICB2YXIgbXg9KHN4K2h4KS8yLG15PShzeStoeSkvMixkeD1oeC1zeCxkeT1oeS1zeSxMPU1hdGguaHlwb3QoZHgsZHkpfHwxO1xuICByZXR1cm4gJ00nK3N4KycgJytzeSsnIFEnKyhteC1keS9MKmIpLnRvRml4ZWQoMSkrJyAnKyhteStkeC9MKmIpLnRvRml4ZWQoMSkrJyAnK2h4KycgJytoeTtcbn1cbmZ1bmN0aW9uIEcoeCx5LGlubmVyLGNscyxzdHlsZSl7XG4gIHJldHVybiAnPGcgdHJhbnNmb3JtPVwidHJhbnNsYXRlKCcreCsnLCcreSsnKVwiJysoY2xzPycgY2xhc3M9XCInK2NscysnXCInOicnKSsoc3R5bGU/JyBzdHlsZT1cIicrc3R5bGUrJ1wiJzonJykrJz4nK2lubmVyKyc8L2c+Jztcbn1cbnZhciBoYWxvPWZ1bmN0aW9uKGMpe3JldHVybiAnPGNpcmNsZSBjbGFzcz1cImhhbG9cIiBjeD1cIicrKGMmJmNbMF18fDEyMCkrJ1wiIGN5PVwiJysoYyYmY1sxXXx8MTAwKSsnXCIgcj1cIicrKGMmJmNbMl18fDgwKSsnXCIvPic7fTtcblxuLyogLS0tLS0tLS0tLSDkurrnianns7vntbEgLS0tLS0tLS0tLSAqL1xudmFyIE5FQ0s9JzxwYXRoIGNsYXNzPVwic2tpblwiIGQ9XCJNLTExIDI2IEwtMTEgNTQgTDExIDU0IEwxMSAyNiBaXCIvPic7XG52YXIgVE9SU089JzxwYXRoIGNsYXNzPVwiY2xvdGhcIiBkPVwiTS0zOCA2MCBDLTQ0IDg0LC01MCAxMDQsLTUyIDEyOCBMNTIgMTI4IEM1MCAxMDQsNDQgODQsMzggNjAgQzI0IDUyLC0yNCA1MiwtMzggNjAgWlwiLz48cGF0aCBjbGFzcz1cImxuXCIgZD1cIk0tMTUgNTAgTDAgNzQgTDE1IDUwXCIvPic7XG52YXIgTEVHUz0nPHBhdGggY2xhc3M9XCJsbiB0a1wiIGQ9XCJNLTIwIDEyOCBMLTIyIDE3MFwiLz48cGF0aCBjbGFzcz1cImxuIHRrXCIgZD1cIk0yMCAxMjggTDIyIDE3MFwiLz48cGF0aCBjbGFzcz1cImxuIHRrXCIgZD1cIk0tMzEgMTcxIEgtMTNcIi8+PHBhdGggY2xhc3M9XCJsbiB0a1wiIGQ9XCJNMTMgMTcxIEgzMVwiLz4nO1xudmFyIFBPU0U9e1xuICBkb3duOntMOlstNDYsMTE2LC0xNF0sUjpbNDYsMTE2LDE0XX0sXG4gIGhvbGQ6e0w6Wy0xNywxMDQsLTE2XSxSOlsxNywxMDQsMTZdfSxcbiAgdXA6e0w6Wy01NCwxNiwtMjJdLFI6WzU0LDE2LDIyXX0sXG4gIHBvaW50OntMOlstNDYsMTE2LC0xNF0sUjpbNzYsNjAsMTJdfSxcbiAgcmVhY2g6e0w6Wy00NiwxMTYsLTE0XSxSOls3Miw4OCwxNF19LFxuICBoaXA6e0w6Wy00MCwxMDAsLTI0XSxSOls0MCwxMDAsMjRdfSxcbiAgY2Fycnk6e0w6Wy0zMCwxMTAsLTE4XSxSOlszMCwxMTAsMThdfSxcbiAgbW91dGg6e0w6Wy0zMCwxMTAsLTE2XSxSOlszMCwxMTIsMThdfSxcbiAgY292ZXI6e0w6Wy0yMCwtNCwtMzJdLFI6WzI0LC0yLDMyXX0sXG4gIHdpZGU6e0w6Wy03MCw4MCwtMThdLFI6WzcwLDgwLDE4XX1cbn07XG5mdW5jdGlvbiBoZWFkKGV4cHIpe1xuICB2YXIgZXllcyxtb3V0aDtcbiAgaWYoZXhwcj09PSdmb2N1cycpZXllcz0nPGNpcmNsZSBjbGFzcz1cImlua2ZcIiBjeD1cIi0xM1wiIGN5PVwiMlwiIHI9XCIzLjJcIi8+PGNpcmNsZSBjbGFzcz1cImlua2ZcIiBjeD1cIjEzXCIgY3k9XCIyXCIgcj1cIjMuMlwiLz4nO1xuICBlbHNlIGlmKGV4cHI9PT0nY2xvc2VkJ3x8ZXhwcj09PSdzbGVlcCcpZXllcz0nPHBhdGggY2xhc3M9XCJsblwiIGQ9XCJNLTE5IDIgUS0xMyA4IC03IDJcIi8+PHBhdGggY2xhc3M9XCJsblwiIGQ9XCJNNyAyIFExMyA4IDE5IDJcIi8+JztcbiAgZWxzZSBleWVzPSc8cGF0aCBjbGFzcz1cImxuXCIgZD1cIk0tMTkgMyBRLTEzIC02IC03IDNcIi8+PHBhdGggY2xhc3M9XCJsblwiIGQ9XCJNNyAzIFExMyAtNiAxOSAzXCIvPic7XG4gIGlmKGV4cHI9PT0nZWF0Jyltb3V0aD0nPGVsbGlwc2UgY2xhc3M9XCJpbmtmIG0tY2hld1wiIGN4PVwiMFwiIGN5PVwiMjFcIiByeD1cIjdcIiByeT1cIjIuNFwiLz4nO1xuICBlbHNlIGlmKGV4cHI9PT0nb3BlbicpbW91dGg9JzxlbGxpcHNlIGNsYXNzPVwiaW5rZlwiIGN4PVwiMFwiIGN5PVwiMjFcIiByeD1cIjcuNVwiIHJ5PVwiNlwiLz4nO1xuICBlbHNlIGlmKGV4cHI9PT0nZmxhdCcpbW91dGg9JzxwYXRoIGNsYXNzPVwibG5cIiBkPVwiTS02IDIxIEg2XCIvPic7XG4gIGVsc2UgaWYoZXhwcj09PSdzbGVlcCcpbW91dGg9JzxlbGxpcHNlIGNsYXNzPVwiaW5rZlwiIGN4PVwiMFwiIGN5PVwiMjFcIiByeD1cIjRcIiByeT1cIjNcIi8+JztcbiAgZWxzZSBtb3V0aD0nPHBhdGggY2xhc3M9XCJsblwiIGQ9XCJNLTcgMTkgUTAgMjYgNyAxOVwiLz4nO1xuICByZXR1cm4gJzxnIGNsYXNzPVwiaGRcIj48Y2lyY2xlIGNsYXNzPVwic2tpblwiIGN4PVwiMFwiIGN5PVwiMFwiIHI9XCIzNFwiLz4nK1xuICAgICc8cGF0aCBjbGFzcz1cImlua2ZcIiBkPVwiTS0zNiAtMiBDLTM4IC0zNCwzOCAtMzQsMzYgLTIgQzMwIC0xOCwyMCAtMjUsMCAtMjUgQy0yMCAtMjUsLTMwIC0xOCwtMzYgLTIgWlwiLz4nK1xuICAgICc8cGF0aCBjbGFzcz1cImxuIHRoXCIgZD1cIk0tNCAtMzIgQzAgLTQxLDEwIC00MSwxMiAtMzRcIi8+JytcbiAgICAnPHBhdGggY2xhc3M9XCJsbiB0aFwiIGQ9XCJNLTM0IDQgQy00MCAyLC00MCAxMiwtMzQgMTJcIi8+PHBhdGggY2xhc3M9XCJsbiB0aFwiIGQ9XCJNMzQgNCBDNDAgMiw0MCAxMiwzNCAxMlwiLz4nK1xuICAgICc8ZWxsaXBzZSBjbGFzcz1cImJsdXNoXCIgY3g9XCItMjFcIiBjeT1cIjE0XCIgcng9XCI3XCIgcnk9XCI0LjJcIi8+PGVsbGlwc2UgY2xhc3M9XCJibHVzaFwiIGN4PVwiMjFcIiBjeT1cIjE0XCIgcng9XCI3XCIgcnk9XCI0LjJcIi8+JytcbiAgICBleWVzK21vdXRoKyc8L2c+Jztcbn1cbmZ1bmN0aW9uIGZpZyhvKXtcbiAgbz1vfHx7fTtcbiAgdmFyIHg9by54PT1udWxsPzEyMDpvLngseT1vLnk9PW51bGw/NzA6by55LHM9by5zPT1udWxsPzE6by5zLGY9by5mbGlwPy0xOjE7XG4gIHZhciBwPVBPU0Vbby5wb3NlfHwnZG93biddfHxQT1NFLmRvd247XG4gIHZhciBhcm1zPSc8cGF0aCBjbGFzcz1cImxuIHRrXCIgZD1cIicrQSgtMzgsNjIscC5MWzBdLHAuTFsxXSxwLkxbMl0pKydcIi8+PGVsbGlwc2UgY2xhc3M9XCJza2luXCIgY3g9XCInK3AuTFswXSsnXCIgY3k9XCInK3AuTFsxXSsnXCIgcng9XCI5XCIgcnk9XCI3XCIvPicrXG4gICAgICAgICAgICc8cGF0aCBjbGFzcz1cImxuIHRrXCIgZD1cIicrQSgzOCw2MixwLlJbMF0scC5SWzFdLHAuUlsyXSkrJ1wiLz48ZWxsaXBzZSBjbGFzcz1cInNraW5cIiBjeD1cIicrcC5SWzBdKydcIiBjeT1cIicrcC5SWzFdKydcIiByeD1cIjlcIiByeT1cIjdcIi8+JztcbiAgcmV0dXJuICc8ZyBjbGFzcz1cIicrKG8uY2xzfHwnJykrJ1wiIHRyYW5zZm9ybT1cInRyYW5zbGF0ZSgnK3grJywnK3krJykgc2NhbGUoJysocypmKSsnLCcrcysnKVwiPicrXG4gICAgKG8ubGVncz9MRUdTOicnKStORUNLK1RPUlNPK2FybXMraGVhZChvLmV4cHJ8fCdoYXBweScpKyc8L2c+Jztcbn1cbmZ1bmN0aW9uIHdhbGtlcih4LHkscyxmYXN0LGZsaXApe1xuICB2YXIgZD1mYXN0Pycxcyc6JzIuMnMnO1xuICByZXR1cm4gJzxnIHRyYW5zZm9ybT1cInRyYW5zbGF0ZSgnK3grJywnK3krJykgc2NhbGUoJysoZmxpcD8tczpzKSsnLCcrcysnKVwiIHN0eWxlPVwiLS1kOicrZCsnXCI+JytcbiAgICAnPGcgY2xhc3M9XCJtLWxlZ0xcIiBzdHlsZT1cIi0tbzotMThweCAxMjhweFwiPjxwYXRoIGNsYXNzPVwibG4gdGtcIiBkPVwiTS0xOCAxMjggTC0yMiAxNzBcIi8+PHBhdGggY2xhc3M9XCJsbiB0a1wiIGQ9XCJNLTMxIDE3MSBILTEzXCIvPjwvZz4nK1xuICAgICc8ZyBjbGFzcz1cIm0tbGVnUlwiIHN0eWxlPVwiLS1vOjE4cHggMTI4cHhcIj48cGF0aCBjbGFzcz1cImxuIHRrXCIgZD1cIk0xOCAxMjggTDIyIDE3MFwiLz48cGF0aCBjbGFzcz1cImxuIHRrXCIgZD1cIk0xMyAxNzEgSDMxXCIvPjwvZz4nK1xuICAgIE5FQ0srVE9SU08rXG4gICAgJzxnIGNsYXNzPVwibS1sZWdSXCIgc3R5bGU9XCItLW86LTM4cHggNjJweFwiPjxwYXRoIGNsYXNzPVwibG4gdGtcIiBkPVwiJytBKC0zOCw2MiwtNDYsMTEyLC0xNCkrJ1wiLz48ZWxsaXBzZSBjbGFzcz1cInNraW5cIiBjeD1cIi00NlwiIGN5PVwiMTE0XCIgcng9XCI5XCIgcnk9XCI3XCIvPjwvZz4nK1xuICAgICc8ZyBjbGFzcz1cIm0tbGVnTFwiIHN0eWxlPVwiLS1vOjM4cHggNjJweFwiPjxwYXRoIGNsYXNzPVwibG4gdGtcIiBkPVwiJytBKDM4LDYyLDQ2LDExMiwxNCkrJ1wiLz48ZWxsaXBzZSBjbGFzcz1cInNraW5cIiBjeD1cIjQ2XCIgY3k9XCIxMTRcIiByeD1cIjlcIiByeT1cIjdcIi8+PC9nPicrXG4gICAgaGVhZChmYXN0Pydmb2N1cyc6J2hhcHB5JykrJzwvZz4nO1xufVxuXG4vKiAtLS0tLS0tLS0tIOmBk+WFt+W6qyAtLS0tLS0tLS0tICovXG5mdW5jdGlvbiBib3dsKHgseSl7cmV0dXJuIEcoeCx5LFxuICAnPHBhdGggY2xhc3M9XCJib3dsZlwiIGQ9XCJNLTMyIDAgQy0zMCAyMiwtMTYgMzIsMCAzMiBDMTYgMzIsMzAgMjIsMzIgMCBaXCIvPicrXG4gICc8ZWxsaXBzZSBjbGFzcz1cImJvd2xmXCIgY3g9XCIwXCIgY3k9XCIwXCIgcng9XCIzMlwiIHJ5PVwiOFwiLz4nK1xuICAnPHBhdGggY2xhc3M9XCJsblwiIGQ9XCJNLTEwIDMxIEwtMTAgMzcgTDEwIDM3IEwxMCAzMVwiLz4nK1xuICAnPHBhdGggY2xhc3M9XCJyaWNlXCIgZD1cIk0tMjggLTIgQy0yNCAtMTcsLTEyIC0yMywwIC0yMyBDMTIgLTIzLDI0IC0xNywyOCAtMiBDMTYgNCwtMTYgNCwtMjggLTIgWlwiLz4nK1xuICAnPGVsbGlwc2UgY2xhc3M9XCJsbiB0aCBzb2Z0XCIgY3g9XCItMTJcIiBjeT1cIi0xMFwiIHJ4PVwiMy40XCIgcnk9XCIyLjJcIi8+PGVsbGlwc2UgY2xhc3M9XCJsbiB0aCBzb2Z0XCIgY3g9XCIyXCIgY3k9XCItMTVcIiByeD1cIjMuNFwiIHJ5PVwiMi4yXCIvPjxlbGxpcHNlIGNsYXNzPVwibG4gdGggc29mdFwiIGN4PVwiMTRcIiBjeT1cIi05XCIgcng9XCIzLjRcIiByeT1cIjIuMlwiLz4nKTt9XG5mdW5jdGlvbiBzdGVhbSh4LHksbil7dmFyIGg9Jyc7Zm9yKHZhciBpPTA7aTwobnx8Myk7aSsrKXtoKz0nPHBhdGggY2xhc3M9XCJsbiBibHVlIG0tcmlzZSBkJysoaSsxKSsnXCIgZD1cIk0nKyhpKjE0LTE0KSsnIDAgQycrKGkqMTQtMjApKycgLTEwLCcrKGkqMTQtOCkrJyAtMTYsJysoaSoxNC0xNCkrJyAtMjZcIi8+Jzt9cmV0dXJuIEcoeCx5LGgpO31cbmZ1bmN0aW9uIGN1cCh4LHksdGlsdCl7cmV0dXJuIEcoeCx5LFxuICAnPHBhdGggY2xhc3M9XCJwYXBmXCIgZD1cIk0tMTYgLTIyIEwtMTIgMTggTDEyIDE4IEwxNiAtMjIgWlwiLz4nK1xuICAnPHBhdGggY2xhc3M9XCJsaXFcIiBkPVwiTS0xMyAtOCBMLTExIDE2IEwxMSAxNiBMMTMgLTggWlwiLz4nK1xuICAnPGVsbGlwc2UgY2xhc3M9XCJwYXBmXCIgY3g9XCIwXCIgY3k9XCItMjJcIiByeD1cIjE2XCIgcnk9XCI1XCIvPicsdGlsdD8nbS10aWx0JzonJyk7fVxuZnVuY3Rpb24gYm9vayh4LHkpe3JldHVybiBHKHgseSxcbiAgJzxwYXRoIGNsYXNzPVwicGFwZlwiIGQ9XCJNLTQwIDAgQy0zMCAtOCwtMTAgLTgsMCAtMiBDMTAgLTgsMzAgLTgsNDAgMCBMNDAgMjQgQzMwIDE2LDEwIDE2LDAgMjIgQy0xMCAxNiwtMzAgMTYsLTQwIDI0IFpcIi8+JytcbiAgJzxwYXRoIGNsYXNzPVwibG4gdGhcIiBkPVwiTTAgLTIgVjIyXCIvPjxwYXRoIGNsYXNzPVwibG4gdGggc29mdFwiIGQ9XCJNLTMwIDQgSC0xME0tMzAgMTAgSC0xME0xMCA0IEgzME0xMCAxMCBIMzBcIi8+Jyk7fVxuZnVuY3Rpb24gcGFwZXIoeCx5LHcsaCl7dz13fHw0NjtoPWh8fDU2O3JldHVybiBHKHgseSwnPHJlY3QgY2xhc3M9XCJwYXBmXCIgeD1cIicrKC13LzIpKydcIiB5PVwiJysoLWgvMikrJ1wiIHdpZHRoPVwiJyt3KydcIiBoZWlnaHQ9XCInK2grJ1wiIHJ4PVwiNFwiLz4nKTt9XG5mdW5jdGlvbiBkb29yRnJhbWUoeCx5KXtyZXR1cm4gRyh4LHksJzxwYXRoIGNsYXNzPVwibG4gdGtcIiBkPVwiTS00NCA2MiBWLTYyIEg0NCBWNjJcIi8+PHBhdGggY2xhc3M9XCJsbiB0aCBzb2Z0XCIgZD1cIk0tNTIgNjIgSDUyXCIvPicpO31cbmZ1bmN0aW9uIGRvb3JQYW5lbChvcGVuLHNodXQpe1xuICB2YXIgY2xzPW9wZW4/J20tb3Blbic6KHNodXQ/J20tc2h1dCc6JycpO1xuICByZXR1cm4gJzxnIGNsYXNzPVwiJytjbHMrJ1wiIHN0eWxlPVwiLS1vOi0zOHB4IDBweDstLWE6LTU4ZGVnXCI+JytcbiAgICAnPHBhdGggY2xhc3M9XCJwYXBmXCIgZD1cIk0tMzggLTU4IEwzOCAtNTAgTDM4IDUwIEwtMzggNTggWlwiLz4nK1xuICAgICc8Y2lyY2xlIGNsYXNzPVwiaW5rZlwiIGN4PVwiMjZcIiBjeT1cIjBcIiByPVwiMy42XCIvPjwvZz4nO1xufVxuZnVuY3Rpb24gdHJhaW4oeCx5KXtyZXR1cm4gRyh4LHksXG4gICc8cmVjdCBjbGFzcz1cImJvd2xmXCIgeD1cIi02MlwiIHk9XCItNDBcIiB3aWR0aD1cIjEyNFwiIGhlaWdodD1cIjcyXCIgcng9XCIxMlwiLz4nK1xuICAnPHJlY3QgY2xhc3M9XCJwYXBmXCIgeD1cIi00OFwiIHk9XCItMjhcIiB3aWR0aD1cIjM0XCIgaGVpZ2h0PVwiMjZcIiByeD1cIjVcIi8+PHJlY3QgY2xhc3M9XCJwYXBmXCIgeD1cIi02XCIgeT1cIi0yOFwiIHdpZHRoPVwiMzRcIiBoZWlnaHQ9XCIyNlwiIHJ4PVwiNVwiLz4nK1xuICAnPHBhdGggY2xhc3M9XCJsbiB0aFwiIGQ9XCJNLTYyIDEyIEg2MlwiLz48Y2lyY2xlIGNsYXNzPVwiaW5rZlwiIGN4PVwiLTM0XCIgY3k9XCIzOFwiIHI9XCI4XCIvPjxjaXJjbGUgY2xhc3M9XCJpbmtmXCIgY3g9XCIzNFwiIGN5PVwiMzhcIiByPVwiOFwiLz4nKTt9XG5mdW5jdGlvbiBob3VzZSh4LHkscyl7cmV0dXJuIEcoeCx5LCc8cGF0aCBjbGFzcz1cInJlZGZcIiBkPVwiTS01MiAwIEwwIC00MCBMNTIgMCBaXCIgc3Ryb2tlPVwiIzJCMjcyNFwiIHN0cm9rZS13aWR0aD1cIjNcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiLz4nK1xuICAnPHJlY3QgY2xhc3M9XCJwYXBmXCIgeD1cIi00MFwiIHk9XCIwXCIgd2lkdGg9XCI4MFwiIGhlaWdodD1cIjUyXCIgcng9XCIzXCIvPicrXG4gICc8cmVjdCBjbGFzcz1cImJvd2xmXCIgeD1cIi0xMlwiIHk9XCIxOFwiIHdpZHRoPVwiMjRcIiBoZWlnaHQ9XCIzNFwiIHJ4PVwiMlwiLz4nK1xuICAnPHJlY3QgY2xhc3M9XCJwYXBmXCIgeD1cIi0zMlwiIHk9XCIxMFwiIHdpZHRoPVwiMTZcIiBoZWlnaHQ9XCIxNFwiIHJ4PVwiMlwiLz48cmVjdCBjbGFzcz1cInBhcGZcIiB4PVwiMTZcIiB5PVwiMTBcIiB3aWR0aD1cIjE2XCIgaGVpZ2h0PVwiMTRcIiByeD1cIjJcIi8+JywnJyxzPyd0cmFuc2Zvcm06c2NhbGUoJytzKycpJzonJyk7fVxuZnVuY3Rpb24gY2hhaXIoeCx5KXtyZXR1cm4gRyh4LHksJzxwYXRoIGNsYXNzPVwid29vZGZcIiBkPVwiTS0yNiAtNiBIMjYgVjQgSC0yNiBaXCIvPjxwYXRoIGNsYXNzPVwid29vZGZcIiBkPVwiTTIwIC00NiBIMzAgVi02IEgyMCBaXCIvPicrXG4gICc8cGF0aCBjbGFzcz1cImxuIHRrXCIgZD1cIk0tMjIgNCBWMzRNMjIgNCBWMzRcIi8+Jyk7fVxuZnVuY3Rpb24gZnV0b24oeCx5KXtyZXR1cm4gRyh4LHksJzxyZWN0IGNsYXNzPVwicGFwZlwiIHg9XCItNzZcIiB5PVwiLTEwXCIgd2lkdGg9XCIxNTJcIiBoZWlnaHQ9XCIzMFwiIHJ4PVwiMTBcIi8+JytcbiAgJzxyZWN0IGNsYXNzPVwiYm93bGZcIiB4PVwiLTcwXCIgeT1cIi0yMlwiIHdpZHRoPVwiNDBcIiBoZWlnaHQ9XCIxOFwiIHJ4PVwiOFwiLz4nKTt9XG5mdW5jdGlvbiBiYWxsKHgseSxyKXtyZXR1cm4gRyh4LHksJzxjaXJjbGUgY2xhc3M9XCJ3YXJtZlwiIGN4PVwiMFwiIGN5PVwiMFwiIHI9XCInKyhyfHwyMCkrJ1wiIHN0cm9rZT1cIiMyQjI3MjRcIiBzdHJva2Utd2lkdGg9XCIzXCIvPicrXG4gICc8cGF0aCBjbGFzcz1cImxuIHRoXCIgZD1cIk0tJysocnx8MjApKycgMCBIJysocnx8MjApKydNMCAtJysocnx8MjApKycgVicrKHJ8fDIwKSsnXCIvPicsJ20tYm9iMicpO31cbmZ1bmN0aW9uIG1pYyh4LHkpe3JldHVybiBHKHgseSwnPHJlY3QgY2xhc3M9XCJtZXRmXCIgeD1cIi0xMVwiIHk9XCItMzRcIiB3aWR0aD1cIjIyXCIgaGVpZ2h0PVwiNDBcIiByeD1cIjExXCIvPicrXG4gICc8cGF0aCBjbGFzcz1cImxuXCIgZD1cIk0tMTggLTIgQTE4IDE4IDAgMCAwIDE4IC0yXCIvPjxwYXRoIGNsYXNzPVwibG4gdGtcIiBkPVwiTTAgMTYgVjMyXCIvPjxwYXRoIGNsYXNzPVwibG4gdGtcIiBkPVwiTS0xNCAzMiBIMTRcIi8+Jyk7fVxuZnVuY3Rpb24gbm90ZXMoeCx5KXtyZXR1cm4gRyh4LHksXG4gICc8ZyBjbGFzcz1cIm0tZmxvYXRcIj48cGF0aCBjbGFzcz1cImxuIHdhcm1cIiBkPVwiTTAgMCBWLTE4IEwxMiAtMjIgVi00XCIvPjxlbGxpcHNlIGNsYXNzPVwid2FybWZcIiBjeD1cIi00XCIgY3k9XCIwXCIgcng9XCI1XCIgcnk9XCI0XCIvPjxlbGxpcHNlIGNsYXNzPVwid2FybWZcIiBjeD1cIjhcIiBjeT1cIi00XCIgcng9XCI1XCIgcnk9XCI0XCIvPjwvZz4nK1xuICAnPGcgY2xhc3M9XCJtLWZsb2F0IGQyXCI+PHBhdGggY2xhc3M9XCJsbiB3YXJtXCIgZD1cIk0yNiAtOCBWLTI2IEwzOCAtMzAgVi0xMlwiLz48ZWxsaXBzZSBjbGFzcz1cIndhcm1mXCIgY3g9XCIyMlwiIGN5PVwiLThcIiByeD1cIjVcIiByeT1cIjRcIi8+PC9nPicrXG4gICc8ZyBjbGFzcz1cIm0tZmxvYXQgZDNcIj48cGF0aCBjbGFzcz1cImxuIHdhcm1cIiBkPVwiTS0yOCAtNiBWLTI0XCIvPjxlbGxpcHNlIGNsYXNzPVwid2FybWZcIiBjeD1cIi0zMlwiIGN5PVwiLTZcIiByeD1cIjVcIiByeT1cIjRcIi8+PC9nPicpO31cbmZ1bmN0aW9uIHNwZWVjaCh4LHksdyxoLHRhaWwpe3JldHVybiBHKHgseSxcbiAgJzxwYXRoIGNsYXNzPVwicGFwZlwiIGQ9XCJNJysoLXcvMikrJyAnKygtaC8yKSsnIGgnK3crJyBhOCA4IDAgMCAxIDggOCB2JysoaC0xNikrJyBhOCA4IDAgMCAxIC04IDggaCcrKC13KzIyKSsnIGwnKyh0YWlsfHwnLTEwIDE0JykrJyB2LTE0IGgtMTQgYTggOCAwIDAgMSAtOCAtOCB2JysoLWgrMTYpKycgYTggOCAwIDAgMSA4IC04IFpcIi8+JytcbiAgJzxwYXRoIGNsYXNzPVwibG4gdGggc29mdFwiIGQ9XCJNJysoLXcvMisxMCkrJyAnKygtaC8yKzEzKSsnIGgnKyh3LTI0KSsnTScrKC13LzIrMTApKycgJysoLWgvMisyNCkrJyBoJysody0zNCkrJ1wiLz4nLCdtLWJvYicpO31cbmZ1bmN0aW9uIHRob3VnaHQoeCx5KXtyZXR1cm4gRyh4LHksXG4gICc8Y2lyY2xlIGNsYXNzPVwicGFwZlwiIGN4PVwiMFwiIGN5PVwiMFwiIHI9XCIyNlwiLz48Y2lyY2xlIGNsYXNzPVwicGFwZlwiIGN4PVwiLTIwXCIgY3k9XCIxMFwiIHI9XCIxNFwiLz48Y2lyY2xlIGNsYXNzPVwicGFwZlwiIGN4PVwiMThcIiBjeT1cIjEyXCIgcj1cIjEyXCIvPicrXG4gICc8Y2lyY2xlIGNsYXNzPVwicGFwZlwiIGN4PVwiLTMwXCIgY3k9XCIzMFwiIHI9XCI2XCIvPjxjaXJjbGUgY2xhc3M9XCJwYXBmXCIgY3g9XCItNDBcIiBjeT1cIjQyXCIgcj1cIjRcIi8+JywnbS1ib2InKTt9XG5mdW5jdGlvbiBidWxiKHgseSxvbil7cmV0dXJuIEcoeCx5LFxuICAnPHBhdGggY2xhc3M9XCInKyhvbj8nd2FybWYnOidwYXBmJykrJ1wiIGQ9XCJNMCAtMjYgQTIwIDIwIDAgMCAxIDEyIDggTC0xMiA4IEEyMCAyMCAwIDAgMSAwIC0yNiBaXCIgc3Ryb2tlPVwiIzJCMjcyNFwiIHN0cm9rZS13aWR0aD1cIjIuNlwiLz4nK1xuICAnPHBhdGggY2xhc3M9XCJsbiB0aFwiIGQ9XCJNLTggMTIgSDhNLTcgMTggSDdcIi8+JytcbiAgKG9uPyc8ZyBjbGFzcz1cIm0tcG9wXCI+PHBhdGggY2xhc3M9XCJsbiB3YXJtIHRoXCIgZD1cIk0tMzAgLTI2IEwtMjQgLTIwTTMwIC0yNiBMMjQgLTIwTTAgLTQ0IFYtMzZNLTM2IDAgSC0yOE0zNiAwIEgyOFwiLz48L2c+JzonJyksJ20tYmxpbmsnKTt9XG5mdW5jdGlvbiBjbG9jayh4LHkpe3JldHVybiBHKHgseSwnPGNpcmNsZSBjbGFzcz1cInBhcGZcIiBjeD1cIjBcIiBjeT1cIjBcIiByPVwiMjRcIi8+PHBhdGggY2xhc3M9XCJsblwiIGQ9XCJNMCAwIFYtMTRcIi8+JytcbiAgJzxnIGNsYXNzPVwibS1zcGluXCI+PHBhdGggY2xhc3M9XCJsbiB0aCByZWRcIiBkPVwiTTAgMCBMMTIgNlwiLz48L2c+PGNpcmNsZSBjbGFzcz1cImlua2ZcIiBjeD1cIjBcIiBjeT1cIjBcIiByPVwiMi42XCIvPicpO31cbmZ1bmN0aW9uIGJhZyh4LHkpe3JldHVybiBHKHgseSwnPHBhdGggY2xhc3M9XCJsblwiIGQ9XCJNLTEyIC0xOCBBMTIgMTIgMCAwIDEgMTIgLTE4XCIvPicrXG4gICc8cmVjdCBjbGFzcz1cImJvd2xmXCIgeD1cIi0yMlwiIHk9XCItMThcIiB3aWR0aD1cIjQ0XCIgaGVpZ2h0PVwiNDBcIiByeD1cIjZcIi8+JywnbS1zd2F5Jyk7fVxuZnVuY3Rpb24gY29pbih4LHksY2xzKXtyZXR1cm4gRyh4LHksJzxjaXJjbGUgY2xhc3M9XCJ3YXJtZlwiIGN4PVwiMFwiIGN5PVwiMFwiIHI9XCIxNVwiIHN0cm9rZT1cIiMyQjI3MjRcIiBzdHJva2Utd2lkdGg9XCIyLjZcIi8+JytcbiAgJzxwYXRoIGNsYXNzPVwibG4gdGhcIiBkPVwiTS02IC03IEwwIDAgTDYgLTdNMCAwIFY4TS02IDEgSDZNLTYgNSBINlwiLz4nLGNscyk7fVxuZnVuY3Rpb24gYXJyb3coZCxjbHMsY29sb3Ipe3JldHVybiAnPHBhdGggY2xhc3M9XCJsbiAnKyhjb2xvcnx8J2JsdWUnKSsnIGRhc2ggbS1mbG93ICcrKGNsc3x8JycpKydcIiBkPVwiJytkKydcIi8+Jzt9XG5mdW5jdGlvbiBhcnJvd0hlYWQoeCx5LHJvdCxjb2xvcil7cmV0dXJuIEcoeCx5LCc8cGF0aCBjbGFzcz1cImxuICcrKGNvbG9yfHwnYmx1ZScpKydcIiBkPVwiTS05IC04IEwwIDAgTC05IDhcIi8+JywnJywndHJhbnNmb3JtOnJvdGF0ZSgnKyhyb3R8fDApKydkZWcpJyk7fVxuZnVuY3Rpb24gcGluKHgseSl7cmV0dXJuIEcoeCx5LCc8cGF0aCBjbGFzcz1cInJlZGZcIiBkPVwiTTAgMjQgQy0xNiA0LC0xOCAtNCwtMTggLTEwIEExOCAxOCAwIDAgMSAxOCAtMTAgQzE4IC00LDE2IDQsMCAyNCBaXCIgc3Ryb2tlPVwiIzJCMjcyNFwiIHN0cm9rZS13aWR0aD1cIjIuNlwiLz4nK1xuICAnPGNpcmNsZSBjbGFzcz1cInBhcGZcIiBjeD1cIjBcIiBjeT1cIi0xMVwiIHI9XCI2XCIvPicsJ20tYm9iJyk7fVxuZnVuY3Rpb24gZmxhZyh4LHkpe3JldHVybiBHKHgseSwnPHBhdGggY2xhc3M9XCJsbiB0a1wiIGQ9XCJNMCA0MCBWLTM0XCIvPjxwYXRoIGNsYXNzPVwiZ3JuZlwiIGQ9XCJNMCAtMzQgTDM0IC0yNCBMMCAtMTQgWlwiIHN0cm9rZT1cIiMyQjI3MjRcIiBzdHJva2Utd2lkdGg9XCIyLjRcIi8+JywnbS1zd2F5Jyk7fVxuZnVuY3Rpb24gc3VuKHgseSl7cmV0dXJuIEcoeCx5LCc8Y2lyY2xlIGNsYXNzPVwid2FybWZcIiBjeD1cIjBcIiBjeT1cIjBcIiByPVwiMThcIiBzdHJva2U9XCIjMkIyNzI0XCIgc3Ryb2tlLXdpZHRoPVwiMi42XCIvPicrXG4gICc8ZyBjbGFzcz1cIm0tc3BpblwiPjxwYXRoIGNsYXNzPVwibG4gd2FybSB0aFwiIGQ9XCJNMCAtMjggVi0zNE0wIDI4IFYzNE0tMjggMCBILTM0TTI4IDAgSDM0TS0yMCAtMjAgTC0yNSAtMjVNMjAgMjAgTDI1IDI1TTIwIC0yMCBMMjUgLTI1TS0yMCAyMCBMLTI1IDI1XCIvPjwvZz4nKTt9XG5mdW5jdGlvbiBtb29uKHgseSl7cmV0dXJuIEcoeCx5LCc8cGF0aCBjbGFzcz1cIndhcm1mXCIgZD1cIk04IC0yMiBBMjIgMjIgMCAxIDAgOCAyMiBBMTcgMTcgMCAwIDEgOCAtMjIgWlwiIHN0cm9rZT1cIiMyQjI3MjRcIiBzdHJva2Utd2lkdGg9XCIyLjZcIi8+JywnbS1ib2InKTt9XG5mdW5jdGlvbiB6enooeCx5KXtyZXR1cm4gRyh4LHksXG4gICc8ZyBjbGFzcz1cIm0tZmxvYXRcIj48cGF0aCBjbGFzcz1cImxuIGJsdWVcIiBkPVwiTTAgMCBIMTQgTDAgMTQgSDE0XCIvPjwvZz4nK1xuICAnPGcgY2xhc3M9XCJtLWZsb2F0IGQyXCI+PHBhdGggY2xhc3M9XCJsbiBibHVlIHRoXCIgZD1cIk0yMiAtMTYgSDMyIEwyMiAtNiBIMzJcIi8+PC9nPicrXG4gICc8ZyBjbGFzcz1cIm0tZmxvYXQgZDNcIj48cGF0aCBjbGFzcz1cImxuIGJsdWUgdGhcIiBkPVwiTTQwIC0zMCBINDggTDQwIC0yMiBINDhcIi8+PC9nPicpO31cbmZ1bmN0aW9uIHNwZWVkKHgseSl7cmV0dXJuIEcoeCx5LCc8cGF0aCBjbGFzcz1cImxuIGJsdWUgdGggbS1zbGlkZVwiIGQ9XCJNMCAwIEgzME0tNiAxNCBIMjRNNCAyOCBIMzJcIi8+JywnLS10eDotMTRweCcpO31cbmZ1bmN0aW9uIHdhdmVzKHgseSl7cmV0dXJuIEcoeCx5LFxuICAnPHBhdGggY2xhc3M9XCJsbiB0ZWFsIG0td2F2ZVwiIGQ9XCJNLTkwIDAgcTE1IC0xMCAzMCAwIHQzMCAwIHQzMCAwIHQzMCAwIHQzMCAwIHQzMCAwXCIvPicrXG4gICc8cGF0aCBjbGFzcz1cImxuIHRlYWwgbS13YXZlIGQyIHNvZnRcIiBkPVwiTS05MCAxOCBxMTUgLTEwIDMwIDAgdDMwIDAgdDMwIDAgdDMwIDAgdDMwIDAgdDMwIDBcIi8+JytcbiAgJzxwYXRoIGNsYXNzPVwibG4gdGVhbCBtLXdhdmUgZDMgc29mdFwiIGQ9XCJNLTkwIDM2IHExNSAtMTAgMzAgMCB0MzAgMCB0MzAgMCB0MzAgMCB0MzAgMCB0MzAgMFwiLz4nKTt9XG5mdW5jdGlvbiBidWJibGVzKHgseSl7cmV0dXJuIEcoeCx5LFxuICAnPGNpcmNsZSBjbGFzcz1cImxuIHRlYWwgbS1mbG9hdFwiIGN4PVwiLTE2XCIgY3k9XCIwXCIgcj1cIjdcIi8+PGNpcmNsZSBjbGFzcz1cImxuIHRlYWwgbS1mbG9hdCBkMlwiIGN4PVwiNFwiIGN5PVwiNlwiIHI9XCI1XCIvPicrXG4gICc8Y2lyY2xlIGNsYXNzPVwibG4gdGVhbCBtLWZsb2F0IGQzXCIgY3g9XCIyMFwiIGN5PVwiLTJcIiByPVwiOFwiLz48Y2lyY2xlIGNsYXNzPVwibG4gdGVhbCBtLWZsb2F0IGQ0XCIgY3g9XCItMlwiIGN5PVwiLThcIiByPVwiNFwiLz4nKTt9XG5mdW5jdGlvbiBkZXNrKHgseSl7cmV0dXJuIEcoeCx5LCc8cmVjdCBjbGFzcz1cIndvb2RmXCIgeD1cIi03MFwiIHk9XCItNlwiIHdpZHRoPVwiMTQwXCIgaGVpZ2h0PVwiMTJcIiByeD1cIjRcIi8+PHBhdGggY2xhc3M9XCJsbiB0a1wiIGQ9XCJNLTU4IDYgVjQ0TTU4IDYgVjQ0XCIvPicpO31cbmZ1bmN0aW9uIGJvYXJkKHgseSl7cmV0dXJuIEcoeCx5LCc8cmVjdCBjbGFzcz1cInBhcGZcIiB4PVwiLTQ2XCIgeT1cIi0zNFwiIHdpZHRoPVwiOTJcIiBoZWlnaHQ9XCI2MlwiIHJ4PVwiNFwiLz4nK1xuICAnPHBhdGggY2xhc3M9XCJsbiB0aCBzb2Z0XCIgZD1cIk0tMzIgLTE4IEgyNE0tMzIgLTYgSDEyTS0zMiA2IEgyOFwiLz48cGF0aCBjbGFzcz1cImxuIHRrXCIgZD1cIk0wIDI4IFY0NFwiLz4nKTt9XG5mdW5jdGlvbiBzcGFyayh4LHksYyl7cmV0dXJuIEcoeCx5LCc8ZyBjbGFzcz1cIm0tcG9wXCI+PHBhdGggY2xhc3M9XCJsbiAnKyhjfHwnd2FybScpKydcIiBkPVwiTTAgLTEyIFYxMk0tMTIgMCBIMTJNLTggLTggTDggOE04IC04IEwtOCA4XCIvPjwvZz4nKTt9XG5mdW5jdGlvbiBzY2lzc29ycyh4LHkpe3JldHVybiBHKHgseSxcbiAgJzxnIGNsYXNzPVwibS10aWx0XCI+PHBhdGggY2xhc3M9XCJsbiB0a1wiIGQ9XCJNLTYgNiBMMzQgLTIyXCIvPjxwYXRoIGNsYXNzPVwibG4gdGtcIiBkPVwiTS02IC02IEwzNCAyMlwiLz4nK1xuICAnPGNpcmNsZSBjbGFzcz1cImxuXCIgY3g9XCItMTZcIiBjeT1cIjE0XCIgcj1cIjlcIi8+PGNpcmNsZSBjbGFzcz1cImxuXCIgY3g9XCItMTZcIiBjeT1cIi0xNFwiIHI9XCI5XCIvPjwvZz4nKTt9XG5cbi8qIC0tLS0tLS0tLS0gNTAg5YCL5YuV5L2c5aC05pmvIC0tLS0tLS0tLS0gKi9cbnZhciBTPXtcbmVhdDpmdW5jdGlvbigpe3JldHVybiBoYWxvKCkrZmlnKHt4OjEyMCx5Ojc0LHBvc2U6J21vdXRoJyxleHByOidlYXQnLGNsczonbS1ib2InfSkrYm93bCgxMDQsMTcwKStzdGVhbSgxMDQsMTQyKStcbiAgJzxnIGNsYXNzPVwibS1zd2luZ1wiIHN0eWxlPVwiLS1vOjE1OHB4IDEzNnB4Oy0tYTA6LTcwZGVnXCI+PHBhdGggY2xhc3M9XCJsbiB0a1wiIGQ9XCInK0EoMTU4LDEzNiwxNTAsMTE2LDE0KSsnXCIvPicrXG4gICc8ZWxsaXBzZSBjbGFzcz1cInNraW5cIiBjeD1cIjE1MFwiIGN5PVwiMTE2XCIgcng9XCI5XCIgcnk9XCI3XCIvPjxwYXRoIGNsYXNzPVwibG4gd29vZFwiIGQ9XCJNMTU2IDEyMiBMMTI0IDk0XCIvPjxwYXRoIGNsYXNzPVwibG4gd29vZFwiIGQ9XCJNMTYwIDExOCBMMTI4IDkwXCIvPicrXG4gICc8ZyBjbGFzcz1cIm0tYml0ZVwiPjxlbGxpcHNlIGNsYXNzPVwicmljZVwiIGN4PVwiMTI0XCIgY3k9XCI5M1wiIHJ4PVwiNC4yXCIgcnk9XCIzLjFcIi8+PGVsbGlwc2UgY2xhc3M9XCJyaWNlXCIgY3g9XCIxMjBcIiBjeT1cIjkwXCIgcng9XCIzXCIgcnk9XCIyLjNcIi8+PC9nPjwvZz4nK1xuICBhcnJvdygnTTEwNCAxNTYgQzEwNiAxMjYgMTEyIDEwNiAxMjIgOTYnKTt9LFxuZHJpbms6ZnVuY3Rpb24oKXtyZXR1cm4gaGFsbygpK2ZpZyh7eDoxMTIseTo3NCxwb3NlOidtb3V0aCcsZXhwcjonZWF0JyxjbHM6J20tYm9iJ30pK1xuICAnPGcgY2xhc3M9XCJtLXN3aW5nXCIgc3R5bGU9XCItLW86MTUwcHggMTM2cHg7LS1hMDotNDZkZWdcIj48cGF0aCBjbGFzcz1cImxuIHRrXCIgZD1cIicrQSgxNTAsMTM2LDE0NiwxMTIsMTIpKydcIi8+JytcbiAgJzxlbGxpcHNlIGNsYXNzPVwic2tpblwiIGN4PVwiMTQ2XCIgY3k9XCIxMTJcIiByeD1cIjlcIiByeT1cIjdcIi8+JytjdXAoMTI2LDk2LHRydWUpKyc8L2c+JytcbiAgJzxnIGNsYXNzPVwibS1mbG9hdFwiPjxwYXRoIGNsYXNzPVwibG4gdGVhbCB0aFwiIGQ9XCJNOTYgMTA4IHE2IDggMCAxNFwiLz48L2c+JythcnJvdygnTTE1MCAxNTAgQzE0NCAxMjYgMTM2IDExMiAxMjggMTA0Jyk7fSxcbmdvOmZ1bmN0aW9uKCl7cmV0dXJuIGhhbG8oWzEzMCwxMTAsODRdKSt3YWxrZXIoMTA0LDY0LC42MixmYWxzZSkrZmxhZygxOTYsMTEwKStcbiAgYXJyb3coJ000MCAxOTYgSDE3MCcpK2Fycm93SGVhZCgxNzgsMTk2LDApK1xuICAnPHBhdGggY2xhc3M9XCJsbiB0aCBzb2Z0XCIgZD1cIk0zMCAyMDggSDE5MFwiLz4nO30sXG5zZWU6ZnVuY3Rpb24oKXtyZXR1cm4gaGFsbygpK2ZpZyh7eDo4OCx5Ojc2LHBvc2U6J3BvaW50JyxleHByOidmb2N1cycsY2xzOidtLWJvYid9KStcbiAgRygxODQsMTEwLCc8cmVjdCBjbGFzcz1cImJvd2xmXCIgeD1cIi0zNFwiIHk9XCItMjZcIiB3aWR0aD1cIjY4XCIgaGVpZ2h0PVwiNTJcIiByeD1cIjZcIi8+PHJlY3QgY2xhc3M9XCJwYXBmXCIgeD1cIi0yN1wiIHk9XCItMTlcIiB3aWR0aD1cIjU0XCIgaGVpZ2h0PVwiMzhcIiByeD1cIjNcIi8+JytcbiAgJzxwYXRoIGNsYXNzPVwibG4gdGggc29mdFwiIGQ9XCJNLTE4IC02IEgxNk0tMTggNCBIOFwiLz4nKStcbiAgJzxwYXRoIGNsYXNzPVwibG4gd2FybSBkYXNoIG0tZmxvd1wiIGQ9XCJNMTE4IDc4IEwxNTAgOTZcIi8+PHBhdGggY2xhc3M9XCJsbiB3YXJtIGRhc2ggbS1mbG93IGQyXCIgZD1cIk0xMTggODYgTDE1MCAxMTJcIi8+JytzcGFyaygxNTAsNjYsJ3dhcm0nKTt9LFxubGlzdGVuOmZ1bmN0aW9uKCl7cmV0dXJuIGhhbG8oKStmaWcoe3g6MTMyLHk6NzYscG9zZTonZG93bicsZXhwcjonY2xvc2VkJyxjbHM6J20tYm9iJ30pK1xuICAnPHBhdGggY2xhc3M9XCJsbiB3YXJtIG0tYmxpbmtcIiBkPVwiTTYwIDYwIEEzNCAzNCAwIDAgMSA2MCAxMTZcIi8+PHBhdGggY2xhc3M9XCJsbiB3YXJtIG0tYmxpbmsgZDJcIiBkPVwiTTQ0IDQ4IEE1MCA1MCAwIDAgMSA0NCAxMjhcIi8+JytcbiAgJzxwYXRoIGNsYXNzPVwibG4gd2FybSBtLWJsaW5rIGQzXCIgZD1cIk0yOCAzNiBBNjYgNjYgMCAwIDEgMjggMTQwXCIvPicrXG4gICc8cGF0aCBjbGFzcz1cImxuIHRoXCIgZD1cIk05NiA3NCBDODggNzAsODggODYsOTYgODhcIi8+Jzt9LFxuc3BlYWs6ZnVuY3Rpb24oKXtyZXR1cm4gaGFsbygpK2ZpZyh7eDo4Nix5OjgwLHBvc2U6J2Rvd24nLGV4cHI6J29wZW4nLGNsczonbS1ib2InfSkrc3BlZWNoKDE3NCw3NCw4NCw1OCkrXG4gICc8cGF0aCBjbGFzcz1cImxuIHdhcm0gbS1ibGlua1wiIGQ9XCJNMTI0IDk2IHExMCAtNiAxOCAwXCIvPic7fSxcbnJlYWQ6ZnVuY3Rpb24oKXtyZXR1cm4gaGFsbygpK2ZpZyh7eDoxMjAseTo2Nixwb3NlOidob2xkJyxleHByOidmb2N1cycsY2xzOidtLWJvYid9KStib29rKDEyMCwxNjgpK1xuICAnPHBhdGggY2xhc3M9XCJsbiB0aCBzb2Z0XCIgZD1cIk0xMDQgMTAwIEwxMTAgMTQwTTEzNiAxMDAgTDEzMCAxNDBcIi8+JytcbiAgJzxnIGNsYXNzPVwibS1zd2F5XCI+PHBhdGggY2xhc3M9XCJwYXBmXCIgZD1cIk0xMjAgMTY2IEMxMzIgMTYwLDE1MCAxNjAsMTU4IDE2NiBMMTU4IDE4NiBDMTUwIDE4MCwxMzIgMTgwLDEyMCAxODYgWlwiLz48L2c+Jzt9LFxud3JpdGU6ZnVuY3Rpb24oKXtyZXR1cm4gaGFsbygpK2ZpZyh7eDo5Nix5OjcwLHBvc2U6J3JlYWNoJyxleHByOidmb2N1cycsY2xzOidtLWJvYid9KStwYXBlcigxNjAsMTY0LDcyLDYwKStcbiAgJzxwYXRoIGNsYXNzPVwibG4gdGggbS1kcmF3XCIgZD1cIk0xNDAgMTUwIEgxODJcIi8+PHBhdGggY2xhc3M9XCJsbiB0aCBtLWRyYXcgZDJcIiBkPVwiTTE0MCAxNjQgSDE3NlwiLz48cGF0aCBjbGFzcz1cImxuIHRoIG0tZHJhdyBkM1wiIGQ9XCJNMTQwIDE3OCBIMTg0XCIvPicrXG4gICc8ZyBjbGFzcz1cIm0tc2xpZGVcIiBzdHlsZT1cIi0tdHg6MTRweFwiPjxwYXRoIGNsYXNzPVwibG4gdGsgd29vZFwiIGQ9XCJNMTQ2IDEyOCBMMTcyIDEwMFwiLz48cGF0aCBjbGFzcz1cImlua2ZcIiBkPVwiTTE0NCAxMzAgTDE1MCAxMjYgTDE0OCAxMzQgWlwiLz4nK1xuICAnPGVsbGlwc2UgY2xhc3M9XCJza2luXCIgY3g9XCIxNzZcIiBjeT1cIjk2XCIgcng9XCI5XCIgcnk9XCI3XCIvPjwvZz4nO30sXG5idXk6ZnVuY3Rpb24oKXtyZXR1cm4gaGFsbygpK2NvaW4oNjYsODAsJ20tc2xpZGUnKStcbiAgJzxwYXRoIGNsYXNzPVwibG4gdGtcIiBkPVwiJytBKDYwLDE5MCwxMTAsMTUwLC0xNikrJ1wiLz48ZWxsaXBzZSBjbGFzcz1cInNraW5cIiBjeD1cIjExNFwiIGN5PVwiMTQ4XCIgcng9XCIxMlwiIHJ5PVwiOVwiLz4nK1xuICAnPHBhdGggY2xhc3M9XCJsbiB0a1wiIGQ9XCInK0EoMTk2LDE5MCwxNTAsMTUwLDE2KSsnXCIvPjxlbGxpcHNlIGNsYXNzPVwic2tpblwiIGN4PVwiMTQ2XCIgY3k9XCIxNDhcIiByeD1cIjEyXCIgcnk9XCI5XCIvPicrXG4gIEcoMTMwLDEzMiwnPHJlY3QgY2xhc3M9XCJib3dsZlwiIHg9XCItMjJcIiB5PVwiLTE2XCIgd2lkdGg9XCI0NFwiIGhlaWdodD1cIjM0XCIgcng9XCI1XCIvPjxwYXRoIGNsYXNzPVwibG4gdGhcIiBkPVwiTS0yMiAtNCBIMjJcIi8+JywnbS1ib2InKStcbiAgYXJyb3coJ003MCAxMDAgQzkwIDExOCAxMDAgMTMwIDExMiAxNDAnKSthcnJvd0hlYWQoMTE4LDE0Niw0MCk7fSxcbnNlbGw6ZnVuY3Rpb24oKXtyZXR1cm4gaGFsbygpK1xuICBHKDc4LDEyNiwnPHJlY3QgY2xhc3M9XCJib3dsZlwiIHg9XCItMjJcIiB5PVwiLTE2XCIgd2lkdGg9XCI0NFwiIGhlaWdodD1cIjM0XCIgcng9XCI1XCIvPjxwYXRoIGNsYXNzPVwibG4gdGhcIiBkPVwiTS0yMiAtNCBIMjJcIi8+JywnbS1vdXQnLCctLWZ4Oi00NnB4JykrXG4gIGNvaW4oMTgwLDkwLCdtLWluJykrXG4gICc8cGF0aCBjbGFzcz1cImxuIHRrXCIgZD1cIicrQSg1MiwxOTYsOTYsMTUyLC0xNikrJ1wiLz48ZWxsaXBzZSBjbGFzcz1cInNraW5cIiBjeD1cIjEwMFwiIGN5PVwiMTUwXCIgcng9XCIxMlwiIHJ5PVwiOVwiLz4nK1xuICAnPHBhdGggY2xhc3M9XCJsbiB0a1wiIGQ9XCInK0EoMjAwLDE5NiwxNTgsMTUyLDE2KSsnXCIvPjxlbGxpcHNlIGNsYXNzPVwic2tpblwiIGN4PVwiMTU0XCIgY3k9XCIxNTBcIiByeD1cIjEyXCIgcnk9XCI5XCIvPicrXG4gIGFycm93KCdNMTEwIDEyNiBINjAnKSthcnJvd0hlYWQoNTIsMTI2LDE4MCkrYXJyb3coJ00xNzIgMTEwIEwxNjAgMTQwJykrYXJyb3dIZWFkKDE1NiwxNDgsMTIwLCd3YXJtJyk7fSxcbmNvbWU6ZnVuY3Rpb24oKXtyZXR1cm4gaGFsbyhbMTIwLDExMCw4Nl0pK2hvdXNlKDE5Niw5NikrXG4gICc8ZyBjbGFzcz1cIm0taW5cIiBzdHlsZT1cIi0tZng6LTcwcHg7LS1meToxNHB4XCI+Jyt3YWxrZXIoOTYsNjYsLjYsZmFsc2UsdHJ1ZSkrJzwvZz4nK1xuICBhcnJvdygnTTI2IDIwMCBIMTUwJykrYXJyb3dIZWFkKDE1OCwyMDAsMCk7fSxcbmhvbWU6ZnVuY3Rpb24oKXtyZXR1cm4gaGFsbyhbMTMwLDExMCw4NF0pK2hvdXNlKDE5MCwxMDApK3dhbGtlcig5Miw2NiwuNixmYWxzZSkrXG4gIGFycm93KCdNMjggMTk4IEgxNTgnKSthcnJvd0hlYWQoMTY2LDE5OCwwKStzcGFyaygxOTAsNTIsJ3dhcm0nKTt9LFxud2FrZTpmdW5jdGlvbigpe3JldHVybiBoYWxvKFsxMjAsMTMwLDg4XSkrc3VuKDE5Niw1NCkrY2xvY2soNDQsNjYpK2Z1dG9uKDEyMCwxOTApK1xuICAnPGcgY2xhc3M9XCJtLXVwXCI+JytmaWcoe3g6MTE4LHk6MTA0LHM6LjY2LHBvc2U6J3VwJyxleHByOidvcGVuJ30pKyc8L2c+JytcbiAgJzxwYXRoIGNsYXNzPVwibG4gd2FybSBtLWJsaW5rXCIgZD1cIk0xNTAgOTIgTDE2MiA4ME0xNTggMTA4IEwxNzQgMTAyXCIvPic7fSxcbnNsZWVwOmZ1bmN0aW9uKCl7cmV0dXJuIGhhbG8oWzEyMCwxMzAsODhdKSttb29uKDE5Niw1NikrZnV0b24oMTIwLDE5MCkrXG4gICc8ZyB0cmFuc2Zvcm09XCJ0cmFuc2xhdGUoMTEyLDE1OCkgcm90YXRlKC05MCkgc2NhbGUoLjYyKVwiPicrTkVDSytUT1JTTytcbiAgJzxwYXRoIGNsYXNzPVwibG4gdGtcIiBkPVwiJytBKC0zOCw2MiwtNDAsMTA0LC0xNCkrJ1wiLz48cGF0aCBjbGFzcz1cImxuIHRrXCIgZD1cIicrQSgzOCw2Miw0MCwxMDQsMTQpKydcIi8+JytoZWFkKCdzbGVlcCcpKyc8L2c+JytcbiAgenp6KDE1MCwxMTApO30sXG53b3JrOmZ1bmN0aW9uKCl7cmV0dXJuIGhhbG8oKStkZXNrKDEyMCwxNzYpK2ZpZyh7eDoxMTIseTo3NCxzOi44Mixwb3NlOidyZWFjaCcsZXhwcjonZm9jdXMnLGNsczonbS1ib2InfSkrXG4gIHBhcGVyKDE3MCwxNTgsNDQsMzIpKyc8cGF0aCBjbGFzcz1cImxuIHRoIG0tZHJhd1wiIGQ9XCJNMTU2IDE1MiBIMTg0XCIvPjxwYXRoIGNsYXNzPVwibG4gdGggbS1kcmF3IGQyXCIgZD1cIk0xNTYgMTYyIEgxNzhcIi8+JytcbiAgRyg1NiwxNTAsJzxyZWN0IGNsYXNzPVwicGFwZlwiIHg9XCItMThcIiB5PVwiLTEyXCIgd2lkdGg9XCIzNlwiIGhlaWdodD1cIjI0XCIgcng9XCIzXCIvPjxyZWN0IGNsYXNzPVwicGFwZlwiIHg9XCItMTRcIiB5PVwiLTE4XCIgd2lkdGg9XCIzNlwiIGhlaWdodD1cIjI0XCIgcng9XCIzXCIvPicsJ20tYm9iJykrXG4gIHNwYXJrKDE5Niw2NCwnd2FybScpO30sXG5yZXN0OmZ1bmN0aW9uKCl7cmV0dXJuIGhhbG8oKStcbiAgJzxnIHRyYW5zZm9ybT1cInRyYW5zbGF0ZSgxMTIsOTYpIHJvdGF0ZSgtMTIpXCI+JytmaWcoe3g6MCx5OjAsczouOSxwb3NlOidoaXAnLGV4cHI6J2Nsb3NlZCd9KSsnPC9nPicrXG4gIGN1cCgxODQsMTY4KStzdGVhbSgxODQsMTQwLDIpK1xuICAnPHBhdGggY2xhc3M9XCJsbiB0aCBzb2Z0XCIgZD1cIk00MCAyMDggSDIwMFwiLz4nK3p6eigxNjgsNjApO30sXG5tZWV0OmZ1bmN0aW9uKCl7cmV0dXJuIGhhbG8oWzEyMCwxMTAsODhdKStmaWcoe3g6NjYseTo3OCxzOi42OCxwb3NlOidyZWFjaCcsZXhwcjonaGFwcHknLGNsczonbS1ib2InfSkrXG4gIGZpZyh7eDoxNzQseTo3OCxzOi42OCxwb3NlOidyZWFjaCcsZXhwcjonaGFwcHknLGZsaXA6dHJ1ZSxjbHM6J20tYm9iIGQyJ30pK1xuICBzcGFyaygxMjAsMTQwLCd3YXJtJykrXG4gICc8cGF0aCBjbGFzcz1cImxuIHdhcm0gZGFzaCBtLWZsb3dcIiBkPVwiTTkyIDE0OCBIMTQ4XCIvPic7fSxcbm1ha2U6ZnVuY3Rpb24oKXtyZXR1cm4gaGFsbygpK2ZpZyh7eDo4Mix5OjcwLHM6Ljg2LHBvc2U6J3BvaW50JyxleHByOidoYXBweScsY2xzOidtLWJvYid9KStcbiAgRygxNjAsMTcwLCc8ZWxsaXBzZSBjbGFzcz1cIm1ldGZcIiBjeD1cIjBcIiBjeT1cIjBcIiByeD1cIjQyXCIgcnk9XCIxNFwiLz48cGF0aCBjbGFzcz1cIm1ldGZcIiBkPVwiTS00MiAwIEMtNDAgMjQsLTIwIDM0LDAgMzQgQzIwIDM0LDQwIDI0LDQyIDAgWlwiLz4nK1xuICAnPHBhdGggY2xhc3M9XCJsbiB0a1wiIGQ9XCJNNDIgLTIgSDc2XCIvPicpK1xuICAnPGcgY2xhc3M9XCJtLWZsb2F0XCI+PGNpcmNsZSBjbGFzcz1cImdybmZcIiBjeD1cIjE0OFwiIGN5PVwiMTI2XCIgcj1cIjdcIi8+PC9nPicrXG4gICc8ZyBjbGFzcz1cIm0tZmxvYXQgZDJcIj48Y2lyY2xlIGNsYXNzPVwicmVkZlwiIGN4PVwiMTY4XCIgY3k9XCIxMjBcIiByPVwiNlwiLz48L2c+JytcbiAgJzxnIGNsYXNzPVwibS1mbG9hdCBkM1wiPjxjaXJjbGUgY2xhc3M9XCJ3YXJtZlwiIGN4PVwiMTgyXCIgY3k9XCIxMjhcIiByPVwiNVwiLz48L2c+JytzdGVhbSgxNjAsMTM2LDIpO30sXG51c2U6ZnVuY3Rpb24oKXtyZXR1cm4gaGFsbygpK2ZpZyh7eDo5Nix5Ojc0LHBvc2U6J3JlYWNoJyxleHByOidmb2N1cycsY2xzOidtLWJvYid9KStcbiAgJzxnIGNsYXNzPVwibS1zd2luZ1wiIHN0eWxlPVwiLS1vOjE3MHB4IDEzMnB4Oy0tYTA6LTI0ZGVnXCI+PHBhdGggY2xhc3M9XCJsbiB0ayB3b29kXCIgZD1cIk0xNzIgMTM2IEwyMDYgMTA2XCIvPjxwYXRoIGNsYXNzPVwibG4gdGsgd29vZFwiIGQ9XCJNMTc4IDE0MiBMMjEyIDExMlwiLz4nK1xuICAnPGVsbGlwc2UgY2xhc3M9XCJza2luXCIgY3g9XCIxNjhcIiBjeT1cIjEzMlwiIHJ4PVwiMTBcIiByeT1cIjhcIi8+PC9nPicrXG4gIGJvd2woMTk2LDE4Mikrc3BhcmsoMTUwLDYwLCd3YXJtJyk7fSxcbndhaXQ6ZnVuY3Rpb24oKXtyZXR1cm4gaGFsbygpK2Nsb2NrKDE4MCw3MikrZmlnKHt4OjEwMCx5OjcyLHM6LjkscG9zZTonaGlwJyxleHByOidmbGF0JyxjbHM6J20tYm9iJ30pK1xuICBHKDE4MCwxNjQsJzxwYXRoIGNsYXNzPVwicGFwZlwiIGQ9XCJNLTE4IC0yNiBIMTggTDQgMCBMMTggMjYgSC0xOCBMLTQgMCBaXCIvPicrXG4gICc8cGF0aCBjbGFzcz1cIndhcm1mXCIgZD1cIk0tMTMgLTIyIEgxMyBMMiAtMiBILTIgWlwiLz4nLCdtLWJvYicpK1xuICAnPHBhdGggY2xhc3M9XCJsbiB0aCBzb2Z0XCIgZD1cIk0zNCAyMTAgSDIwNlwiLz4nO30sXG5ob2xkOmZ1bmN0aW9uKCl7cmV0dXJuIGhhbG8oKStmaWcoe3g6MTIwLHk6NjQsczouODYscG9zZTonY2FycnknLGV4cHI6J2hhcHB5JyxsZWdzOnRydWUsY2xzOidtLWJvYid9KStiYWcoMTIwLDE2OCkrXG4gICc8cGF0aCBjbGFzcz1cImxuIHRoIHNvZnRcIiBkPVwiTTQwIDIxNCBIMjAwXCIvPic7fSxcbnRha2U6ZnVuY3Rpb24oKXtyZXR1cm4gaGFsbygpK1xuICBHKDE3OCwxMjAsJzxyZWN0IGNsYXNzPVwiYm93bGZcIiB4PVwiLTIwXCIgeT1cIi0xNlwiIHdpZHRoPVwiNDBcIiBoZWlnaHQ9XCIzMlwiIHJ4PVwiNVwiLz4nLCdtLWJvYicpK1xuICAnPGcgY2xhc3M9XCJtLXNsaWRlXCIgc3R5bGU9XCItLXR4OjI2cHhcIj48cGF0aCBjbGFzcz1cImxuIHRrXCIgZD1cIicrQSg1NiwxNjgsMTMyLDEzMiwtMjApKydcIi8+JytcbiAgJzxlbGxpcHNlIGNsYXNzPVwic2tpblwiIGN4PVwiMTM4XCIgY3k9XCIxMzBcIiByeD1cIjEyXCIgcnk9XCI5XCIvPjxwYXRoIGNsYXNzPVwibG4gdGhcIiBkPVwiTTE0NCAxMjIgTDE1MiAxMTZNMTQ2IDEzMiBMMTU2IDEzMFwiLz48L2c+JytcbiAgYXJyb3coJ003NCAxNTAgQzEwNCAxMzggMTI0IDEzMiAxNDAgMTMwJykrYXJyb3dIZWFkKDE0OCwxMzAsMTApO30sXG5vcGVuOmZ1bmN0aW9uKCl7cmV0dXJuIGhhbG8oWzEyMCwxMjAsODZdKStkb29yRnJhbWUoMTIwLDEyMCkrZG9vclBhbmVsKHRydWUsZmFsc2UpK1xuICBhcnJvdygnTTk2IDEyMCBINDAnKSthcnJvd0hlYWQoMzIsMTIwLDE4MCwnd2FybScpK3NwYXJrKDE3OCw2Miwnd2FybScpO30sXG5jbG9zZTpmdW5jdGlvbigpe3JldHVybiBoYWxvKFsxMjAsMTIwLDg2XSkrZG9vckZyYW1lKDEyMCwxMjApK2Rvb3JQYW5lbChmYWxzZSx0cnVlKStcbiAgYXJyb3coJ000MCAxMjAgSDkyJykrYXJyb3dIZWFkKDEwMCwxMjAsMCwnd2FybScpO30sXG5lbnRlcjpmdW5jdGlvbigpe3JldHVybiBoYWxvKFsxMjAsMTIwLDg2XSkrZG9vckZyYW1lKDE0MCwxMjApK1xuICAnPHBhdGggY2xhc3M9XCJwYXBmXCIgZD1cIk0xMDIgNjIgTDE3OCA3MCBMMTc4IDE3MCBMMTAyIDE3OCBaXCIvPicrXG4gICc8ZyBjbGFzcz1cIm0taW5cIiBzdHlsZT1cIi0tZng6LTcycHhcIj4nK3dhbGtlcig5Niw3NCwuNSxmYWxzZSkrJzwvZz4nK1xuICBhcnJvdygnTTIyIDE5NiBIMTIwJykrYXJyb3dIZWFkKDEyOCwxOTYsMCk7fSxcbmV4aXQ6ZnVuY3Rpb24oKXtyZXR1cm4gaGFsbyhbMTIwLDEyMCw4Nl0pK2Rvb3JGcmFtZSgxNDAsMTIwKStcbiAgJzxwYXRoIGNsYXNzPVwicGFwZlwiIGQ9XCJNMTAyIDYyIEwxNzggNzAgTDE3OCAxNzAgTDEwMiAxNzggWlwiLz4nK1xuICAnPGcgY2xhc3M9XCJtLW91dFwiIHN0eWxlPVwiLS1meDotNzZweFwiPicrd2Fsa2VyKDEyMCw3NCwuNSxmYWxzZSx0cnVlKSsnPC9nPicrXG4gIGFycm93KCdNMTIwIDE5NiBIMzAnKSthcnJvd0hlYWQoMjIsMTk2LDE4MCk7fSxcbmJvYXJkOmZ1bmN0aW9uKCl7cmV0dXJuIGhhbG8oWzEyMCwxMjAsODhdKSt0cmFpbigxNTAsMTE2KStcbiAgJzxnIGNsYXNzPVwibS11cFwiPicrd2Fsa2VyKDU2LDg2LC40NixmYWxzZSkrJzwvZz4nK1xuICBhcnJvdygnTTU2IDE5NiBWMTMyJykrYXJyb3dIZWFkKDU2LDEyNCwtOTAsJ3dhcm0nKStcbiAgJzxwYXRoIGNsYXNzPVwibG4gdGtcIiBkPVwiTTIwIDIwMCBIOTZcIi8+Jzt9LFxuYWxpZ2h0OmZ1bmN0aW9uKCl7cmV0dXJuIGhhbG8oWzEyMCwxMjAsODhdKSt0cmFpbigxNTAsMTE2KStcbiAgJzxnIGNsYXNzPVwibS1kb3duXCI+Jyt3YWxrZXIoNTYsNjAsLjQ2LGZhbHNlLHRydWUpKyc8L2c+JytcbiAgYXJyb3coJ001NiAxMjggVjE5MicpK2Fycm93SGVhZCg1NiwyMDAsOTAsJ3dhcm0nKStcbiAgJzxwYXRoIGNsYXNzPVwibG4gdGtcIiBkPVwiTTIwIDIwMCBIOTZcIi8+Jzt9LFxud2FsazpmdW5jdGlvbigpe3JldHVybiBoYWxvKFsxMjAsMTEwLDg0XSkrd2Fsa2VyKDEyMCw2MCwuNjYsZmFsc2UpK1xuICAnPHBhdGggY2xhc3M9XCJsbiB0aCBzb2Z0XCIgZD1cIk0yNCAyMDggSDIxNlwiLz4nK1xuICAnPGcgY2xhc3M9XCJtLWJsaW5rXCI+PGVsbGlwc2UgY2xhc3M9XCJsbiB0aCBzb2Z0XCIgY3g9XCI2MFwiIGN5PVwiMjEyXCIgcng9XCI3XCIgcnk9XCIzXCIvPjxlbGxpcHNlIGNsYXNzPVwibG4gdGggc29mdFwiIGN4PVwiOTJcIiBjeT1cIjIxMlwiIHJ4PVwiN1wiIHJ5PVwiM1wiLz48L2c+JytcbiAgYXJyb3coJ00xNTAgMjAwIEgxOTYnKSthcnJvd0hlYWQoMjA0LDIwMCwwKTt9LFxucnVuOmZ1bmN0aW9uKCl7cmV0dXJuIGhhbG8oWzEyMCwxMTAsODRdKStcbiAgJzxnIHRyYW5zZm9ybT1cInRyYW5zbGF0ZSgxMjYsNTgpIHJvdGF0ZSg5KVwiPicrd2Fsa2VyKDAsMCwuNjYsdHJ1ZSkucmVwbGFjZSgvXjxnW14+XSo+LywnPGcgc3R5bGU9XCItLWQ6Ljg1c1wiPicpKyc8L2c+JytcbiAgc3BlZWQoMjQsMTEwKStzcGVlZCgzMCwxNTApK1xuICAnPHBhdGggY2xhc3M9XCJsbiB0aCBzb2Z0XCIgZD1cIk0yMCAyMDggSDIyMFwiLz4nO30sXG5wbGF5OmZ1bmN0aW9uKCl7cmV0dXJuIGhhbG8oKStmaWcoe3g6OTYseTo3MCxzOi44Nixwb3NlOid1cCcsZXhwcjonaGFwcHknLGxlZ3M6dHJ1ZSxjbHM6J20tYm9iJ30pK2JhbGwoMTg0LDE1MCwyMikrXG4gIHNwYXJrKDE4NCwxMDIsJ3dhcm0nKSsnPHBhdGggY2xhc3M9XCJsbiB0aCBzb2Z0XCIgZD1cIk0yOCAyMTQgSDIxMlwiLz4nO30sXG5zYXk6ZnVuY3Rpb24oKXtyZXR1cm4gaGFsbygpK2ZpZyh7eDo5Mix5OjgyLHBvc2U6J2Rvd24nLGV4cHI6J29wZW4nLGNsczonbS1ib2InfSkrXG4gIEcoMTc2LDcyLCc8cGF0aCBjbGFzcz1cInBhcGZcIiBkPVwiTS0zOCAtMjQgaDc2IGE4IDggMCAwIDEgOCA4IHYyOCBhOCA4IDAgMCAxIC04IDggaC00OCBsLTEwIDE0IHYtMTQgaC0xOCBhOCA4IDAgMCAxIC04IC04IHYtMjggYTggOCAwIDAgMSA4IC04IFpcIi8+JytcbiAgJzxwYXRoIGNsYXNzPVwibG4gd2FybVwiIGQ9XCJNLTE0IC00IEgxOFwiLz4nLCdtLWJvYicpK1xuICAnPHBhdGggY2xhc3M9XCJsbiB3YXJtIG0tYmxpbmtcIiBkPVwiTTEyNiAxMDAgcTEwIC02IDE4IDBcIi8+Jzt9LFxudGhpbms6ZnVuY3Rpb24oKXtyZXR1cm4gaGFsbygpK2ZpZyh7eDo5Nix5Ojk2LHBvc2U6J2hpcCcsZXhwcjonY2xvc2VkJyxjbHM6J20tYm9iJ30pK3Rob3VnaHQoMTc2LDY2KStcbiAgRygxNzYsNjYsJzxwYXRoIGNsYXNzPVwibG4gdGggcmVkXCIgZD1cIk0tOCAtNCBBOCA4IDAgMCAxIDggLTQgQzggMiwwIDIsMCA4XCIvPjxjaXJjbGUgY2xhc3M9XCJpbmtmXCIgY3g9XCIwXCIgY3k9XCIxNFwiIHI9XCIyLjJcIi8+Jyk7fSxcbmtub3c6ZnVuY3Rpb24oKXtyZXR1cm4gaGFsbygpK2ZpZyh7eDoxMzIseTo4OCxwb3NlOidkb3duJyxleHByOidmb2N1cycsY2xzOidtLWJvYid9KStib29rKDUyLDE1MCkrXG4gICc8cGF0aCBjbGFzcz1cImxuIHdhcm0gZGFzaCBtLWZsb3dcIiBkPVwiTTc0IDEzOCBDOTYgMTIyIDEwOCAxMDggMTE4IDk2XCIvPicrXG4gICc8cGF0aCBjbGFzcz1cImxuIHdhcm0gZGFzaCBtLWZsb3cgZDJcIiBkPVwiTTgwIDE1MiBDMTA0IDE0MCAxMTYgMTI0IDEyNCAxMTBcIi8+JytcbiAgYnVsYigxOTYsNTYsdHJ1ZSk7fSxcbnN0YW5kOmZ1bmN0aW9uKCl7cmV0dXJuIGhhbG8oWzEyMCwxMjAsODRdKStcbiAgJzxnIGNsYXNzPVwibS11cFwiPicrZmlnKHt4OjEyMCx5OjUyLHM6LjY2LHBvc2U6J2hpcCcsZXhwcjonaGFwcHknLGxlZ3M6dHJ1ZX0pKyc8L2c+JytcbiAgYXJyb3coJ00xODYgMTk2IFYxMjgnKSthcnJvd0hlYWQoMTg2LDEyMCwtOTAsJ3dhcm0nKStcbiAgJzxwYXRoIGNsYXNzPVwibG4gdGggc29mdFwiIGQ9XCJNMzAgMjE0IEgyMTBcIi8+Jzt9LFxuc2l0OmZ1bmN0aW9uKCl7cmV0dXJuIGhhbG8oWzEyMCwxMjAsODRdKStjaGFpcigxMjYsMTc4KStcbiAgJzxnIGNsYXNzPVwibS1kb3duXCI+JytmaWcoe3g6MTE4LHk6NTYsczouNjYscG9zZTonaG9sZCcsZXhwcjonaGFwcHknfSkrJzwvZz4nK1xuICBhcnJvdygnTTE5MCAxMjggVjE5MicpK2Fycm93SGVhZCgxOTAsMjAwLDkwLCd3YXJtJyk7fSxcbmxpdmU6ZnVuY3Rpb24oKXtyZXR1cm4gaGFsbyhbMTIwLDExNiw4OF0pK2hvdXNlKDEyMCw5NikrXG4gIGZpZyh7eDoxMjAseToxMzIsczouMzQscG9zZTonZG93bicsZXhwcjonaGFwcHknLGNsczonbS1ib2InfSkrXG4gIEcoMTYwLDUwLCc8cGF0aCBjbGFzcz1cImxuIHRoIHNvZnQgbS1yaXNlXCIgZD1cIk0wIDAgQy02IC0xMCw2IC0xNiwwIC0yNlwiLz48cGF0aCBjbGFzcz1cImxuIHRoIHNvZnQgbS1yaXNlIGQyXCIgZD1cIk0xMiA0IEM2IC02LDE4IC0xMiwxMiAtMjJcIi8+JykrXG4gICc8cGF0aCBjbGFzcz1cImxuIHRoIHNvZnRcIiBkPVwiTTI0IDIwMCBIMjE2XCIvPic7fSxcbnN3aW06ZnVuY3Rpb24oKXtyZXR1cm4gaGFsbyhbMTIwLDEzMCw4OF0pK1xuICAnPGcgdHJhbnNmb3JtPVwidHJhbnNsYXRlKDExNiwxMjApIHJvdGF0ZSgtOCkgc2NhbGUoLjYyKVwiPicrTkVDSytUT1JTTytcbiAgJzxnIGNsYXNzPVwibS1sZWdMXCIgc3R5bGU9XCItLW86LTM4cHggNjJweFwiPjxwYXRoIGNsYXNzPVwibG4gdGtcIiBkPVwiJytBKC0zOCw2MiwtNzAsMjAsLTIwKSsnXCIvPjxlbGxpcHNlIGNsYXNzPVwic2tpblwiIGN4PVwiLTcwXCIgY3k9XCIxOFwiIHJ4PVwiOVwiIHJ5PVwiN1wiLz48L2c+JytcbiAgJzxnIGNsYXNzPVwibS1sZWdSXCIgc3R5bGU9XCItLW86MzhweCA2MnB4XCI+PHBhdGggY2xhc3M9XCJsbiB0a1wiIGQ9XCInK0EoMzgsNjIsNzAsMjAsMjApKydcIi8+PGVsbGlwc2UgY2xhc3M9XCJza2luXCIgY3g9XCI3MFwiIGN5PVwiMThcIiByeD1cIjlcIiByeT1cIjdcIi8+PC9nPicrXG4gIGhlYWQoJ2ZvY3VzJykrJzwvZz4nK3dhdmVzKDEyMCwxNjgpK1xuICAnPGcgY2xhc3M9XCJtLWZsb2F0XCI+PGNpcmNsZSBjbGFzcz1cImxuIHRlYWxcIiBjeD1cIjE4NFwiIGN5PVwiMTIwXCIgcj1cIjVcIi8+PC9nPic7fSxcbndhc2g6ZnVuY3Rpb24oKXtyZXR1cm4gaGFsbygpK1xuICAnPHBhdGggY2xhc3M9XCJsbiB0ayB0ZWFsXCIgZD1cIk0xMjAgMzAgVjcwXCIvPjxwYXRoIGNsYXNzPVwibG4gdGVhbCBtLWZsb3cgZGFzaFwiIGQ9XCJNMTEyIDM0IFY3Mk0xMjggMzQgVjcyXCIvPicrXG4gICc8ZyBjbGFzcz1cIm0tc3dheVwiPjxwYXRoIGNsYXNzPVwibG4gdGtcIiBkPVwiJytBKDY2LDE4MCwxMTAsMTI0LC0xOCkrJ1wiLz48ZWxsaXBzZSBjbGFzcz1cInNraW5cIiBjeD1cIjExNFwiIGN5PVwiMTIwXCIgcng9XCIxM1wiIHJ5PVwiMTBcIi8+PC9nPicrXG4gICc8ZyBjbGFzcz1cIm0tc3dheSBkMlwiPjxwYXRoIGNsYXNzPVwibG4gdGtcIiBkPVwiJytBKDE3OCwxODAsMTM0LDEyNCwxOCkrJ1wiLz48ZWxsaXBzZSBjbGFzcz1cInNraW5cIiBjeD1cIjEzMFwiIGN5PVwiMTIwXCIgcng9XCIxM1wiIHJ5PVwiMTBcIi8+PC9nPicrXG4gIGJ1YmJsZXMoMTIyLDEwNCkrXG4gIEcoMTIwLDE5NiwnPHBhdGggY2xhc3M9XCJib3dsZlwiIGQ9XCJNLTQ2IDAgQy00NCAyMCwtMjIgMzAsMCAzMCBDMjIgMzAsNDQgMjAsNDYgMCBaXCIvPjxlbGxpcHNlIGNsYXNzPVwiYm93bGZcIiBjeD1cIjBcIiBjeT1cIjBcIiByeD1cIjQ2XCIgcnk9XCIxMFwiLz4nKTt9LFxudGVhY2g6ZnVuY3Rpb24oKXtyZXR1cm4gaGFsbygpK2JvYXJkKDE2MCw4NikrZmlnKHt4OjY2LHk6ODAsczouNyxwb3NlOidwb2ludCcsZXhwcjonaGFwcHknLGNsczonbS1ib2InfSkrXG4gIGZpZyh7eDoxNTAseToxNzYsczouNCxwb3NlOidkb3duJyxleHByOidmb2N1cycsY2xzOidtLWJvYiBkMid9KStcbiAgJzxwYXRoIGNsYXNzPVwibG4gd2FybSBkYXNoIG0tZmxvd1wiIGQ9XCJNMTA0IDk2IEwxMjggODhcIi8+JytzcGFyaygyMDYsNDQsJ3dhcm0nKTt9LFxubGVhcm46ZnVuY3Rpb24oKXtyZXR1cm4gaGFsbygpK2Rlc2soMTIwLDE4MikrZmlnKHt4OjExMCx5OjgwLHM6Ljc4LHBvc2U6J2hvbGQnLGV4cHI6J2ZvY3VzJyxjbHM6J20tYm9iJ30pK1xuICBib29rKDEyMCwxNjYpKyc8cGF0aCBjbGFzcz1cImxuIHRoIG0tZHJhd1wiIGQ9XCJNMTU0IDE1MCBIMTg0XCIvPicrXG4gICc8cGF0aCBjbGFzcz1cImxuIHRrIHdhcm1cIiBkPVwiTTIwNiA2MCBMMTY2IDEwOFwiLz48ZWxsaXBzZSBjbGFzcz1cInNraW5cIiBjeD1cIjIxMFwiIGN5PVwiNTZcIiByeD1cIjlcIiByeT1cIjdcIi8+JytcbiAgYnVsYig1Miw1OCx0cnVlKTt9LFxuY2FsbDpmdW5jdGlvbigpe3JldHVybiBoYWxvKCkrZmlnKHt4OjEwNCx5OjgwLHBvc2U6J2NvdmVyJyxleHByOidvcGVuJyxjbHM6J20tYm9iJ30pK1xuICAnPHBhdGggY2xhc3M9XCJsbiB3YXJtIG0tYmxpbmtcIiBkPVwiTTE1OCA2MiBBMzggMzggMCAwIDEgMTU4IDEyMlwiLz48cGF0aCBjbGFzcz1cImxuIHdhcm0gbS1ibGluayBkMlwiIGQ9XCJNMTc2IDQ4IEE1NiA1NiAwIDAgMSAxNzYgMTM2XCIvPicrXG4gICc8cGF0aCBjbGFzcz1cImxuIHdhcm0gbS1ibGluayBkM1wiIGQ9XCJNMTk0IDM0IEE3NCA3NCAwIDAgMSAxOTQgMTUwXCIvPic7fSxcbmRpZTpmdW5jdGlvbigpe3JldHVybiBoYWxvKFsxMjAsMTIwLDg0XSkrXG4gIEcoMTIwLDE5NiwnPHBhdGggY2xhc3M9XCJib3dsZlwiIGQ9XCJNLTI2IDAgTC0yMCAzNCBIMjAgTDI2IDAgWlwiLz48ZWxsaXBzZSBjbGFzcz1cImJvd2xmXCIgY3g9XCIwXCIgY3k9XCIwXCIgcng9XCIyNlwiIHJ5PVwiN1wiLz4nKStcbiAgJzxwYXRoIGNsYXNzPVwibG4gdGsgZ3JlZW5cIiBkPVwiTTEyMCAxOTQgQzExOCAxNjAsMTI2IDE0MCwxNDAgMTI2XCIvPicrXG4gICc8ZyBjbGFzcz1cIm0tc3dheVwiPjxwYXRoIGNsYXNzPVwibG4gdGggZ3JlZW5cIiBkPVwiTTEyNCAxNjQgQzEwOCAxNTgsMTA0IDE0NiwxMTAgMTM4XCIvPicrXG4gICc8cGF0aCBjbGFzcz1cInJlZGZcIiBkPVwiTTE0MCAxMjYgQzEyOCAxMTYsMTMwIDEwMCwxNDIgOTYgQzE1NCAxMDAsMTU4IDExNiwxNDYgMTI2IFpcIiBzdHJva2U9XCIjMkIyNzI0XCIgc3Ryb2tlLXdpZHRoPVwiMi40XCIgb3BhY2l0eT1cIi41NVwiLz48L2c+JytcbiAgJzxnIGNsYXNzPVwibS1mbG9hdFwiPjxlbGxpcHNlIGNsYXNzPVwicmVkZlwiIGN4PVwiMTY0XCIgY3k9XCIxNTBcIiByeD1cIjZcIiByeT1cIjRcIiBvcGFjaXR5PVwiLjVcIi8+PC9nPicrXG4gICc8ZyBjbGFzcz1cIm0tZmxvYXQgZDJcIj48ZWxsaXBzZSBjbGFzcz1cInJlZGZcIiBjeD1cIjE1MFwiIGN5PVwiMTY2XCIgcng9XCI1XCIgcnk9XCIzLjRcIiBvcGFjaXR5PVwiLjRcIi8+PC9nPic7fSxcbmN1dDpmdW5jdGlvbigpe3JldHVybiBoYWxvKCkrcGFwZXIoMTUwLDE1MCw5Niw3MikrXG4gICc8cGF0aCBjbGFzcz1cImxuIHRoIHJlZCBkYXNoIG0tZmxvd1wiIGQ9XCJNMTA0IDE1MCBIMTk2XCIvPicrc2Npc3NvcnMoODQsMTUwKStcbiAgJzxnIGNsYXNzPVwibS1mbG9hdFwiPjxwYXRoIGNsYXNzPVwicGFwZlwiIGQ9XCJNMTUwIDE1MiBMMTk2IDE1MiBMMTk2IDE4NiBMMTUwIDE4NiBaXCIvPjwvZz4nK1xuICBzcGFyaygyMDAsOTYsJ3dhcm0nKTt9LFxud2VhcjpmdW5jdGlvbigpe3JldHVybiBoYWxvKCkrZmlnKHt4OjEyMCx5OjkyLHBvc2U6J3VwJyxleHByOidjbG9zZWQnLGNsczonbS1ib2InfSkrXG4gICc8ZyBjbGFzcz1cIm0tZG93blwiPjxwYXRoIGNsYXNzPVwiYm93bGZcIiBkPVwiTS00NiAwIEwtMzAgLTE4IEwtMTQgLTggTDE0IC04IEwzMCAtMTggTDQ2IDAgTDM0IDE0IEwzNCA1NiBMLTM0IDU2IEwtMzQgMTQgWlwiIHRyYW5zZm9ybT1cInRyYW5zbGF0ZSgxMjAsNTgpXCIvPicrXG4gICc8cGF0aCBjbGFzcz1cImxuIHRoXCIgZD1cIk0xMDYgNTAgTDEzNCA1MFwiLz48L2c+JytcbiAgYXJyb3coJ00xOTYgNjAgVjExNicpK2Fycm93SGVhZCgxOTYsMTI0LDkwLCd3YXJtJyk7fSxcbmFycml2ZTpmdW5jdGlvbigpe3JldHVybiBoYWxvKFsxMjAsMTE2LDg2XSkrcGluKDE2MCw5NikrZmxhZygxOTYsMTUwKStcbiAgJzxnIGNsYXNzPVwibS1pblwiIHN0eWxlPVwiLS1meDotNjRweFwiPicrd2Fsa2VyKDgwLDc0LC41NixmYWxzZSkrJzwvZz4nK1xuICBzcGFyaygxNjAsNTIsJ3dhcm0nKSsnPHBhdGggY2xhc3M9XCJsbiB0aCBzb2Z0XCIgZD1cIk0yNCAyMTAgSDIxNlwiLz4nO30sXG50YXNrOmZ1bmN0aW9uKCl7cmV0dXJuIGhhbG8oKStmaWcoe3g6ODgseTo3NixzOi44Nixwb3NlOidwb2ludCcsZXhwcjonaGFwcHknLGNsczonbS1ib2InfSkrXG4gIEcoMTcyLDEyMCwnPHJlY3QgY2xhc3M9XCJwYXBmXCIgeD1cIi0zOFwiIHk9XCItNDhcIiB3aWR0aD1cIjc2XCIgaGVpZ2h0PVwiOTZcIiByeD1cIjZcIi8+JytcbiAgJzxwYXRoIGNsYXNzPVwibG4gdGggc29mdFwiIGQ9XCJNLTI0IC0zMCBIMjJNLTI0IC0xMiBIMjJNLTI0IDYgSDIyXCIvPicrXG4gICc8cmVjdCBjbGFzcz1cImxuIHRoXCIgeD1cIi0zMFwiIHk9XCItMzZcIiB3aWR0aD1cIjEwXCIgaGVpZ2h0PVwiMTBcIiByeD1cIjJcIi8+PHJlY3QgY2xhc3M9XCJsbiB0aFwiIHg9XCItMzBcIiB5PVwiLTE4XCIgd2lkdGg9XCIxMFwiIGhlaWdodD1cIjEwXCIgcng9XCIyXCIvPicrXG4gICc8cGF0aCBjbGFzcz1cImxuIGdyZWVuIG0tZHJhd1wiIGQ9XCJNLTI5IC0zMSBMLTI2IC0yNyBMLTIwIC0zNVwiLz48cGF0aCBjbGFzcz1cImxuIGdyZWVuIG0tZHJhdyBkMlwiIGQ9XCJNLTI5IC0xMyBMLTI2IC05IEwtMjAgLTE3XCIvPicpK1xuICBzcGFyaygyMDYsNTYsJ2dyZWVuJyk7fSxcbnVuZGVyc3RhbmQ6ZnVuY3Rpb24oKXtyZXR1cm4gaGFsbygpK2ZpZyh7eDoxMDQseTo5Nixwb3NlOidoaXAnLGV4cHI6J29wZW4nLGNsczonbS1ib2InfSkrXG4gICc8ZyBjbGFzcz1cIm0tYmxpbmtcIj48cGF0aCBjbGFzcz1cImxuIHRoIHJlZFwiIGQ9XCJNNTIgNjAgQTExIDExIDAgMCAxIDc0IDYwIEM3NCA3MCw2MiA3MCw2MiA4MFwiLz48Y2lyY2xlIGNsYXNzPVwiaW5rZlwiIGN4PVwiNjJcIiBjeT1cIjg4XCIgcj1cIjIuNlwiLz48L2c+JytcbiAgYnVsYigxODQsNjYsdHJ1ZSkrXG4gICc8cGF0aCBjbGFzcz1cImxuIHdhcm0gZGFzaCBtLWZsb3dcIiBkPVwiTTg0IDc0IEMxMTggNTYgMTQ4IDU2IDE2NiA2MlwiLz4nO30sXG5zaW5nOmZ1bmN0aW9uKCl7cmV0dXJuIGhhbG8oKStmaWcoe3g6OTYseTo4MCxwb3NlOidob2xkJyxleHByOidvcGVuJyxjbHM6J20tYm9iJ30pK21pYygxNTAsMTQwKStub3RlcygxNzgsODQpK1xuICAnPHBhdGggY2xhc3M9XCJsbiB3YXJtIG0tYmxpbmtcIiBkPVwiTTEyNCA5OCBxMTAgLTYgMTggMFwiLz4nO30sXG5wdXNoOmZ1bmN0aW9uKCl7cmV0dXJuIGhhbG8oWzEyMCwxMzAsODZdKStcbiAgRygxMjAsMTc2LCc8cmVjdCBjbGFzcz1cIm1ldGZcIiB4PVwiLTUyXCIgeT1cIi04XCIgd2lkdGg9XCIxMDRcIiBoZWlnaHQ9XCIzMFwiIHJ4PVwiOFwiLz4nKStcbiAgJzxnIGNsYXNzPVwibS1wcmVzc1wiPjxyZWN0IGNsYXNzPVwicmVkZlwiIHg9XCItMzRcIiB5PVwiLTE2XCIgd2lkdGg9XCI2OFwiIGhlaWdodD1cIjI2XCIgcng9XCI5XCIgdHJhbnNmb3JtPVwidHJhbnNsYXRlKDEyMCwxNjQpXCIgc3Ryb2tlPVwiIzJCMjcyNFwiIHN0cm9rZS13aWR0aD1cIjNcIi8+JytcbiAgJzxwYXRoIGNsYXNzPVwibG4gdGtcIiBkPVwiTTEyMCA2MCBWMTMyXCIvPjxlbGxpcHNlIGNsYXNzPVwic2tpblwiIGN4PVwiMTIwXCIgY3k9XCIxNDJcIiByeD1cIjE0XCIgcnk9XCIxMVwiLz4nK1xuICAnPHBhdGggY2xhc3M9XCJsbiB0aFwiIGQ9XCJNMTEwIDEzNiBIMTMwXCIvPjwvZz4nK1xuICAnPGcgY2xhc3M9XCJtLXBvcFwiPjxjaXJjbGUgY2xhc3M9XCJsbiB3YXJtXCIgY3g9XCIxMjBcIiBjeT1cIjE2NFwiIHI9XCI0NlwiIGZpbGw9XCJub25lXCIvPjwvZz4nK1xuICBzcGFyaygxOTAsMTEwLCd3YXJtJyk7fVxufTtcblxudmFyIEJZX0tBTkpJPXt9O1xuW1sn6aOf44G544KLJywnZWF0J10sWyfpo7LjgoAnLCdkcmluayddLFsn6KGM44GPJywnZ28nXSxbJ+imi+OCiycsJ3NlZSddLFsn6IGe44GPJywnbGlzdGVuJ10sWyfoqbHjgZknLCdzcGVhayddLFsn6Kqt44KAJywncmVhZCddLFsn5pu444GPJywnd3JpdGUnXSxcbiBbJ+iyt+OBhicsJ2J1eSddLFsn5aOy44KLJywnc2VsbCddLFsn5p2l44KLJywnY29tZSddLFsn5biw44KLJywnaG9tZSddLFsn6LW344GN44KLJywnd2FrZSddLFsn5a+d44KLJywnc2xlZXAnXSxbJ+WDjeOBjycsJ3dvcmsnXSxbJ+S8keOCgCcsJ3Jlc3QnXSxcbiBbJ+S8muOBhicsJ21lZXQnXSxbJ+S9nOOCiycsJ21ha2UnXSxbJ+S9v+OBhicsJ3VzZSddLFsn5b6F44GkJywnd2FpdCddLFsn5oyB44GkJywnaG9sZCddLFsn5Y+W44KLJywndGFrZSddLFsn6ZaL44GR44KLJywnb3BlbiddLFsn6ZaJ44KB44KLJywnY2xvc2UnXSxcbiBbJ+WFpeOCiycsJ2VudGVyJ10sWyflh7rjgosnLCdleGl0J10sWyfkuZfjgosnLCdib2FyZCddLFsn6ZmN44KK44KLJywnYWxpZ2h0J10sWyfmranjgY8nLCd3YWxrJ10sWyfotbDjgosnLCdydW4nXSxbJ+mBiuOBticsJ3BsYXknXSxbJ+iogOOBhicsJ3NheSddLFxuIFsn5oCd44GGJywndGhpbmsnXSxbJ+efpeOCiycsJ2tub3cnXSxbJ+eri+OBpCcsJ3N0YW5kJ10sWyfluqfjgosnLCdzaXQnXSxbJ+S9j+OCgCcsJ2xpdmUnXSxbJ+azs+OBkCcsJ3N3aW0nXSxbJ+a0l+OBhicsJ3dhc2gnXSxbJ+aVmeOBiOOCiycsJ3RlYWNoJ10sXG4gWyfnv5LjgYYnLCdsZWFybiddLFsn5ZG844G2JywnY2FsbCddLFsn5q2744GsJywnZGllJ10sWyfliIfjgosnLCdjdXQnXSxbJ+edgOOCiycsJ3dlYXInXSxbJ+edgOOBjycsJ2Fycml2ZSddLFsn44GZ44KLJywndGFzayddLFsn5YiG44GL44KLJywndW5kZXJzdGFuZCddLFxuIFsn5q2M44GGJywnc2luZyddLFsn5oq844GZJywncHVzaCddXS5mb3JFYWNoKGZ1bmN0aW9uKHApe0JZX0tBTkpJW3BbMF1dPXBbMV07fSk7XG5cbmZ1bmN0aW9uIGtleU9mKHYpe1xuICBpZighdilyZXR1cm4gbnVsbDtcbiAgaWYodi5hcnQmJlNbdi5hcnRdKXJldHVybiB2LmFydDtcbiAgaWYodi5rYW5qaSYmQllfS0FOSklbdi5rYW5qaV0pcmV0dXJuIEJZX0tBTkpJW3Yua2FuamldO1xuICBpZih2LnRhcmdldF9rYW5qaSYmQllfS0FOSklbdi50YXJnZXRfa2FuamldKXJldHVybiBCWV9LQU5KSVt2LnRhcmdldF9rYW5qaV07XG4gIHJldHVybiBudWxsO1xufVxud2luZG93LkpWVF9BUlQ9e1xuICBoYXM6ZnVuY3Rpb24odil7cmV0dXJuICEha2V5T2Yodik7fSxcbiAga2V5czpPYmplY3Qua2V5cyhTKSxcbiAgcmVuZGVyOmZ1bmN0aW9uKHYpe1xuICAgIHZhciBrPWtleU9mKHYpO2lmKCFrKXJldHVybiAnJztcbiAgICB2YXIgYm9keTt0cnl7Ym9keT1TW2tdKCk7fWNhdGNoKGUpe3JldHVybiAnJzt9XG4gICAgcmV0dXJuICc8c3ZnIGNsYXNzPVwiamFydFwiIHZpZXdCb3g9XCIwIDAgMjQwIDI0MFwiIHhtbG5zPVwiaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmdcIiByb2xlPVwiaW1nXCIgYXJpYS1sYWJlbD1cIicrXG4gICAgICBTdHJpbmcodi5rYW5qaXx8di50YXJnZXRfa2Fuaml8fCcnKSsnIOWLleS9nOaPkuWcllwiPicrYm9keSsnPC9zdmc+JztcbiAgfVxufTtcbn0pKCk7Il19