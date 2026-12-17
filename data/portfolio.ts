export interface Project {
  name: string;
  description: string;
  tags: string[];
  live?: string;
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

export interface Capability {
  title: string;
  description: string;
}

export interface Video {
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
  { label: "JOURNEY", href: "#journey" },
  { label: "PROJECTS", href: "#projects" },
  { label: "ABOUT", href: "#about" },
  { label: "SKILLS", href: "#skills" },
  { label: "WATCH", href: "#watch" },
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
    value: "57",
    label: "Public repositories on GitHub under HaroonBadshahAI",
  },
  {
    value: "62",
    label: "Projects on Vercel — tools, studios and production builds",
  },
  {
    value: "118",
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
    repo: "https://github.com/HaroonBadshahAI/frameflow-studio",
  },
  {
    name: "PopCap",
    description:
      "Upload a video and its script, get word-perfect animated captions synced to the voiceover. No AI required.",
    tags: ["TypeScript", "Captions", "Creator Tool"],
    live: "https://pop-cap.vercel.app",
    repo: "https://github.com/HaroonBadshahAI/PopCap",
  },
  {
    name: "ResumeCraft",
    description:
      "A free resume builder built with Google AI Studio — import an existing resume, edit it, restyle it with templates.",
    tags: ["TypeScript", "Google AI Studio"],
    live: "https://resume-craft-nine-beta.vercel.app",
    repo: "https://github.com/HaroonBadshahAI/Resume-Craft",
  },
  {
    name: "Layerly — Motion Studio",
    description:
      "Bring your images to life: an AI motion studio for turning stills into animated scenes.",
    tags: ["TypeScript", "AI Images", "Motion"],
    live: "https://layerly-motion-studio.vercel.app",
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
  { label: "All 57 repos →", href: "https://github.com/HaroonBadshahAI" },
];

export const timeline: TimelineItem[] = [
  {
    when: "2025 — Present",
    title: "Founder & AI Systems Engineer · Axon Stream AI",
    where: "Dubai, United Arab Emirates",
    description:
      "Founded a UAE-registered software and AI studio: custom software, AI agent development & orchestration, systems integration, and cloud infrastructure. Also building AxonStreamAI — real AI tool tutorials, filmed start to finish.",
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
      { name: "GitHub", note: "57 public repos" },
      { name: "Video & Motion", note: "Remotion · captions" },
    ],
  },
];

export const capabilities: Capability[] = [
  {
    title: "Software Development",
    description:
      "Custom applications, web platforms, APIs — modular, scalable architecture.",
  },
  {
    title: "Artificial Intelligence",
    description:
      "AI integration, intelligent automation, agent development & orchestration.",
  },
  {
    title: "Systems Integration",
    description:
      "Platform connectivity, data exchange, cross-platform workflows.",
  },
  {
    title: "Cloud & Infrastructure",
    description:
      "Cloud applications, deployment automation, distributed systems.",
  },
];

export const videos: Video[] = [
  {
    kind: "Tutorial",
    title: "Google Pomelli — Complete Tutorial",
    description:
      "One business profile → brand book, photoshoot, campaigns, promo video and website.",
    href: "https://www.youtube.com/watch?v=4IDaj2LrU4s",
  },
  {
    kind: "Tutorial",
    title: "How I Built a FREE Animation Studio with Claude AI",
    description: "A complete animation workflow, built and shown step by step.",
    href: "https://www.youtube.com/watch?v=nQLgWyBS6mw",
  },
  {
    kind: "Short",
    title: "Two AI Agents, One Terminal — Axel.md",
    description: "Agents collaborating in a single terminal session.",
    href: "https://youtube.com/shorts/LUez1C7EMDk",
  },
];

export const socials: LinkItem[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/haroon-badshah/" },
  { label: "GitHub", href: "https://github.com/HaroonBadshahAI" },
  { label: "YouTube", href: "https://www.youtube.com/@AxonStreamAI" },
  { label: "Instagram", href: "https://www.instagram.com/haroon_badshah_ai/" },
  { label: "Axon Stream AI", href: "https://axonstream.ai" },
];
