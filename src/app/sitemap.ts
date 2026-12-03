import { PROFILE } from "@/data/profile";
import type { MetadataRoute } from "next";

// No lastModified: a build timestamp on every URL teaches Google to ignore it.
// changefreq and priority are ignored by Google, so they are left out too.
const PATHS = ["", "/demo", "/projects/a11y-panel", "/projects/minyimg"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({ url: `${PROFILE.siteUrl}${path}` }));
}
