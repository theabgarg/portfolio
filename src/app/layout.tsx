import ThemeProvider from "@/components/ThemeProvider";
import { PROFILE } from "@/data/profile";
import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

const SITE_URL = "https://theabgarg.com";
const SITE_TITLE = "Abhishek Garg — Frontend Engineer, Real-Time Trading UIs";
const SITE_DESCRIPTION =
  "Abhishek Garg is a frontend engineer building real-time trading interfaces with React, TypeScript, and Web Workers.";

// The Open Graph / Twitter image comes from ./opengraph-image.tsx.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "Abhishek Garg",
    "theabgarg",
    "Frontend Engineer",
    "Real-time trading UI",
    "React",
    "TypeScript",
    "Web Workers",
    "WebSockets",
  ],
  authors: [{ name: PROFILE.name, url: SITE_URL }],
  alternates: { canonical: "/" },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: "website",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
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
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
