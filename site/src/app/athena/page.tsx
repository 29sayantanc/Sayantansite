import type { Metadata, Viewport } from "next";
import Link from "next/link";
import AppPage, { Part, Points } from "@/components/AppPage";
import Clip from "@/components/Clip";
import JsonLd from "@/components/JsonLd";
import { appLd, card } from "@/seo";

const title = "Athena: a voice AI assistant for Windows that sees your screen";
const description =
  "Athena is a voice-first AI assistant for Windows. She sees your screen, answers out loud, shows you where to click and can use the mouse for you.";
const repo = "https://github.com/29sayantanc/Athena";

export const metadata: Metadata = {
  title: "Athena: voice AI assistant for Windows",
  ...card({
    title,
    description,
    path: "/athena",
    image: { url: "/media/athena.jpg", width: 1280, height: 720, alt: "Athena answering a question about a photo on screen" },
  }),
};

export const viewport: Viewport = { themeColor: "#1b0a17", colorScheme: "light" };

export default function Athena() {
  return (
    <>
      <JsonLd
        data={appLd({ name: "Athena", path: "/athena", description, image: "/media/athena.jpg", os: "Windows 10, Windows 11", category: "UtilitiesApplication", repo })}
      />
      <AppPage
        name="Athena"
        lead="A voice-first AI companion that lives on your cursor."
        intro="Athena is an AI assistant for Windows. Hold a key and ask about anything on your screen. She sees what you see and answers out loud. She can also walk you through software you don’t know, or take the mouse and keyboard and do it for you."
        links={
          <>
            <a href={repo} target="_blank" rel="noopener">Athena on GitHub</a>
            <span>Windows 10 and 11.</span>
          </>
        }
        clip={
          <Clip
            src="/media/athena.mp4"
            poster="/media/athena.jpg"
            w={1280}
            h={720}
            label="Athena is asked how to fix the colours in a photo. She explains the steps, highlights the menus, then opens Curves and fixes the colour cast herself."
          />
        }
        other={
          <>
            Next: <Link href="/echo">Echo, a private AI journal that works offline</Link>
          </>
        }
      >
        <Part title="What she does">
          <Points
            items={[
              ["Answers about your screen", "Pressing the key captures the screen you’re looking at. Your question and the screenshot go to a vision model together."],
              ["Talks back", "Short answers are spoken. When there’s more to say, you hear a one-line summary and a popup by your cursor holds the rest."],
              ["Shows you where", "Highlights, arrows and labels appear over the app you’re using. She can teach one step at a time, waiting for your click before the next."],
              ["Does it for you", "She can click, type, scroll and switch windows. Move the mouse or press Esc and control is yours again."],
            ]}
          />
        </Part>
        <Part title="Things to ask her">
          <ul className="asks">
            <li>What does this error mean?</li>
            <li>Summarise this email thread.</li>
            <li>How do I adjust colours in Photoshop?</li>
            <li>Reply saying Thursday works, and send it.</li>
          </ul>
        </Part>
        <Part title="Privacy and control">
          <Points
            items={[
              ["Your voice stays on your PC", "Speech recognition and her voice both run on your own machine."],
              ["You choose the model", "Screenshots and questions go only to the model provider you pick: a cloud one such as Venice, or a local one through LM Studio or Ollama."],
              ["She asks first", "By default, anything that sends, deletes, buys or submits waits for your approval, unless you already asked for it."],
              ["Screenshots don’t pile up", "They are deleted after 7 days, and you can turn saving off."],
            ]}
          />
        </Part>
        <Part title="What you need">
          <Points
            items={[
              ["Windows", "Windows 10 (2004 or later) or Windows 11."],
              ["Python and Node.js", "Python 3.11, and Node.js 20 LTS or later."],
              ["A graphics card, ideally", "An NVIDIA card with about 5 GB of free memory is recommended for the voice. A CPU works, slowly."],
              ["A vision model", "Any OpenAI-compatible server. The setup steps are in the GitHub readme."],
            ]}
          />
        </Part>
      </AppPage>
    </>
  );
}
