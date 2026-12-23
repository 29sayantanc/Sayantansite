// Builds public/Sayantan_Chatterjee_CV.pdf from src/content.ts.
// Run: npm run resume   (needs Chrome or Edge; set CHROME to override the path)
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { jobs, person } from "../src/content.ts";

const PHONE = "+91 9679298818";
const root = resolve(import.meta.dirname, "..");
const out = join(root, "public", person.resume);
const font = readFileSync(join(root, "src/fonts/anek-latin.woff2")).toString("base64");
const headshot = readFileSync(join(root, "scripts/headshot.jpg")).toString("base64"); // on the header yellow, in front of the site’s setting sun
const months = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
const date = (s?: string) => (s ? `${months[Number(s.slice(5)) - 1]} ${s.slice(0, 4)}` : "Present");
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const full: Record<string, string> = { TCS: "Tata Consultancy Services", Branch: "Branch Metrics" };

const list = (items: [string, string][]) =>
  `<ul>${items.map(([a, b]) => `<li><b>${esc(a)}:</b> ${esc(b)}</li>`).join("")}</ul>`;

const skills: [string, string][] = [
  ["AI Adoption", "Use-case discovery, enablement, cross-team knowledge sharing"],
  ["Strategic Account Management", "EBRs, success planning, account mapping, C-level relationships"],
  ["Revenue Operations", "Net revenue retention (NRR), upselling and cross-selling, churn reduction, P&L management"],
  ["SaaS & AdTech", "Customer lifecycle management, product adoption, onboarding, Voice of Customer (VoC)"],
  ["Leadership", "Team building, mentoring, cross-functional collaboration with Product, Sales and Engineering"],
];

const builds: [string, string][] = [
  ["Athena", "Voice-first AI companion for Windows that sees the screen, answers aloud, guides the user and can operate the computer. github.com/29sayantanc/Athena"],
  ["Parrot", "Desktop dictation app that turns mixed-language speech into 11+ Indian languages, for Windows and macOS. parrotapp.in"],
  ["Echo", "Open-source AI journal and assistant that runs entirely on the user’s own machine. github.com/29sayantanc/Echo"],
];

const html = `<!doctype html><html lang="en"><meta charset="utf-8"><title>${person.name} - Resume</title><style>
@font-face{font-family:Anek;src:url(data:font/woff2;base64,${font}) format("woff2");font-weight:100 800;font-stretch:75% 125%}
@page{size:A4;margin:13mm 0 10mm}
@page:first{margin-top:0}
*{box-sizing:border-box;margin:0;padding:0}
main{padding:0 17mm}
body{font:430 9.8pt/1.37 Anek,sans-serif;color:#1a1206;-webkit-print-color-adjust:exact;font-variant-ligatures:none}
header{display:flex;justify-content:space-between;background:#ffc414;margin:0 0 7mm;padding:10mm 17mm 6mm}
h1{font-size:35pt;line-height:.95;font-weight:780;font-stretch:84%;letter-spacing:-.02em}
header p{font-size:12.5pt;font-weight:620;margin-top:1.5mm}
header address{font-style:normal;font-size:9.8pt;font-weight:500;margin-top:2.5mm;display:flex;flex-wrap:wrap;gap:0 5mm}
header img{height:43mm;margin:-7mm -7.7mm -5.85mm 0;align-self:flex-end}
a{color:inherit;text-decoration:none}
h2{font-size:15pt;font-weight:740;font-stretch:90%;letter-spacing:-.01em;line-height:1;margin:5.4mm 0 2mm;break-after:avoid}
h3{font-size:11.4pt;font-weight:700;line-height:1.25;break-after:avoid;display:flex;justify-content:space-between;align-items:baseline}
h3 span{font-weight:500;font-size:9.8pt}
.co{font-weight:560;margin-bottom:1mm;break-after:avoid}
section.job{margin-bottom:3.2mm}
section.job.short{break-inside:avoid}
ul{list-style:"\\2013\\00a0\\00a0";padding-left:4mm}li{margin-bottom:.75mm;break-inside:avoid}
b{font-weight:680}
</style><body>
<header><div><h1>${person.name}</h1><p>${person.title}, ${person.company}</p><address>
<span>${person.place}</span><span>${PHONE}</span><a href="mailto:${person.email}">${person.email}</a><a href="${person.site}">www.sayantan.site</a><a href="${person.linkedin}">linkedin.com/in/sayantan-chatterjee-05a8a5a3</a></address></div><img src="data:image/jpeg;base64,${headshot}" alt="${person.name}"></header><main>
<h2 style="margin-top:0">Summary</h2>
<p>Customer success leader with over 10 years of experience driving revenue growth, retention and customer lifetime value. Owns a $2M enterprise portfolio at CleverTap with zero churn, working across customer success and AI with enterprise teams in India and APAC. Builds and ships AI products independently.</p>
<h2>Experience</h2>
${jobs
  .flatMap((j) =>
    j.roles.map(
      (r) => `<section class="job${r.points.length < 5 ? " short" : ""}"><h3>${esc(r.title)}<span>${date(r.start)} to ${date(r.end)}</span></h3><p class="co">${full[j.company] ?? j.company}, ${j.place}</p>${list(r.points)}</section>`,
    ),
  )
  .join("")}
<h2>AI products built</h2>${list(builds)}
<h2>Core competencies</h2>${list(skills)}
<h2>Education</h2>
<h3>Bachelor of Technology, Information Technology<span>2012 to 2016</span></h3><p class="co">WBUT, Kolkata</p>
</main></body></html>`;

const chrome = [
  process.env.CHROME,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
].find((p) => p && existsSync(p));
if (!chrome) throw new Error("Chrome not found. Set CHROME to its path.");

const dir = mkdtempSync(join(tmpdir(), "resume-"));
const page = join(dir, "resume.html");
writeFileSync(page, html);
execFileSync(chrome, ["--headless=new", "--disable-gpu", `--user-data-dir=${join(dir, "profile")}`, "--no-pdf-header-footer", `--print-to-pdf=${out}`, pathToFileURL(page).href], { stdio: "ignore" });
try {
  rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
} catch {
  // Chrome can hold its profile open for a moment; the temp folder is harmless.
}
console.log("Wrote", out);
