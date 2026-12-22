import Image from "next/image";
import Link from "next/link";
import { Cat } from "@/components/cats";
import { PageHero } from "@/components/ui";
import { posts } from "@/content/blog";
import { nice } from "@/lib/dates";
import { crumbsLd, JsonLd, meta } from "@/lib/seo";
export const metadata = meta({ title: "Mewsings: a Cat Care Blog", description: "Practical cat advice from Toronto groomer and behaviour consultant Sarah Wendling: litter boxes, pills, matting, scratching posts, catios and more.", path: "/blog" });
const crumbs = [{ name: "Blog", path: "/blog" }];
export default function Page() {
  return (
    <>
      <JsonLd data={crumbsLd(crumbs)} />
      <PageHero title="Mewsings" lead="Sarah writes about life with cats. Jake helps, mostly by sitting on the keyboard." crumbs={crumbs} tone="lotus" art={<Cat pose="loaf" coat="grey" />} />
      <section className="sec"><div className="wrap posts">{posts.map((p, i) => <article key={p.slug} className={i === 0 ? "first" : ""}><div className={`thumb t-${["gold", "sky", "turq", "lotus"][i % 4]}`}>{p.cover ? <Image src={p.cover.src} width={p.cover.w} height={p.cover.h} alt="" sizes="(max-width: 700px) 92vw, 380px" /> : <Cat pose={i % 2 ? "roll" : "peek"} coat={i % 2 ? "ginger" : "black"} />}</div><h2><Link href={`/blog/${p.slug}`}>{p.metaTitle}</Link></h2><p>{p.excerpt}</p><time dateTime={p.date} className="muted">{nice(p.date, { year: "numeric", month: "long", day: "numeric" })}</time></article>)}</div></section>
    </>
  );
}
