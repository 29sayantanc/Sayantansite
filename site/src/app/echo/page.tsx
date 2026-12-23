import type { Metadata, Viewport } from "next";
import Link from "next/link";
import AppPage, { Part, Points } from "@/components/AppPage";
import Clip from "@/components/Clip";
import JsonLd from "@/components/JsonLd";
import { appLd, card } from "@/seo";

const title = "Echo: a private AI journal that works offline";
const description =
  "Echo is a free, open source AI journal that runs on your own computer. Talk or type, search entries by meaning, and ask it about your life. No cloud.";
const repo = "https://github.com/29sayantanc/Echo";

export const metadata: Metadata = {
  title: "Echo: private, offline AI journal",
  ...card({
    title,
    description,
    path: "/echo",
    image: { url: "/media/echo.jpg", width: 1200, height: 610, alt: "Echo, an AI journal, open on a computer" },
  }),
};

export const viewport: Viewport = { themeColor: "#1b0a17", colorScheme: "light" };

export default function Echo() {
  return (
    <>
      <JsonLd
        data={appLd({
          name: "Echo",
          path: "/echo",
          description,
          image: "/media/echo.jpg",
          os: "Windows, macOS, Linux",
          category: "LifestyleApplication",
          repo,
          extra: { license: "https://opensource.org/license/mit", isAccessibleForFree: true, offers: { "@type": "Offer", price: 0, priceCurrency: "USD" } },
        })}
      />
      <AppPage
        name="Echo"
        lead="An AI journal that never leaves your machine."
        intro="Echo turns scattered thoughts into something you can search and talk to. Type an entry, record one, or drop in old voice notes. Echo transcribes them, remembers what matters and finds the patterns. Once it’s set up, it works with the internet off."
        links={
          <>
            <a href={repo} target="_blank" rel="noopener">Echo on GitHub</a>
            <span>Open source, MIT licence.</span>
          </>
        }
        clip={
          <Clip
            src="/media/echo.mp4"
            poster="/media/echo.jpg"
            w={1200}
            h={610}
            label="A walk through Echo: journal entries, word cloud, mood patterns, memory review and voice chat."
          />
        }
        other={
          <>
            Next: <Link href="/athena">Athena, a voice AI assistant for Windows</Link>
          </>
        }
      >
        <Part title="What it does">
          <Points
            items={[
              ["Listens", "Speak naturally and Whisper transcribes it on your computer. Typing and pasting work too."],
              ["Remembers", "It picks out facts, preferences and patterns from what you write."],
              ["Finds things by meaning", "Search by keyword, by context, or by what you meant rather than the words you used."],
              ["Talks it through", "Ask about your own entries in plain language, by text or voice."],
            ]}
          />
        </Part>
        <Part title="Things to ask it">
          <ul className="asks">
            <li>What did I discuss with Sarah about the Q3 strategy?</li>
            <li>Show me all blockers from last month.</li>
          </ul>
        </Part>
        <Part title="Three journals in one">
          <Points
            items={[
              ["Work", "Meetings, decisions, deal progress and what each client prefers."],
              ["Personal", "Goals, relationships, and how your mood and energy move over time."],
              ["Projects", "Research, ideas, what worked and what didn’t."],
            ]}
          />
        </Part>
        <Part title="What you need">
          <Points
            items={[
              ["A computer", "Windows, macOS or Linux. Installer scripts are included."],
              ["Python and Node.js", "Python 3.11 or later, and Node.js 20 or later."],
              ["Ollama", "It runs the language models locally. You download them once, on first run."],
              ["No subscription", "There is no cloud service behind it. Entries stay on your device."],
            ]}
          />
        </Part>
      </AppPage>
    </>
  );
}
