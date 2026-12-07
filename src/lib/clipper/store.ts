import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  CHANNELS,
  SEED_CLIPS,
  type Clip,
  type Job,
  type Tab,
  makeLiveClip,
  nextHeat,
} from "@/lib/clipper/model";

interface ClipState {
  clips: Clip[];
  jobs: Job[];
  watchingId: string | null;
  liveFormat: "shorts" | "film";
  heat: number;
  heatHistory: number[];
  tick: number;
  lastSpikeAt: number;
  lastSpikeId: string | null;
  tab: Tab;
  openId: string | null;
  setTab: (tab: Tab) => void;
  openClip: (id: string) => void;
  closeClip: () => void;
  startWatch: (id: string) => void;
  stopWatch: () => void;
  setLiveFormat: (format: "shorts" | "film") => void;
  pulse: () => void;
  addBatch: (job: Job, clips: Clip[]) => void;
  updateClip: (id: string, patch: Partial<Clip>) => void;
  removeClip: (id: string) => void;
}

const HISTORY = Array.from({ length: 28 }, (_, index) => 26 + (index % 6) * 6);

export const useClipper = create<ClipState>()(
  persist(
    (set, get) => ({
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
      setTab: (tab) => set({ tab, openId: null }),
      openClip: (id) => set({ openId: id }),
      closeClip: () => set({ openId: null }),
      startWatch: (id) =>
        set({
          watchingId: id,
          heat: 38,
          heatHistory: HISTORY,
          tick: 0,
          lastSpikeAt: Date.now(),
          lastSpikeId: null,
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
        const hot = tick > 5 && heat >= 84 && Date.now() - state.lastSpikeAt > 11000;
        if (!hot) {
          set({ tick, heat, heatHistory });
          return;
        }
        const clip = makeLiveClip(channel, state.liveFormat, tick, Date.now());
        set({
          tick,
          heat,
          heatHistory,
          lastSpikeAt: Date.now(),
          lastSpikeId: clip.id,
          clips: [clip, ...state.clips].slice(0, 60),
        });
      },
      addBatch: (job, clips) =>
        set((state) => {
          if (state.jobs.some((item) => item.id === job.id)) return state;
          return {
            jobs: [job, ...state.jobs].slice(0, 12),
            clips: [...clips, ...state.clips].slice(0, 60),
          };
        }),
      updateClip: (id, patch) =>
        set((state) => ({
          clips: state.clips.map((clip) => (clip.id === id ? { ...clip, ...patch } : clip)),
        })),
      removeClip: (id) =>
        set((state) => ({
          clips: state.clips.filter((clip) => clip.id !== id),
          openId: state.openId === id ? null : state.openId,
        })),
    }),
    {
      name: "srez-clipper",
      skipHydration: true,
      partialize: (state) => ({
        clips: state.clips,
        jobs: state.jobs,
        watchingId: state.watchingId,
        liveFormat: state.liveFormat,
      }),
    },
  ),
);

export function channelById(id: string | null) {
  if (!id) return null;
  return CHANNELS.find((item) => item.id === id) ?? null;
}
