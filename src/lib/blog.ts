import { PROFILE } from "@/data/profile";

export interface BlogPost {
  title: string;
  url: string;
  date: string;
  description: string;
}

const FEED_URL = `${PROFILE.links.blog}/rss.xml`;
const FEATURED_URL = `${PROFILE.links.blog}/from-lag-to-liquid-how-we-unclogged-our-real-time-app-with-web-workers`;

// Used when the feed can't be reached at build/revalidate time.
const FALLBACK_POSTS: BlogPost[] = [
  {
    title: "From Lag to Liquid: How We Unclogged Our Real-Time App with Web Workers",
    url: FEATURED_URL,
    date: "2025-09-27T12:16:25Z",
    description:
      "Imagine this: you're building a real-time trading platform. The data streams in, charts flicker, and numbers update every millisecond.",
  },
  {
    title: "Version Control System: The origin",
    url: `${PROFILE.links.blog}/version-control-system-the-origin`,
    date: "2026-01-19T11:59:53Z",
    description:
      'Discover the evolution of version control systems from the "copy-paste-rename" era to modern distributed version control like Git.',
  },
  {
    title: "Under the Hood: How Modern JavaScript Engines Achieve High Performance",
    url: `${PROFILE.links.blog}/under-the-hood-how-modern-javascript-engines-achieve-high-performance`,
    date: "2025-09-17T09:03:35Z",
    description:
      "JavaScript is at the heart of modern web development, powering everything from massive, complex frameworks to enterprise-level Node.js services.",
  },
  {
    title: "Variables vs. State in React.js: Why State Rules the UI",
    url: `${PROFILE.links.blog}/variables-vs-state-in-reactjs-why-state-rules-the-ui`,
    date: "2023-02-01T13:04:04Z",
    description:
      "If you've spent any time learning React.js, you've likely encountered the concept of state.",
  },
];

function decodeEntities(value: string): string {
  return value
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&amp;/g, "&");
}

function readTag(item: string, tag: string): string {
  const match = item.match(
    new RegExp(`<${tag}>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</${tag}>`),
  );
  return match ? decodeEntities(match[1].trim()) : "";
}

function parseFeed(xml: string): BlogPost[] {
  const items = xml.match(/<item>[\s\S]*?<\/item>/g) ?? [];
  return items
    .map((item) => ({
      title: readTag(item, "title"),
      url: readTag(item, "link"),
      date: new Date(readTag(item, "pubDate")).toISOString(),
      description: readTag(item, "description"),
    }))
    .filter((post) => post.title && post.url.startsWith(PROFILE.links.blog));
}

/** Featured post first, then the rest newest first. */
export async function getPosts(): Promise<BlogPost[]> {
  let posts = FALLBACK_POSTS;
  try {
    const res = await fetch(FEED_URL, { next: { revalidate: 60 * 60 * 24 } });
    if (res.ok) {
      const parsed = parseFeed(await res.text());
      if (parsed.length > 0) posts = parsed;
    }
  } catch {
    // Keep the fallback list; the homepage must never fail on the blog.
  }

  return [...posts].sort((a, b) => {
    if (a.url === FEATURED_URL) return -1;
    if (b.url === FEATURED_URL) return 1;
    return b.date.localeCompare(a.date);
  });
}

export function formatPostDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
