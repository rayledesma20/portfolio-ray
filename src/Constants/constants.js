/*
   Copyright (C), 2024-2025, Sugar Ray
   Author: Sugar Ray
   FileName: constants.js
   Version: 1.0.0
   Creation: 26/11/2025
   Last modification: 20/07/2026
*/

import { library } from "@fortawesome/fontawesome-svg-core";
import {
  faX,
  faBars,
  faWindowRestore,
  faBagShopping,
  faDiceD6,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";
import {
  faReact,
  faGithub,
  faLinkedin,
  faFigma,
} from "@fortawesome/free-brands-svg-icons";

import {
  htmlIcon,
  cssIcon,
  jsIcon,
  reactIcon,
  awsIcon,
  javaIcon,
  gitIcon,
  githubIcon,
  psqlIcon,
  eslintIcon,
  pyIcon,
  viteIcon,
  nodeIcon,
  raspIcon,
  neoIcon,
  figmaIcon,
  typescriptIcon,
  nextIcon,
  dockerIcon,
  kubernetesIcon,
  cicdIcon,
  javaDotnetIcon,
  avatar,
  portfolio1,
  portfolio2,
  portfolio3,
  portfolio4,
  portfolio5,
  portfolio6,
  portfolio7,
  portfolio8,
} from "../assets";

library.add(faX, faBars, faWindowRestore, faBagShopping, faDiceD6);

const media = {
  htmlIcon,
  cssIcon,
  jsIcon,
  reactIcon,
  awsIcon,
  javaIcon,
  gitIcon,
  githubIcon,
  psqlIcon,
  eslintIcon,
  pyIcon,
  viteIcon,
  nodeIcon,
  raspIcon,
  neoIcon,
  figmaIcon,
  avatar,
};

const icons = {
  faBars,
  faX,
  faWindowRestore,
  faBagShopping,
  faDiceD6,
  faReact,
  faGithub,
  faLinkedin,
  faEnvelope,
  faFigma,
};

const profile = {
  name: "Sugar Ray Ledesma",
  role: "Senior Full Stack Engineer",
  location: "Taguig, Philippines",
  availability: "Open to remote & hybrid roles",
  email: "sugarledesma2000@gmail.com",
  linkedin: "https://www.linkedin.com/in/ledesma-sugar-ray/",
  resume: "cv/Sugar_Ray_Ledesma.pdf",
};

const highlights = [
  { label: "Experience", value: "7+ Years" },
  { label: "Focus", value: "SaaS & APIs" },
  { label: "Based in", value: "Taguig, PH" },
  { label: "Status", value: "Open to Work" },
];

const introduction = {
  text: [
    "Glad you're here. Let's build something that scales.",

    "I'm Sugar Ray, a Senior Full Stack Engineer with 7+ years of experience building scalable SaaS and enterprise applications. I specialize in Python (Django, DRF) and Node.js on the backend, and React, Next.js, and TypeScript on the frontend, with deep expertise in API design, distributed systems, and cloud-native architecture.",
    "Throughout my career, I've helped teams improve scalability, reduce latency, modernize legacy systems, and deliver reliable software using AWS, Docker, Kubernetes, and modern CI/CD practices. I enjoy solving complex engineering challenges, mentoring developers, and collaborating closely with product and design teams to ship high-impact features.",
    "I also leverage AI-assisted development tools such as GitHub Copilot, ChatGPT, Claude, and Cursor to accelerate delivery while maintaining clean, maintainable, and production-ready code.",
    "Based in Taguig, Philippines, open to remote opportunities worldwide.",
    "Download my resume here.",
  ],
};

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "skills",
    title: "Skills",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const projects = [
  {
    name: "StatusPulse",
    description:
      "Uptime monitoring and status-page platform with multi-region HTTP checks, incident reporting, subscriber alerts, and a React ops dashboard. Built API-first with PostgreSQL event storage and Docker workers for distributed probing.",
    image: portfolio1,
    demo_link: "https://www.openstatus.dev/",
    tags: ["React", "Node.js", "PostgreSQL", "Docker", "APIs"],
  },
  {
    name: "Scribble Together",
    description:
      "Real-time collaborative whiteboard with live cursor sync, canvas tools, and multi-device sessions. WebSockets + Redis for low-latency collaboration; React UI for diagramming and remote teamwork.",
    image: portfolio2,
    demo_link: "https://scribbletogether.com/",
    tags: ["React", "WebSockets", "Redis", "Node.js"],
  },
  {
    name: "Habit Tracker App",
    description:
      "Gamified habit tracker with tasks, streaks, and rewards. REST APIs for progress/user data, React for real-time updates, PostgreSQL storage, and AWS + Docker deployment.",
    image: portfolio3,
    demo_link: "https://habitica.com/",
    tags: ["React", "Django", "PostgreSQL", "AWS", "Docker"],
  },
  {
    name: "Booking System",
    description:
      "Appointment booking with calendar availability, scheduling rules, and notifications. Optimized slot logic on PostgreSQL with a responsive React booking UI for service businesses.",
    image: portfolio4,
    demo_link: "https://easyappointments.org/",
    tags: ["React", "Node.js", "PostgreSQL", "REST"],
  },
  {
    name: "Issue Tracker",
    description:
      "Kanban issue tracker with workflow automation, RBAC, and team collaboration. Scalable APIs for status tracking plus a React board UI built for engineering productivity.",
    image: portfolio5,
    demo_link: "https://plane.so/",
    tags: ["React", "Node.js", "RBAC", "PostgreSQL"],
  },
  {
    name: "Documenso",
    description:
      "Document signing platform with template workflows, embedded signing, and API-driven document lifecycle. Built with Next.js, TypeScript, and PostgreSQL for multi-step approvals and audit-ready B2B delivery.",
    image: portfolio6,
    demo_link: "https://documenso.com/",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "REST APIs", "SaaS"],
  },
  {
    name: "Activepieces",
    description:
      "Workflow automation platform connecting apps through triggers and actions. Designed event-driven job execution, integration APIs, and a React dashboard for building and monitoring automated business flows.",
    image: portfolio7,
    demo_link: "https://www.activepieces.com/",
    tags: ["Node.js", "TypeScript", "Redis", "PostgreSQL", "Event-driven"],
  },
  {
    name: "Fjällräven",
    description:
      "Modern eCommerce storefront with catalog, filtering, and cart flows. Product/order APIs with a performance-focused React UI for a seamless shopping experience.",
    image: portfolio8,
    demo_link: "https://www.fjallraven.com/",
    tags: ["React", "Node.js", "eCommerce", "APIs"],
  },
];

const memoji = {
  image: [avatar],
};

const skills = [
  {
    id: "typescript",
    title: "TypeScript",
    icon: typescriptIcon,
    description:
      "I use TypeScript across React and Node codebases to catch bugs early, model domain types clearly, and keep large SaaS frontends maintainable.",
  },
  {
    id: "react",
    title: "React",
    icon: reactIcon,
    description:
      "I build reusable component systems, manage complex UI state, and ship accessible, performant dashboards and product interfaces.",
  },
  {
    id: "next",
    title: "Next.js",
    icon: nextIcon,
    description:
      "I deliver production Next.js apps with SSR/SSG, API routes, and strong SEO/performance defaults for customer-facing SaaS products.",
  },
  {
    id: "node",
    title: "Node.js",
    icon: nodeIcon,
    description:
      "I design scalable Node services and REST/GraphQL APIs with authentication, background jobs, and clean service boundaries.",
  },
  {
    id: "python",
    title: "Python / Django",
    icon: pyIcon,
    description:
      "I specialize in Django and DRF for robust APIs, business logic, and data-heavy backends used in SaaS and enterprise systems.",
  },
  {
    id: "psql",
    title: "PostgreSQL",
    icon: psqlIcon,
    description:
      "I model relational schemas, write efficient queries, and tune indexes/transactions for reliable application data layers.",
  },
  {
    id: "aws",
    title: "AWS",
    icon: awsIcon,
    description:
      "I deploy and operate cloud workloads with EC2, RDS, S3, and related services-focused on scalability, cost, and reliability.",
  },
  {
    id: "docker",
    title: "Docker",
    icon: dockerIcon,
    description:
      "I containerize apps and workers for consistent local-to-prod environments and smoother CI/CD releases.",
  },
  {
    id: "k8s",
    title: "Kubernetes",
    icon: kubernetesIcon,
    description:
      "I work with container orchestration patterns for resilient deployments, rolling updates, and service discovery in production.",
  },
  {
    id: "cicd",
    title: "CI/CD",
    icon: cicdIcon,
    description:
      "I set up automated test/build/deploy pipelines so teams ship faster with confidence and fewer regressions.",
  },
  {
    id: "javascript",
    title: "JavaScript",
    icon: jsIcon,
    description:
      "Deep fluency in modern JavaScript (ESNext)-async patterns, modules, and browser/runtime APIs for product features.",
  },
  {
    id: "html",
    title: "HTML",
    icon: htmlIcon,
    description:
      "Semantic, accessible markup as the foundation of every UI I ship-clear structure for users and assistive tech.",
  },
  {
    id: "css",
    title: "CSS",
    icon: cssIcon,
    description:
      "Responsive layouts, design systems, and polished UI details with modern CSS-without sacrificing performance.",
  },
  {
    id: "java",
    title: "Java / .NET",
    icon: javaDotnetIcon,
    description:
      "Comfortable contributing to enterprise backends and OOP-heavy services when teams need cross-stack delivery.",
  },
  {
    id: "git",
    title: "Git",
    icon: gitIcon,
    description:
      "Branching strategies, clean commits, and collaborative reviews-so delivery stays organized under pressure.",
  },
  {
    id: "github",
    title: "GitHub",
    icon: githubIcon,
    description:
      "Repos, code review, and issue tracking workflows that keep engineering work visible and shippable.",
  },
  {
    id: "figma",
    title: "Figma",
    icon: figmaIcon,
    description:
      "I partner with designers in Figma to translate high-fidelity specs into pixel-accurate, production-ready UI.",
  },
];

const markerSvg = `<svg viewBox="-4 0 36 36">
    <path fill="currentColor" d="M14,0 C21.732,0 28,5.641 28,12.6 C28,23.963 14,36 14,36 C14,36 0,24.064 0,12.6 C0,5.641 6.268,0 14,0 Z"></path>
    <circle fill="black" cx="14" cy="14" r="7"></circle>
  </svg>`;

export {
  media,
  introduction,
  projects,
  memoji,
  skills,
  markerSvg,
  icons,
  profile,
  highlights,
};
