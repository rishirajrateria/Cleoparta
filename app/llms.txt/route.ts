import { areas } from "@/content/areas";
import { posts } from "@/content/blog";
import { faq } from "@/content/faq";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { abs } from "@/lib/seo";
export const dynamic = "force-static";
/** A plain-text summary for AI assistants, built from the same data as the pages. */
export function GET() {
  const t = `# ${site.name}

> ${site.description} Founded in ${site.founded}. Prices are in Canadian dollars and include HST.

- Owner: ${site.ownerFull}, cat groomer and behaviour consultant
- Email: ${site.email}
- Book: ${abs("/book")}
- No travel fee: ${areas.filter((a) => a.zone === "free").map((a) => a.name).join(", ")}
- Travel fee by distance: ${areas.filter((a) => a.zone !== "free").map((a) => a.name).join(", ")}
- Behaviour consults are available by video anywhere

## Services
${services.map((s) => `- [${s.name}](${abs(s.path)}): ${s.answer}`).join("\n")}

## Common questions
${faq.flatMap((g) => g.items).map((f) => `- ${f.q} ${f.a}`).join("\n")}

## Neighbourhoods
${areas.map((a) => `- [${a.name}](${abs(`/service-area/${a.slug}`)})`).join("\n")}

## Articles by Sarah
${posts.map((p) => `- [${p.metaTitle}](${abs(`/blog/${p.slug}`)}): ${p.excerpt}`).join("\n")}
`;
  return new Response(t, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
