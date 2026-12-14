/**
 * ALL site content lives in this file.
 * Edit text, links, projects, videos and certifications here — components only read from it.
 * Empty strings ("") hide the related link/button or show a placeholder. Never break the layout.
 */
import type { IconName } from "@/components/icons";

/* ------------------------------------------------------------------ */
/* Site                                                                */
/* ------------------------------------------------------------------ */

export const site = {
  // Public URL. Set NEXT_PUBLIC_SITE_URL in Vercel once you have a custom domain;
  // otherwise Vercel's own production URL is used automatically.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  title: "Anamika Yadav — Software & AI Engineer",
  description:
    "Portfolio of Anamika Yadav: software engineer building scalable backends, web apps, RAG systems and AI agents.",
  repoUrl: "https://github.com/anamikayadav9334/portfolio",
  year: "2026",
};

/* ------------------------------------------------------------------ */
/* Profile / Hero                                                      */
/* ------------------------------------------------------------------ */

export const profile = {
  name: "Anamika Yadav",
  greeting: "Hi, my name is",
  headline: "Good software solves problems. Great software solves the right ones.",
  intro:
    "Hi, I'm Anamika, a software engineer who loves the whole journey of building: listening closely to understand what's truly needed, finding the right way to solve it, and crafting it with care until it's ready. From scalable systems and clean interfaces to intelligent LLM-powered solutions, I build software that people enjoy using and can count on.",
  // PDF lives at public/resume.pdf. Empty = resume buttons hidden.
  resumeUrl: "/resume.pdf",
  // Hero carousel photos (files in public/photos/). Empty array = gold monogram placeholders.
  // `position` = CSS object-position, to keep the subject centred in the box.
  photos: [
    { src: "/photos/portrait-light.jpg", alt: "Portrait of Anamika Yadav", position: "50% 30%" },
    { src: "/photos/photo-2.jpg", alt: "Anamika Yadav at an ancient carved stone temple", position: "50% 45%" },
    { src: "/photos/hills.jpg", alt: "Misty green hills under a cloudy sky", position: "50% 60%" },
  ] as { src: string; alt: string; position?: string }[],
  links: {
    github: "https://github.com/anamikayadav9334",
    linkedin: "https://www.linkedin.com/in/anamika-yadav-1a078b294/",
    leetcode: "https://leetcode.com/u/yellowblue/",
    email: "anamikayadav01234@gmail.com",
  },
};

/* ------------------------------------------------------------------ */
/* Navigation & section titles                                         */
/* ------------------------------------------------------------------ */

export const sections = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills", number: "01", title: "Skills & tools" },
  { id: "experience", label: "Experience", number: "02", title: "Where I've worked" },
  { id: "projects", label: "Projects", number: "03", title: "Things I've built" },
  { id: "achievements", label: "Achievements", number: "04", title: "Achievements & certifications" },
  { id: "contact", label: "Contact", number: "05", title: "Contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

export type Skill = { name: string; icon: IconName };
export type SkillGroup = { group: string; items: Skill[] };

export const skills: SkillGroup[] = [
  {
    group: "Languages",
    items: [
      { name: "C", icon: "c" },
      { name: "C++", icon: "cpp" },
      { name: "Java", icon: "java" },
      { name: "Python", icon: "python" },
      { name: "SQL", icon: "sql" },
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Bash", icon: "bash" },
    ],
  },
  {
    group: "Frontend",
    items: [
      { name: "React", icon: "react" },
      { name: "Angular", icon: "angular" },
      { name: "Next.js", icon: "nextjs" },
    ],
  },
  {
    group: "Backend & APIs",
    items: [
      { name: "Backend Development", icon: "server" },
      { name: "FastAPI", icon: "fastapi" },
      { name: "REST API Development", icon: "api" },
      { name: "Claude API", icon: "claude" },
      { name: "MCP", icon: "mcp" },
      { name: "Observability", icon: "observability" },
      { name: "Node.js", icon: "nodejs" },
      { name: "WebSockets", icon: "websocket" },
    ],
  },
  {
    group: "Databases & Search",
    items: [
      { name: "SQL", icon: "sql" },
      { name: "ChromaDB", icon: "database" },
      { name: "OpenSearch", icon: "opensearch" },
      { name: "Amazon Neptune", icon: "aws" },
      { name: "Vector Databases", icon: "vector" },
      { name: "Semantic Search", icon: "search" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "Qdrant", icon: "qdrant" },
      { name: "Pinecone", icon: "vector" },
      { name: "Weaviate", icon: "vector" },
      { name: "FAISS", icon: "meta" },
      { name: "Neo4j", icon: "graph" },
    ],
  },
  {
    group: "AI / ML",
    items: [
      { name: "Generative AI", icon: "genai" },
      { name: "LLMs", icon: "llm" },
      { name: "RAG", icon: "search" },
      { name: "NLP", icon: "nlp" },
      { name: "Computer Vision", icon: "vision" },
      { name: "Image Processing", icon: "image" },
      { name: "Embeddings", icon: "embeddings" },
      { name: "PyTorch", icon: "pytorch" },
      { name: "GraphRAG", icon: "graph" },
      { name: "LangChain", icon: "langchain" },
      { name: "LlamaIndex", icon: "llama" },
      { name: "Hybrid retrieval", icon: "search" },
      { name: "Prompt engineering", icon: "prompt" },
      { name: "Hallucination detection", icon: "shield" },
      { name: "AI agents", icon: "robot" },
      { name: "OpenAI", icon: "openai" },
      { name: "Google Gemini", icon: "gemini" },
      { name: "Ollama", icon: "ollama" },
    ],
  },
  {
    group: "Libraries",
    items: [
      { name: "Pandas", icon: "pandas" },
      { name: "NumPy", icon: "numpy" },
      { name: "SciPy", icon: "scipy" },
    ],
  },
  {
    group: "Cloud & Tools",
    items: [
      { name: "AWS (Bedrock, OpenSearch, Neptune)", icon: "aws" },
      { name: "Cloud Computing", icon: "cloud" },
      { name: "Docker", icon: "docker" },
      { name: "CI/CD", icon: "cicd" },
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Linux", icon: "linux" },
      { name: "Hugging Face", icon: "huggingface" },
      { name: "AWS Lambda & S3", icon: "aws" },
      { name: "GitHub Actions", icon: "githubactions" },
      { name: "Vercel", icon: "vercel" },
      { name: "Render", icon: "render" },
    ],
  },
  {
    group: "Core CS",
    items: [
      { name: "Data Structures & Algorithms", icon: "dsa" },
      { name: "OOP", icon: "oop" },
      { name: "Operating Systems", icon: "os" },
      { name: "Computer Networks (TCP/IP, UDP)", icon: "network" },
      { name: "DBMS", icon: "dbms" },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Experience (newest first)                                           */
/* ------------------------------------------------------------------ */

export type Experience = {
  role: string;
  company: string;
  location: string;
  dates: string;
  project?: { title: string; oneLiner: string; problem?: string }; // optional headline project for the role
  bulletsLabel?: string; // optional heading above the bullets, e.g. "What I built"
  bullets: string[];
  tags: string[]; // shown as "Skills used"
  tech?: string[]; // optional "Tech" row (tools and libraries)
  links?: { label: string; url: string }[]; // empty url = hidden
};

export const experience: Experience[] = [
  {
    role: "Product Engineer Intern: AI/LLM Engineering",
    company: "GetPost Labs",
    location: "Remote (Brisbane, Australia)",
    dates: "May 2026 – Sept 2026",
    project: {
      title: "AI Cyber Policy Framework: from policy to enforcement",
      oneLiner:
        "A framework that tells security teams when an AI system should be allowed to act, contained, or blocked, mapped to 7 global and Indian standards.",
      problem:
        "Companies are deploying AI agents in security operations, but there is no consistent rule for when an AI action is safe. Decisions end up ad hoc and hard to defend in an audit.",
    },
    bulletsLabel: "What I built",
    bullets: [
      "Decision rubric: allow / contain / block, with clear criteria for each.",
      "Threat model covering AI-specific attacks (prompt injection, data poisoning, model misuse).",
      "Controls specification and enforcement playbook: logging, who can override, how to escalate.",
      "Standards crosswalk: one table mapping each control to NIST AI RMF, MITRE ATLAS, OWASP LLM Top 10, ISO 27001/42001, the IT Act, and the DPDP Act.",
    ],
    tags: ["AI Security", "Threat Modeling", "NIST AI RMF", "OWASP LLM Top 10", "Red Teaming"],
    tech: ["Python", "FastAPI", "Presidio", "SQLite/PostgreSQL", "pytest", "Slack webhooks"],
    links: [{ label: "Framework", url: "" /* TODO: AI Cyber Policy Framework URL */ }],
  },
  {
    role: "AI/LLM Engineer: Open Source Contributor",
    company: "GetPost Labs",
    location: "Remote (Brisbane, Australia)",
    dates: "Feb 2026 – May 2026",
    bullets: [
      "Sole engineer for RegIntel, a 6-component GraphRAG pipeline across 6 financial regulators and 200+ regulatory documents, at ~952 ms end-to-end latency.",
      "Designed hybrid retrieval: 1024-d Bedrock embeddings + HNSW ANN search (OpenSearch) + Neptune graph traversal + RRF fusion for deduplicated, cross-domain ranked results.",
      "Built a DeBERTa NLI hallucination guard (entailment ≥ 0.75) with atomic claim-splitting and persona-specific prompt tuning.",
    ],
    tags: ["GraphRAG", "AWS Bedrock", "OpenSearch", "Neptune", "DeBERTa", "Python"],
    links: [
      { label: "Project", url: "https://getpostlabs.io/insights/regtel-home" },
      { label: "Architecture", url: "https://getpostlabs.io/insights/regtel-part-3" },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export type Project = {
  title: string;
  oneLiner: string;
  summary?: string; // optional extra paragraph (featured cards only)
  highlights: string[]; // featured cards show these as bullets
  tags: string[];
  github?: string;
  live?: string;
  liveNote?: string; // e.g. "free hosting — first load may take ~30–60 s"
  videoUrl?: string; // YouTube/Loom URL or /videos/x.mp4 — empty = "coming soon" placeholder
  videoPoster?: string; // optional cover image shown before the video is played
  metric?: string; // highlighted badge, e.g. "4× precision vs CLIP"
  featured?: boolean; // true = big card at the top
};

export const projects: Project[] = [
  {
    title: "FinDoc: Private GST Invoice & Bill Checker",
    oneLiner:
      "Open-source, local-first app that reads GST invoices and bills (PDFs, scans, phone photos), checks every amount, GST rate, GSTIN and fee, and flags errors and duplicates.",
    summary:
      "Three privacy modes: Demo (fake bills), Private (local Ollama models, nothing leaves the computer) or your own paid API key. Exports Excel, PDF or a CA pack, and answers plain-English questions with the SQL shown.",
    highlights: [
      "Personal details (names, phones, emails, addresses) are masked with Presidio before any AI step and stored encrypted (AES-256-GCM) on the user's computer.",
      "The AI only extracts fields; plain code checks totals, the GST rate for the date, the CGST/SGST vs IGST split, GSTIN validity, fees taxed twice, duplicates and unusual amounts.",
      "Measured on 300 synthetic bills: 98.0% field accuracy, 98.3% of planted errors caught (178 of 181), 0 of 1,204 personal details sent to the AI; evals run on every PR and nightly.",
    ],
    tags: ["Python", "FastAPI", "React", "SQLAlchemy", "RapidOCR", "Presidio", "LiteLLM", "Ollama", "Docker"],
    github: "https://github.com/anamikayadav9334/FinDoc",
    metric: "98.3% errors caught",
    videoUrl: "/videos/findoc-demo.mp4",
    videoPoster: "/videos/findoc-cover.jpg",
    featured: true,
  },
  {
    title: "Journey: Conversational Hotel-Booking AI Agent",
    oneLiner:
      "A grounded AI agent that books hotel stays through chat in English or Hinglish, by text, voice, or photo.",
    summary:
      "Finds a stay, quotes an exact price, holds the room for 24 hours, and takes a demo payment; staff monitor every conversation on an admin dashboard and can take over a chat.",
    highlights: [
      "LLM only understands and writes; a deterministic planner and 9 tools (search, availability, pricing, policies, holds, photo matching, human handoff) decide and compute.",
      "Every reply is fact-checked against a FACTS block before sending (prices, names, availability, policies); regenerated once, then falls back to a safe template.",
      "20 scripted eval conversations replayed in CI on every push; money stored as integer paise, dates in IST.",
    ],
    tags: ["FastAPI", "PostgreSQL (Neon)", "SQLAlchemy", "Gemini", "React", "TypeScript", "Vite", "Tailwind", "WebSockets", "Render"],
    github: "https://github.com/anamikayadav9334/Journey",
    live: "https://journey-yr4x.onrender.com",
    liveNote: "Free hosting — first load may take ~30–60 s",
    videoUrl: "https://www.loom.com/share/6a7379284fd544e092d0497818e0c978",
    videoPoster: "/videos/journey-cover.jpg",
    featured: true,
  },
  {
    title: "Multimodal Fashion Retrieval Engine",
    oneLiner:
      "Natural-language image search that understands what someone wears, where they are, and the vibe, and binds colours to the right garment.",
    summary:
      "Vanilla CLIP can't tell “a red tie and a white shirt” from “a white tie and a red shirt”. This engine can.",
    highlights: [
      "4× precision over vanilla CLIP: P@5 0.12 → 0.48, nDCG@10 0.47 → 0.80.",
      "Hybrid recall (FashionSigLIP + caption embeddings + BM25 → RRF) re-ranked with garment-colour binding.",
      "Garment detection (YOLOS-Fashionpedia), LAB k-means colour extraction, Florence-2 captions, indexed in Qdrant.",
    ],
    tags: ["Python", "PyTorch", "FashionSigLIP", "YOLOS", "Florence-2", "Qdrant", "BM25", "FastAPI", "Next.js", "Docker"],
    github: "https://github.com/anamikayadav9334/multimodal-fashion-retrieval",
    live: "https://anamikayadav9334.github.io/multimodal-fashion-retrieval/",
    liveNote: "API on free tier — first search may take ~1 min",
    videoUrl: "https://www.loom.com/share/635c85b624e34ccc902ab643c5909e47",
    videoPoster: "/videos/fashion-cover.jpg",
    metric: "4× precision vs CLIP",
    featured: true,
  },
  {
    title: "Talent Market Scout: Human-in-the-Loop Hiring Agent",
    oneLiner:
      "A LangGraph agent that turns a hiring request like “Data Analyst, Bangalore” into a talent market brief: open jobs, pay, in-demand skills, and how hard the role will be to fill.",
    summary:
      "Searches real job postings on Adzuna across 19 countries. If a request is unclear, it pauses, asks up to three questions, and resumes from the same point.",
    highlights: [
      "The LLM plans, judges and writes; Python computes every number, and a sentence is kept only if its figures match exactly.",
      "Widens the search up to twice when results are thin, then analyses up to 400 postings in parallel batches of 40.",
      "Every insight shows its confidence level and how many postings back it, with an evidence table and a full decision trail.",
    ],
    tags: ["Python", "LangGraph", "LangChain", "Gemini", "Adzuna API", "Pydantic", "Streamlit", "Docker", "pytest"],
    github: "https://github.com/anamikayadav9334/talent-market-scout",
    live: "https://talent-market-scout-3gd6ep9fqcr3zhvotn2ntw.streamlit.app/",
    liveNote: "Free hosting — may take ~1 min to wake up",
    videoUrl: "https://www.loom.com/share/bb4617a2165b476489947100594fae0d",
    videoPoster: "/videos/scout-cover.jpg",
    featured: true,
  },
  {
    title: "RegIntel: Indian Financial Regulatory GraphRAG Engine",
    oneLiner:
      "GraphRAG over 6 regulators and 200+ documents with hybrid retrieval and an NLI hallucination guard, ~952 ms latency.",
    highlights: [],
    tags: ["GraphRAG", "AWS Bedrock", "OpenSearch", "Neptune"],
    live: "https://getpostlabs.io/insights/regtel-home",
    videoUrl: "/videos/regintel-overview.mp4",
    videoPoster: "/videos/regintel-overview.jpg",
  },
  {
    title: "School AI Intelligence Agent: Offline RAG",
    oneLiner:
      "Fully offline, privacy-first RAG over 100+ school documents with cited answers and zero API cost.",
    highlights: [],
    tags: ["Python", "Ollama (Mistral 7B)", "ChromaDB", "nomic-embed-text", "FastAPI"],
    github: "https://github.com/anamikayadav9334/school_chatbot",
    videoUrl: "/videos/school-demo.mp4",
    videoPoster: "/videos/school-cover.jpg",
  },
  {
    title: "Spotify Support Agent: AI Customer-Support Triage",
    oneLiner:
      "Classifies a customer tweet into 8 intents, drafts a reply grounded in the 5 most similar past cases from 42,266 real Spotify support conversations, and decides whether to escalate to a human.",
    highlights: [],
    tags: ["Python", "Gemini", "RAG", "ChromaDB", "sentence-transformers", "Streamlit"],
    github: "https://github.com/anamikayadav9334/spotify-support-agent",
    metric: "90.5% escalation accuracy (201 real tweets)",
    videoUrl: "/videos/spotify-demo.mp4",
    videoPoster: "/videos/spotify-cover.jpg",
  },
  {
    title: "AI Agent App-Audit Pipeline",
    oneLiner:
      "Agents audited 100 apps (auth methods, API surface, buildability) with 92% verified accuracy via multi-pass verification, plus a live dashboard; a week of manual research became an automated, auditable process.",
    highlights: [],
    tags: ["AI Agents", "Python", "Data Extraction"],
    live: "", // TODO: link
    videoUrl: "/videos/audit-overview.mp4",
    videoPoster: "/videos/audit-overview.jpg",
  },
];

/* ------------------------------------------------------------------ */
/* Achievements & certifications (any number of items)                 */
/* ------------------------------------------------------------------ */

export type Achievement = {
  icon: string; // emoji
  title: string;
  issuer: string;
  date?: string;
  url?: string; // "View credential" link — empty = hidden
  linkLabel?: string; // defaults to "View credential"
};

export const achievements: Achievement[] = [
  {
    icon: "🏆",
    title:
      "Outstanding Performance Award: paper “Deepfake Detection via Generative Adversarial Networks (GAN)”",
    issuer: "IEEE NCET-CSIT 2026",
    date: "Apr 2026",
  },
  {
    icon: "🛰️",
    title: "Geodata Processing using Python & ML",
    issuer: "ISRO / IIRS, Dehradun",
    date: "Feb 2026",
  },
  {
    icon: "🤖",
    title: "Anthropic Certified: Claude API, Claude Code, MCP (10 courses)",
    issuer: "Anthropic",
    date: "", // TODO: date
    url: "", // TODO: credential link
  },
  {
    icon: "💻",
    title: "400+ problems solved (Arrays, Strings, Dynamic Programming)",
    issuer: "LeetCode",
    url: profile.links.leetcode,
    linkLabel: "View profile",
  },
];

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

export const contact = {
  heading: "Let's build something together",
  line: "Open to AI Engineer and Software Engineer roles. My inbox is always open.",
  cta: "Say hello",
};
