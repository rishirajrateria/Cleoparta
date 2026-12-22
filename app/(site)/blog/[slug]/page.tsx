import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookCta, PageHero } from "@/components/ui";
import { posts } from "@/content/blog";
import { nice } from "@/lib/dates";
import { abs, crumbsLd, ID, JsonLd, meta } from "@/lib/seo";
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));
const find = async (p: P["params"]) => { const { slug } = await p; return posts.find((x) => x.slug === slug); };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = await find(params);
  return p ? meta({ title: p.metaTitle, description: p.excerpt, path: `/blog/${p.slug}`, type: "article" }) : {};
}
const NEXT: Record<string, [string, string]> = { "litter-box-problems": ["/behaviour-consults/full-consult", "Still stuck on the litter box?"], "hidden-cat-matting": ["/grooming/mat-removal", "Found a mat?"], "senior-cat-arthritis": ["/behaviour-consults/senior-cat-care", "Caring for an older cat?"], "choosing-a-scratching-post": ["/behaviour-consults/full-consult", "Sofa still losing?"], "why-not-to-declaw": ["/grooming/nail-trim", "Try a nail trim instead"], "ban-declawing-ontario": ["/grooming/nail-trim", "Keep claws tidy the kind way"] };
export default async function Page({ params }: P) {
  const p = await find(params);
  if (!p) notFound();
  const path = `/blog/${p.slug}`, crumbs = [{ name: "Blog", path: "/blog" }, { name: p.metaTitle, path }];
  const i = posts.indexOf(p), more = [1, 2, 3].map((n) => posts[(i + n) % posts.length]);
  const [href, ask] = NEXT[p.slug] ?? ["/behaviour-consults", "Want help with your own cat?"];
  return (
    <>
      <JsonLd data={{ "@graph": [{ "@type": "BlogPosting", headline: p.title, description: p.excerpt, datePublished: p.date, dateModified: p.modified, author: { "@id": ID.sarah }, publisher: { "@id": ID.business }, mainEntityOfPage: abs(path), image: p.cover ? abs(p.cover.src) : abs("/og.jpg") }, crumbsLd(crumbs)] }} />
      <article>
        <PageHero title={p.title} lead={p.excerpt} crumbs={crumbs} tone={["gold", "sky", "turq", "lotus"][i % 4]}><p>By <Link href="/about">Sarah Wendling</Link>, <time dateTime={p.date}>{nice(p.date, { year: "numeric", month: "long", day: "numeric" })}</time></p></PageHero>
        <div className="wrap prose post">{p.blocks.map((b, n) => b.t === "img" ? <Image key={n} src={b.src} width={b.w} height={b.h} alt={b.alt} sizes="(max-width: 760px) 92vw, 700px" /> : "items" in b ? <b.t key={n}>{b.items.map((h, k) => <li key={k} dangerouslySetInnerHTML={{ __html: h }} />)}</b.t> : <b.t key={n} dangerouslySetInnerHTML={{ __html: b.h }} />)}</div>
      </article>
      <section className="sec tight lotus"><div className="wrap"><h2 className="gap">Keep reading</h2><ul className="chips">{more.map((m) => <li key={m.slug}><Link href={`/blog/${m.slug}`}>{m.metaTitle}</Link></li>)}</ul></div></section>
      <BookCta title={ask} text="Sarah can help, at your home or by video." href={href} label="See how" coat="brown" />
    </>
  );
}
