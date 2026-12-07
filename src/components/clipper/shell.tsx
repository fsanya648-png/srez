import { useEffect, useState } from "react";
import {
  Clapperboard,
  ChevronLeft,
  Download,
  Gauge,
  Radio,
  Scissors,
} from "lucide-react";
import {
  CHANNELS,
  PLATFORMS,
  SAMPLES,
  STAGES,
  barHeight,
  buildMoments,
  clipPackage,
  cueWord,
  detectPlatform,
  downloadPackage,
  durationOf,
  formatClock,
  formatOf,
  formatViewers,
  isVertical,
  labelFromUrl,
  liveViewers,
  nudgeCut,
  platformOf,
  stickerOf,
  wordsOf,
  type Appetite,
  type CaptionStyle,
  type Clip,
  type Format,
  type Platform,
  type Sticker,
  type Tab,
} from "@/lib/clipper/model";
import { useClipper, channelById } from "@/lib/clipper/store";

const NAV: { id: Tab; label: string; icon: typeof Gauge }[] = [
  { id: "deck", label: "Пульт", icon: Gauge },
  { id: "live", label: "Эфир", icon: Radio },
  { id: "studio", label: "Студия", icon: Scissors },
  { id: "reel", label: "Лента", icon: Clapperboard },
];

export function ClipperApp() {
  const tab = useClipper((state) => state.tab);
  const openId = useClipper((state) => state.openId);
  const watchingId = useClipper((state) => state.watchingId);

  useEffect(() => {
    void useClipper.persist.rehydrate();
  }, []);

  useEffect(() => {
    if (!watchingId) return;
    const timer = window.setInterval(() => {
      useClipper.getState().pulse();
    }, 1000);
    return () => window.clearInterval(timer);
  }, [watchingId]);

  const clip = useClipper((state) => state.clips.find((item) => item.id === openId) ?? null);

  return (
    <div className="min-h-screen bg-bg text-fg">
      <div className="relative mx-auto min-h-screen w-full max-w-lg">
        {tab === "deck" && <Deck />}
        {tab === "live" && <Live />}
        {tab === "studio" && <Studio />}
        {tab === "reel" && <Reel />}
        {clip ? <Editor clip={clip} /> : <Nav />}
      </div>
    </div>
  );
}

function Clock() {
  const [label, setLabel] = useState("—");
  useEffect(() => {
    const paint = () => {
      setLabel(new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" }));
    };
    paint();
    const timer = window.setInterval(paint, 15000);
    return () => window.clearInterval(timer);
  }, []);
  return <span className="tabular-nums">{label}</span>;
}

function Leader() {
  return (
    <div className="flex items-center gap-1" aria-hidden="true">
      <span className="h-1.5 w-5 rounded-pill bg-primary" />
      {Array.from({ length: 16 }, (_, index) => (
        <span key={index} className="h-1.5 w-1.5 rounded-pill bg-border" />
      ))}
    </div>
  );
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

  return (
    <main className="flex flex-col gap-6 px-5 pt-6 pb-28">
      <header className="flex flex-col gap-4">
        <Leader />
        <div className="flex items-center justify-between text-xs font-semibold tracking-widest text-muted uppercase">
          <span>Клиппер эфиров</span>
          <Clock />
        </div>
        <div>
          <h1 className="text-5xl leading-none font-bold tracking-tight">СРЕЗ</h1>
          <p className="mt-3 max-w-xs text-base text-fg">Шортсы и полный метр. Семь площадок — один стол.</p>
        </div>
        {channel ? (
          <button
            type="button"
            onClick={() => setTab("live")}
            className="flex h-12 items-center gap-3 rounded-card border border-border bg-surface px-3 text-left"
          >
            <span className="h-2.5 w-2.5 shrink-0 rounded-pill bg-live" />
            <span className="min-w-0 flex-1 truncate text-sm font-semibold">{channel.name}</span>
            <span className="text-xs text-muted">автосрез</span>
            <span className="font-display text-sm text-primary tabular-nums">{heat}</span>
          </button>
        ) : null}
      </header>

      <div className="grid grid-cols-1 gap-2">
        <button
          type="button"
          onClick={() => setTab("studio")}
          className="h-12 rounded-card bg-primary px-4 text-base font-semibold text-primary-fg"
        >
          Нарезать по ссылке
        </button>
        <button
          type="button"
          onClick={() => setTab("live")}
          className="h-12 rounded-card border border-border bg-surface px-4 text-base font-semibold text-fg"
        >
          Смотреть эфир
        </button>
      </div>

      <section className="grid grid-cols-3 gap-2">
        <Stat value={String(clips.length)} label="клипов" />
        <Stat value={String(avg)} label="средний балл" />
        <Stat value={String(ready)} label="в очереди" />
      </section>

      {latest ? (
        <p className="text-sm text-muted">
          Последний стол: {latest.count} · {formatOf(latest.format).label} · {platformOf(latest.platform).label}
        </p>
      ) : (
        <p className="text-sm text-muted">
          Автосрез ставит точку, когда чат и громкость совпадают. Пакет — хук, таймкод и титры.
        </p>
      )}

      <section className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between">
          <h2 className="text-lg font-semibold">Свежие</h2>
          <button type="button" onClick={() => setTab("reel")} className="text-sm font-semibold text-primary">
            Вся лента
          </button>
        </div>
        <div className="no-scrollbar -mx-5 flex snap-x gap-3 overflow-x-auto px-5">
          {clips.slice(0, 8).map((clip) => (
            <button
              key={clip.id}
              type="button"
              onClick={() => openClip(clip.id)}
              className="w-48 shrink-0 snap-start overflow-hidden rounded-card border border-border bg-surface text-left"
            >
              <Frame clip={clip} compact />
              <span className="block p-3">
                <p className="line-clamp-2 font-display text-sm leading-snug">{clip.title}</p>
                <p className="mt-2 text-xs text-muted">{platformOf(clip.platform).label}</p>
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold">Площадки</h2>
        <ul className="flex flex-col gap-2">
          {PLATFORMS.map((platform) => {
            const count = clips.filter((clip) => clip.platform === platform.id).length;
            return (
              <li key={platform.id}>
                <button
                  type="button"
                  onClick={() => setTab("live")}
                  className="flex h-14 w-full items-center gap-3 rounded-card border border-border bg-surface px-3 text-left"
                >
                  <Mark mark={platform.mark} />
                  <span className="flex-1 font-semibold">{platform.label}</span>
                  <span className="text-sm text-muted tabular-nums">{count}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-card border border-border bg-surface px-3 py-3">
      <p className="font-display text-2xl tabular-nums">{value}</p>
      <p className="mt-1 text-xs text-muted">{label}</p>
    </div>
  );
}

function Mark({ mark }: { mark: string }) {
  return (
    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border font-display text-xs text-fg">
      {mark}
    </span>
  );
}

function Frame({ clip, compact = false, beat = null }: { clip: Clip; compact?: boolean; beat?: number | null }) {
  const wide = !isVertical(clip.format);
  const words = wordsOf(clip);
  const cue = cueWord(clip);
  const showSticker = beat === null || beat === cue;
  return (
    <div
      className={
        "relative overflow-hidden bg-surface-2 " +
        (compact ? "" : "rounded-xl border border-border ") +
        (wide ? "aspect-wide w-full" : "aspect-short w-full")
      }
    >
      <div className="absolute inset-0 flex items-center justify-center">
        <span className={"font-display text-border " + (compact ? "text-5xl" : "text-7xl")}>{clip.channel.slice(0, 1)}</span>
      </div>
      {showSticker ? (
        <div className={"absolute top-3 right-3 " + (beat === cue ? "srez-in" : "")}>
          <StickerFace kind={stickerOf(clip)} small={compact} />
        </div>
      ) : null}
      <div className="absolute inset-x-2 top-2 flex items-center justify-between text-xs">
        <span className="rounded-pill bg-bg px-2 py-1 font-semibold text-fg">{platformOf(clip.platform).mark}</span>
        <span className="rounded-pill bg-bg px-2 py-1 text-fg tabular-nums">{formatClock(durationOf(clip))}</span>
      </div>
      <Caption clip={clip} compact={compact} beat={beat} words={words} />
      <div className="srez-scan pointer-events-none absolute inset-x-0 top-0 h-10">
        <div className="h-px w-full bg-primary" />
      </div>
    </div>
  );
}

function StickerFace({ kind, small }: { kind: Sticker; small: boolean }) {
  const box = small ? "h-7 w-7" : "h-10 w-10";
  return (
    <svg viewBox="0 0 40 40" className={box + " rounded-pill bg-bg"} aria-hidden="true">
      <circle cx="20" cy="20" r="16" fill="none" stroke="currentColor" className="text-primary" strokeWidth="2" />
      {kind === "grin" ? (
        <>
          <circle cx="14" cy="17" r="1.6" fill="currentColor" className="text-fg" />
          <circle cx="26" cy="17" r="1.6" fill="currentColor" className="text-fg" />
          <path d="M13 23c2 4 12 4 14 0" fill="none" stroke="currentColor" className="text-fg" strokeWidth="2" />
        </>
      ) : null}
      {kind === "brow" ? (
        <>
          <path d="M10 14l6 2M30 14l-6 2" stroke="currentColor" className="text-fg" strokeWidth="2" />
          <circle cx="14" cy="18" r="1.6" fill="currentColor" className="text-fg" />
          <circle cx="26" cy="18" r="1.6" fill="currentColor" className="text-fg" />
          <path d="M15 26h10" stroke="currentColor" className="text-fg" strokeWidth="2" />
        </>
      ) : null}
      {kind === "quiet" ? (
        <>
          <circle cx="14" cy="17" r="1.6" fill="currentColor" className="text-fg" />
          <circle cx="26" cy="17" r="1.6" fill="currentColor" className="text-fg" />
          <path d="M16 25h8" stroke="currentColor" className="text-fg" strokeWidth="2" />
          <path d="M28 22l6 8" stroke="currentColor" className="text-primary" strokeWidth="2" />
        </>
      ) : null}
      {kind === "nod" ? (
        <>
          <circle cx="14" cy="18" r="1.6" fill="currentColor" className="text-fg" />
          <circle cx="26" cy="18" r="1.6" fill="currentColor" className="text-fg" />
          <path d="M14 25c2 2 8 2 10 0" fill="none" stroke="currentColor" className="text-fg" strokeWidth="2" />
        </>
      ) : null}
      {kind === "wow" ? (
        <>
          <circle cx="14" cy="16" r="2.2" fill="none" stroke="currentColor" className="text-fg" strokeWidth="2" />
          <circle cx="26" cy="16" r="2.2" fill="none" stroke="currentColor" className="text-fg" strokeWidth="2" />
          <circle cx="20" cy="26" r="3" fill="none" stroke="currentColor" className="text-fg" strokeWidth="2" />
        </>
      ) : null}
    </svg>
  );
}

function Caption({
  clip,
  compact = false,
  beat = null,
  words,
}: {
  clip: Clip;
  compact?: boolean;
  beat?: number | null;
  words: string[];
}) {
  const text =
    (compact ? "font-sans text-xs leading-tight font-bold " : "font-display text-xs leading-snug font-bold ") +
    "break-words overflow-hidden";
  const body =
    beat === null ? (
      <span className="line-clamp-3">{clip.hook}</span>
    ) : (
      <span className="flex flex-wrap justify-center gap-1">
        {words.map((word, index) => (
          <span
            key={`${word}-${index}`}
            className={
              index === beat ? "rounded-md bg-primary px-1 text-primary-fg" : "text-fg opacity-70"
            }
          >
            {word}
          </span>
        ))}
      </span>
    );
  if (clip.captionStyle === "plaque") {
    return (
      <div
        className={
          "absolute inset-x-1 bottom-1.5 rounded-lg px-1.5 py-1.5 text-center " +
          (beat === null ? "bg-primary text-primary-fg " : "bg-bg text-fg ") +
          text
        }
      >
        {body}
      </div>
    );
  }
  if (clip.captionStyle === "cinema") {
    return (
      <div className="absolute inset-x-2 bottom-2 overflow-hidden text-center">
        <div className="mx-auto mb-1 h-px w-6 bg-primary" />
        <p className={"tracking-wide text-fg " + text}>{body}</p>
      </div>
    );
  }
  return (
    <p className={"absolute inset-x-2 bottom-2 text-fg underline decoration-primary decoration-2 underline-offset-2 " + text}>
      {body}
    </p>
  );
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
  const [filter, setFilter] = useState<Platform | "all">("all");
  const channel = channelById(watchingId);
  const shown = CHANNELS.filter((item) => filter === "all" || item.platform === filter);
  const fresh = clips.filter((clip) => clip.id.startsWith("live-")).slice(0, 6);

  return (
    <main className="flex flex-col gap-5 px-5 pt-6 pb-28">
      <header>
        <p className="text-xs font-semibold tracking-widest text-muted uppercase">Прямой эфир</p>
        <h1 className="mt-2 text-3xl font-bold">Эфир</h1>
        <p className="mt-2 text-sm text-muted">
          Автосрез слушает ритм: чат, громкость, смену плана. На пике сам кладёт клип в ленту.
        </p>
      </header>

      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5">
        <Chip active={filter === "all"} onClick={() => setFilter("all")}>
          Все
        </Chip>
        {PLATFORMS.map((platform) => (
          <Chip key={platform.id} active={filter === platform.id} onClick={() => setFilter(platform.id)}>
            {platform.label}
          </Chip>
        ))}
      </div>

      {channel ? (
        <section className="flex flex-col gap-4 rounded-card border border-border bg-surface p-4">
          <div className="flex items-start gap-3">
            <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-pill bg-live" />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold tracking-widest text-live uppercase">В эфире</p>
              <h2 className="mt-1 text-xl font-semibold">{channel.name}</h2>
              <p className="mt-1 text-sm text-muted">{channel.title}</p>
            </div>
            <p className="font-display text-3xl text-primary tabular-nums">{heat}</p>
          </div>
          <Wave values={heatHistory} hot={heat >= 84} />
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted">{channel.show}</span>
            <span className="tabular-nums">{formatViewers(liveViewers(channel.viewers, tick))} зрит.</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Chip active={liveFormat === "shorts"} onClick={() => setLiveFormat("shorts")} fill>
              Шортс
            </Chip>
            <Chip active={liveFormat === "film"} onClick={() => setLiveFormat("film")} fill>
              Глава
            </Chip>
          </div>
          <button
            type="button"
            onClick={() => stopWatch()}
            className="h-12 rounded-card border border-border text-base font-semibold"
          >
            Остановить автосрез
          </button>
        </section>
      ) : null}

      <section className="flex flex-col gap-2">
        {shown.map((item) => {
          const active = item.id === watchingId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => startWatch(item.id)}
              className={
                "flex w-full items-center gap-3 rounded-card border px-3 py-3 text-left " +
                (active ? "border-primary bg-surface-2" : "border-border bg-surface")
              }
            >
              <Mark mark={platformOf(item.platform).mark} />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold">{item.name}</span>
                <span className="block truncate text-sm text-muted">
                  {platformOf(item.platform).label} · {item.show}
                </span>
              </span>
              <span className="text-sm text-muted tabular-nums">{formatViewers(liveViewers(item.viewers, tick))}</span>
            </button>
          );
        })}
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold">Свежие срезы</h2>
        {fresh.length === 0 ? (
          <p className="rounded-card border border-border bg-surface px-4 py-5 text-sm text-muted">
            Эфир ещё молчит. Включи канал — срезы появятся на пиках.
          </p>
        ) : (
          fresh.map((clip) => (
            <ClipRow key={clip.id} clip={clip} fresh={clip.id === lastSpikeId} onOpen={() => openClip(clip.id)} />
          ))
        )}
      </section>
    </main>
  );
}

function Wave({ values, hot }: { values: number[]; hot: boolean }) {
  const width = 320;
  const height = 72;
  const step = width / Math.max(1, values.length - 1);
  const line = values
    .map((value, index) => {
      const x = index * step;
      const y = height - (value / 100) * (height - 8) - 4;
      return `${index === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-16 w-full" role="img" aria-label="Ритм эфира">
      <line x1="0" x2={width} y1={height * 0.2} y2={height * 0.2} stroke="currentColor" className="text-border" />
      <path d={line} fill="none" stroke="currentColor" strokeWidth="2.5" className={hot ? "text-primary" : "text-fg"} />
    </svg>
  );
}

function Studio() {
  const openClip = useClipper((state) => state.openClip);
  const setTab = useClipper((state) => state.setTab);
  const [url, setUrl] = useState("");
  const [platform, setPlatform] = useState<Platform>("twitch");
  const [format, setFormat] = useState<Format>("shorts");
  const [appetite, setAppetite] = useState<Appetite>("even");
  const [batch, setBatch] = useState<{
    id: string;
    clips: Clip[];
    step: number;
    platform: Platform;
    format: Format;
    label: string;
    createdAt: number;
  } | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const found = detectPlatform(url);
    if (found) setPlatform(found);
  }, [url]);

  useEffect(() => {
    if (!batch || batch.step >= STAGES.length) return;
    const current = batch;
    const timer = window.setTimeout(() => {
      const next = current.step + 1;
      if (next >= STAGES.length) {
        useClipper.getState().addBatch(
          {
            id: current.id,
            label: current.label,
            platform: current.platform,
            format: current.format,
            count: current.clips.length,
            createdAt: current.createdAt,
          },
          current.clips,
        );
      }
      setBatch({ ...current, step: next });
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
      createdAt,
    }).map((clip, index) => ({ ...clip, id: `${clip.id}-${index}-${createdAt.toString(36)}` }));
    setBatch({
      id,
      clips,
      step: 0,
      platform: nextPlatform,
      format,
      label: names.channel,
      createdAt,
    });
  }

  return (
    <main className="flex flex-col gap-5 px-5 pt-6 pb-28">
      <header>
        <p className="text-xs font-semibold tracking-widest text-muted uppercase">Стол</p>
        <h1 className="mt-2 text-3xl font-bold">Студия</h1>
        <p className="mt-2 text-sm text-muted">
          Ссылка на эфир или запись. СРЕЗ ставит точки входа и пишет хук по-русски.
        </p>
      </header>

      <label className="flex flex-col gap-2">
        <span className="text-sm font-semibold">Ссылка</span>
        <input
          value={url}
          onChange={(event) => {
            setUrl(event.target.value);
            setError("");
            setBatch(null);
          }}
          inputMode="url"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          placeholder="twitch, kick, trovo, youtube, tiktok, instagram, facebook"
          className="h-12 w-full rounded-card border border-border bg-surface px-4 text-base text-fg placeholder:text-muted"
        />
      </label>

      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5">
        {SAMPLES.map((sample) => (
          <Chip
            key={sample.label}
            active={url === sample.url}
            onClick={() => {
              setUrl(sample.url);
              setError("");
              setBatch(null);
            }}
          >
            {sample.label}
          </Chip>
        ))}
      </div>

      <div>
        <p className="mb-2 text-sm font-semibold">Площадка</p>
        <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5">
          {PLATFORMS.map((item) => (
            <Chip key={item.id} active={platform === item.id} onClick={() => setPlatform(item.id)}>
              {item.label}
            </Chip>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted">
          {detectPlatform(url) ? "Узнал по ссылке." : "По ссылке не узнал — выбери сам."}
        </p>
      </div>

      <div>
        <p className="mb-2 text-sm font-semibold">Что режем</p>
        <div className="grid grid-cols-2 gap-2">
          {(["shorts", "tiktok", "wide", "film"] as const).map((id) => {
            const item = formatOf(id);
            const active = format === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                onClick={() => setFormat(id)}
                className={
                  "rounded-card border p-3 text-left " + (active ? "border-primary bg-surface-2" : "border-border bg-surface")
                }
              >
                <span className="block font-display text-sm">{item.label}</span>
                <span className="mt-1 block text-xs text-muted">{item.hint}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="mb-2 text-sm font-semibold">Плотность</p>
        <div className="grid grid-cols-3 gap-2">
          {(
            [
              ["quiet", "Реже"],
              ["even", "Ровно"],
              ["greedy", "Жаднее"],
            ] as const
          ).map(([id, label]) => (
            <Chip key={id} active={appetite === id} onClick={() => setAppetite(id)} fill>
              {label}
            </Chip>
          ))}
        </div>
      </div>

      {error ? <p className="text-sm font-semibold text-live">{error}</p> : null}

      <button
        type="button"
        onClick={cut}
        disabled={running || !url.trim()}
        className="h-12 rounded-card bg-primary text-base font-semibold text-primary-fg disabled:opacity-40"
      >
        {running ? "Нарезаю…" : "Нарезать"}
      </button>

      {batch ? (
        <ol className="flex flex-col gap-2">
          {STAGES.map((stage, index) => {
            const state = index < batch.step ? "done" : index === batch.step && running ? "now" : "wait";
            return (
              <li
                key={stage}
                className={
                  "flex h-11 items-center gap-3 rounded-card border px-3 text-sm " +
                  (state === "now"
                    ? "border-primary bg-surface-2 text-fg"
                    : state === "done"
                      ? "border-border bg-surface text-fg"
                      : "border-border bg-bg text-muted")
                }
              >
                <span className={"h-2 w-2 rounded-pill " + (state === "wait" ? "bg-border" : "bg-primary")} />
                {stage}
              </li>
            );
          })}
        </ol>
      ) : null}

      {done && batch ? (
        <section className="flex flex-col gap-3">
          <div className="flex items-baseline justify-between">
            <h2 className="text-lg font-semibold">Точки</h2>
            <button type="button" onClick={() => setTab("reel")} className="text-sm font-semibold text-primary">
              В ленту
            </button>
          </div>
          {batch.clips.map((clip) => (
            <ClipRow key={clip.id} clip={clip} onOpen={() => openClip(clip.id)} />
          ))}
        </section>
      ) : null}
    </main>
  );
}

function Reel() {
  const clips = useClipper((state) => state.clips);
  const openClip = useClipper((state) => state.openClip);
  const [filter, setFilter] = useState<Platform | "all">("all");
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const shown = clips.filter((clip) => {
    if (filter !== "all" && clip.platform !== filter) return false;
    if (!needle) return true;
    return (
      clip.title.toLowerCase().includes(needle) ||
      clip.channel.toLowerCase().includes(needle) ||
      clip.hook.toLowerCase().includes(needle)
    );
  });

  return (
    <main className="flex flex-col gap-4 px-5 pt-6 pb-28">
      <header>
        <p className="text-xs font-semibold tracking-widest text-muted uppercase">Архив</p>
        <h1 className="mt-2 text-3xl font-bold">Лента</h1>
      </header>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Название, канал, хук"
        className="h-12 w-full rounded-card border border-border bg-surface px-4 text-base text-fg placeholder:text-muted"
      />
      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5">
        <Chip active={filter === "all"} onClick={() => setFilter("all")}>
          Все
        </Chip>
        {PLATFORMS.map((platform) => (
          <Chip key={platform.id} active={filter === platform.id} onClick={() => setFilter(platform.id)}>
            {platform.label}
          </Chip>
        ))}
      </div>
      {shown.length === 0 ? (
        <p className="rounded-card border border-border bg-surface px-4 py-6 text-sm text-muted">
          Здесь пусто. Нарежь ссылку в студии или включи автосрез на эфире.
        </p>
      ) : (
        <ul className="flex flex-col gap-2">
          {shown.map((clip) => (
            <li key={clip.id}>
              <ClipRow clip={clip} onOpen={() => openClip(clip.id)} />
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

function ClipRow({ clip, onOpen, fresh = false }: { clip: Clip; onOpen: () => void; fresh?: boolean }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className={
        "flex w-full gap-3 rounded-card border bg-surface p-3 text-left " +
        (fresh ? "srez-in border-primary" : "border-border")
      }
    >
      <div className="w-16 shrink-0">
        <div className={"relative overflow-hidden rounded-lg border border-border bg-surface-2 " + (isVertical(clip.format) ? "h-24" : "h-16")}>
          <span className="absolute inset-0 flex items-center justify-center font-display text-xl text-border">
            {clip.channel.slice(0, 1)}
          </span>
          <span className="absolute bottom-1 left-1 rounded-md bg-primary px-1 font-display text-xs font-bold text-primary-fg">
            {clip.score}
          </span>
        </div>
      </div>
      <span className="min-w-0 flex-1">
        <span className="line-clamp-2 block font-display text-sm leading-snug">{clip.title}</span>
        <span className="mt-1 block truncate text-xs text-muted">
          {platformOf(clip.platform).label} · {formatClock(clip.startSec)}–{formatClock(clip.endSec)}
        </span>
        <span className="mt-1 block truncate text-xs text-muted">{clip.reason}</span>
        <span className={"mt-2 inline-block text-xs font-semibold " + (clip.status === "ready" ? "text-primary" : "text-muted")}>
          {clip.status === "ready" ? "В очереди" : "Черновик"}
        </span>
      </span>
    </button>
  );
}

function Editor({ clip }: { clip: Clip }) {
  const closeClip = useClipper((state) => state.closeClip);
  const updateClip = useClipper((state) => state.updateClip);
  const removeClip = useClipper((state) => state.removeClip);
  const [armed, setArmed] = useState(false);
  const [note, setNote] = useState("");
  const [beat, setBeat] = useState<number | null>(null);
  const words = wordsOf(clip);

  useEffect(() => {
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

  return (
    <div className="fixed inset-0 z-30 overflow-y-auto bg-bg">
      <div className="mx-auto flex w-full max-w-lg flex-col gap-5 px-5 py-5 pb-10">
        <button type="button" onClick={closeClip} className="flex h-11 items-center gap-1 self-start text-sm font-semibold">
          <ChevronLeft className="size-5" />
          Назад
        </button>
        <div className="w-full">
          <Frame clip={clip} beat={beat} />
        </div>
        <label className="flex flex-col gap-2">
          <span className="text-xs font-semibold tracking-widest text-muted uppercase">Название</span>
          <input
            value={clip.title}
            onChange={(event) => updateClip(clip.id, { title: event.target.value })}
            className="w-full bg-transparent font-display text-2xl leading-tight text-fg"
          />
        </label>
        <p className="text-sm text-muted">
          {clip.channel} · {platformOf(clip.platform).label} · {formatOf(clip.format).label}
        </p>
        <p className="font-display text-sm tabular-nums">
          {formatClock(clip.startSec)} — {formatClock(clip.endSec)}
          <span className="text-muted"> · {formatClock(durationOf(clip))}</span>
        </p>
        <div>
          <p className="mb-2 text-sm font-semibold">Пик эфира</p>
          <div className="flex h-12 items-end gap-0.5" aria-hidden="true">
            {clip.energy.map((value, index) => (
              <span key={`${clip.id}-${index}`} className={"flex-1 rounded-sm bg-primary " + barHeight(value)} />
            ))}
          </div>
        </div>
        <div>
          <p className="mb-2 text-sm font-semibold">Речь, ровно</p>
          <div className="flex h-8 items-end gap-0.5" aria-hidden="true">
            {words.map((word, index) => (
              <span
                key={`${word}-${index}`}
                className={"flex-1 rounded-sm " + (beat === index ? "h-6 bg-primary" : "h-4 bg-border")}
              />
            ))}
          </div>
          <p className="mt-2 text-xs text-muted">Слово за словом, один шаг. Не крик и не шёпот.</p>
        </div>
        <button
          type="button"
          onClick={() => setBeat((current) => (current === null ? 0 : null))}
          className="h-12 rounded-card border border-border text-base font-semibold"
        >
          {beat === null ? "Проиграть фразу" : "Стоп"}
        </button>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            className="h-11 rounded-card border border-border text-sm font-semibold"
            onClick={() => updateClip(clip.id, nudgeCut(clip, "in", -2))}
          >
            Вход раньше
          </button>
          <button
            type="button"
            className="h-11 rounded-card border border-border text-sm font-semibold"
            onClick={() => updateClip(clip.id, nudgeCut(clip, "in", 2))}
          >
            Вход позже
          </button>
          <button
            type="button"
            className="h-11 rounded-card border border-border text-sm font-semibold"
            onClick={() => updateClip(clip.id, nudgeCut(clip, "out", -2))}
          >
            Выход раньше
          </button>
          <button
            type="button"
            className="h-11 rounded-card border border-border text-sm font-semibold"
            onClick={() => updateClip(clip.id, nudgeCut(clip, "out", 2))}
          >
            Выход позже
          </button>
        </div>
        <label className="flex flex-col gap-2">
          <span className="text-xs font-semibold tracking-widest text-muted uppercase">Хук</span>
          <textarea
            value={clip.hook}
            rows={2}
            onChange={(event) => updateClip(clip.id, { hook: event.target.value })}
            className="w-full resize-none rounded-card border border-border bg-surface px-3 py-3 text-base text-fg"
          />
        </label>
        <div>
          <p className="mb-2 text-sm font-semibold">Реакция на слове</p>
          <div className="flex flex-wrap gap-2">
            {(
              [
                ["grin", "Улыбка"],
                ["brow", "Бровь"],
                ["quiet", "Тсс"],
                ["nod", "Ну да"],
                ["wow", "Жесть"],
              ] as const
            ).map(([id, label]) => (
              <Chip
                key={id}
                active={stickerOf(clip) === id}
                onClick={() => updateClip(clip.id, { sticker: id as Sticker })}
              >
                {label}
              </Chip>
            ))}
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {words.map((word, index) => (
              <Chip key={`${word}-${index}`} active={cueWord(clip) === index} onClick={() => updateClip(clip.id, { stickerWord: index })}>
                {word}
              </Chip>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-2 text-sm font-semibold">Титр</p>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                ["plaque", "Плашка"],
                ["cinema", "Кино"],
                ["line", "Строка"],
              ] as const
            ).map(([id, label]) => (
              <Chip
                key={id}
                active={clip.captionStyle === id}
                onClick={() => updateClip(clip.id, { captionStyle: id as CaptionStyle })}
                fill
              >
                {label}
              </Chip>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-2 text-sm font-semibold">Куда нести</p>
          <div className="flex flex-wrap gap-2">
            {PLATFORMS.map((item) => {
              const on = clip.targets.includes(item.id);
              return (
                <Chip
                  key={item.id}
                  active={on}
                  onClick={() => {
                    const targets = on ? clip.targets.filter((id) => id !== item.id) : [...clip.targets, item.id];
                    updateClip(clip.id, { targets });
                  }}
                >
                  {item.label}
                </Chip>
              );
            })}
          </div>
        </div>
        <p className="text-sm text-muted">{clip.reason}</p>
        {note ? <p className="text-sm font-semibold text-primary">{note}</p> : null}
        <button
          type="button"
          onClick={() => {
            updateClip(clip.id, { status: clip.status === "ready" ? "draft" : "ready" });
            setNote(clip.status === "ready" ? "Снят с очереди" : "В очереди на выгрузку");
          }}
          className="h-12 rounded-card bg-primary text-base font-semibold text-primary-fg"
        >
          {clip.status === "ready" ? "Убрать из очереди" : "В очередь"}
        </button>
        <button
          type="button"
          onClick={() => {
            downloadPackage(clip);
            setNote("Пакет скачан: хук, таймкод, титры");
          }}
          className="flex h-12 items-center justify-center gap-2 rounded-card border border-border text-base font-semibold"
        >
          <Download className="size-4" />
          Скачать пакет
        </button>
        <button type="button" onClick={() => void copyHook()} className="h-11 text-sm font-semibold text-muted">
          Скопировать хук
        </button>
        {armed ? (
          <div className="grid grid-cols-2 gap-2">
            <button type="button" onClick={() => setArmed(false)} className="h-11 rounded-card border border-border text-sm font-semibold">
              Оставить
            </button>
            <button
              type="button"
              onClick={() => removeClip(clip.id)}
              className="h-11 rounded-card bg-live text-sm font-semibold text-primary-fg"
            >
              Убрать
            </button>
          </div>
        ) : (
          <button type="button" onClick={() => setArmed(true)} className="h-11 text-sm font-semibold text-muted">
            Удалить клип
          </button>
        )}
      </div>
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
  fill = false,
}: {
  active?: boolean;
  onClick: () => void;
  children: string;
  fill?: boolean;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={
        "h-11 shrink-0 rounded-pill border px-4 text-sm font-semibold " +
        (fill ? "w-full " : "") +
        (active ? "border-primary bg-primary text-primary-fg" : "border-border bg-surface text-fg")
      }
    >
      {children}
    </button>
  );
}

function Nav() {
  const tab = useClipper((state) => state.tab);
  const setTab = useClipper((state) => state.setTab);
  const ready = useClipper((state) => state.clips.filter((clip) => clip.status === "ready").length);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-20">
      <nav className="nav-safe pointer-events-auto mx-auto grid w-full max-w-lg grid-cols-4 border-t border-border bg-surface">
        {NAV.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={"relative flex h-16 flex-col items-center justify-center gap-1 text-xs font-semibold " + (active ? "text-primary" : "text-muted")}
            >
              {active ? <span className="absolute inset-x-6 top-0 h-0.5 bg-primary" /> : null}
              <Icon className="size-5" strokeWidth={active ? 2.4 : 1.8} />
              <span className="flex items-center gap-1">
                {item.label}
                {item.id === "reel" && ready > 0 ? <span className="tabular-nums">{ready}</span> : null}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
