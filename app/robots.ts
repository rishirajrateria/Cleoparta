import type { MetadataRoute } from "next";
import { site } from "@/content/site";
/* Search engines and AI assistants are all welcome. /admin is kept out of results with a noindex header. */
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }, { userAgent: ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "Google-Extended", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Applebot-Extended", "Bingbot", "CCBot", "meta-externalagent"], allow: "/", disallow: "/api/" }], sitemap: `${site.url}/sitemap.xml` };
}
