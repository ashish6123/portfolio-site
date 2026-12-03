export const site = {
  name: "Ashish Ranjan",
  title: "AI Engineer",
  positioning: "AI engineer building guarded agents, LLM products and payment workflows.",
  location: "India, open to remote",
  email: "ashishranjaniitp@gmail.com",
  github: "https://github.com/ashish6123",
  linkedin: "https://www.linkedin.com/in/ashish-ranjan6",
  resume: "/resume.pdf",
  resumeFilename: "Ashish-Ranjan-Resume.pdf",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://ashishranjan-ai.vercel.app").replace(
    /\/$/,
    "",
  ),
  headline:
    "I build AI agents that can act on real systems, and the guardrails that stop them doing damage.",
  role: "Forward Deployed Engineer Intern at Infivector. Final-year at IIT Patna.",
  updated: "last updated December 2026",
  intro: [
    "I'm in my final year of Computer Science and Data Analytics at IIT Patna, and I work as a Forward Deployed Engineer intern at Infivector. I build AI agents that act on real systems, and the guardrails that stop them from doing damage. Most of what I write is Python.",
    "Right now I'm looking for FDE, AI and backend roles: full-time, internship or remote contract. My college allows full-time work while I study, and I graduate in July 2027.",
  ],
  availability: "Open to FDE, AI and backend roles: full-time, internship or remote contract.",
  about: [
    "Final-year BS student in Computer Science and Data Analytics at IIT Patna (CPI 8.88, graduating July 2027).",
    "I build AI products and integrations, from workflow design through implementation, validation and handoff. My work includes LLM infrastructure, agentic systems, and full-stack products.",
    "Open to full-time roles, internships and remote contract projects of 20 to 30 hours per week. My college allows full-time work while I study.",
  ],
} as const;

export type Education = {
  degree: string;
  school: string;
  detail: string;
};

export const education: Education[] = [
  {
    degree: "BS, Computer Science and Data Analytics (4-year)",
    school: "Indian Institute of Technology Patna",
    detail: "CPI 8.88. Expected July 2027.",
  },
  {
    degree: "BSc, Computer Science and Data Analytics (3-year, provisional)",
    school: "Indian Institute of Technology Patna",
    detail: "Provisional degree.",
  },
];

export type Highlight = {
  value: string;
  label: string;
  detail: string;
};

export const highlights: Highlight[] = [
  {
    value: "Top 80",
    label: "of 3,000+ developers",
    detail: "National finalist, Google Cloud Agentic Premier League 2026.",
  },
  {
    value: "FDE",
    label: "Intern at Infivector",
    detail: "Since July 2026, in a two-person team with the founder.",
  },
  {
    value: "Kestra",
    label: "Merged core fix",
    detail: "Streams records instead of buffering whole files in memory.",
  },
  {
    value: "8.88",
    label: "CPI at IIT Patna",
    detail: "BS, Computer Science and Data Analytics. Graduating July 2027.",
  },
];

export type OpenSource = {
  repo: string;
  title: string;
  detail: string;
  href: string;
  state: "Merged" | "Open";
};

export const openSource: OpenSource[] = [
  {
    repo: "kestra-io/kestra",
    title: "Stream records in FilterItems and DeduplicateItems",
    detail: "Core fix. The tasks now stream records instead of buffering the whole file.",
    href: "https://github.com/kestra-io/kestra/pull/21997",
    state: "Merged",
  },
  {
    repo: "kestra-io/kestra",
    title: "Unit tests for a UI widget",
    detail: "A small test contribution to the Kestra UI.",
    href: "https://github.com/kestra-io/kestra/pull/21724",
    state: "Merged",
  },
  {
    repo: "kestra-io/blueprints",
    title: "Benchmark regression gate",
    detail: "An example workflow that gates on benchstat results.",
    href: "https://github.com/kestra-io/blueprints/pull/4831",
    state: "Merged",
  },
  {
    repo: "kestra-io/plugin-monday",
    title: "Per-run IDs in board and column updates",
    detail: "Each run now reports the ID it updated, even when runs overlap.",
    href: "https://github.com/kestra-io/plugin-monday/pull/45",
    state: "Merged",
  },
  {
    repo: "kubeflow/sdk",
    title: "GPU passthrough for the container backend",
    detail: "Passes GPUs through to container backend nodes.",
    href: "https://github.com/kubeflow/sdk/pull/973",
    state: "Open",
  },
  {
    repo: "kubeflow/sdk",
    title: "Load container runtimes from Windows paths",
    detail: "Fixes runtime sources that were rejected on Windows.",
    href: "https://github.com/kubeflow/sdk/pull/985",
    state: "Open",
  },
  {
    repo: "kubeflow/sdk",
    title: "Quote TorchTune dataset overrides",
    detail: "Keeps dataset overrides parsed as strings.",
    href: "https://github.com/kubeflow/sdk/pull/989",
    state: "Open",
  },
];

export type SkillGroup = {
  name: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  { name: "Languages", items: ["Python", "TypeScript", "SQL", "Go"] },
  { name: "Backend and web", items: ["FastAPI", "Next.js", "PostgreSQL", "Supabase"] },
  {
    name: "AI",
    items: ["Claude API", "Gemini API", "Google ADK", "Groq", "Hugging Face"],
  },
  {
    name: "Payments and cloud",
    items: ["PayPal API", "Razorpay", "Cloud Run", "Render", "Vercel"],
  },
];
