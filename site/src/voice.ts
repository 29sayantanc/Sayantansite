"use client";

import { useSyncExternalStore } from "react";

// One shared audio element for the page. The portrait reads its waveform every
// frame; the F8 key and captions subscribe to play state and position.

const SRC = "/voice/sayantan.mp3";
const N = 256;

let el: HTMLAudioElement | null = null;
let ctx: AudioContext | null = null;
let analyser: AnalyserNode | null = null;
const raw = new Uint8Array(1024);
const wave = new Uint8Array(N).fill(128);

let state = { playing: false, time: 0 };
const idle = state;
const subs = new Set<() => void>();

function set(next: Partial<typeof state>) {
  state = { ...state, ...next };
  subs.forEach((f) => f());
}

function tick() {
  if (!el || !state.playing) return;
  set({ time: el.currentTime });
  setTimeout(tick, 90);
}

function ensure() {
  if (el) return el;
  el = new Audio(SRC);
  el.preload = "auto";
  el.addEventListener("ended", () => {
    if (el) el.currentTime = 0;
    set({ playing: false, time: 0 });
  });
  return el;
}

export const voice = {
  warm() {
    ensure();
  },
  async play() {
    const a = ensure();
    if (!ctx) {
      ctx = new AudioContext();
      analyser = ctx.createAnalyser();
      analyser.fftSize = 1024;
      ctx.createMediaElementSource(a).connect(analyser);
      analyser.connect(ctx.destination);
    }
    set({ playing: true });
    try {
      await ctx.resume();
      await a.play();
      tick();
    } catch {
      set({ playing: false });
    }
  },
  pause() {
    el?.pause();
    set({ playing: false });
  },
  get playing() {
    return state.playing;
  },
  // 256 bytes centred on 128; flat when silent.
  wave() {
    if (!analyser || !state.playing) return wave.fill(128);
    analyser.getByteTimeDomainData(raw);
    for (let i = 0; i < N; i++) {
      const j = i * 4;
      wave[i] = (raw[j] + raw[j + 1] + raw[j + 2] + raw[j + 3]) >> 2;
    }
    return wave;
  },
};

export function useVoice() {
  return useSyncExternalStore(
    (f) => {
      subs.add(f);
      return () => subs.delete(f);
    },
    () => state,
    () => idle,
  );
}
