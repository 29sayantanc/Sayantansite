import Link from "next/link";
import type { ReactNode } from "react";

// The frame for an app's own page. It keeps the evening colours of the home page.
export default function AppPage({ name, lead, intro, links, clip, other, children }: {
  name: string;
  lead: string;
  intro: string;
  links: ReactNode;
  clip: ReactNode;
  other: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="solo">
      <header className="solo-nav">
        <Link href="/">Sayantan Chatterjee</Link>
        <nav aria-label="Main">
          <Link href="/#work">Work</Link>
          <Link href="/#builds">Builds</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
      </header>
      <main className="in">
        <div className="solo-top">
          <h1>{name}</h1>
          <div className="app-text">
            <p className="app-lead">{lead}</p>
            <p>{intro}</p>
            <p className="app-links">{links}</p>
          </div>
        </div>
        {clip}
        {children}
        <p className="solo-end">{other}</p>
      </main>
      <footer>
        <p>&copy; {new Date().getFullYear()} Sayantan Chatterjee, Pune</p>
      </footer>
    </div>
  );
}

export function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="part">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export function Points({ items }: { items: [lead: string, text: string][] }) {
  return (
    <ul className="points">
      {items.map(([lead, text]) => (
        <li key={lead}>
          <b>{lead}</b>
          {text}
        </li>
      ))}
    </ul>
  );
}
