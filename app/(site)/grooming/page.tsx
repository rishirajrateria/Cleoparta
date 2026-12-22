import Link from "next/link";
import { ServiceArt } from "@/components/cats";
import { BookCta, PageHero, ServiceCard } from "@/components/ui";
import { grooming } from "@/content/services";
import { abs, crumbsLd, JsonLd, meta } from "@/lib/seo";
export const metadata = meta({ title: "Cat Grooming Prices in Toronto: Cuts, Baths and Nails", description: "Every Cleopawtra cat grooming price in one place. Nail trims $45, brushing $80, baths $120 and lion cuts $125, all done in your Toronto home, HST included.", path: "/grooming" });
const crumbs = [{ name: "Grooming", path: "/grooming" }];
export default function Page() {
  return (
    <>
      <JsonLd data={{ "@graph": [crumbsLd(crumbs), { "@type": "ItemList", itemListElement: grooming.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name, url: abs(s.path) })) }] }} />
      <PageHero title="Cat grooming, from nails to manes" lead="In-home cat grooming starts at $45 for a nail trim and $125 for a lion cut. Every price includes HST." crumbs={crumbs} tone="lotus" art={<ServiceArt name="lion" />}><Link className="btn" href="/book">Book a visit</Link></PageHero>
      <section className="sec"><div className="wrap"><h2 className="sr">Grooming services</h2><div className="bento three">{grooming.map((s) => <ServiceCard key={s.slug} s={s} />)}</div></div></section>
      <section className="sec goldbg"><div className="wrap"><div className="head"><h2>The full price list</h2><p className="muted">Prices as of August 1, 2026, HST included.</p></div>
        <div className="pricegrid">{grooming.map((s) => <div key={s.slug}><h3><Link href={s.path}>{s.name}</Link></h3><table className="prices"><caption className="sr">{s.name}</caption><tbody>{s.prices.map((p) => <tr key={p.label}><th scope="row">{p.label}</th><td>{p.price}</td></tr>)}</tbody></table></div>)}</div></div></section>
      <section className="sec"><div className="wrap duo"><div className="stack"><h2>Cat hates being groomed?</h2><p className="lead">Sarah is a behaviour consultant too. She can teach you how to make brushing and nail trims less of a battle.</p><Link className="btn gold" href="/behaviour-consults/grooming-desensitization">See the training plan</Link></div><ServiceArt name="brush" /></div></section>
      <BookCta title="Not sure what to pick?" text="Choose your best guess and describe the coat in your notes. Sarah will sort it out with you." />
    </>
  );
}
