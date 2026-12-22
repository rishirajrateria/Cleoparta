import type { Metadata } from "next";
import { site } from "@/content/site";
import type { QA } from "@/content/services";

const OG = { url: "/og.jpg", width: 1200, height: 630, alt: "Illustrated cats lounging among pyramids in front of the Toronto skyline" };

export function meta({ title, description, path, type = "website" }: { title: string; description: string; path: string; type?: "website" | "article" }): Metadata {
  return {
    title, description, alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, locale: "en_CA", type, images: [OG] },
    twitter: { card: "summary_large_image", title, description, images: [OG.url] },
  };
}
export const abs = (p: string) => `${site.url}${p === "/" ? "" : p}`;
export const ID = { business: `${site.url}/#business`, sarah: `${site.url}/#sarah`, site: `${site.url}/#website` };

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }} />;
}
export const crumbsLd = (items: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "/" }, ...items].map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: abs(c.path) })),
});
export const faqLd = (items: QA[]) => ({ "@type": "FAQPage", mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) });
