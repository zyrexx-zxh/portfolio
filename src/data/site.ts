export const profile = {
  name: "Claxen",
  title: "Web Developer & Automation Specialist",
  tagline: "Building interactive digital experiences and intelligent bot solutions.",
  location: "United Arab Emirates",
  bio: `I am a developer based in UAE, specializing in interactive web applications and automated Python scripts. My focus is on solving practical problems through code, whether that means engineering seamless Telegram bots for community management or designing modern, 3D web interfaces. I actively collaborate on technical initiatives — including institutional IT support systems — and am always exploring new frameworks to build clean, functional, and scalable digital solutions.`,
};

export const contact = {
  whatsapp: "+584261501237",
  whatsappDisplay: "+58 (426)-1501237",
  telegram: "@claxen",
  telegramUrl: "https://t.me/claxen",
  email: "claxen@outlook.com",
};

export type Service = {
  id: string;
  title: string;
  description: string;
  tag: string;
};

export const services: Service[] = [
  {
    id: "web-dev",
    title: "Custom Web Development",
    description:
      "Responsive, high-performance websites and portfolios featuring modern UI/UX and 3D interactive elements.",
    tag: "frontend",
  },
  {
    id: "bots",
    title: "Automated Bot Creation",
    description:
      "Custom Telegram bots for moderation, ticketing, community management, and utility automation.",
    tag: "automation",
  },
  {
    id: "backend",
    title: "SaaS & Backend Architecture",
    description:
      "Scalable backend systems, automated scheduling architectures, and cloud deployments.",
    tag: "backend",
  },
  {
    id: "clones",
    title: "Web App & Clone Development",
    description:
      "Functional replicas or entirely new web applications tailored to specific operational needs.",
    tag: "fullstack",
  },
];

export type Project = {
  id: string;
  name: string;
  description: string;
  stack: string[];
  category: string;
};

export const projects: Project[] = [
  {
    id: "b3-support-portal",
    name: "B3 Support Portal",
    description:
      "An automated complaint ticketing system combining a functional web interface with a Telegram bot, designed to streamline IT support requests and task management.",
    stack: ["Python", "Telegram Bot API", "Web"],
    category: "Backend / Automation",
  },
  {
    id: "group-cast",
    name: "Group Cast",
    description:
      "A web-based SaaS architecture conceptualized for bulk messaging and automated scheduling.",
    stack: ["Python", "Scheduling", "SaaS"],
    category: "Backend Architecture",
  },
  {
    id: "epstate",
    name: "Epstate",
    description:
      "A modern digital agency portfolio website featuring custom 3D glassmorphism UI elements and sleek frontend aesthetics.",
    stack: ["React", "Three.js", "Tailwind CSS"],
    category: "Web Development",
  },
  {
    id: "arcvium-network",
    name: "Arcvium Network",
    description:
      "A comprehensive Python-driven Telegram bot engineered for community moderation and automated server management.",
    stack: ["Python", "Telegram Bot API"],
    category: "Automation",
  },
];

export type SkillCategory = {
  category: string;
  items: string[];
};

export const skills: SkillCategory[] = [
  { category: "Languages", items: ["Python", "JavaScript", "HTML", "CSS"] },
  { category: "Frontend & UI", items: ["React", "Tailwind CSS", "Three.js"] },
  {
    category: "Deployment & Cloud",
    items: ["GitHub", "Render", "PythonAnywhere", "Replit", "Cloudinary"],
  },
  {
    category: "Environments",
    items: ["Android App Isolation (Shizuku, Island)", "Pydroid 3"],
  },
];
