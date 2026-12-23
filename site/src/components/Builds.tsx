import Link from "next/link";
import { bench } from "@/content";
import Clip from "./Clip";
import Parrot from "./Parrot";

export default function Builds() {
  return (
    <section id="builds" className="builds">
      <div className="in">
        <div className="builds-top">
          <h2>In the evening, I build.</h2>
          <p>
            I like to explore technologies that matter, especially new AI tools. I build with them, experiment, and
            learn something every time.
          </p>
        </div>

        <article className="app athena">
          <h3>Athena</h3>
          <div className="app-text">
            <p className="app-lead">A voice-first AI companion that lives on your cursor.</p>
            <p>
              Ask about anything on your screen. She sees what you see, answers out loud, shows you where to click,
              and can take the mouse and do it for you. Move your hand and control is yours again.
            </p>
            <p className="app-links">
              <Link href="/athena">How Athena works</Link>
              <a href="https://github.com/29sayantanc/Athena" target="_blank" rel="noopener">Athena on GitHub</a>
              <span>Windows. Speech runs on your own PC.</span>
            </p>
          </div>
          <Clip
            src="/media/athena.mp4"
            poster="/media/athena.jpg"
            w={1280}
            h={720}
            label="Athena is asked how to fix the colours in a photo. She explains the steps, highlights the menus, then opens Curves and fixes the colour cast herself."
          />
        </article>

        <article className="app parrot">
          <h3>Parrot</h3>
          <div className="app-text">
            <p className="app-lead">Type by speaking, the way India actually speaks.</p>
            <p>
              Hold a key and mix Hindi, English or anything else mid-sentence. Parrot types it, cleaned up, into
              whatever app you have open, in the script you choose.
            </p>
            <p className="app-links">
              <a href="https://parrotapp.in" target="_blank" rel="noopener">parrotapp.in</a>
              <span>Windows and macOS. 11+ Indian languages.</span>
            </p>
          </div>
          <Parrot />
        </article>

        <article className="app echo">
          <h3>Echo</h3>
          <div className="app-text">
            <p className="app-lead">An AI journal that never leaves your machine.</p>
            <p>
              Talk or type, and Echo transcribes, remembers and finds the patterns. Then you can ask it about your
              own life. No cloud and no subscription. It works with the internet off.
            </p>
            <p className="app-links">
              <Link href="/echo">How Echo works</Link>
              <a href="https://github.com/29sayantanc/Echo" target="_blank" rel="noopener">Echo on GitHub</a>
              <span>Open source, MIT licence.</span>
            </p>
          </div>
          <Clip
            src="/media/echo.mp4"
            poster="/media/echo.jpg"
            w={1200}
            h={610}
            label="A walk through Echo: journal entries, word cloud, mood patterns, memory review and voice chat."
          />
        </article>

        <div className="bench">
          <h3>Also on the workbench</h3>
          <ul>
            {bench.map(([n, d]) => (
              <li key={n}>
                <b>{n}</b>
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
