import { PROFILE } from "@/data/profile";
import type { Metadata } from "next";

// A page that sets its own `openGraph` or `twitter` replaces the root layout's
// objects wholesale, so the share image and card type must be repeated here.
const SHARE_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${PROFILE.name} — ${PROFILE.tagline}`,
};

/** Metadata for an inner page: its own title, description, canonical and share cards. */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = `${title} — ${PROFILE.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      type: "article",
      siteName: PROFILE.name,
      locale: "en_US",
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [SHARE_IMAGE],
    },
  };
}

/** schema.org BreadcrumbList for Home → … → the current page. */
export function breadcrumbLd(trail: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: `${PROFILE.siteUrl}${crumb.path === "/" ? "" : crumb.path}`,
    })),
  };
}

export const PERSON_REF = { "@id": `${PROFILE.siteUrl}/#person` };

export function JsonLd({ data }: { data: object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": data }).replace(
          /</g,
          "\\u003c",
        ),
      }}
    />
  );
}
