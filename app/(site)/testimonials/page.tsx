import { Cat, COATS, type CoatName } from "@/components/cats";
import { BookCta, PageHero } from "@/components/ui";
import { reviews } from "@/content/reviews";
import { crumbsLd, JsonLd, meta } from "@/lib/seo";
export const metadata = meta({ title: "Client Testimonials", description: "What Toronto cat owners say about Sarah at Cleopawtra: patient with nervous cats, great with knots and very good at lion cuts.", path: "/testimonials" });
const crumbs = [{ name: "Testimonials", path: "/testimonials" }];
const coats = Object.keys(COATS) as CoatName[];
export default function Page() {
  return (
    <>
      <JsonLd data={crumbsLd(crumbs)} />
      <PageHero title="Kind words from cat people" lead="The cats declined to comment, so here are their humans." crumbs={crumbs} tone="gold" art={<Cat pose="sit" coat="cream" queen />} />
      <section className="sec"><div className="wrap masonry">{reviews.map((r, i) => <figure key={r.name} className={`t-${["lotus", "sky", "gold", "turq"][i % 4]}`}><blockquote><p>{r.text}</p></blockquote><figcaption><Cat pose="peek" coat={coats[i]} />{r.name}{r.cat && ` and ${r.cat}`}</figcaption></figure>)}</div></section>
      <BookCta title="Your cat could be next" text="Pick a service, pick a day and let Sarah work her charm." coat="white" />
    </>
  );
}
