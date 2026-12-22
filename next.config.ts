import type { NextConfig } from "next";
import { oldPaths } from "./content/blog";

const security = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const config: NextConfig = {
  poweredByHeader: false,
  agentRules: false,
  images: { formats: ["image/avif", "image/webp"], minimumCacheTTL: 2678400 },
  /* Every page of the old site points at its new home, so rankings and links carry over. */
  async redirects() {
    const moved: Record<string, string> = {
      "/home": "/", "/services": "/grooming", "/about-cleopawtra": "/about", "/faq-1": "/faq", "/faq-general": "/faq", "/faq-grooming": "/faq", "/faq-behaviour": "/behaviour-consults/full-consult",
      "/book-grooming": "/book", "/behaviour-booking": "/book", "/thank-you": "/book", "/404notfound": "/", ...oldPaths,
    };
    return Object.entries(moved).map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  async headers() {
    return [
      { source: "/:path*", headers: security },
      { source: "/admin/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }, { key: "Cache-Control", value: "no-store" }] },
      { source: "/:path*", has: [{ type: "host", value: "(.*)\\.vercel\\.app" }], headers: [{ key: "X-Robots-Tag", value: "noindex" }] }, // Only the real domain belongs in search results.
    ];
  },
};
export default config;
