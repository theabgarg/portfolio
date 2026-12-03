import CursorBuddy from "@/components/CursorBuddy";
import ThemeProvider from "@/components/ThemeProvider";
import { PROFILE } from "@/data/profile";
import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, IBM_Plex_Mono, Jost } from "next/font/google";
import Script from "next/script";
import "./globals.css";

// Only what the design uses: one serif weight (plus its italic), the variable sans,
// and a mono that only the lazy-loaded demo and project pages need.
const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

// Not preloaded: the portrait is the LCP on phones and shouldn't share bandwidth with body
// text. next/font's metric-matched fallback keeps the swap from shifting layout.
const body = Jost({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  preload: false,
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-plex-mono",
  display: "swap",
  preload: false,
});

const SITE_URL = PROFILE.siteUrl;
const SITE_TITLE = "Abhishek Garg — Frontend Engineer, Real-Time Trading UIs";
const SITE_DESCRIPTION =
  "Abhishek Garg is a frontend engineer at SMC Global Securities building real-time trading UIs with React, TypeScript and Web Workers. Demos, projects, resume.";

// The Open Graph / Twitter image comes from ./opengraph-image.tsx.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s — ${PROFILE.name}` },
  description: SITE_DESCRIPTION,
  applicationName: PROFILE.name,
  keywords: [
    "Abhishek Garg",
    "theabgarg",
    "Frontend Engineer",
    "Frontend Developer",
    "React Developer",
    "TypeScript Developer",
    "Real-time trading UI",
    "Web Workers",
    "WebSockets",
    "SMC Global Securities",
  ],
  authors: [{ name: PROFILE.name, url: SITE_URL }],
  creator: PROFILE.name,
  category: "technology",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: "profile",
    firstName: "Abhishek",
    lastName: "Garg",
    username: PROFILE.githubUsername,
    url: SITE_URL,
    siteName: PROFILE.name,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b0a08" },
    { media: "(prefers-color-scheme: light)", color: "#f4efe4" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');document.documentElement.classList.toggle('light',t==='light')}catch(e){document.documentElement.classList.remove('light')}})()`,
          }}
        />
      </head>
      <body className="antialiased">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <ThemeProvider>
          {children}
          <CursorBuddy />
        </ThemeProvider>
      </body>
    </html>
  );
}
