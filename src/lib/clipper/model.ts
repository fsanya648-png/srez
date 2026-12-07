export const PLATFORMS = [
  { id: "kick", label: "Kick", mark: "KK" },
  { id: "twitch", label: "Twitch", mark: "TW" },
  { id: "trovo", label: "Trovo", mark: "TR" },
  { id: "youtube", label: "YouTube", mark: "YT" },
  { id: "tiktok", label: "TikTok", mark: "TT" },
  { id: "instagram", label: "Instagram", mark: "IG" },
  { id: "facebook", label: "Facebook", mark: "FB" },
] as const;

export type Platform = (typeof PLATFORMS)[number]["id"];

export const FORMATS = [
  { id: "shorts", label: "Шортс", hint: "9:16 · до минуты", frame: "short" },
  { id: "tiktok", label: "TikTok", hint: "9:16 · хук сразу", frame: "short" },
  { id: "wide", label: "Широкий", hint: "16:9 · нарезка", frame: "wide" },
  { id: "film", label: "Полный метр", hint: "главы на весь ролик", frame: "wide" },
] as const;

export type Format = (typeof FORMATS)[number]["id"];
export type Appetite = "quiet" | "even" | "greedy";
export type CaptionStyle = "plaque" | "cinema" | "line";
export type SidePlate = "off" | "ghost" | "solid";
export type Sticker = "grin" | "brow" | "quiet" | "nod" | "wow";
export type Tab = "deck" | "live" | "studio" | "reel";

export const SIDE_PLATES: { id: SidePlate; label: string }[] = [
  { id: "off", label: "Без боков" },
  { id: "ghost", label: "Тихие" },
  { id: "solid", label: "Яркие" },
];

export const STICKERS: { id: Sticker; label: string }[] = [
  { id: "grin", label: "Улыбка" },
  { id: "brow", label: "Бровь" },
  { id: "quiet", label: "Тсс" },
  { id: "nod", label: "Ну да" },
  { id: "wow", label: "Жесть" },
];

export interface Channel {
  id: string;
  platform: Platform;
  name: string;
  show: string;
  title: string;
  viewers: number;
}

export interface Clip {
  id: string;
  title: string;
  hook: string;
  reason: string;
  channel: string;
  sourceTitle: string;
  platform: Platform;
  format: Format;
  startSec: number;
  endSec: number;
  score: number;
  energy: number[];
  captionStyle: CaptionStyle;
  side?: SidePlate;
  sticker?: Sticker;
  stickerWord?: number;
  status: "draft" | "ready";
  createdAt: number;
  targets: Platform[];
}

export interface Job {
  id: string;
  label: string;
  platform: Platform;
  format: Format;
  count: number;
  createdAt: number;
}

export const CHANNELS: Channel[] = [
  {
    id: "wolf",
    platform: "twitch",
    name: "Северный волк",
    show: "Разговоры",
    title: "Ночной разбор патча — без воды",
    viewers: 12480,
  },
  {
    id: "shift",
    platform: "twitch",
    name: "Ночная смена",
    show: "Хоррор",
    title: "Первый проход. Чат не спойлерит",
    viewers: 6320,
  },
  {
    id: "iron",
    platform: "kick",
    name: "Железная полоса",
    show: "Рейтинг",
    title: "Играю, пока не вернут ранг",
    viewers: 9104,
  },
  {
    id: "yard",
    platform: "kick",
    name: "Двор",
    show: "Улица",
    title: "Ночной город, один микрофон",
    viewers: 2408,
  },
  {
    id: "moon",
    platform: "trovo",
    name: "Лунный двор",
    show: "Музыка",
    title: "Тихий сет до рассвета",
    viewers: 1880,
  },
  {
    id: "raid",
    platform: "trovo",
    name: "Тихий рейд",
    show: "Рейд",
    title: "Клан без крика. Почти.",
    viewers: 4560,
  },
  {
    id: "table",
    platform: "youtube",
    name: "Длинный стол",
    show: "Подкаст",
    title: "Три часа. Одна тема. Никакого монтажа",
    viewers: 730,
  },
  {
    id: "spool",
    platform: "youtube",
    name: "Катушка",
    show: "Дорога",
    title: "Северная трасса, полный метр",
    viewers: 1540,
  },
  {
    id: "fast",
    platform: "tiktok",
    name: "Быстрый кадр",
    show: "Эфир",
    title: "Шутка должна уложиться в вдох",
    viewers: 22040,
  },
  {
    id: "street",
    platform: "tiktok",
    name: "Улица девять",
    show: "Танец",
    title: "Один дубль. Без повтора.",
    viewers: 15660,
  },
  {
    id: "glass",
    platform: "instagram",
    name: "Стекло",
    show: "Эфир",
    title: "Кухня, один свет, живой разговор",
    viewers: 8400,
  },
  {
    id: "room",
    platform: "facebook",
    name: "Комната",
    show: "Разговор",
    title: "Прямой эфир для своих",
    viewers: 1920,
  },
];

export const SAMPLES: { label: string; url: string }[] = [
  { label: "Twitch", url: "https://www.twitch.tv/videos/severny-volk" },
  { label: "Kick", url: "https://kick.com/zheleznaya-polosa" },
  { label: "Trovo", url: "https://trovo.live/lunny-dvor" },
  { label: "YouTube", url: "https://www.youtube.com/watch?v=dlinny-stol" },
  { label: "TikTok", url: "https://www.tiktok.com/@bystry-kadr/live" },
  { label: "Instagram", url: "https://www.instagram.com/steklo/live" },
  { label: "Facebook", url: "https://www.facebook.com/komnata/live" },
];

const SHORT_TITLES = [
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
  "Чат написал одно слово хором",
];

const SHORT_HOOKS = [
  "МИКРОФОН БЫЛ ВКЛЮЧЁН",
  "ЧАТ УВИДЕЛ ПЕРВЫМ",
  "ЭТОТ РАУНД НЕЛЕГАЛЕН",
  "ТИШИНА. ПОТОМ ЭТО.",
  "РЕЖЬ ОТСЮДА",
  "ОН НЕ ШУТИЛ",
  "СМОТРИ ЛИЦО",
  "ДОНАТ ЗА ФРАЗУ",
  "ОДНО СЛОВО ХОРОМ",
  "ГРОМЧЕ, ЧЕМ КАЗАЛОСЬ",
];

const FILM_TITLES = [
  "Глава, где всё пошло не по плану",
  "Как зашли — и почему остались",
  "Спор, который стоило оставить",
  "Разбор ошибки без крика",
  "Середина, где эфир нашёл ритм",
  "Финал: все замолчали вместе",
  "Дорога между двумя пиками",
  "Кусок, который держит весь ролик",
];

const FILM_HOOKS = [
  "СМОТРИ ЦЕЛИКОМ",
  "БЕЗ МОНТАЖА",
  "ГЛАВА ЦЕЛИКОМ",
  "ОСТАВЬ ЭТОТ КУСОК",
  "ЗДЕСЬ РИТМ",
  "ТИХИЙ КУСОК",
  "ФИНАЛ БЕЗ КРИКА",
  "ДЕРЖИТ ВЕСЬ РОЛИК",
];

const REASONS = [
  "чат ×4.6 за восемь секунд",
  "пик громкости",
  "резкая смена плана",
  "повтор реплики",
  "тишина перед дропом",
  "всплеск реакций",
  "дон-момент на фразе",
  "зрители обогнали картинку",
];

export function platformOf(id: Platform) {
  const found = PLATFORMS.find((item) => item.id === id);
  if (!found) return PLATFORMS[1];
  return found;
}

export function formatOf(id: Format) {
  const found = FORMATS.find((item) => item.id === id);
  if (!found) return FORMATS[0];
  return found;
}

export function isVertical(format: Format) {
  return format === "shorts" || format === "tiktok";
}

export function detectPlatform(raw: string): Platform | null {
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

export function defaultTargets(format: Format): Platform[] {
  if (format === "tiktok") return ["tiktok", "instagram"];
  if (format === "shorts") return ["youtube", "tiktok", "instagram"];
  return ["youtube"];
}

export function hashString(value: string): number {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function mulberry32(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function energyFrom(rand: () => number, length = 24): number[] {
  return Array.from({ length }, () => Math.floor(16 + rand() * 84));
}

function take<T>(rand: () => number, bag: T[], used: Set<number>): T {
  if (used.size >= bag.length) used.clear();
  let index = Math.floor(rand() * bag.length);
  let guard = 0;
  while (used.has(index) && guard < bag.length) {
    index = (index + 1) % bag.length;
    guard += 1;
  }
  used.add(index);
  return bag[index] ?? bag[0]!;
}

export function labelFromUrl(raw: string, platform: Platform): { channel: string; sourceTitle: string } {
  const fallback = platformOf(platform).label;
  try {
    const withProtocol = raw.includes("://") ? raw : `https://${raw}`;
    const url = new URL(withProtocol);
    const parts = url.pathname.split("/").filter(Boolean);
    const slug = decodeURIComponent(parts[0] ?? "").replace(/^@/, "");
    const clean = slug.replace(/[-_]+/g, " ").trim();
    const channel = clean ? clean.charAt(0).toUpperCase() + clean.slice(1) : fallback;
    const sourceTitle = parts.length > 1 ? "Запись по ссылке" : "Эфир по ссылке";
    return { channel, sourceTitle };
  } catch {
    return { channel: fallback, sourceTitle: "Ссылка" };
  }
}

export function buildMoments(input: {
  seedKey: string;
  platform: Platform;
  format: Format;
  channel: string;
  sourceTitle: string;
  appetite: Appetite;
  createdAt: number;
}): Clip[] {
  const rand = mulberry32(hashString(`${input.seedKey}|${input.format}|${input.appetite}`));
  const long = input.format === "film" || input.format === "wide";
  const count =
    input.format === "film"
      ? input.appetite === "greedy"
        ? 8
        : input.appetite === "quiet"
          ? 4
          : 6
      : input.appetite === "greedy"
        ? 7
        : input.appetite === "quiet"
          ? 3
          : 5;
  const titles = long ? FILM_TITLES : SHORT_TITLES;
  const hooks = long ? FILM_HOOKS : SHORT_HOOKS;
  const usedTitles = new Set<number>();
  const usedHooks = new Set<number>();
  const total = input.format === "film" ? 96 * 60 : input.format === "wide" ? 54 * 60 : 4 * 60 * 60;
  const clips: Clip[] = [];
  let cursor = Math.floor(rand() * (long ? 90 : 40));

  for (let i = 0; i < count; i += 1) {
    const len = long
      ? Math.floor((input.format === "film" ? 7 : 2) * 60 + rand() * (input.format === "film" ? 8 : 4) * 60)
      : Math.floor(15 + rand() * 26);
    const start = cursor;
    const end = start + len;
    if (end > total && clips.length > 0) break;
    const title = take(rand, titles, usedTitles);
    const hook = take(rand, hooks, usedHooks);
    const score = Math.floor((input.appetite === "greedy" ? 70 : 76) + rand() * 23);
    const words = hook.split(/\s+/).filter(Boolean);
    const stickers: Sticker[] = ["grin", "brow", "quiet", "nod", "wow"];
    clips.push({
      id: `cut-${(hashString(`${input.seedKey}:${i}:${start}`) >>> 0).toString(36)}`,
      title,
      hook,
      reason: REASONS[Math.floor(rand() * REASONS.length)] ?? REASONS[0]!,
      channel: input.channel,
      sourceTitle: input.sourceTitle,
      platform: input.platform,
      format: input.format,
      startSec: start,
      endSec: Math.min(end, start + (input.format === "film" ? 20 * 60 : long ? 8 * 60 : 58)),
      score: Math.min(99, score),
      energy: energyFrom(rand),
      captionStyle: input.format === "film" ? "cinema" : "plaque",
      side: "off",
      sticker: stickers[Math.floor(rand() * stickers.length)] ?? "grin",
      stickerWord: Math.max(0, words.length - 1),
      status: "draft",
      createdAt: input.createdAt,
      targets: defaultTargets(input.format),
    });
    const gap = long ? Math.floor(180 + rand() * 520) : Math.floor(50 + rand() * 220);
    cursor = end + gap;
  }

  return clips.sort((a, b) => b.score - a.score);
}

export function makeLiveClip(channel: Channel, format: "shorts" | "film", tick: number, createdAt: number): Clip {
  const [clip] = buildMoments({
    seedKey: `${channel.id}:${tick}`,
    platform: channel.platform,
    format,
    channel: channel.name,
    sourceTitle: channel.title,
    appetite: "even",
    createdAt,
  });
  if (clip) return { ...clip, id: `live-${channel.id}-${tick}` };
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
    side: "off",
    sticker: "grin",
    stickerWord: 1,
    status: "draft",
    createdAt,
    targets: defaultTargets(format),
  };
}

export function nextHeat(tick: number, channelId: string): number {
  const base = 46 + (hashString(channelId) % 18);
  const wave = Math.sin(tick / 2.4) * 22 + Math.sin(tick / 0.83) * 11;
  const burst = tick % 17 === 0 ? 30 : tick % 11 === 0 ? 18 : 0;
  return Math.max(8, Math.min(99, Math.round(base + wave + burst)));
}

export function liveViewers(base: number, tick: number): number {
  return Math.max(1, base + Math.round(Math.sin(tick / 3) * Math.max(8, base * 0.012)));
}

const BAR_HEIGHTS = ["h-1", "h-2", "h-3", "h-4", "h-5", "h-6", "h-8", "h-10"] as const;

export function barHeight(value: number): (typeof BAR_HEIGHTS)[number] {
  const index = Math.max(0, Math.min(BAR_HEIGHTS.length - 1, Math.round((value / 100) * (BAR_HEIGHTS.length - 1))));
  return BAR_HEIGHTS[index] ?? "h-2";
}

export function formatClock(totalSec: number): string {
  const sec = Math.max(0, Math.round(totalSec));
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function formatViewers(value: number): string {
  return new Intl.NumberFormat("ru-RU").format(value);
}

export function durationOf(clip: Clip): number {
  return Math.max(1, clip.endSec - clip.startSec);
}

export function wordsOf(clip: Clip): string[] {
  const words = clip.hook.split(/\s+/).filter(Boolean);
  return words.length > 0 ? words : ["…"];
}

export function sideOf(clip: Clip): SidePlate {
  return clip.side ?? "off";
}

export function stickerOf(clip: Clip): Sticker {
  return clip.sticker ?? "grin";
}

export function cueWord(clip: Clip): number {
  const count = wordsOf(clip).length;
  const raw = clip.stickerWord ?? count - 1;
  return Math.min(Math.max(0, raw), count - 1);
}

export function speechLines(clip: Clip): { word: string; start: number; end: number }[] {
  const words = wordsOf(clip);
  const dur = durationOf(clip);
  const step = dur / words.length;
  return words.map((word, index) => ({
    word,
    start: index * step,
    end: index === words.length - 1 ? dur : (index + 1) * step,
  }));
}

function srtStamp(totalSec: number): string {
  const ms = Math.max(0, Math.round(totalSec * 1000));
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const milli = ms % 1000;
  const pad = (n: number, len = 2) => String(n).padStart(len, "0");
  return `${pad(h)}:${pad(m)}:${pad(s)},${pad(milli, 3)}`;
}

export function clipPackage(clip: Clip): string {
  const targets = clip.targets.map((id) => platformOf(id).label).join(", ") || "—";
  const dur = durationOf(clip);
  const lines = speechLines(clip);
  const srt = lines
    .map((line, index) => `${index + 1}\n${srtStamp(line.start)} --> ${srtStamp(line.end)}\n${line.word}`)
    .join("\n\n");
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
    `Реакция: ${sticker} на слове «${wordsOf(clip)[cueWord(clip)]}»`,
    "Речь: ровно, слово за словом, без крика и без шёпота",
    "",
    "— субтитры по фразе —",
    srt,
    "",
  ].join("\n");
}

export function downloadPackage(clip: Clip) {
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

function fixedEnergy(seed: number): number[] {
  return energyFrom(mulberry32(seed));
}

export const SEED_CLIPS: Clip[] = [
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
    createdAt: 1733580000000,
    targets: ["youtube", "tiktok"],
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
    createdAt: 1733581800000,
    targets: ["tiktok"],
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
    createdAt: 1733583600000,
    targets: ["youtube"],
  },
];

export function limitsFor(format: Format): { min: number; max: number } {
  if (format === "film") return { min: 90, max: 20 * 60 };
  if (format === "wide") return { min: 20, max: 8 * 60 };
  return { min: 8, max: 59 };
}

export function nudgeCut(clip: Clip, edge: "in" | "out", delta: number): Pick<Clip, "startSec" | "endSec"> {
  const { min, max } = limitsFor(clip.format);
  if (edge === "in") {
    const start = Math.max(0, Math.min(clip.startSec + delta, clip.endSec - min));
    return { startSec: start, endSec: clip.endSec };
  }
  const end = Math.max(clip.startSec + min, Math.min(clip.endSec + delta, clip.startSec + max));
  return { startSec: clip.startSec, endSec: end };
}

export const STAGES = [
  "Читаю ссылку",
  "Считаю ритм чата",
  "Ловлю громкость",
  "Ставлю точки входа",
  "Пишу хуки",
] as const;
