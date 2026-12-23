import Builds from "@/components/Builds";
import Dusk from "@/components/Dusk";
import JsonLd from "@/components/JsonLd";
import Key from "@/components/Key";
import LinePortrait from "@/components/LinePortrait";
import Nav from "@/components/Nav";
import Work from "@/components/Work";
import { description, person } from "@/content";
import { homeLd } from "@/seo";

export default function Home() {
  return (
    <>
      <JsonLd data={homeLd(description)} />
      <Nav />
      <main>
        <section id="top" className="hero">
          <LinePortrait eager alt="Sayantan Chatterjee, smiling, in a blue blazer and white shirt" />
          <div className="hero-text">
            <h1>
              Sayantan <span>Chatterjee</span>
            </h1>
            <p className="hero-lead">
              By day, I work in customer success and AI at CleverTap. In the evening, I build AI apps of my own.
            </p>
            <Key />
          </div>
        </section>
        <Work />
        <Dusk />
        <Builds />
        <section id="contact" className="contact">
          <LinePortrait night alt="" />
          <div className="contact-text">
            <h2>Say hello.</h2>
            <p>About AI in customer success, one of the apps, or something you want built.</p>
            <a className="mail" href={`mailto:${person.email}`}>
              {person.email}
            </a>
            <ul>
              <li><a href={person.linkedin} target="_blank" rel="me noopener">LinkedIn</a></li>
              <li><a href={person.github} target="_blank" rel="me noopener">GitHub</a></li>
              <li><a href={person.resume}>Resume (PDF)</a></li>
            </ul>
          </div>
        </section>
      </main>
      <footer>
        <p>&copy; {new Date().getFullYear()} Sayantan Chatterjee, Pune</p>
        <p>
          Set in <a href="https://ektype.in" target="_blank" rel="noopener">Ek Type&rsquo;s</a> Anek. The portrait is
          drawn live, one line at a time.
        </p>
      </footer>
    </>
  );
}
