/**
 * Central portfolio content.
 *
 * This module is the single source of truth for the existing portfolio
 * content. It is intentionally framework-free: no React, no client APIs,
 * and no component rendering, so it can be consumed by server components,
 * client components and the PDF CV alike.
 */

export interface Education {
  degree: string;
  institution: string;
  status: string;
  location: string;
}

export interface Profile {
  name: string;
  title: string;
  location: string;
  email: string;
  phone: string;
  github: string;
  summary: string;
  heroIntro: string;
  education: Education;
}

export interface Stat {
  value: string;
  label: string;
}

export interface SkillGroup {
  title: string;
  skills: readonly string[];
  /**
   * Website-only skills that are not part of the existing downloadable CV.
   * Kept explicit so the CV keeps its current content.
   */
  cvExcluded?: readonly string[];
  color: string;
  borderColor: string;
  textColor: string;
}

export interface Service {
  number: string;
  name: string;
  description: string;
}

export type ProjectIcon = "listrack" | "admuter" | "school" | "task" | "arrow";

export interface Project {
  slug: string;
  title: string;
  /** Canonical wording used on the website. */
  description: string;
  /** Existing CV wording, where it differs from the website copy. */
  cvDescription?: string;
  tags: readonly string[];
  /** Website destination. */
  href?: string;
  /** Existing CV destination, where it differs from the website link. */
  cvHref?: string;
  icon: ProjectIcon;
  gradient: string;
  borderColor: string;
}

export type NavLink = {
  label: string;
  href: `#${string}`;
};

export const navLinks: readonly NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const profile: Profile = {
  name: "Benit Arsene NSHUTIYIMANA",
  title: "Full Stack Developer & UI/UX Designer",
  location: "Kigali, Rwanda",
  email: "takeoffbenit123@gmail.com",
  phone: "+250 799 347 619",
  github: "https://github.com/benit-arsene",
  summary:
    "Passionate Full Stack Developer and UI/UX Designer based in Kigali, Rwanda, with 2+ years of experience building modern web applications. I specialize in creating intuitive, user-centered digital experiences using React, Next.js, TypeScript, and Node.js. I bring a designer's eye to every interface, from wireframes to deployment, turning complex problems into simple, elegant solutions.",
  heroIntro:
    "I create easy-to-use digital products with clean and attractive designs. I enjoy building solutions that help people and make a positive impact.",
  education: {
    degree: "Bachelor's in Information Systems",
    institution: "University of Rwanda",
    status: "Currently Studying",
    location: "Kigali, Rwanda",
  },
};

export const about = {
  paragraphs: [
    "I'm a Full Stack Developer and UI/UX Designer based in Kigali, Rwanda, passionate about building digital experiences that are both functional and beautiful.",
    "My journey into tech started with curiosity about how websites work and that curiosity grew into a full-fledged career crafting modern web applications. I specialize in building full-stack solutions with React, Next.js, TypeScript, and Node.js, while bringing a designer's eye to every interface I create.",
    "What sets me apart is my dual perspective: I don't just write code that works, I design experiences that feel right. From wireframes to deployment, I care about every layer of the stack and every pixel on the screen. I'm always exploring new tools and frameworks, and I love turning complex problems into simple, elegant solutions.",
  ],
  stats: [
    { value: "2+", label: "Years Coding" },
    { value: "15+", label: "Projects" },
    { value: "5+", label: "Happy Clients" },
  ] satisfies readonly Stat[],
};

export const skillGroups: readonly SkillGroup[] = [
  {
    title: "Frontend",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML/CSS",
      "Tailwind CSS",
      "VS Code",
      "Vercel",
    ],
    cvExcluded: ["VS Code", "Vercel"],
    color: "from-blue-500/20 to-blue-500/5",
    borderColor: "border-blue-500/20",
    textColor: "text-blue-400",
  },
  {
    title: "Backend & DevOps",
    skills: [
      "Node.js",
      "Express",
      "Python",
      "REST APIs",
      "GraphQL",
      "PostgreSQL",
      "Git",
      "GitHub",
      "Docker",
      "CI/CD",
    ],
    color: "from-green-500/20 to-green-500/5",
    borderColor: "border-green-500/20",
    textColor: "text-green-400",
  },
  {
    title: "Design",
    skills: [
      "Figma",
      "UI/UX Design",
      "Wireframing",
      "Prototyping",
      "Design Systems",
      "User Research",
    ],
    color: "from-purple-500/20 to-purple-500/5",
    borderColor: "border-purple-500/20",
    textColor: "text-purple-400",
  },
];

export const services: readonly Service[] = [
  {
    number: "01",
    name: "Full-Stack Development",
    description:
      "End-to-end web applications built with React, Next.js, TypeScript, and Node.js, from interface to database.",
  },
  {
    number: "02",
    name: "UI/UX Design",
    description:
      "Wireframes, prototypes, and user flows shaped in Figma with a focus on clarity and usability.",
  },
  {
    number: "03",
    name: "Frontend Engineering",
    description:
      "Responsive, accessible interfaces built with React, Tailwind CSS, and modern component patterns.",
  },
  {
    number: "04",
    name: "Backend & APIs",
    description:
      "REST and GraphQL APIs backed by PostgreSQL and Express, deployed with Git, GitHub, and Docker workflows.",
  },
  {
    number: "05",
    name: "Design Systems",
    description:
      "Reusable component libraries and design tokens that keep products consistent as they grow.",
  },
];

export const projects: readonly Project[] = [
  {
    slug: "listrack",
    title: "LisTrack",
    description:
      "A browser extension that tracks and records your web browsing activity — showing you insights on the websites you visit daily, weekly, and monthly. Install, click, and boom, you're tracking.",
    cvDescription:
      "A browser extension that tracks and records web browsing activity, providing insights on websites visited daily, weekly, and monthly.",
    tags: ["JavaScript", "HTML", "Browser Extension"],
    href: "https://listrack-2.onrender.com/",
    cvHref: "https://listrack-2.onrender.com/dashboard.html",
    icon: "listrack",
    gradient: "from-emerald-500/20 to-emerald-500/5",
    borderColor: "border-emerald-500/20",
  },
  {
    slug: "admuter",
    title: "AdMuter",
    description:
      "A lightweight Android utility that automatically detects and mutes Spotify audio ads, providing uninterrupted music playback on Spotify's free tier.",
    cvDescription:
      "A lightweight Android utility that automatically detects and mutes Spotify audio ads for uninterrupted playback on the free tier.",
    tags: ["Kotlin", "Android", "Material Design 3"],
    href: "https://github.com/benit-arsene/admuter",
    icon: "admuter",
    gradient: "from-orange-500/20 to-orange-500/5",
    borderColor: "border-orange-500/20",
  },
  {
    slug: "school-web-application",
    title: "School Web Application",
    description:
      "A modern full-stack web application built to serve as an interactive school portal and content hub.",
    tags: ["React", "Tailwind CSS", "PostgreSQL", "Vercel"],
    href: "https://gscyabagarura.vercel.app",
    icon: "school",
    gradient: "from-sky-500/20 to-sky-500/5",
    borderColor: "border-sky-500/20",
  },
  {
    slug: "task-management",
    title: "Task Management App",
    description:
      "Collaborative project management tool with drag-and-drop boards, real-time updates, team workspaces, and progress tracking.",
    tags: ["React", "Firebase", "Tailwind CSS", "DnD"],
    icon: "task",
    gradient: "from-purple-500/20 to-purple-500/5",
    borderColor: "border-purple-500/20",
  },
  {
    slug: "more-coming-soon",
    title: "More Coming Soon",
    description:
      "I'm always building something new. Check back soon for my latest projects and experiments.",
    tags: ["Stay Tuned"],
    icon: "arrow",
    gradient: "from-gray-500/20 to-gray-500/5",
    borderColor: "border-gray-500/20",
  },
];

/**
 * The CV uses the four real projects in its existing order. The website
 * keeps its own order (above), including the "More Coming Soon" card.
 */
export const cvProjectOrder: readonly string[] = [
  "listrack",
  "admuter",
  "task-management",
  "school-web-application",
];
