export interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  highlights: string[];
}

export interface ProjectItem {
  title: string;
  pitch: string;
  tags: string[];
  repo?: string;
  demo?: string;
  demoLabel?: string;
  /** npm package name; its weekly downloads are fetched at build time. */
  npm?: string;
  /** Hand-supplied figure for projects without a public counter. */
  metric?: { value: string; label: string };
  status?: string;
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
  resumeUrl:
    "https://drive.google.com/file/d/1OT9HUP44F-7CoGmz1KzFBlX0Lye4fCoS/view?usp=sharing",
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

// Only projects a visitor can verify through a public link.
// TODO: add the PR preview environments pipeline once it has a public repo or write-up.
export const PROJECTS: ProjectItem[] = [
  {
    title: "market-aggregator",
    pitch:
      "Go service that fans in live exchange WebSocket feeds, normalizes them, and serves the latest market state over HTTP.",
    tags: ["Go", "WebSockets", "Goroutines"],
    repo: "https://github.com/theabgarg/market-aggregator",
    // TODO: replace with a measured throughput figure
    metric: { value: "TODO", label: "msgs/sec sustained" },
  },
  {
    title: "Web Worker order book",
    pitch:
      "Synthetic market feed parsed and aggregated off the main thread. Prototype for an open-source streaming library.",
    tags: ["TypeScript", "Web Workers", "React"],
    demo: "#demo",
    status: "Planned · prototype live on this page",
    // TODO: add repo once the library is published
  },
  {
    title: "minyimg",
    pitch:
      "Concurrent CLI that compresses JPG, PNG, WebP, GIF and SVG, and never writes a file bigger than the original.",
    tags: ["Node.js", "CLI", "sharp", "svgo"],
    repo: "https://github.com/theabgarg/minyimg",
    npm: "minyimg",
    demo: "/projects/minyimg",
    demoLabel: "Before / after",
  },
  {
    title: "a11y-panel",
    pitch:
      "Drop-in React widget that lets visitors adjust type, spacing and contrast, with preferences saved across visits.",
    tags: ["React", "TypeScript", "Accessibility"],
    repo: "https://github.com/theabgarg/a11y-panel",
    npm: "a11y-panel",
    demo: "/projects/a11y-panel",
  },
];
