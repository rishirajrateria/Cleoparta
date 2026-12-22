import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AreaScene } from "@/components/area-scene";
import { Cat, COATS, Paw, ServiceArt, type CoatName } from "@/components/cats";
import { BookCta, Crumbs, Faq, Pic } from "@/components/ui";
import { ZoneMap } from "@/components/zone-map";
import { areaBySlug, areas } from "@/content/areas";
import { bySlug } from "@/content/services";
import { abs, crumbsLd, faqLd, ID, JsonLd, meta } from "@/lib/seo";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => areas.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const a = areaBySlug((await params).slug);
  return a ? meta({ title: `Cat Grooming in ${a.name}, at Home`, description: a.meta, path: `/service-area/${a.slug}` }) : {};
}
const FEE = { free: "No travel fee here", edge: "On the no-fee border", fee: "Travel fee by distance" };

export default async function Page({ params }: P) {
  const a = areaBySlug((await params).slug);
  if (!a) notFound();
  const i = areas.indexOf(a), pick = bySlug(a.pick.slug), path = `/service-area/${a.slug}`;
  const crumbs = [{ name: "Service area", path: "/service-area" }, { name: a.name, path }];
  const coat = (Object.keys(COATS) as CoatName[])[(i * 5) % 9];
  const book = `/book?area=${encodeURIComponent(a.name)}`;
  return (
    <>
      <JsonLd data={{ "@graph": [{ "@type": "Service", "@id": `${abs(path)}#service`, name: `Cat grooming in ${a.name}`, serviceType: "Mobile cat grooming", description: a.meta, url: abs(path), provider: { "@id": ID.business }, areaServed: { "@type": "Place", name: `${a.name}, Ontario, Canada`, geo: { "@type": "GeoCoordinates", latitude: a.lat, longitude: a.lng } } }, crumbsLd(crumbs), faqLd(a.faq)] }} />
      <section className="ahero"><AreaScene area={a} index={i} /><div className="wrap"><div className="acard stack"><Crumbs items={crumbs} /><h1>{a.h1}</h1><p className="lead">{a.intro}</p><div className="row"><Link className="btn" href={book}>Book in {a.name.split(" & ")[0]}</Link><span className={`fee ${a.zone}`}><Paw />{FEE[a.zone]}</span></div></div></div></section>
      <section className="sec"><div className="wrap duo"><div className="stack"><h2>{a.home.h}</h2><p className="lead">{a.home.p}</p></div><Pic id={a.photo} sizes="(max-width: 800px) 90vw, 480px" /></div></section>
      <section className={`sec t-${pick.tone}`}><div className="wrap duo"><ServiceArt name={pick.art} /><div className="stack"><h2>Our pick: {pick.name.toLowerCase()}</h2><p className="lead">{a.pick.why}</p><div className="row"><Link className="btn gold" href={pick.path}>{pick.name}, {pick.startsAt && "from "}${pick.from}</Link><Link href="/grooming">All grooming</Link></div></div></div></section>
      <section className="sec"><div className="wrap duo top"><div><h2 className="gap">Asked around here</h2><Faq items={a.faq} /></div><div><ZoneMap current={a.slug} /><h2 className="near-h">Close by</h2><ul className="chips">{a.near.map((n) => <li key={n}><Link href={`/service-area/${n}`}>{areaBySlug(n)!.name}</Link></li>)}</ul></div></div></section>
      <BookCta title={`Save a spot for your ${a.name.split(" & ")[0]} cat`} text={a.zone === "fee" ? "You’ll see the full price, travel included, before anything is final." : "Pick a day and Sarah will write back to confirm."} href={book} coat={coat} pose={(["roll", "sit", "loaf", "sleep"] as const)[i % 4]} />
    </>
  );
}
