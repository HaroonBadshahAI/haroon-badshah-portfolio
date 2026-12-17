export interface Project {
  name: string;
  description: string;
  tags: string[];
  live?: string;
  preview?: string;
  repo: string;
}

export interface Stat {
  value: string;
  suffix?: string;
  label: string;
}

export interface TimelineItem {
  when: string;
  title: string;
  where: string;
  description: string;
}

export interface SkillGroup {
  title: string;
  skills: { name: string; note: string }[];
}

export interface GitHubRepo {
  name: string;
  description: string;
  language: string;
  stars: number;
  live?: string;
  preview?: string;
  repo: string;
}

export interface Video {
  id: string;
  kind: string;
  title: string;
  description: string;
  href: string;
}

export interface LinkItem {
  label: string;
  href: string;
}

export const navLinks: LinkItem[] = [
  { label: "ABOUT", href: "#about" },
  { label: "PROJECTS", href: "#projects" },
  { label: "GITHUB", href: "#github" },
  { label: "JOURNEY", href: "#journey" },
  { label: "SKILLS", href: "#skills" },
  { label: "YOUTUBE", href: "#youtube" },
  { label: "CONNECT", href: "#connect" },
];

export const marqueeWords: string[] = [
  "Laravel",
  "React",
  "Next.js",
  "TypeScript",
  "AI Agents",
  "LLM Orchestration",
  "RAG",
  "Chatbots",
  "OCR",
  "Payment Gateways",
  "ERP Systems",
  "SaaS",
];

export const stats: Stat[] = [
  {
    value: "5",
    suffix: "+",
    label: "Years of professional engineering — Laravel platforms to AI systems",
  },
  {
    value: "59",
    label: "Public repositories on GitHub under HaroonBadshahAI",
  },
  {
    value: "62",
    label: "Projects on Vercel — tools, studios and production builds",
  },
  {
    value: "129",
    label: "Subscribers on AxonStreamAI, learning AI tools that actually work",
  },
];

export const projects: Project[] = [
  {
    name: "FrameFlow Studio",
    description:
      "Extract crisp UI screenshots from tutorial videos and turn them into animated Remotion motion graphics.",
    tags: ["TypeScript", "Remotion", "Video AI"],
    live: "https://frameflow-studio-hazel.vercel.app",
    preview: "/projects/frameflow-studio.jpg",
    repo: "https://github.com/HaroonBadshahAI/frameflow-studio",
  },
  {
    name: "PopCap",
    description:
      "Upload a video and its script, get word-perfect animated captions synced to the voiceover. No AI required.",
    tags: ["TypeScript", "Captions", "Creator Tool"],
    live: "https://popcap.vercel.app",
    preview: "/projects/popcap.jpg",
    repo: "https://github.com/HaroonBadshahAI/PopCap",
  },
  {
    name: "ResumeCraft",
    description:
      "A free resume builder built with Google AI Studio — import an existing resume, edit it, restyle it with templates.",
    tags: ["TypeScript", "Google AI Studio"],
    live: "https://resume-craft-nine-beta.vercel.app",
    preview: "/projects/resume-craft.jpg",
    repo: "https://github.com/HaroonBadshahAI/Resume-Craft",
  },
  {
    name: "Layerly",
    description:
      "Bring your images to life.",
    tags: ["TypeScript", "AI Images", "Motion"],
    live: "https://layerly-mu.vercel.app",
    preview: "/projects/layerly.jpg",
    repo: "https://github.com/HaroonBadshahAI/Layerly",
  },
  {
    name: "UAE AI Kiosk",
    description:
      "Government service-center AI kiosk — NestJS + Next.js + Playwright RPA + LiteLLM + WebSockets monorepo.",
    tags: ["Next.js", "NestJS", "RPA", "LLM"],
    repo: "https://github.com/HaroonBadshahAI/uae-ai-kiosk",
  },
  {
    name: "Gemini 4 Neon — 3D Game Benchmark",
    description:
      "A real-world AI coding evaluation: Kurogane III, a 3D fighting game built with AI, source included.",
    tags: ["TypeScript", "3D", "AI Benchmark"],
    live: "https://gemini-4-neon-3d-game-benchmark.vercel.app",
    repo: "https://github.com/HaroonBadshahAI/gemini-4-neon-3d-game-benchmark",
  },
];

export const moreRepos: LinkItem[] = [
  {
    label: "AI Orchestra Builder Studio ★1",
    href: "https://github.com/HaroonBadshahAI/ai-orchestra-builder-studio",
  },
  {
    label: "Property CRM",
    href: "https://github.com/HaroonBadshahAI/antigravity-property-crm",
  },
  {
    label: "AI DOM Tutor",
    href: "https://github.com/HaroonBadshahAI/ai-dom-tutor-complete",
  },
  {
    label: "CaptionStudio",
    href: "https://github.com/HaroonBadshahAI/captionstudio",
  },
  { label: "All 59 repos →", href: "https://github.com/HaroonBadshahAI" },
];

export const timeline: TimelineItem[] = [
  {
    when: "2025 — Present",
    title: "Founder · Axon Stream AI",
    where: "Dubai, United Arab Emirates",
    description:
      "Founded Axon Stream AI, a UAE-registered software and AI company in Dubai. Also creating AxonStreamAI — real AI tool tutorials, filmed start to finish.",
  },
  {
    when: "2023 — 2025",
    title: "Software Developer · Al Yalayis Government Transactions Center",
    where: "Dubai, UAE",
    description:
      "Maintained and enhanced a custom PHP ERP; built business applications in Laravel + React, a labor-supply management system, AI-powered chatbots and embedded customer-service chat, and feedback/survey applications.",
  },
  {
    when: "2021 — 2023",
    title: "Laravel Developer · Seven Koncepts & BLS Solutions",
    where: "Rawalpindi, Pakistan",
    description:
      "Senior PHP/Laravel development — backends, APIs and payment-gateway integrations for client platforms.",
  },
  {
    when: "2020 — 2021",
    title: "Web Developer · RedStonz",
    where: "Peshawar, Pakistan",
    description:
      "Where it started: production websites and the fundamentals that still hold everything up.",
  },
  {
    when: "Education",
    title: "Bachelor's in Computer Science",
    where: "Shah Abdul Latif University, Khairpur",
    description:
      "Certified Web Professional — Application Developer. Laravel Developer Certified.",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "AI Engineering",
    skills: [
      { name: "AI Agents", note: "multi-agent systems" },
      { name: "LLM Integration", note: "chatbots · RAG" },
      { name: "OCR Pipelines", note: "document AI" },
      { name: "AI Automation", note: "workflows" },
      { name: "Prompt Systems", note: "production-grade" },
    ],
  },
  {
    title: "Full-Stack Development",
    skills: [
      { name: "Laravel / PHP", note: "core backend" },
      { name: "React · Next.js", note: "frontends" },
      { name: "TypeScript", note: "39 public repos" },
      { name: "Payment Gateways", note: "integrations" },
      { name: "REST APIs", note: "design · integration" },
    ],
  },
  {
    title: "Platform & Delivery",
    skills: [
      { name: "ERP Systems", note: "custom-built" },
      { name: "SaaS Products", note: "end to end" },
      { name: "Vercel", note: "62 projects" },
      { name: "GitHub", note: "59 public repos" },
      { name: "Video & Motion", note: "Remotion · captions" },
    ],
  },
];

// Verified via GitHub API (HaroonBadshahAI), 2026-12-18: real names,
// descriptions, languages, stars and homepages.
export const githubRepos: GitHubRepo[] = [
  {
    name: "frameflow-studio",
    description:
      "Extract crisp UI screenshots from tutorial videos, turn them into animated Remotion motion graphics with free local voice-over, and split long videos into MP4 clips.",
    language: "TypeScript",
    stars: 0,
    live: "https://frameflow-studio-hazel.vercel.app",
    preview: "/projects/frameflow-studio.jpg",
    repo: "https://github.com/HaroonBadshahAI/frameflow-studio",
  },
  {
    name: "captionstudio",
    description:
      "Web-based video caption and animation platform: upload short videos and scripts, synchronize captions, customize text animations, preview in real time, export — without AI models or APIs.",
    language: "",
    stars: 0,
    // live URL captionstudio-eight.vercel.app returned 404 (checked 2026-12-18)
    repo: "https://github.com/HaroonBadshahAI/captionstudio",
  },
  {
    name: "PopCap",
    description:
      "Upload a video and its script, and get word-perfect animated captions synced to the voiceover. No AI required.",
    language: "TypeScript",
    stars: 0,
    live: "https://popcap.vercel.app",
    preview: "/projects/popcap.jpg",
    repo: "https://github.com/HaroonBadshahAI/PopCap",
  },
  {
    name: "Resume-Craft",
    description: "Building Resume Craft App Using Google AI Studio.",
    language: "TypeScript",
    stars: 0,
    live: "https://resume-craft-nine-beta.vercel.app",
    preview: "/projects/resume-craft.jpg",
    repo: "https://github.com/HaroonBadshahAI/Resume-Craft",
  },
  {
    name: "Layerly",
    description: "Bring your images in to life.",
    language: "TypeScript",
    stars: 0,
    live: "https://layerly-mu.vercel.app",
    preview: "/projects/layerly.jpg",
    repo: "https://github.com/HaroonBadshahAI/Layerly",
  },
  {
    name: "gemini-4-neon-3d-game-benchmark",
    description:
      "Real-world Gemini 4 Neon coding evaluation: Kurogane III, a 3D fighting game built with AI. Includes source code, original prompts, gameplay, and development results.",
    language: "TypeScript",
    stars: 0,
    live: "https://gemini-4-neon-3d-game-benchmark.vercel.app",
    repo: "https://github.com/HaroonBadshahAI/gemini-4-neon-3d-game-benchmark",
  },
  {
    name: "ai-orchestra-builder-studio",
    description: "AI Orchestra Builder Studio.",
    language: "TypeScript",
    stars: 1,
    repo: "https://github.com/HaroonBadshahAI/ai-orchestra-builder-studio",
  },
  {
    name: "ai-dom-tutor-complete",
    description:
      "Multilingual AI-powered browser extension that provides real-time DOM tutoring with voice guidance and visual tooltips.",
    language: "TypeScript",
    stars: 0,
    repo: "https://github.com/HaroonBadshahAI/ai-dom-tutor-complete",
  },
  {
    name: "antigravity-property-crm",
    description:
      "Modern real estate CRM platform built with React, TypeScript, Tailwind CSS, and Prisma. Property listings, lead management, AI recommendations, mortgage calculator, and a blog engine.",
    language: "TypeScript",
    stars: 0,
    repo: "https://github.com/HaroonBadshahAI/antigravity-property-crm",
  },
  {
    name: "uae-ai-kiosk",
    description:
      "UAE Government Service Center AI Kiosk — NestJS + Next.js + Playwright RPA + LiteLLM + WebSockets monorepo.",
    language: "TypeScript",
    stars: 0,
    repo: "https://github.com/HaroonBadshahAI/uae-ai-kiosk",
  },
  {
    name: "3D-Portfolio",
    description: "3D-Portfolio.",
    language: "TypeScript",
    stars: 0,
    repo: "https://github.com/HaroonBadshahAI/3D-Portfolio",
  },
  {
    name: "haroon-badshah-portfolio",
    description: "This portfolio — built with Next.js.",
    language: "TypeScript",
    stars: 0,
    live: "https://haroon-badshah-portfolio.vercel.app",
    preview: "/projects/haroon-badshah-portfolio.jpg",
    repo: "https://github.com/HaroonBadshahAI/haroon-badshah-portfolio",
  },
];

export const videos: Video[] = [
  {
    id: "4IDaj2LrU4s",
    kind: "Tutorial",
    title: "Google Pomelli — Complete Tutorial",
    description:
      "One business profile → brand book, photoshoot, campaigns, promo video and website.",
    href: "https://www.youtube.com/watch?v=4IDaj2LrU4s",
  },
  {
    id: "8h26opwfhAY",
    kind: "Tutorial",
    title:
      "Gemini Skills Tutorial: Build Your First AI Skill in 5 Minutes (Free, No Coding)",
    description: "Create your first Gemini Skill, step by step.",
    href: "https://www.youtube.com/watch?v=8h26opwfhAY",
  },
  {
    id: "fdLNcObPFV8",
    kind: "Build",
    title: "I Built a Fighting Game with Gemini in 3 Minutes (No Coding)",
    description: "Kurogane III — a 3D fighting game built with Gemini.",
    href: "https://www.youtube.com/watch?v=fdLNcObPFV8",
  },
  {
    id: "kjoxVOzFHek",
    kind: "Tutorial",
    title:
      "Google Stitch Tutorial: Design a Full Landing Page in 4 Minutes (Free)",
    description: "Design interfaces with Google Stitch, start to finish.",
    href: "https://www.youtube.com/watch?v=kjoxVOzFHek",
  },
  {
    id: "9PgZsEJYyVU",
    kind: "Tutorial",
    title: "Build an Animated Website with ChatGPT in 7 Minutes (No Coding)",
    description: "An animated website, built with ChatGPT on camera.",
    href: "https://www.youtube.com/watch?v=9PgZsEJYyVU",
  },
  {
    id: "nQLgWyBS6mw",
    kind: "Build",
    title: "I Built a Free AI Animation Studio with Claude in 6 Minutes (No Code)",
    description: "A complete animation workflow, built and shown step by step.",
    href: "https://www.youtube.com/watch?v=nQLgWyBS6mw",
  },
];

export const socials: LinkItem[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/haroon-badshah/" },
  { label: "GitHub", href: "https://github.com/HaroonBadshahAI" },
  { label: "YouTube", href: "https://www.youtube.com/@AxonStreamAI" },
  { label: "Instagram", href: "https://www.instagram.com/haroon_badshah_ai/" },
];
