import Link from "next/link";
import { areas } from "@/content/areas";
import { services, type Service } from "@/content/services";
import { abs, crumbsLd, faqLd, ID, JsonLd } from "@/lib/seo";
import { Cat, Paw, ServiceArt } from "./cats";
import { BookCta, Faq, PageHero, PhotoStrip, ServiceCard } from "./ui";

export function ServicePage({ s }: { s: Service }) {
  const hub = s.kind === "grooming" ? { name: "Grooming", path: "/grooming" } : { name: "Behaviour", path: "/behaviour-consults" };
  const crumbs = [hub, { name: s.name, path: s.path }];
  const book = `/book?service=${encodeURIComponent(s.name)}`;
  const others = services.filter((o) => o.kind === s.kind && o.slug !== s.slug).slice(0, 3);
  return (
    <>
      <JsonLd data={{ "@graph": [
        { "@type": "Service", "@id": `${abs(s.path)}#service`, name: s.name, serviceType: s.kind === "grooming" ? "Cat grooming" : "Cat behaviour consulting", description: s.answer, url: abs(s.path), provider: { "@id": ID.business }, ...(s.kind === "grooming" && { areaServed: areas.filter((a) => a.zone === "free").map((a) => `${a.name}, Toronto`) }),
          offers: s.prices.filter((p) => /^(from )?\$\d/.test(p.price)).map((p) => ({ "@type": "Offer", name: p.label, priceCurrency: "CAD", ...(p.price.startsWith("from") ? { priceSpecification: { "@type": "PriceSpecification", minPrice: +p.price.replace(/\D/g, ""), priceCurrency: "CAD", valueAddedTaxIncluded: true } } : { price: +p.price.replace(/\D/g, "") }) })) },
        crumbsLd(crumbs), faqLd(s.faq),
      ] }} />
      <PageHero title={s.h1} lead={s.answer} crumbs={crumbs} tone={s.tone} art={<ServiceArt name={s.art} />}><div className="row"><Link href={book} className="btn">Book {s.kind === "grooming" ? "a" : "this"} {s.kind === "grooming" ? s.name.toLowerCase() : "session"}</Link></div></PageHero>
      <section className="sec"><div className="wrap duo top">
        <div><h2>Prices</h2><table className="prices"><caption className="sr">{s.name} prices, HST included</caption><tbody>{s.prices.map((p) => <tr key={p.label}><th scope="row">{p.label}</th><td>{p.price}</td></tr>)}</tbody></table><p className="muted note">HST included. {s.minutes !== "Depends on coat" && s.minutes !== "Short visit" ? `Allow ${s.minutes}.` : "Time depends on the coat."}</p></div>
        <div><h2>Good for</h2><ul className="ticks-list">{s.goodFor.map((x) => <li key={x}><Paw />{x}</li>)}</ul></div>
      </div></section>
      <section className="sec sky wave"><div className="wrap"><div className="head"><h2>How it goes</h2></div><ol className="path">{s.steps.map((x, i) => <li key={x.h}><div className="play"><Cat pose={(["peek", "loaf", "sit"] as const)[i]} coat={(["calico", "tuxedo", "cream"] as const)[i]} mood={i === 2 ? "happy" : "open"} /></div><h3>{x.h}</h3><p>{x.p}</p></li>)}</ol></div></section>
      <section className="sec"><div className="wrap"><div className="head"><h2>{s.slug === "lion-cut" ? "Fresh from the groomer" : "Some cats Sarah knows"}</h2></div><PhotoStrip ids={s.photos} /></div></section>
      <section className="sec goldbg"><div className="wrap duo top"><div className="stack"><h2>{s.know.h}</h2><p className="lead">{s.know.p}</p></div><div><h2 className="sr">Questions about {s.name.toLowerCase()}</h2><Faq items={s.faq} /></div></div></section>
      <section className="sec"><div className="wrap"><div className="head"><h2>Also on the menu</h2></div><div className="bento three">{others.map((o) => <ServiceCard key={o.slug} s={o} />)}</div></div></section>
      <BookCta title={`Book ${s.kind === "grooming" ? "your cat in" : "a session"}`} text={s.kind === "grooming" ? "Tell Sarah about your cat and pick a day. It takes about two minutes." : "Most sessions happen by video, so you can join from anywhere."} href={book} coat="grey" />
    </>
  );
}
