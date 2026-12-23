"use client";

import { useEffect, useRef } from "react";

// The page is one day long. The clock reads the time at the current scroll
// position, and the small sun rides its arc.
// [section, screens before it takes over, from hour, to hour]
const stops: [id: string, wait: number, from: number, to: number][] = [
  ["top", 0, 9, 9.75],
  ["work", 0, 9.75, 17.75],
  ["dusk", 0.7, 17.75, 19.25],
  ["builds", 0, 19.25, 23.5],
  ["contact", 0, 23.5, 23.98],
];

export default function Nav() {
  const time = useRef<HTMLSpanElement>(null);
  const sun = useRef<SVGGElement>(null);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    let raf = 0;
    const run = () => {
      raf = 0;
      const mid = innerHeight * 0.5;
      let hour = 9;
      for (const [id, wait, from, to] of stops) {
        const r = document.getElementById(id)?.getBoundingClientRect();
        const start = id === "top" ? mid : wait * innerHeight;
        if (!r || r.top + start > mid) break;
        const k = Math.min(1, Math.max(0, (mid - r.top - start) / Math.max(1, r.height - start)));
        hour = from + (to - from) * k;
      }
      if (scrollY < 4) hour = 9;
      // Text scrolls beneath the bar in these sections, so give it a ground there.
      const under = innerWidth > 860 ? ["work", "builds"] : ["top", "work", "builds", "contact"];
      const solid = scrollY > 8 && under.find((id) => {
        const r = document.getElementById(id)?.getBoundingClientRect();
        return r && r.top < 20 && r.bottom > (id === "work" ? innerHeight * 0.14 + 12 : 60);
      });
      if (solid) bar.current?.setAttribute("data-solid", solid);
      else bar.current?.removeAttribute("data-solid");
      const m = Math.floor(hour * 60);
      if (time.current) time.current.textContent = `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
      const a = Math.PI * (1 - (hour - 7.5) / 11.5);
      sun.current?.setAttribute("transform", `translate(${22 + Math.cos(a) * 15} ${17 - Math.sin(a) * 12})`);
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

  return (
    <header ref={bar} className="nav">
      <a href="#top" className="clock" aria-label="Sayantan Chatterjee, back to top">
        <svg viewBox="0 0 44 22" width="44" height="22" aria-hidden="true">
          <clipPath id="sky"><path d="M0 0h44v17H0z" /></clipPath>
          <g clipPath="url(#sky)"><g ref={sun} transform="translate(9 12)"><circle r="5" fill="currentColor" /></g></g>
          <path d="M2 17.75h40" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <span ref={time} aria-hidden="true">09:00</span>
      </a>
      <nav aria-label="Main">
        <a href="#work">Work</a>
        <a href="#builds">Builds</a>
        <a href="#contact">Contact</a>
        <a href="/Sayantan_Chatterjee_CV.pdf" className="wide">Resume</a>
      </nav>
    </header>
  );
}
