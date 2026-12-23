"use client";

import { useEffect, useRef, useState } from "react";
import { phrases } from "@/content";

export default function Parrot() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!auto || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let seen = false;
    const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting));
    io.observe(root.current!);
    const t = setInterval(() => seen && setI((n) => (n + 1) % phrases.length), 2600);
    return () => {
      io.disconnect();
      clearInterval(t);
    };
  }, [auto]);

  const p = phrases[i];
  return (
    <div ref={root} className="says">
      <p className="says-in">
        <kbd>F8</kbd> <q>Thank you, kal milte hain.</q>
      </p>
      <p className="says-out" lang={p.code} data-font={p.font}>
        <span key={p.lang}>{p.text}</span>
      </p>
      <div className="says-langs" role="group" aria-label="Output language">
        {phrases.map((q, n) => (
          <button
            key={q.lang}
            type="button"
            lang={q.code}
            data-font={q.font}
            aria-pressed={n === i}
            aria-label={q.lang}
            title={q.lang}
            onClick={() => {
              setAuto(false);
              setI(n);
            }}
          >
            {q.label}
          </button>
        ))}
      </div>
    </div>
  );
}
