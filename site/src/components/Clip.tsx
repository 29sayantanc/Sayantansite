"use client";

import { useEffect, useRef, useState } from "react";

// A muted demo loop that plays only while on screen, with a pause control.
export default function Clip({ src, poster, label, w, h }: { src: string; poster: string; label: string; w: number; h: number }) {
  const v = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const held = useRef(false);

  useEffect(() => {
    const el = v.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) held.current = true;
    const sync = () => setPaused(el.paused);
    el.addEventListener("play", sync);
    el.addEventListener("pause", sync);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !held.current) el.play().catch(() => {});
        else el.pause();
        sync();
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      el.removeEventListener("play", sync);
      el.removeEventListener("pause", sync);
    };
  }, []);

  return (
    <div className="clip">
      <video ref={v} src={src} poster={poster} width={w} height={h} muted loop playsInline preload="none" aria-label={label} />
      <button
        type="button"
        aria-label={paused ? "Play demo" : "Pause demo"}
        onClick={() => {
          const el = v.current!;
          held.current = !el.paused;
          if (el.paused) el.play().catch(() => {});
          else el.pause();
        }}
      >
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
          <path d={paused ? "M4 2.5v11l9-5.5z" : "M4 3h3v10H4zM9 3h3v10H9z"} fill="currentColor" />
        </svg>
      </button>
    </div>
  );
}
