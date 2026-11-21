export interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  highlights: string[];
}

export interface ProjectItem {
  title: string;
  description: string;
  tags: string[];
  url?: string;
  repo?: string;
}

export const PROFILE = {
  name: "Abhishek Garg",
  shortName: "Abhishek",
  role: "Frontend Engineer",
  tagline:
    "Frontend engineer building real-time trading interfaces — React, TypeScript, Web Workers.",
  heroNote:
    "Currently building trading UIs at SMC Global Securities: WebSocket feeds, TradingView charts, and keeping the main thread free. I also write Go.",
  avatar: "/images/avatar.jpg",
  githubUsername: "theabgarg",
  // TODO: add public/resume.pdf
  resumeUrl: "/resume.pdf",
  // TODO: replace with the real contact address
  email: "TODO_EMAIL",
  links: {
    github: "https://github.com/theabgarg",
    linkedin: "https://linkedin.com/in/theabgarg",
    blog: "https://blog.theabgarg.com",
  },
};

// Short on purpose: the full detail lives in the resume.
export const EXPERIENCE: ExperienceItem[] = [
  {
    title: "Software Engineer",
    company: "SMC Global Securities",
    period: "May 2023 – Present",
    highlights: [
      "Built the real-time trading platform from scratch: React, Redux, and Golang WebSocket APIs.",
      "Cut bundle size by 73% and load time by 50%+.",
    ],
  },
  {
    title: "Application Developer",
    company: "National Informatics Centre",
    period: "May 2022 – Apr 2023",
    highlights: [
      "Built an Electron + React desktop MVP with Parichay SSO and shipped features to Aarogya Setu.",
      "Unit and integration testing across releases cut critical defects by 30%.",
    ],
  },
  {
    title: "Software Developer",
    company: "NamaSYS",
    period: "Apr 2021 – Apr 2022",
    highlights: [
      "Built an influencer marketing platform on React, Node.js, DynamoDB, and AWS.",
      "Improved system throughput by 22% through performance tuning.",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    title: "Portfolio Website",
    description:
      "This site — a custom Next.js portfolio with dark/light theming.",
    tags: ["Next.js", "TypeScript", "CSS Modules", "Vercel"],
    repo: "https://github.com/theabgarg/portfolio",
    url: "https://theabgarg.com",
  },
];
