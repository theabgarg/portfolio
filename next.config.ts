import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ['http://localhost:3000'],
  poweredByHeader: false,
  // Stop `next dev` from rewriting AGENTS.md (it is hand-written).
  agentRules: false,
  images: {
    // AVIF first: roughly half the bytes of JPEG for the portrait.
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async headers() {
    return [
      {
        // Static files in /public don't have hashed names, so cache for a week, not forever.
        source: "/:file(grain\\.png|images/.*|showcase/.*)",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      },
    ];
  },
};

export default nextConfig;
