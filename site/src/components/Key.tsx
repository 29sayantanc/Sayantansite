"use client";

import { useEffect, useRef, useState } from "react";
import { captions } from "@/content";
import { useVoice, voice } from "@/voice";

// Behaves like F8 in Athena: hold to hear, or tap to keep it going.
const HOLD = 350;

export default function Key() {
  const { playing, time } = useVoice();
  const [down, setDown] = useState(false);
  const since = useRef(0);
  const wasPlaying = useRef(false);

  const press = () => {
    if (since.current) return;
    since.current = performance.now();
    wasPlaying.current = voice.playing;
    setDown(true);
    if (!voice.playing) voice.play();
  };
  const release = () => {
    if (!since.current) return;
    const held = performance.now() - since.current > HOLD;
    since.current = 0;
    setDown(false);
    if (held || wasPlaying.current) voice.pause();
  };

  useEffect(() => {
    const isKey = (e: KeyboardEvent) => e.key === "F8" && !e.ctrlKey && !e.altKey && !e.metaKey;
    const kd = (e: KeyboardEvent) => {
      if (!isKey(e)) return;
      e.preventDefault();
      if (!e.repeat) press();
    };
    const ku = (e: KeyboardEvent) => isKey(e) && release();
    window.addEventListener("keydown", kd);
    window.addEventListener("keyup", ku);
    window.addEventListener("blur", release);
    const warm = setTimeout(() => voice.warm(), 2500);
    return () => {
      window.removeEventListener("keydown", kd);
      window.removeEventListener("keyup", ku);
      window.removeEventListener("blur", release);
      clearTimeout(warm);
    };
  }, []);

  const line = captions.findLast((c) => time >= c.from - 0.12 && time < c.to + 0.5);
  const started = playing || time > 0;

  return (
    <div className="talk">
      <button
        type="button"
        className="key"
        data-down={down || playing || undefined}
        aria-label={playing ? "Stop the spoken introduction" : "Play an 18 second spoken introduction"}
        aria-pressed={playing}
        onPointerDown={(e) => {
          if (e.button) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          press();
        }}
        onPointerUp={release}
        onPointerCancel={release}
        onContextMenu={(e) => e.preventDefault()}
        onKeyDown={(e) => {
          if ((e.key === " " || e.key === "Enter") && !e.repeat) {
            e.preventDefault();
            press();
          }
        }}
        onKeyUp={(e) => (e.key === " " || e.key === "Enter") && release()}
      >
        <span>F8</span>
      </button>
      <p className="talk-line" aria-live="off">
        {started && line ? (
          <Spoken text={line.text} at={(time - line.from) / (line.to - line.from)} />
        ) : started ? null : (
          <>
            <b>Hold to hear me.</b> It&rsquo;s my voice, cloned with an AI model on my own computer.
          </>
        )}
      </p>
    </div>
  );
}

function Spoken({ text, at }: { text: string; at: number }) {
  const cut = Math.round(Math.min(1, Math.max(0, at * 1.08)) * text.length);
  const end = cut >= text.length ? cut : text.indexOf(" ", cut) < 0 ? text.length : text.indexOf(" ", cut);
  return (
    <>
      <b>{text.slice(0, end)}</b>
      <span className="unsaid">{text.slice(end)}</span>
    </>
  );
}
