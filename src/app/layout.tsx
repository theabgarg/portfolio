import ThemeProvider from "@/components/ThemeProvider";
import { PROFILE } from "@/data/profile";
import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

const SITE_TITLE = "Abhishek Garg — Frontend Engineer, Real-Time Trading UIs";
const SITE_DESCRIPTION =
  "Abhishek Garg is a frontend engineer building real-time trading interfaces with React, TypeScript, and Web Workers.";

export const metadata: Metadata = {
  metadataBase: new URL("https://theabgarg.com"),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "Software Engineer",
    "Abhishek Garg",
    "theabgarg",
    "Web Developer",
    "React",
    "Next.js",
    "Golang",
  ],
  authors: [{ name: PROFILE.name }],
  alternates: { canonical: "/" },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: "website",
    url: "https://theabgarg.com",
    siteName: "Abhishek Portfolio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: SITE_TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og-image.jpg"],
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
