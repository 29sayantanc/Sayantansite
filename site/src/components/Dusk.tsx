"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { WORDS } from "@/word";

// The yellow day is itself the sun: evening rises beneath it, it contracts to a
// disc, then sets behind the headstroke of the name. Bengali and Hindi both hang their letters from
// that stroke, so the name can change script beneath it.

const mix = (a: number[], b: number[], t: number) =>
  `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(" ")})`;
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const inOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

const YELLOW = [255, 196, 20];
const ORANGE = [255, 122, 40];
const RED = [222, 47, 56];
const DUSK = [86, 22, 52];
const NIGHT = [27, 10, 23];

export default function Dusk() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const sky = useRef<HTMLDivElement>(null);
  const sun = useRef<HTMLDivElement>(null);
  const [script, setScript] = useState(0);

  useEffect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    const run = () => {
      raf = 0;
      if (!root.current) return; // a last frame can land while leaving for another page
      const r = root.current.getBoundingClientRect();
      const W = stage.current!.clientWidth;
      const H = stage.current!.clientHeight;
      // Screens scrolled since the stage filled the window; negative while it rises.
      const go = -r.top / H;
      const horizon = H * 0.48;
      const small = Math.min(horizon * 0.4, W * 0.26);
      const high = horizon - small * 1.22;

      // First the evening comes up from below. The sun is a huge circle whose edge
      // stays just under the last line of Work, so that text keeps its yellow.
      const note = 0.56 - clamp(go / 0.5) * 0.5;
      const rise = 1 - smooth(clamp((go + 0.35) / 0.4));
      const edge = H * (note + 0.03 + rise * 0.55);
      const cy = edge / 2 - H * 0.28;
      const wide = Math.hypot(W * 0.52, edge - cy);

      // Then it contracts to a disc, and sets.
      const t = calm.matches ? 1 : clamp((go - 0.5) / 0.55);
      const a = 0.2 * t + 0.8 * inOut(t);
      const b = calm.matches ? 0.5 : clamp((go - 1) / 0.95);
      const R = wide ** (1 - a) * small ** a;
      const y = cy + (high - cy) * a + b * (horizon + small + 4 - high);
      const s = sun.current!.style;
      s.clipPath = `circle(${R.toFixed(1)}px at ${W / 2}px ${y.toFixed(1)}px)`;
      s.backgroundColor = b < 0.4 ? mix(YELLOW, ORANGE, b / 0.4) : mix(ORANGE, RED, (b - 0.4) / 0.6);
      sky.current!.style.height = b > 0 ? `${horizon}px` : "100%";
      stage.current!.style.backgroundColor = mix(DUSK, NIGHT, calm.matches ? 0.5 : clamp((go - 1.1) / 0.9));

      const inView = r.top <= 0;
      const corner = Math.hypot(W / 2 - 40, y - 30);
      const evening = calm.matches ? r.top < 40 : inView && corner > R;
      document.documentElement.dataset.sky = evening ? "evening" : "day";
      // Menu items stay dark for as long as the sun is behind them.
      for (const el of document.querySelectorAll(".nav a")) {
        const n = el.getBoundingClientRect();
        const d = Math.hypot(W / 2 - (n.left + n.right) / 2, y - (n.top + n.bottom) / 2);
        el.toggleAttribute("data-sun", evening && r.bottom > H && d < R);
      }
    };
    const on = () => (raf ||= requestAnimationFrame(run));
    run();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", on);
      removeEventListener("resize", on);
    };
  }, []);

  // The name changes script on its own clock, whatever the scroll is doing.
  useEffect(() => {
    const t = setInterval(() => setScript((i) => (i + 1) % WORDS.scripts.length), 1700);
    return () => clearInterval(t);
  }, []);

  return (
    <section ref={root} id="dusk" className="dusk" aria-label="What the name means">
      <div ref={stage} className="dusk-stage">
        <div className="horizon">
          <svg viewBox={WORDS.viewBox} role="img" aria-label="Sayantan, written in Bengali, Hindi and English">
            <clipPath id="below"><path d="M-400-1062h6700v1500h-6700z" /></clipPath>
            <g clipPath="url(#below)">
              {WORDS.scripts.map((w, i) => (
                <g key={w.lang} className="script" data-on={i === script || undefined}>
                  {w.parts.map((d, j) => (
                    <path key={j} d={d} style={{ "--j": j } as CSSProperties} />
                  ))}
                </g>
              ))}
            </g>
          </svg>
          <div className="horizon-foot">
            <p>
              <b>Sayantan</b> comes from the Sanskrit <i>sāyantana</i>: of the evening.
            </p>
            <a href="#builds" className="onward">
              Keep scrolling. <span>The day isn&rsquo;t over.</span>
            </a>
          </div>
        </div>
        <div ref={sky} className="dusk-sky">
          <div ref={sun} className="dusk-sun" />
        </div>
      </div>
    </section>
  );
}
