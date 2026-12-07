import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Download, i as Gauge, n as Scissors, o as Clapperboard, r as Radio, s as ChevronLeft } from "../_libs/lucide-react.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DvGaiS7j.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PLATFORMS = [
	{
		id: "kick",
		label: "Kick",
		mark: "KK"
	},
	{
		id: "twitch",
		label: "Twitch",
		mark: "TW"
	},
	{
		id: "trovo",
		label: "Trovo",
		mark: "TR"
	},
	{
		id: "youtube",
		label: "YouTube",
		mark: "YT"
	},
	{
		id: "tiktok",
		label: "TikTok",
		mark: "TT"
	},
	{
		id: "instagram",
		label: "Instagram",
		mark: "IG"
	},
	{
		id: "facebook",
		label: "Facebook",
		mark: "FB"
	}
];
var FORMATS = [
	{
		id: "shorts",
		label: "Шортс",
		hint: "9:16 · до минуты",
		frame: "short"
	},
	{
		id: "tiktok",
		label: "TikTok",
		hint: "9:16 · хук сразу",
		frame: "short"
	},
	{
		id: "wide",
		label: "Широкий",
		hint: "16:9 · нарезка",
		frame: "wide"
	},
	{
		id: "film",
		label: "Полный метр",
		hint: "главы на весь ролик",
		frame: "wide"
	}
];
var STICKERS = [
	{
		id: "grin",
		label: "Улыбка"
	},
	{
		id: "brow",
		label: "Бровь"
	},
	{
		id: "quiet",
		label: "Тсс"
	},
	{
		id: "nod",
		label: "Ну да"
	},
	{
		id: "wow",
		label: "Жесть"
	}
];
var CHANNELS = [
	{
		id: "wolf",
		platform: "twitch",
		name: "Северный волк",
		show: "Разговоры",
		title: "Ночной разбор патча — без воды",
		viewers: 12480
	},
	{
		id: "shift",
		platform: "twitch",
		name: "Ночная смена",
		show: "Хоррор",
		title: "Первый проход. Чат не спойлерит",
		viewers: 6320
	},
	{
		id: "iron",
		platform: "kick",
		name: "Железная полоса",
		show: "Рейтинг",
		title: "Играю, пока не вернут ранг",
		viewers: 9104
	},
	{
		id: "yard",
		platform: "kick",
		name: "Двор",
		show: "Улица",
		title: "Ночной город, один микрофон",
		viewers: 2408
	},
	{
		id: "moon",
		platform: "trovo",
		name: "Лунный двор",
		show: "Музыка",
		title: "Тихий сет до рассвета",
		viewers: 1880
	},
	{
		id: "raid",
		platform: "trovo",
		name: "Тихий рейд",
		show: "Рейд",
		title: "Клан без крика. Почти.",
		viewers: 4560
	},
	{
		id: "table",
		platform: "youtube",
		name: "Длинный стол",
		show: "Подкаст",
		title: "Три часа. Одна тема. Никакого монтажа",
		viewers: 730
	},
	{
		id: "spool",
		platform: "youtube",
		name: "Катушка",
		show: "Дорога",
		title: "Северная трасса, полный метр",
		viewers: 1540
	},
	{
		id: "fast",
		platform: "tiktok",
		name: "Быстрый кадр",
		show: "Эфир",
		title: "Шутка должна уложиться в вдох",
		viewers: 22040
	},
	{
		id: "street",
		platform: "tiktok",
		name: "Улица девять",
		show: "Танец",
		title: "Один дубль. Без повтора.",
		viewers: 15660
	},
	{
		id: "glass",
		platform: "instagram",
		name: "Стекло",
		show: "Эфир",
		title: "Кухня, один свет, живой разговор",
		viewers: 8400
	},
	{
		id: "room",
		platform: "facebook",
		name: "Комната",
		show: "Разговор",
		title: "Прямой эфир для своих",
		viewers: 1920
	}
];
var SAMPLES = [
	{
		label: "Twitch",
		url: "https://www.twitch.tv/videos/severny-volk"
	},
	{
		label: "Kick",
		url: "https://kick.com/zheleznaya-polosa"
	},
	{
		label: "Trovo",
		url: "https://trovo.live/lunny-dvor"
	},
	{
		label: "YouTube",
		url: "https://www.youtube.com/watch?v=dlinny-stol"
	},
	{
		label: "TikTok",
		url: "https://www.tiktok.com/@bystry-kadr/live"
	},
	{
		label: "Instagram",
		url: "https://www.instagram.com/steklo/live"
	},
	{
		label: "Facebook",
		url: "https://www.facebook.com/komnata/live"
	}
];
var SHORT_TITLES = [
	"Сказал тихо — чат взорвался",
	"Этот раунд не должны были вытянуть",
	"Камера поймала лицо до крика",
	"Три слова, и донат посыпался",
	"Он думал, что микрофон выключен",
	"Пауза длиннее, чем шутка",
	"Вот с этого кадра режь шортс",
	"Противник пропал на секунду",
	"Фраза, которую уже цитируют",
	"Зрители заметили раньше стримера",
	"Самый громкий момент часа",
	"Чат написал одно слово хором"
];
var SHORT_HOOKS = [
	"МИКРОФОН БЫЛ ВКЛЮЧЁН",
	"ЧАТ УВИДЕЛ ПЕРВЫМ",
	"ЭТОТ РАУНД НЕЛЕГАЛЕН",
	"ТИШИНА. ПОТОМ ЭТО.",
	"РЕЖЬ ОТСЮДА",
	"ОН НЕ ШУТИЛ",
	"СМОТРИ ЛИЦО",
	"ДОНАТ ЗА ФРАЗУ",
	"ОДНО СЛОВО ХОРОМ",
	"ГРОМЧЕ, ЧЕМ КАЗАЛОСЬ"
];
var FILM_TITLES = [
	"Глава, где всё пошло не по плану",
	"Как зашли — и почему остались",
	"Спор, который стоило оставить",
	"Разбор ошибки без крика",
	"Середина, где эфир нашёл ритм",
	"Финал: все замолчали вместе",
	"Дорога между двумя пиками",
	"Кусок, который держит весь ролик"
];
var FILM_HOOKS = [
	"СМОТРИ ЦЕЛИКОМ",
	"БЕЗ МОНТАЖА",
	"ГЛАВА ЦЕЛИКОМ",
	"ОСТАВЬ ЭТОТ КУСОК",
	"ЗДЕСЬ РИТМ",
	"ТИХИЙ КУСОК",
	"ФИНАЛ БЕЗ КРИКА",
	"ДЕРЖИТ ВЕСЬ РОЛИК"
];
var REASONS = [
	"чат ×4.6 за восемь секунд",
	"пик громкости",
	"резкая смена плана",
	"повтор реплики",
	"тишина перед дропом",
	"всплеск реакций",
	"дон-момент на фразе",
	"зрители обогнали картинку"
];
function platformOf(id) {
	const found = PLATFORMS.find((item) => item.id === id);
	if (!found) return PLATFORMS[1];
	return found;
}
function formatOf(id) {
	const found = FORMATS.find((item) => item.id === id);
	if (!found) return FORMATS[0];
	return found;
}
function isVertical(format) {
	return format === "shorts" || format === "tiktok";
}
function detectPlatform(raw) {
	const url = raw.toLowerCase();
	if (url.includes("kick.com")) return "kick";
	if (url.includes("twitch.tv")) return "twitch";
	if (url.includes("trovo.live")) return "trovo";
	if (url.includes("youtube.com") || url.includes("youtu.be")) return "youtube";
	if (url.includes("tiktok.com")) return "tiktok";
	if (url.includes("instagram.com") || url.includes("instagr.am")) return "instagram";
	if (url.includes("facebook.com") || url.includes("fb.watch") || url.includes("fb.com")) return "facebook";
	return null;
}
function defaultTargets(format) {
	if (format === "tiktok") return ["tiktok", "instagram"];
	if (format === "shorts") return [
		"youtube",
		"tiktok",
		"instagram"
	];
	return ["youtube"];
}
function hashString(value) {
	let hash = 2166136261;
	for (let i = 0; i < value.length; i += 1) {
		hash ^= value.charCodeAt(i);
		hash = Math.imul(hash, 16777619);
	}
	return hash >>> 0;
}
function mulberry32(seed) {
	let state = seed >>> 0;
	return () => {
		state = state + 1831565813 | 0;
		let t = Math.imul(state ^ state >>> 15, 1 | state);
		t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
		return ((t ^ t >>> 14) >>> 0) / 4294967296;
	};
}
function energyFrom(rand, length = 24) {
	return Array.from({ length }, () => Math.floor(16 + rand() * 84));
}
function take(rand, bag, used) {
	if (used.size >= bag.length) used.clear();
	let index = Math.floor(rand() * bag.length);
	let guard = 0;
	while (used.has(index) && guard < bag.length) {
		index = (index + 1) % bag.length;
		guard += 1;
	}
	used.add(index);
	return bag[index] ?? bag[0];
}
function labelFromUrl(raw, platform) {
	const fallback = platformOf(platform).label;
	try {
		const withProtocol = raw.includes("://") ? raw : `https://${raw}`;
		const parts = new URL(withProtocol).pathname.split("/").filter(Boolean);
		const clean = decodeURIComponent(parts[0] ?? "").replace(/^@/, "").replace(/[-_]+/g, " ").trim();
		return {
			channel: clean ? clean.charAt(0).toUpperCase() + clean.slice(1) : fallback,
			sourceTitle: parts.length > 1 ? "Запись по ссылке" : "Эфир по ссылке"
		};
	} catch {
		return {
			channel: fallback,
			sourceTitle: "Ссылка"
		};
	}
}
function buildMoments(input) {
	const rand = mulberry32(hashString(`${input.seedKey}|${input.format}|${input.appetite}`));
	const long = input.format === "film" || input.format === "wide";
	const count = input.format === "film" ? input.appetite === "greedy" ? 8 : input.appetite === "quiet" ? 4 : 6 : input.appetite === "greedy" ? 7 : input.appetite === "quiet" ? 3 : 5;
	const titles = long ? FILM_TITLES : SHORT_TITLES;
	const hooks = long ? FILM_HOOKS : SHORT_HOOKS;
	const usedTitles = /* @__PURE__ */ new Set();
	const usedHooks = /* @__PURE__ */ new Set();
	const total = input.format === "film" ? 5760 : input.format === "wide" ? 3240 : 14400;
	const clips = [];
	let cursor = Math.floor(rand() * (long ? 90 : 40));
	for (let i = 0; i < count; i += 1) {
		const len = long ? Math.floor((input.format === "film" ? 7 : 2) * 60 + rand() * (input.format === "film" ? 8 : 4) * 60) : Math.floor(15 + rand() * 26);
		const start = cursor;
		const end = start + len;
		if (end > total && clips.length > 0) break;
		const title = take(rand, titles, usedTitles);
		const hook = take(rand, hooks, usedHooks);
		const score = Math.floor((input.appetite === "greedy" ? 70 : 76) + rand() * 23);
		const words = hook.split(/\s+/).filter(Boolean);
		const plates = [
			"solid",
			"ghost",
			"solid",
			"ghost"
		];
		const stickers = [
			"grin",
			"brow",
			"quiet",
			"nod",
			"wow"
		];
		clips.push({
			id: `cut-${(hashString(`${input.seedKey}:${i}:${start}`) >>> 0).toString(36)}`,
			title,
			hook,
			reason: REASONS[Math.floor(rand() * REASONS.length)] ?? REASONS[0],
			channel: input.channel,
			sourceTitle: input.sourceTitle,
			platform: input.platform,
			format: input.format,
			startSec: start,
			endSec: Math.min(end, start + (input.format === "film" ? 1200 : long ? 480 : 58)),
			score: Math.min(99, score),
			energy: energyFrom(rand),
			captionStyle: input.format === "film" ? "cinema" : "plaque",
			side: long ? "off" : plates[i % plates.length] ?? "ghost",
			sticker: stickers[Math.floor(rand() * stickers.length)] ?? "grin",
			stickerWord: Math.max(0, words.length - 1),
			status: "draft",
			createdAt: input.createdAt,
			targets: defaultTargets(input.format)
		});
		cursor = end + (long ? Math.floor(180 + rand() * 520) : Math.floor(50 + rand() * 220));
	}
	return clips.sort((a, b) => b.score - a.score);
}
function makeLiveClip(channel, format, tick, createdAt) {
	const [clip] = buildMoments({
		seedKey: `${channel.id}:${tick}`,
		platform: channel.platform,
		format,
		channel: channel.name,
		sourceTitle: channel.title,
		appetite: "even",
		createdAt
	});
	if (clip) return {
		...clip,
		id: `live-${channel.id}-${tick}`
	};
	return {
		id: `live-${channel.id}-${tick}`,
		title: "Вот с этого кадра режь шортс",
		hook: "РЕЖЬ ОТСЮДА",
		reason: "пик громкости",
		channel: channel.name,
		sourceTitle: channel.title,
		platform: channel.platform,
		format,
		startSec: tick * 8,
		endSec: tick * 8 + (format === "film" ? 480 : 24),
		score: 90,
		energy: energyFrom(mulberry32(tick + 3)),
		captionStyle: "plaque",
		side: format === "film" ? "off" : "solid",
		sticker: "grin",
		stickerWord: 1,
		status: "draft",
		createdAt,
		targets: defaultTargets(format)
	};
}
function nextHeat(tick, channelId) {
	const base = 46 + hashString(channelId) % 18;
	const wave = Math.sin(tick / 2.4) * 22 + Math.sin(tick / .83) * 11;
	const burst = tick % 17 === 0 ? 30 : tick % 11 === 0 ? 18 : 0;
	return Math.max(8, Math.min(99, Math.round(base + wave + burst)));
}
function liveViewers(base, tick) {
	return Math.max(1, base + Math.round(Math.sin(tick / 3) * Math.max(8, base * .012)));
}
var BAR_HEIGHTS = [
	"h-1",
	"h-2",
	"h-3",
	"h-4",
	"h-5",
	"h-6",
	"h-8",
	"h-10"
];
function barHeight(value) {
	return BAR_HEIGHTS[Math.max(0, Math.min(BAR_HEIGHTS.length - 1, Math.round(value / 100 * (BAR_HEIGHTS.length - 1))))] ?? "h-2";
}
function formatClock(totalSec) {
	const sec = Math.max(0, Math.round(totalSec));
	const h = Math.floor(sec / 3600);
	const m = Math.floor(sec % 3600 / 60);
	const s = sec % 60;
	if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
	return `${m}:${String(s).padStart(2, "0")}`;
}
function formatViewers(value) {
	return new Intl.NumberFormat("ru-RU").format(value);
}
function durationOf(clip) {
	return Math.max(1, clip.endSec - clip.startSec);
}
function wordsOf(clip) {
	const words = clip.hook.split(/\s+/).filter(Boolean);
	return words.length > 0 ? words : ["…"];
}
function sideOf(clip) {
	if (clip.side) return clip.side;
	return isVertical(clip.format) ? "ghost" : "off";
}
function stickerOf(clip) {
	return clip.sticker ?? "grin";
}
function cueWord(clip) {
	const count = wordsOf(clip).length;
	const raw = clip.stickerWord ?? count - 1;
	return Math.min(Math.max(0, raw), count - 1);
}
function speechLines(clip) {
	const words = wordsOf(clip);
	const dur = durationOf(clip);
	const step = dur / words.length;
	return words.map((word, index) => ({
		word,
		start: index * step,
		end: index === words.length - 1 ? dur : (index + 1) * step
	}));
}
function srtStamp(totalSec) {
	const ms = Math.max(0, Math.round(totalSec * 1e3));
	const h = Math.floor(ms / 36e5);
	const m = Math.floor(ms % 36e5 / 6e4);
	const s = Math.floor(ms % 6e4 / 1e3);
	const milli = ms % 1e3;
	const pad = (n, len = 2) => String(n).padStart(len, "0");
	return `${pad(h)}:${pad(m)}:${pad(s)},${pad(milli, 3)}`;
}
function clipPackage(clip) {
	const targets = clip.targets.map((id) => platformOf(id).label).join(", ") || "—";
	const dur = durationOf(clip);
	const srt = speechLines(clip).map((line, index) => `${index + 1}\n${srtStamp(line.start)} --> ${srtStamp(line.end)}\n${line.word}`).join("\n\n");
	const plate = clip.side === "solid" ? "яркие бока" : clip.side === "ghost" ? "тихие бока" : "без боков";
	const sticker = STICKERS.find((item) => item.id === stickerOf(clip))?.label ?? "Улыбка";
	return [
		"СРЕЗ · пакет клипа",
		"",
		`Название: ${clip.title}`,
		`Хук: ${clip.hook}`,
		`Площадка: ${platformOf(clip.platform).label}`,
		`Канал: ${clip.channel}`,
		`Источник: ${clip.sourceTitle}`,
		`Формат: ${formatOf(clip.format).label}`,
		`Таймкод: ${formatClock(clip.startSec)} – ${formatClock(clip.endSec)}`,
		`Длина: ${formatClock(dur)}`,
		`Балл: ${clip.score}`,
		`Почему режем: ${clip.reason}`,
		`Куда нести: ${targets}`,
		`Титр: ${clip.captionStyle === "plaque" ? "плашка" : clip.captionStyle === "cinema" ? "кино" : "строка"}`,
		`Шаблон: ${plate}`,
		`Реакция: ${sticker} на слове «${wordsOf(clip)[cueWord(clip)]}»`,
		"Речь: ровно, слово за словом, без крика и без шёпота",
		"",
		"— субтитры по фразе —",
		srt,
		""
	].join("\n");
}
function downloadPackage(clip) {
	const blob = new Blob([clipPackage(clip)], { type: "text/plain;charset=utf-8" });
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = `srez-${clip.id}.txt`;
	document.body.appendChild(link);
	link.click();
	link.remove();
	URL.revokeObjectURL(url);
}
function fixedEnergy(seed) {
	return energyFrom(mulberry32(seed));
}
var SEED_CLIPS = [
	{
		id: "seed-wolf",
		title: "Сказал тихо — чат взорвался",
		hook: "МИКРОФОН БЫЛ ВКЛЮЧЁН",
		reason: "чат ×4.6 за восемь секунд",
		channel: "Северный волк",
		sourceTitle: "Ночной разбор патча — без воды",
		platform: "twitch",
		format: "shorts",
		startSec: 1842,
		endSec: 1871,
		score: 96,
		energy: fixedEnergy(11),
		captionStyle: "plaque",
		side: "solid",
		sticker: "grin",
		stickerWord: 2,
		status: "ready",
		createdAt: 173358e7,
		targets: ["youtube", "tiktok"]
	},
	{
		id: "seed-iron",
		title: "Этот раунд не должны были вытянуть",
		hook: "ЭТОТ РАУНД НЕЛЕГАЛЕН",
		reason: "пик громкости",
		channel: "Железная полоса",
		sourceTitle: "Играю, пока не вернут ранг",
		platform: "kick",
		format: "tiktok",
		startSec: 906,
		endSec: 934,
		score: 91,
		energy: fixedEnergy(29),
		captionStyle: "line",
		side: "ghost",
		sticker: "wow",
		stickerWord: 2,
		status: "draft",
		createdAt: 17335818e5,
		targets: ["tiktok"]
	},
	{
		id: "seed-table",
		title: "Глава, где всё пошло не по плану",
		hook: "СМОТРИ ЦЕЛИКОМ",
		reason: "тишина перед дропом",
		channel: "Длинный стол",
		sourceTitle: "Три часа. Одна тема. Никакого монтажа",
		platform: "youtube",
		format: "film",
		startSec: 2410,
		endSec: 3070,
		score: 88,
		energy: fixedEnergy(47),
		captionStyle: "cinema",
		side: "off",
		sticker: "quiet",
		stickerWord: 0,
		status: "draft",
		createdAt: 17335836e5,
		targets: ["youtube"]
	}
];
function limitsFor(format) {
	if (format === "film") return {
		min: 90,
		max: 1200
	};
	if (format === "wide") return {
		min: 20,
		max: 480
	};
	return {
		min: 8,
		max: 59
	};
}
function nudgeCut(clip, edge, delta) {
	const { min, max } = limitsFor(clip.format);
	if (edge === "in") return {
		startSec: Math.max(0, Math.min(clip.startSec + delta, clip.endSec - min)),
		endSec: clip.endSec
	};
	const end = Math.max(clip.startSec + min, Math.min(clip.endSec + delta, clip.startSec + max));
	return {
		startSec: clip.startSec,
		endSec: end
	};
}
var STAGES = [
	"Читаю ссылку",
	"Считаю ритм чата",
	"Ловлю громкость",
	"Ставлю точки входа",
	"Пишу хуки"
];
var HISTORY = Array.from({ length: 28 }, (_, index) => 26 + index % 6 * 6);
var useClipper = create()(persist((set, get) => ({
	clips: SEED_CLIPS,
	jobs: [],
	watchingId: null,
	liveFormat: "shorts",
	heat: 42,
	heatHistory: HISTORY,
	tick: 0,
	lastSpikeAt: 0,
	lastSpikeId: null,
	tab: "deck",
	openId: null,
	setTab: (tab) => set({
		tab,
		openId: null
	}),
	openClip: (id) => set({ openId: id }),
	closeClip: () => set({ openId: null }),
	startWatch: (id) => set({
		watchingId: id,
		heat: 38,
		heatHistory: HISTORY,
		tick: 0,
		lastSpikeAt: Date.now(),
		lastSpikeId: null
	}),
	stopWatch: () => set({ watchingId: null }),
	setLiveFormat: (liveFormat) => set({ liveFormat }),
	pulse: () => {
		const state = get();
		if (!state.watchingId) return;
		const channel = CHANNELS.find((item) => item.id === state.watchingId);
		if (!channel) return;
		const tick = state.tick + 1;
		const heat = nextHeat(tick, channel.id);
		const heatHistory = [...state.heatHistory, heat].slice(-32);
		if (!(tick > 5 && heat >= 84 && Date.now() - state.lastSpikeAt > 11e3)) {
			set({
				tick,
				heat,
				heatHistory
			});
			return;
		}
		const clip = makeLiveClip(channel, state.liveFormat, tick, Date.now());
		set({
			tick,
			heat,
			heatHistory,
			lastSpikeAt: Date.now(),
			lastSpikeId: clip.id,
			clips: [clip, ...state.clips].slice(0, 60)
		});
	},
	addBatch: (job, clips) => set((state) => {
		if (state.jobs.some((item) => item.id === job.id)) return state;
		return {
			jobs: [job, ...state.jobs].slice(0, 12),
			clips: [...clips, ...state.clips].slice(0, 60)
		};
	}),
	updateClip: (id, patch) => set((state) => ({ clips: state.clips.map((clip) => clip.id === id ? {
		...clip,
		...patch
	} : clip) })),
	removeClip: (id) => set((state) => ({
		clips: state.clips.filter((clip) => clip.id !== id),
		openId: state.openId === id ? null : state.openId
	}))
}), {
	name: "srez-clipper",
	skipHydration: true,
	partialize: (state) => ({
		clips: state.clips,
		jobs: state.jobs,
		watchingId: state.watchingId,
		liveFormat: state.liveFormat
	})
}));
function channelById(id) {
	if (!id) return null;
	return CHANNELS.find((item) => item.id === id) ?? null;
}
var NAV = [
	{
		id: "deck",
		label: "Пульт",
		icon: Gauge
	},
	{
		id: "live",
		label: "Эфир",
		icon: Radio
	},
	{
		id: "studio",
		label: "Студия",
		icon: Scissors
	},
	{
		id: "reel",
		label: "Лента",
		icon: Clapperboard
	}
];
function ClipperApp() {
	const tab = useClipper((state) => state.tab);
	const openId = useClipper((state) => state.openId);
	const watchingId = useClipper((state) => state.watchingId);
	(0, import_react.useEffect)(() => {
		useClipper.persist.rehydrate();
	}, []);
	(0, import_react.useEffect)(() => {
		if (!watchingId) return;
		const timer = window.setInterval(() => {
			useClipper.getState().pulse();
		}, 1e3);
		return () => window.clearInterval(timer);
	}, [watchingId]);
	const clip = useClipper((state) => state.clips.find((item) => item.id === openId) ?? null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen bg-bg text-fg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative mx-auto min-h-screen w-full max-w-lg",
			children: [
				tab === "deck" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Deck, {}),
				tab === "live" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Live, {}),
				tab === "studio" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Studio, {}),
				tab === "reel" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reel, {}),
				clip ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Editor, { clip }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Nav, {})
			]
		})
	});
}
function Clock() {
	const [label, setLabel] = (0, import_react.useState)("—");
	(0, import_react.useEffect)(() => {
		const paint = () => {
			setLabel((/* @__PURE__ */ new Date()).toLocaleTimeString("ru-RU", {
				hour: "2-digit",
				minute: "2-digit"
			}));
		};
		paint();
		const timer = window.setInterval(paint, 15e3);
		return () => window.clearInterval(timer);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "tabular-nums",
		children: label
	});
}
function Leader() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-1",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-5 rounded-pill bg-primary" }), Array.from({ length: 16 }, (_, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-pill bg-border" }, index))]
	});
}
function Deck() {
	const clips = useClipper((state) => state.clips);
	const jobs = useClipper((state) => state.jobs);
	const watchingId = useClipper((state) => state.watchingId);
	const heat = useClipper((state) => state.heat);
	const setTab = useClipper((state) => state.setTab);
	const openClip = useClipper((state) => state.openClip);
	const channel = channelById(watchingId);
	const ready = clips.filter((clip) => clip.status === "ready").length;
	const avg = clips.length ? Math.round(clips.reduce((sum, clip) => sum + clip.score, 0) / clips.length) : 0;
	const latest = jobs[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex flex-col gap-6 px-5 pt-6 pb-28",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex flex-col gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Leader, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between text-xs font-semibold tracking-widest text-muted uppercase",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Клиппер эфиров" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-5xl leading-none font-bold tracking-tight",
						children: "СРЕЗ"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-xs text-base text-fg",
						children: "Шортсы и полный метр. Семь площадок — один стол."
					})] }),
					channel ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setTab("live"),
						className: "flex h-12 items-center gap-3 rounded-card border border-border bg-surface px-3 text-left",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2.5 w-2.5 shrink-0 rounded-pill bg-live" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "min-w-0 flex-1 truncate text-sm font-semibold",
								children: channel.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-muted",
								children: "автосрез"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-sm text-primary tabular-nums",
								children: heat
							})
						]
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setTab("studio"),
					className: "h-12 rounded-card bg-primary px-4 text-base font-semibold text-primary-fg",
					children: "Нарезать по ссылке"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setTab("live"),
					className: "h-12 rounded-card border border-border bg-surface px-4 text-base font-semibold text-fg",
					children: "Смотреть эфир"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid grid-cols-3 gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						value: String(clips.length),
						label: "клипов"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						value: String(avg),
						label: "средний балл"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						value: String(ready),
						label: "в очереди"
					})
				]
			}),
			latest ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted",
				children: [
					"Последний стол: ",
					latest.count,
					" · ",
					formatOf(latest.format).label,
					" · ",
					platformOf(latest.platform).label
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Автосрез ставит точку, когда чат и громкость совпадают. Пакет — хук, таймкод и титры."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-baseline justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-semibold",
						children: "Свежие"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setTab("reel"),
						className: "text-sm font-semibold text-primary",
						children: "Вся лента"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "no-scrollbar -mx-5 flex snap-x gap-3 overflow-x-auto px-5",
					children: clips.slice(0, 8).map((clip) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => openClip(clip.id),
						className: "w-40 shrink-0 snap-start rounded-card border border-border bg-surface p-3 text-left",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Frame, {
								clip,
								compact: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 line-clamp-2 font-display text-sm leading-snug",
								children: clip.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-xs text-muted",
								children: platformOf(clip.platform).label
							})
						]
					}, clip.id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-semibold",
					children: "Площадки"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "flex flex-col gap-2",
					children: PLATFORMS.map((platform) => {
						const count = clips.filter((clip) => clip.platform === platform.id).length;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setTab("live"),
							className: "flex h-14 w-full items-center gap-3 rounded-card border border-border bg-surface px-3 text-left",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { mark: platform.mark }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex-1 font-semibold",
									children: platform.label
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm text-muted tabular-nums",
									children: count
								})
							]
						}) }, platform.id);
					})
				})]
			})
		]
	});
}
function Stat({ value, label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-card border border-border bg-surface px-3 py-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-display text-2xl tabular-nums",
			children: value
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-xs text-muted",
			children: label
		})]
	});
}
function Mark({ mark }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "flex h-10 w-10 items-center justify-center rounded-xl border border-border font-display text-xs text-fg",
		children: mark
	});
}
function Frame({ clip, compact = false, beat = null }) {
	const wide = !isVertical(clip.format);
	const side = sideOf(clip);
	const words = wordsOf(clip);
	const cue = cueWord(clip);
	const showSticker = beat === null || beat === cue;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative overflow-hidden rounded-xl border border-border bg-surface-2 " + (wide ? "aspect-wide w-full" : "aspect-short w-full"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "absolute inset-0 flex",
			children: [
				side !== "off" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SideArt, {
					ghost: side === "ghost",
					compact
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative min-w-0 flex-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute inset-0 flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-border " + (compact ? "text-4xl" : "text-5xl"),
								children: clip.channel.slice(0, 1)
							})
						}),
						showSticker ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute top-8 right-1 " + (beat === cue ? "srez-in" : ""),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StickerFace, {
								kind: stickerOf(clip),
								small: compact
							})
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute inset-x-1 top-2 flex items-center justify-between text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-pill bg-bg px-2 py-1 font-semibold text-fg",
								children: platformOf(clip.platform).mark
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-pill bg-bg px-2 py-1 text-fg tabular-nums",
								children: formatClock(durationOf(clip))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Caption, {
							clip,
							compact,
							beat,
							words
						})
					]
				}),
				side !== "off" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SideArt, {
					ghost: side === "ghost",
					compact,
					flip: true
				}) : null
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "srez-scan pointer-events-none absolute inset-x-0 top-0 h-10",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px w-full bg-primary" })
		})]
	});
}
function SideArt({ ghost, compact, flip = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: (compact ? "w-5" : "w-12") + " relative shrink-0 overflow-hidden bg-bg " + (ghost ? "opacity-40" : ""),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 48 160",
			className: "h-full w-full " + (flip ? "srez-flip" : ""),
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "6",
					y: "18",
					width: "36",
					height: "52",
					rx: "4",
					fill: "none",
					stroke: "currentColor",
					className: "text-primary",
					strokeWidth: "2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "24",
					cy: "36",
					r: "8",
					fill: "none",
					stroke: "currentColor",
					className: "text-fg",
					strokeWidth: "2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M12 66h24l-4 10H16z",
					fill: "currentColor",
					className: "text-border"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "10",
					y: "92",
					width: "28",
					height: "40",
					rx: "3",
					fill: "none",
					stroke: "currentColor",
					className: "text-fg",
					strokeWidth: "2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M14 132h20M18 108h12",
					stroke: "currentColor",
					className: "text-primary",
					strokeWidth: "2"
				})
			]
		})
	});
}
function StickerFace({ kind, small }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 40 40",
		className: (small ? "h-7 w-7" : "h-10 w-10") + " rounded-pill bg-bg",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "20",
				cy: "20",
				r: "16",
				fill: "none",
				stroke: "currentColor",
				className: "text-primary",
				strokeWidth: "2"
			}),
			kind === "grin" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "14",
					cy: "17",
					r: "1.6",
					fill: "currentColor",
					className: "text-fg"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "26",
					cy: "17",
					r: "1.6",
					fill: "currentColor",
					className: "text-fg"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M13 23c2 4 12 4 14 0",
					fill: "none",
					stroke: "currentColor",
					className: "text-fg",
					strokeWidth: "2"
				})
			] }) : null,
			kind === "brow" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M10 14l6 2M30 14l-6 2",
					stroke: "currentColor",
					className: "text-fg",
					strokeWidth: "2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "14",
					cy: "18",
					r: "1.6",
					fill: "currentColor",
					className: "text-fg"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "26",
					cy: "18",
					r: "1.6",
					fill: "currentColor",
					className: "text-fg"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M15 26h10",
					stroke: "currentColor",
					className: "text-fg",
					strokeWidth: "2"
				})
			] }) : null,
			kind === "quiet" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "14",
					cy: "17",
					r: "1.6",
					fill: "currentColor",
					className: "text-fg"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "26",
					cy: "17",
					r: "1.6",
					fill: "currentColor",
					className: "text-fg"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M16 25h8",
					stroke: "currentColor",
					className: "text-fg",
					strokeWidth: "2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M28 22l6 8",
					stroke: "currentColor",
					className: "text-primary",
					strokeWidth: "2"
				})
			] }) : null,
			kind === "nod" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "14",
					cy: "18",
					r: "1.6",
					fill: "currentColor",
					className: "text-fg"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "26",
					cy: "18",
					r: "1.6",
					fill: "currentColor",
					className: "text-fg"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M14 25c2 2 8 2 10 0",
					fill: "none",
					stroke: "currentColor",
					className: "text-fg",
					strokeWidth: "2"
				})
			] }) : null,
			kind === "wow" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "14",
					cy: "16",
					r: "2.2",
					fill: "none",
					stroke: "currentColor",
					className: "text-fg",
					strokeWidth: "2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "26",
					cy: "16",
					r: "2.2",
					fill: "none",
					stroke: "currentColor",
					className: "text-fg",
					strokeWidth: "2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "20",
					cy: "26",
					r: "3",
					fill: "none",
					stroke: "currentColor",
					className: "text-fg",
					strokeWidth: "2"
				})
			] }) : null
		]
	});
}
function Caption({ clip, compact = false, beat = null, words }) {
	const text = (compact ? "font-sans text-xs leading-tight font-bold " : "font-display text-xs leading-snug font-bold ") + "break-words overflow-hidden";
	const body = beat === null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "line-clamp-3",
		children: clip.hook
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "flex flex-wrap justify-center gap-1",
		children: words.map((word, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: index === beat ? "rounded-md bg-primary px-1 text-primary-fg" : "text-fg opacity-70",
			children: word
		}, `${word}-${index}`))
	});
	if (clip.captionStyle === "plaque") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "absolute inset-x-1 bottom-1.5 rounded-lg px-1.5 py-1.5 text-center " + (beat === null ? "bg-primary text-primary-fg " : "bg-bg text-fg ") + text,
		children: body
	});
	if (clip.captionStyle === "cinema") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute inset-x-2 bottom-2 overflow-hidden text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mx-auto mb-1 h-px w-6 bg-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "tracking-wide text-fg " + text,
			children: body
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "absolute inset-x-2 bottom-2 text-fg underline decoration-primary decoration-2 underline-offset-2 " + text,
		children: body
	});
}
function Live() {
	const watchingId = useClipper((state) => state.watchingId);
	const liveFormat = useClipper((state) => state.liveFormat);
	const heat = useClipper((state) => state.heat);
	const heatHistory = useClipper((state) => state.heatHistory);
	const tick = useClipper((state) => state.tick);
	const lastSpikeId = useClipper((state) => state.lastSpikeId);
	const clips = useClipper((state) => state.clips);
	const startWatch = useClipper((state) => state.startWatch);
	const stopWatch = useClipper((state) => state.stopWatch);
	const setLiveFormat = useClipper((state) => state.setLiveFormat);
	const openClip = useClipper((state) => state.openClip);
	const [filter, setFilter] = (0, import_react.useState)("all");
	const channel = channelById(watchingId);
	const shown = CHANNELS.filter((item) => filter === "all" || item.platform === filter);
	const fresh = clips.filter((clip) => clip.id.startsWith("live-")).slice(0, 6);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex flex-col gap-5 px-5 pt-6 pb-28",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold tracking-widest text-muted uppercase",
					children: "Прямой эфир"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 text-3xl font-bold",
					children: "Эфир"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: "Автосрез слушает ритм: чат, громкость, смену плана. На пике сам кладёт клип в ленту."
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
					active: filter === "all",
					onClick: () => setFilter("all"),
					children: "Все"
				}), PLATFORMS.map((platform) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
					active: filter === platform.id,
					onClick: () => setFilter(platform.id),
					children: platform.label
				}, platform.id))]
			}),
			channel ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-4 rounded-card border border-border bg-surface p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-1 h-2.5 w-2.5 shrink-0 rounded-pill bg-live" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold tracking-widest text-live uppercase",
										children: "В эфире"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "mt-1 text-xl font-semibold",
										children: channel.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm text-muted",
										children: channel.title
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-3xl text-primary tabular-nums",
								children: heat
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wave, {
						values: heatHistory,
						hot: heat >= 84
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-muted",
							children: channel.show
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "tabular-nums",
							children: [formatViewers(liveViewers(channel.viewers, tick)), " зрит."]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							active: liveFormat === "shorts",
							onClick: () => setLiveFormat("shorts"),
							fill: true,
							children: "Шортс"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							active: liveFormat === "film",
							onClick: () => setLiveFormat("film"),
							fill: true,
							children: "Глава"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => stopWatch(),
						className: "h-12 rounded-card border border-border text-base font-semibold",
						children: "Остановить автосрез"
					})
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "flex flex-col gap-2",
				children: shown.map((item) => {
					const active = item.id === watchingId;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => startWatch(item.id),
						className: "flex w-full items-center gap-3 rounded-card border px-3 py-3 text-left " + (active ? "border-primary bg-surface-2" : "border-border bg-surface"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { mark: platformOf(item.platform).mark }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block truncate font-semibold",
									children: item.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "block truncate text-sm text-muted",
									children: [
										platformOf(item.platform).label,
										" · ",
										item.show
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm text-muted tabular-nums",
								children: formatViewers(liveViewers(item.viewers, tick))
							})
						]
					}, item.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-semibold",
					children: "Свежие срезы"
				}), fresh.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "rounded-card border border-border bg-surface px-4 py-5 text-sm text-muted",
					children: "Эфир ещё молчит. Включи канал — срезы появятся на пиках."
				}) : fresh.map((clip) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipRow, {
					clip,
					fresh: clip.id === lastSpikeId,
					onOpen: () => openClip(clip.id)
				}, clip.id))]
			})
		]
	});
}
function Wave({ values, hot }) {
	const width = 320;
	const height = 72;
	const step = width / Math.max(1, values.length - 1);
	const line = values.map((value, index) => {
		const x = index * step;
		const y = height - value / 100 * 64 - 4;
		return `${index === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
	}).join(" ");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: `0 0 ${width} ${height}`,
		className: "h-16 w-full",
		role: "img",
		"aria-label": "Ритм эфира",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
			x1: "0",
			x2: width,
			y1: height * .2,
			y2: height * .2,
			stroke: "currentColor",
			className: "text-border"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: line,
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "2.5",
			className: hot ? "text-primary" : "text-fg"
		})]
	});
}
function Studio() {
	const openClip = useClipper((state) => state.openClip);
	const setTab = useClipper((state) => state.setTab);
	const [url, setUrl] = (0, import_react.useState)("");
	const [platform, setPlatform] = (0, import_react.useState)("twitch");
	const [format, setFormat] = (0, import_react.useState)("shorts");
	const [appetite, setAppetite] = (0, import_react.useState)("even");
	const [batch, setBatch] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		const found = detectPlatform(url);
		if (found) setPlatform(found);
	}, [url]);
	(0, import_react.useEffect)(() => {
		if (!batch || batch.step >= STAGES.length) return;
		const current = batch;
		const timer = window.setTimeout(() => {
			const next = current.step + 1;
			if (next >= STAGES.length) useClipper.getState().addBatch({
				id: current.id,
				label: current.label,
				platform: current.platform,
				format: current.format,
				count: current.clips.length,
				createdAt: current.createdAt
			}, current.clips);
			setBatch({
				...current,
				step: next
			});
		}, 620);
		return () => window.clearTimeout(timer);
	}, [batch]);
	const running = Boolean(batch && batch.step < STAGES.length);
	const done = Boolean(batch && batch.step >= STAGES.length);
	function cut() {
		const trimmed = url.trim();
		if (!trimmed) {
			setError("Сначала вставь ссылку.");
			return;
		}
		const found = detectPlatform(trimmed);
		const nextPlatform = found ?? platform;
		if (!found) setPlatform(nextPlatform);
		setError("");
		const names = labelFromUrl(trimmed, nextPlatform);
		const createdAt = Date.now();
		const id = `job-${createdAt}`;
		const clips = buildMoments({
			seedKey: `${trimmed}|${id}`,
			platform: nextPlatform,
			format,
			channel: names.channel,
			sourceTitle: names.sourceTitle,
			appetite,
			createdAt
		}).map((clip, index) => ({
			...clip,
			id: `${clip.id}-${index}-${createdAt.toString(36)}`
		}));
		setBatch({
			id,
			clips,
			step: 0,
			platform: nextPlatform,
			format,
			label: names.channel,
			createdAt
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex flex-col gap-5 px-5 pt-6 pb-28",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold tracking-widest text-muted uppercase",
					children: "Стол"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 text-3xl font-bold",
					children: "Студия"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: "Ссылка на эфир или запись. СРЕЗ ставит точки входа и пишет хук по-русски."
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-sm font-semibold",
					children: "Ссылка"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: url,
					onChange: (event) => {
						setUrl(event.target.value);
						setError("");
						setBatch(null);
					},
					inputMode: "url",
					autoCapitalize: "off",
					autoCorrect: "off",
					spellCheck: false,
					placeholder: "twitch, kick, trovo, youtube, tiktok, instagram, facebook",
					className: "h-12 w-full rounded-card border border-border bg-surface px-4 text-base text-fg placeholder:text-muted"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5",
				children: SAMPLES.map((sample) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
					active: url === sample.url,
					onClick: () => {
						setUrl(sample.url);
						setError("");
						setBatch(null);
					},
					children: sample.label
				}, sample.label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-2 text-sm font-semibold",
					children: "Площадка"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5",
					children: PLATFORMS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
						active: platform === item.id,
						onClick: () => setPlatform(item.id),
						children: item.label
					}, item.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-xs text-muted",
					children: detectPlatform(url) ? "Узнал по ссылке." : "По ссылке не узнал — выбери сам."
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-2 text-sm font-semibold",
				children: "Что режем"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 gap-2",
				children: [
					"shorts",
					"tiktok",
					"wide",
					"film"
				].map((id) => {
					const item = formatOf(id);
					const active = format === id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"aria-pressed": active,
						onClick: () => setFormat(id),
						className: "rounded-card border p-3 text-left " + (active ? "border-primary bg-surface-2" : "border-border bg-surface"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block font-display text-sm",
							children: item.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-xs text-muted",
							children: item.hint
						})]
					}, id);
				})
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-2 text-sm font-semibold",
				children: "Плотность"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-3 gap-2",
				children: [
					["quiet", "Реже"],
					["even", "Ровно"],
					["greedy", "Жаднее"]
				].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
					active: appetite === id,
					onClick: () => setAppetite(id),
					fill: true,
					children: label
				}, id))
			})] }),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-semibold text-live",
				children: error
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: cut,
				disabled: running || !url.trim(),
				className: "h-12 rounded-card bg-primary text-base font-semibold text-primary-fg disabled:opacity-40",
				children: running ? "Нарезаю…" : "Нарезать"
			}),
			batch ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "flex flex-col gap-2",
				children: STAGES.map((stage, index) => {
					const state = index < batch.step ? "done" : index === batch.step && running ? "now" : "wait";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex h-11 items-center gap-3 rounded-card border px-3 text-sm " + (state === "now" ? "border-primary bg-surface-2 text-fg" : state === "done" ? "border-border bg-surface text-fg" : "border-border bg-bg text-muted"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2 w-2 rounded-pill " + (state === "wait" ? "bg-border" : "bg-primary") }), stage]
					}, stage);
				})
			}) : null,
			done && batch ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-baseline justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-semibold",
						children: "Точки"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setTab("reel"),
						className: "text-sm font-semibold text-primary",
						children: "В ленту"
					})]
				}), batch.clips.map((clip) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipRow, {
					clip,
					onOpen: () => openClip(clip.id)
				}, clip.id))]
			}) : null
		]
	});
}
function Reel() {
	const clips = useClipper((state) => state.clips);
	const openClip = useClipper((state) => state.openClip);
	const [filter, setFilter] = (0, import_react.useState)("all");
	const [query, setQuery] = (0, import_react.useState)("");
	const needle = query.trim().toLowerCase();
	const shown = clips.filter((clip) => {
		if (filter !== "all" && clip.platform !== filter) return false;
		if (!needle) return true;
		return clip.title.toLowerCase().includes(needle) || clip.channel.toLowerCase().includes(needle) || clip.hook.toLowerCase().includes(needle);
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex flex-col gap-4 px-5 pt-6 pb-28",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-semibold tracking-widest text-muted uppercase",
				children: "Архив"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 text-3xl font-bold",
				children: "Лента"
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				value: query,
				onChange: (event) => setQuery(event.target.value),
				placeholder: "Название, канал, хук",
				className: "h-12 w-full rounded-card border border-border bg-surface px-4 text-base text-fg placeholder:text-muted"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
					active: filter === "all",
					onClick: () => setFilter("all"),
					children: "Все"
				}), PLATFORMS.map((platform) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
					active: filter === platform.id,
					onClick: () => setFilter(platform.id),
					children: platform.label
				}, platform.id))]
			}),
			shown.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-card border border-border bg-surface px-4 py-6 text-sm text-muted",
				children: "Здесь пусто. Нарежь ссылку в студии или включи автосрез на эфире."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "flex flex-col gap-2",
				children: shown.map((clip) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipRow, {
					clip,
					onOpen: () => openClip(clip.id)
				}) }, clip.id))
			})
		]
	});
}
function ClipRow({ clip, onOpen, fresh = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: onOpen,
		className: "flex w-full gap-3 rounded-card border bg-surface p-3 text-left " + (fresh ? "srez-in border-primary" : "border-border"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "w-16 shrink-0",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative overflow-hidden rounded-lg border border-border bg-surface-2 " + (isVertical(clip.format) ? "h-24" : "h-16"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute inset-0 flex items-center justify-center font-display text-xl text-border",
					children: clip.channel.slice(0, 1)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute bottom-1 left-1 rounded-md bg-primary px-1 font-display text-xs font-bold text-primary-fg",
					children: clip.score
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "min-w-0 flex-1",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "line-clamp-2 block font-display text-sm leading-snug",
					children: clip.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "mt-1 block truncate text-xs text-muted",
					children: [
						platformOf(clip.platform).label,
						" · ",
						formatClock(clip.startSec),
						"–",
						formatClock(clip.endSec)
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-1 block truncate text-xs text-muted",
					children: clip.reason
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-2 inline-block text-xs font-semibold " + (clip.status === "ready" ? "text-primary" : "text-muted"),
					children: clip.status === "ready" ? "В очереди" : "Черновик"
				})
			]
		})]
	});
}
function Editor({ clip }) {
	const closeClip = useClipper((state) => state.closeClip);
	const updateClip = useClipper((state) => state.updateClip);
	const removeClip = useClipper((state) => state.removeClip);
	const [armed, setArmed] = (0, import_react.useState)(false);
	const [note, setNote] = (0, import_react.useState)("");
	const [beat, setBeat] = (0, import_react.useState)(null);
	const wide = !isVertical(clip.format);
	const words = wordsOf(clip);
	(0, import_react.useEffect)(() => {
		if (beat === null) return;
		const timer = window.setTimeout(() => {
			setBeat((current) => {
				if (current === null) return null;
				return current + 1 >= words.length ? null : current + 1;
			});
		}, 480);
		return () => window.clearTimeout(timer);
	}, [beat, words.length]);
	async function copyHook() {
		try {
			await navigator.clipboard.writeText(clip.hook);
			setNote("Хук скопирован");
		} catch {
			setNote(clipPackage(clip).split("\n").slice(0, 4).join(" · "));
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-30 overflow-y-auto bg-bg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex w-full max-w-lg flex-col gap-5 px-5 py-5 pb-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: closeClip,
					className: "flex h-11 items-center gap-1 self-start text-sm font-semibold",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-5" }), "Назад"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: wide ? "w-full" : "mx-auto w-56",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Frame, {
						clip,
						beat
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex flex-col gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-semibold tracking-widest text-muted uppercase",
						children: "Название"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: clip.title,
						onChange: (event) => updateClip(clip.id, { title: event.target.value }),
						className: "w-full bg-transparent font-display text-2xl leading-tight text-fg"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: [
						clip.channel,
						" · ",
						platformOf(clip.platform).label,
						" · ",
						formatOf(clip.format).label
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-display text-sm tabular-nums",
					children: [
						formatClock(clip.startSec),
						" — ",
						formatClock(clip.endSec),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-muted",
							children: [" · ", formatClock(durationOf(clip))]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-2 text-sm font-semibold",
					children: "Пик эфира"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex h-12 items-end gap-0.5",
					"aria-hidden": "true",
					children: clip.energy.map((value, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "flex-1 rounded-sm bg-primary " + barHeight(value) }, `${clip.id}-${index}`))
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-2 text-sm font-semibold",
						children: "Речь, ровно"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-8 items-end gap-0.5",
						"aria-hidden": "true",
						children: words.map((word, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "flex-1 rounded-sm " + (beat === index ? "h-6 bg-primary" : "h-4 bg-border") }, `${word}-${index}`))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-xs text-muted",
						children: "Слово за словом, один шаг. Не крик и не шёпот."
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setBeat((current) => current === null ? 0 : null),
					className: "h-12 rounded-card border border-border text-base font-semibold",
					children: beat === null ? "Проиграть фразу" : "Стоп"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "h-11 rounded-card border border-border text-sm font-semibold",
							onClick: () => updateClip(clip.id, nudgeCut(clip, "in", -2)),
							children: "Вход раньше"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "h-11 rounded-card border border-border text-sm font-semibold",
							onClick: () => updateClip(clip.id, nudgeCut(clip, "in", 2)),
							children: "Вход позже"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "h-11 rounded-card border border-border text-sm font-semibold",
							onClick: () => updateClip(clip.id, nudgeCut(clip, "out", -2)),
							children: "Выход раньше"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "h-11 rounded-card border border-border text-sm font-semibold",
							onClick: () => updateClip(clip.id, nudgeCut(clip, "out", 2)),
							children: "Выход позже"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex flex-col gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-semibold tracking-widest text-muted uppercase",
						children: "Хук"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: clip.hook,
						rows: 2,
						onChange: (event) => updateClip(clip.id, { hook: event.target.value }),
						className: "w-full resize-none rounded-card border border-border bg-surface px-3 py-3 text-base text-fg"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-2 text-sm font-semibold",
						children: "Бока шаблона"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-3 gap-2",
						children: [
							["off", "Без боков"],
							["ghost", "Тихие"],
							["solid", "Яркие"]
						].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							active: sideOf(clip) === id,
							onClick: () => updateClip(clip.id, { side: id }),
							fill: true,
							children: label
						}, id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-xs text-muted",
						children: "Тихие — картинка по бокам почти невидимая. Яркие — её видно."
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-2 text-sm font-semibold",
						children: "Реакция на слове"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-2",
						children: [
							["grin", "Улыбка"],
							["brow", "Бровь"],
							["quiet", "Тсс"],
							["nod", "Ну да"],
							["wow", "Жесть"]
						].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							active: stickerOf(clip) === id,
							onClick: () => updateClip(clip.id, { sticker: id }),
							children: label
						}, id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 flex flex-wrap gap-2",
						children: words.map((word, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							active: cueWord(clip) === index,
							onClick: () => updateClip(clip.id, { stickerWord: index }),
							children: word
						}, `${word}-${index}`))
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-2 text-sm font-semibold",
					children: "Титр"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-3 gap-2",
					children: [
						["plaque", "Плашка"],
						["cinema", "Кино"],
						["line", "Строка"]
					].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
						active: clip.captionStyle === id,
						onClick: () => updateClip(clip.id, { captionStyle: id }),
						fill: true,
						children: label
					}, id))
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-2 text-sm font-semibold",
					children: "Куда нести"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2",
					children: PLATFORMS.map((item) => {
						const on = clip.targets.includes(item.id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							active: on,
							onClick: () => {
								const targets = on ? clip.targets.filter((id) => id !== item.id) : [...clip.targets, item.id];
								updateClip(clip.id, { targets });
							},
							children: item.label
						}, item.id);
					})
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: clip.reason
				}),
				note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold text-primary",
					children: note
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						updateClip(clip.id, { status: clip.status === "ready" ? "draft" : "ready" });
						setNote(clip.status === "ready" ? "Снят с очереди" : "В очереди на выгрузку");
					},
					className: "h-12 rounded-card bg-primary text-base font-semibold text-primary-fg",
					children: clip.status === "ready" ? "Убрать из очереди" : "В очередь"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						downloadPackage(clip);
						setNote("Пакет скачан: хук, таймкод, титры");
					},
					className: "flex h-12 items-center justify-center gap-2 rounded-card border border-border text-base font-semibold",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-4" }), "Скачать пакет"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => void copyHook(),
					className: "h-11 text-sm font-semibold text-muted",
					children: "Скопировать хук"
				}),
				armed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setArmed(false),
						className: "h-11 rounded-card border border-border text-sm font-semibold",
						children: "Оставить"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => removeClip(clip.id),
						className: "h-11 rounded-card bg-live text-sm font-semibold text-primary-fg",
						children: "Убрать"
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setArmed(true),
					className: "h-11 text-sm font-semibold text-muted",
					children: "Удалить клип"
				})
			]
		})
	});
}
function Chip({ active, onClick, children, fill = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-pressed": active,
		onClick,
		className: "h-11 shrink-0 rounded-pill border px-4 text-sm font-semibold " + (fill ? "w-full " : "") + (active ? "border-primary bg-primary text-primary-fg" : "border-border bg-surface text-fg"),
		children
	});
}
function Nav() {
	const tab = useClipper((state) => state.tab);
	const setTab = useClipper((state) => state.setTab);
	const ready = useClipper((state) => state.clips.filter((clip) => clip.status === "ready").length);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pointer-events-none fixed inset-x-0 bottom-0 z-20",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
			className: "nav-safe pointer-events-auto mx-auto grid w-full max-w-lg grid-cols-4 border-t border-border bg-surface",
			children: NAV.map((item) => {
				const Icon = item.icon;
				const active = tab === item.id;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setTab(item.id),
					className: "relative flex h-16 flex-col items-center justify-center gap-1 text-xs font-semibold " + (active ? "text-primary" : "text-muted"),
					children: [
						active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-x-6 top-0 h-0.5 bg-primary" }) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
							className: "size-5",
							strokeWidth: active ? 2.4 : 1.8
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1",
							children: [item.label, item.id === "reel" && ready > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "tabular-nums",
								children: ready
							}) : null]
						})
					]
				}, item.id);
			})
		})
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipperApp, {});
}
//#endregion
export { Home as component };
