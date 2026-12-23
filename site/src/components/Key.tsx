"use client";

import { useEffect, useRef, useState } from "react";
import { captions } from "@/content";
import { useVoice, voice } from "@/voice";

// Behaves like F8 in Athena: hold to hear, or tap to keep it going. On a touch
// screen it is tap to play, tap to stop, because sound can only start on release.
const HOLD = 350;

export default function Key() {
  const { playing, loading, time } = useVoice();
  const [down, setDown] = useState(false);
  const since = useRef(0);
  const wasPlaying = useRef(false);
  const handled = useRef(-Infinity);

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
    handled.current = performance.now();
    setDown(false);
    if (held || wasPlaying.current) voice.pause();
  };
  const toggle = () => {
    handled.current = performance.now();
    setDown(false);
    if (voice.playing) voice.pause();
    else voice.play();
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
    if (document.readyState === "complete") voice.warm();
    else window.addEventListener("load", voice.warm, { once: true });
    return () => {
      window.removeEventListener("keydown", kd);
      window.removeEventListener("keyup", ku);
      window.removeEventListener("blur", release);
      window.removeEventListener("load", voice.warm);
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
          if (e.pointerType === "mouse") press();
          else setDown(true);
        }}
        onPointerUp={(e) => (e.pointerType === "mouse" ? release() : toggle())}
        onPointerCancel={(e) => (e.pointerType === "mouse" ? release() : setDown(false))}
        onTouchEnd={voice.unlock}
        onClick={() => {
          // Screen readers send a click with no press before it.
          if (performance.now() - handled.current > 700) toggle();
          else voice.unlock();
        }}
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
        {loading ? (
          "One moment…"
        ) : started && line ? (
          <Spoken text={line.text} at={(time - line.from) / (line.to - line.from)} />
        ) : started ? null : (
          <>
            <b>
              <span className="by-mouse">Hold</span>
              <span className="by-touch">Tap</span> to hear me.
            </b>{" "}
            It&rsquo;s my voice, cloned with an AI model on my own computer.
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
