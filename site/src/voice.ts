"use client";

import { useSyncExternalStore } from "react";

// The spoken intro. The whole clip is downloaded and decoded shortly after the
// page loads, so a press starts it from memory instead of the network. The
// portrait reads its waveform every frame; the F8 key and captions subscribe to
// play state and position.

const SRC = "/voice/sayantan.mp3";
const RATE = 48000;
const N = 256;

let file: Promise<AudioBuffer> | null = null;
let clip: AudioBuffer | null = null;
let ctx: AudioContext | null = null;
let analyser: AnalyserNode | null = null;
let source: AudioBufferSourceNode | null = null;
let offset = 0; // where in the clip playback last started
let startedAt = 0; // on the audio clock
let run = 0; // goes up on every play and pause, so late callbacks can tell they are stale
let rest: ReturnType<typeof setTimeout> | undefined;
const raw = new Uint8Array(1024);
const wave = new Uint8Array(N).fill(128);

let state = { playing: false, loading: false, time: 0 };
const idle = state;
const subs = new Set<() => void>();

function set(next: Partial<typeof state>) {
  state = { ...state, ...next };
  subs.forEach((f) => f());
}

function load() {
  file ??= fetch(SRC, { priority: "low" })
    .then((r) => {
      if (!r.ok) throw new Error(`Voice intro: ${r.status}`);
      return r.arrayBuffer();
    })
    // An offline context can decode before the visitor has touched the page.
    .then((bytes) => new OfflineAudioContext(1, 1, RATE).decodeAudioData(bytes))
    .then((b) => (clip = b))
    .catch((e) => {
      file = null; // let the next press try again
      throw e;
    });
  return file;
}

// What is coming out of the speaker now, allowing for Bluetooth delay.
function position() {
  if (!ctx || !clip || !source) return offset;
  const t = ctx.currentTime - startedAt - (ctx.outputLatency || 0);
  return Math.min(clip.duration, offset + Math.max(0, t));
}

function tick(id: number) {
  if (id !== run) return;
  set({ time: position() });
  setTimeout(tick, 90, id);
}

// Stop, remember the place, and let the audio hardware sleep if nothing follows.
function halt(at: number) {
  run++;
  source?.stop();
  source = null;
  offset = at;
  clearTimeout(rest);
  rest = setTimeout(() => ctx?.suspend(), 10000);
}

function open() {
  if (ctx) return ctx;
  // Without this, an iPhone on silent plays nothing.
  const session = (navigator as Navigator & { audioSession?: { type: string } }).audioSession;
  if (session) session.type = "playback";
  ctx = new AudioContext();
  analyser = ctx.createAnalyser();
  analyser.fftSize = 1024;
  analyser.connect(ctx.destination);
  return ctx;
}

export const voice = {
  warm() {
    load().catch(() => {});
  },
  // Call from the event that lifts the finger or presses the mouse or key.
  // Browsers refuse sound from the moment a finger goes down.
  async play() {
    const id = ++run;
    const c = open();
    clearTimeout(rest);
    const refused = new Promise<never>((_, no) => setTimeout(no, 1500, new Error("Sound was not allowed")));
    set({ playing: true, loading: !clip });
    try {
      const [buffer] = await Promise.all([load(), Promise.race([c.resume(), refused])]);
      if (id !== run) return;
      source = c.createBufferSource();
      source.buffer = buffer;
      source.connect(analyser!);
      source.onended = () => {
        if (id !== run) return;
        halt(0);
        set({ playing: false, time: 0 });
      };
      startedAt = c.currentTime;
      source.start(0, offset);
      set({ loading: false });
      tick(id);
    } catch {
      if (id === run) set({ playing: false, loading: false });
    }
  },
  pause() {
    halt(position());
    set({ playing: false, loading: false });
  },
  // Some phones only accept the click that follows the finger lifting.
  unlock() {
    if (state.playing && ctx?.state !== "running") ctx?.resume().catch(() => {});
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
