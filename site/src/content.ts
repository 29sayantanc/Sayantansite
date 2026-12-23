// Single source for the site and the resume PDF (scripts/resume.mts).

export type Role = {
  title: string;
  start: string; // YYYY-MM
  end?: string; // omitted = present
  points: [lead: string, text: string][];
};

export type Job = {
  company: string;
  place: string;
  short: string; // what the site shows beside the bar
  roles: Role[];
};

export const person = {
  name: "Sayantan Chatterjee",
  title: "Principal Customer Success Manager",
  company: "CleverTap",
  place: "Pune, India",
  email: "29.sayantan@gmail.com",
  linkedin: "https://www.linkedin.com/in/sayantan-chatterjee-05a8a5a3/",
  github: "https://github.com/29sayantanc",
  site: "https://www.sayantan.site",
  resume: "/Sayantan_Chatterjee_CV.pdf",
};

export const description =
  "Principal Customer Success Manager at CleverTap, working across customer success and AI with enterprise teams in India and APAC. In the evenings I build AI apps: Athena, Parrot and Echo.";

export const jobs: Job[] = [
  {
    company: "CleverTap",
    place: "Pune, India",
    short: "Customer success, enterprise",
    roles: [
      {
        title: "Principal Customer Success Manager",
        start: "2026-07",
        points: [
          [
            "Strategic Portfolio",
            "Own revenue, retention and growth for a $2M portfolio of enterprise accounts, delivering zero churn and significant upsells, with success plans tied to each customer’s business goals.",
          ],
          [
            "Customer Success & AI",
            "Help enterprise customers across India and APAC get real value from CleverTap’s AI products, from first use case to regular use.",
          ],
          [
            "Shared Learning",
            "Collect what works on one account, turn it into something reusable, and share it with CS, Sales, TAM and Product.",
          ],
          [
            "Executive Partnership",
            "Lead EBRs and QBRs with C-suite stakeholders, connecting platform results and AI use cases to ROI and roadmap.",
          ],
          [
            "Customer Health & Risk",
            "Spot at-risk accounts early and work with Product and Engineering to clear blockers before they become churn.",
          ],
        ],
      },
      {
        title: "Senior Manager - Customer Success",
        start: "2024-01",
        end: "2026-07",
        points: [
          [
            "Portfolio Strategy & Revenue",
            "Owned the P&L for a $1.5M portfolio of enterprise accounts, delivering 100% retention and consistent revenue growth through strategic upsells and cross-sells in the BFSI and Health sectors.",
          ],
          [
            "Success Frameworks",
            "Architected and executed tailored success plans for key clients, ensuring rapid time-to-value and maximizing product adoption in line with customer business objectives.",
          ],
          [
            "Executive Engagement",
            "Facilitated EBRs and QBRs with C-suite stakeholders, showcasing ROI, platform utilization trends and strategic roadmaps.",
          ],
          [
            "Cross-Functional Leadership",
            "Aligned Product, TAM, Sales, Support and Billing around a seamless customer experience, and worked with Marketing on case studies and targeted campaigns.",
          ],
        ],
      },
    ],
  },
  {
    company: "Adobe",
    place: "Noida, India",
    short: "Search and DSP, APAC accounts",
    roles: [
      {
        title: "Account Manager - Search and DSP",
        start: "2023-09",
        end: "2024-01",
        points: [
          [
            "Client Partnership",
            "Primary strategic advisor for 5+ key APAC accounts, spanning BFSI to EdTech.",
          ],
          [
            "Revenue Growth",
            "Managed campaign lifecycles from activation to optimization, using data trends to drive strategy and revenue through AdCloud.",
          ],
          [
            "Stakeholder Management",
            "Liaison between clients and internal delivery teams (Trading Analysts, Ad Ops), ensuring adherence to SLAs and high-performance reporting.",
          ],
        ],
      },
    ],
  },
  {
    company: "Branch",
    place: "Bangalore, India",
    short: "Ads for Amazon, Vodafone and others",
    roles: [
      {
        title: "Senior Account Manager - Ads",
        start: "2021-09",
        end: "2023-09",
        points: [
          [
            "Key Account Management",
            "Managed 10+ major enterprise accounts, including Amazon and Vodafone, across India and APAC for Deep Linked and Discovery Ads.",
          ],
          [
            "Retention & Expansion",
            "Secured budget renewals and drove upsells with data-driven ROI reports and solutions shaped to each client’s evolving needs.",
          ],
          [
            "Voice of Customer",
            "Turned client feedback into actionable feature requests that directly influenced product roadmap priorities.",
          ],
          [
            "Team Contribution",
            "Partnered with Ad Operations to streamline reporting, and interviewed candidates for the team.",
          ],
        ],
      },
    ],
  },
  {
    company: "Hoichoi",
    place: "Kolkata, India",
    short: "Acquisition and retention, streaming",
    roles: [
      {
        title: "Senior Manager - User Acquisition & Retention",
        start: "2020-04",
        end: "2021-09",
        points: [
          [
            "Retention Strategy",
            "Led retention and LTV strategy for an SVOD platform, using marketing automation via CleverTap to reduce churn and drive engagement.",
          ],
          [
            "P&L Management",
            "Managed the digital marketing P&L with a budget above 50 lakh INR, optimizing CAC and ROI across Google and Meta.",
          ],
          [
            "Growth Initiatives",
            "Identified and onboarded new growth channels (affiliates, Criteo) through RFPs and vendor management.",
          ],
          [
            "Leadership",
            "Hired and managed a team of 2, and presented acquisition and retention reports to senior stakeholders.",
          ],
        ],
      },
    ],
  },
  {
    company: "Merkle Sokrati",
    place: "Pune, India",
    short: "Media plans for Dunzo, ESPN, Zomato",
    roles: [
      {
        title: "Senior Business Analyst - Digital Marketing",
        start: "2018-03",
        end: "2020-03",
        points: [
          [
            "Campaign Strategy",
            "Planned and ran media for major clients (Dunzo, ESPN, Zomato), managing monthly ad spends of about 7 crore INR at positive ROI.",
          ],
          [
            "Client Advisory",
            "Turned industry trends into strategic advice that improved campaign performance and kept it aligned with client goals.",
          ],
          [
            "Team Mentoring",
            "Led and mentored a team of Business Analysts, overseeing account structures, recruitment and training.",
          ],
          [
            "Platform Partnerships",
            "Developed partnerships with Google and Criteo to use beta features for client performance.",
          ],
        ],
      },
    ],
  },
  {
    company: "TCS",
    place: "Pune, India",
    short: "Office 365 infrastructure",
    roles: [
      {
        title: "Assistant System Engineer",
        start: "2016-10",
        end: "2018-03",
        points: [
          [
            "Infrastructure",
            "Part of the ITIS team managing O365 for Agrium, ensuring system uptime and resolving escalated technical issues.",
          ],
        ],
      },
    ],
  },
];

export const phrases = [
  { lang: "Hindi", label: "हिन्दी", text: "धन्यवाद, कल मिलते हैं।", code: "hi", font: "deva" },
  { lang: "Bengali", label: "বাংলা", text: "ধন্যবাদ, কাল দেখা হবে।", code: "bn", font: "beng" },
  { lang: "Tamil", label: "தமிழ்", text: "நன்றி, நாளை சந்திப்போம்.", code: "ta", font: "taml" },
  { lang: "Telugu", label: "తెలుగు", text: "ధన్యవాదాలు, రేపు కలుద్దాం.", code: "te", font: "telu" },
  { lang: "Marathi", label: "मराठी", text: "धन्यवाद, उद्या भेटू.", code: "mr", font: "deva" },
  { lang: "Gujarati", label: "ગુજરાતી", text: "આભાર, કાલે મળીશું.", code: "gu", font: "gujr" },
  { lang: "Kannada", label: "ಕನ್ನಡ", text: "ಧನ್ಯವಾದಗಳು, ನಾಳೆ ಸಿಗೋಣ.", code: "kn", font: "knda" },
  { lang: "Malayalam", label: "മലയാളം", text: "നന്ദി, നാളെ കാണാം.", code: "ml", font: "mlym" },
  { lang: "Punjabi", label: "ਪੰਜਾਬੀ", text: "ਧੰਨਵਾਦ, ਕੱਲ੍ਹ ਮਿਲਦੇ ਹਾਂ।", code: "pa", font: "guru" },
  { lang: "Odia", label: "ଓଡ଼ିଆ", text: "ଧନ୍ୟବାଦ, କାଲି ଦେଖା ହେବ।", code: "or", font: "orya" },
] as const;

export const bench: [name: string, what: string][] = [
  ["Cadence", "Workflow automation and task orchestration"],
  ["Maaya", "AI creative and visual generation"],
  ["Prompto", "Prompt management and optimization"],
  ["Freedom", "Productivity and digital wellbeing"],
  ["Newsletter", "Automated curation and distribution"],
  ["Discord Bot", "Community management and automation"],
  ["Transcriber", "Audio to text"],
  ["Video to Frame", "Video processing and frame extraction"],
];

// Spoken intro, one continuous take. Timings are where each line starts and ends in it.
export const captions: { from: number; to: number; text: string }[] = [
  { from: 0.06, to: 1.31, text: "Hi, I’m Sayantan." },
  { from: 1.44, to: 6.6, text: "By day, I help enterprise teams across India and Asia Pacific put AI to work." },
  { from: 7.15, to: 9.87, text: "When the evening comes, I build AI of my own." },
  { from: 10.37, to: 13.11, text: "My name actually means of the evening." },
  { from: 13.58, to: 15.63, text: "So I suppose I never had a choice." },
  { from: 15.87, to: 17.9, text: "Stay a while. And say hello." },
];
