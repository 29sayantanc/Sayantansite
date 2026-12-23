import { jobs, type Job } from "@/content";

const months = (s: string) => {
  const [y, m] = s.split("-").map(Number);
  return y * 12 + m - 1;
};
const FROM = months("2016-10");
const TO = months("2026-12") + 1;
const pct = (m: number) => ((m - FROM) / (TO - FROM)) * 100;
const MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
const nice = (s?: string) => (s ? `${MONTHS[Number(s.slice(5)) - 1]} ${s.slice(0, 4)}` : "now");

const now = jobs[0].roles[0];
const years = Array.from({ length: 10 }, (_, i) => 2017 + i);

function Row({ job }: { job: Job }) {
  const first = job.roles[job.roles.length - 1];
  const start = pct(months(first.start));
  const end = job.roles[0].end ? pct(months(job.roles[0].end) + 1) : 100;
  const before = start > 48;
  return (
    <details className="job">
      <summary>
        <span className="job-name">{job.company}</span>
        <span className="job-track">
          {[...job.roles].reverse().map((r) => {
            const s = pct(months(r.start));
            const e = r.end ? pct(months(r.end) + (job.roles.length > 1 ? 0 : 1)) : 100;
            return <i key={r.start} data-now={!r.end || undefined} style={{ left: `${s}%`, width: `${e - s}%` }} />;
          })}
          <span className="job-what" style={before ? { right: `${100 - start}%` } : { left: `${end}%` }}>
            <span>{job.short}</span>
            <small>
              {nice(first.start)} to {nice(job.roles[0].end)}
            </small>
          </span>
        </span>
        <span className="job-plus" aria-hidden="true" />
      </summary>
      <div className="job-more">
        {job.roles.map((r) => (
          <div key={r.title} className="job-role">
            <h4>
              {r.title}
              <small>
                {nice(r.start)} to {nice(r.end)}, {job.place}
              </small>
            </h4>
            <ul>
              {r.points.map(([lead, text]) => (
                <li key={lead}>
                  <b>{lead}.</b> {text}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </details>
  );
}

export default function Work() {
  const [lead, ...rest] = now.points;
  return (
    <section id="work" className="work">
      <div className="in">
        <h2>By day, I solve retention.</h2>

        <dl className="facts">
          <div>
            <dt>enterprise portfolio</dt>
            <dd>$2M</dd>
          </div>
          <div>
            <dt>churn</dt>
            <dd>Zero</dd>
          </div>
          <div>
            <dt>enterprise customers, on success and AI</dt>
            <dd>India + APAC</dd>
          </div>
        </dl>

        <div className="now">
          <div className="now-lead">
            <h3>{now.title}</h3>
            <p className="now-where">CleverTap, since July 2026</p>
            <p className="now-first">{lead[1]}</p>
          </div>
          <ul className="now-rest">
            {rest.map(([k, v]) => (
              <li key={k}>
                <b>{k}</b>
                {v}
              </li>
            ))}
          </ul>
        </div>

        <h3 className="decade-top">Ten years, drawn to scale</h3>
        <div className="decade">
          <div className="axis" aria-hidden="true">
            {years.map((y) => (
              <span key={y} style={{ left: `${pct(y * 12)}%` }}>
                {y}
              </span>
            ))}
          </div>
          {jobs.map((j) => (
            <Row key={j.company} job={j} />
          ))}
        </div>
        <p className="study">Before that, a B.Tech in Information Technology from WBUT, Kolkata, 2012 to 2016.</p>
      </div>
    </section>
  );
}
