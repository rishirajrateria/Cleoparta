import type { MetadataRoute } from "next";
import { areas } from "@/content/areas";
import { posts } from "@/content/blog";
import { services } from "@/content/services";
import { abs } from "@/lib/seo";
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/grooming", "/behaviour-consults", "/service-area", "/book", "/about", "/faq", "/policies", "/testimonials", "/kitty-photos", "/recommendations", "/blog", ...services.map((s) => s.path), ...areas.map((a) => `/service-area/${a.slug}`)];
  return [...pages.map((p) => ({ url: abs(p) })), ...posts.map((p) => ({ url: abs(`/blog/${p.slug}`), lastModified: p.modified }))];
}
