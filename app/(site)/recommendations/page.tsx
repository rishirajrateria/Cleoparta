import { Cat } from "@/components/cats";
import { PageHero } from "@/components/ui";
import { crumbsLd, JsonLd, meta } from "@/lib/seo";
export const metadata = meta({ title: "Toronto Cat Vets, Rescues and Resources Sarah Trusts", description: "Sarah’s own list of Toronto cat vets, mobile vets, hospice care, rescues, cat behaviour books and websites worth knowing.", path: "/recommendations" });
const crumbs = [{ name: "Vets and rescues", path: "/recommendations" }];
const vets = [
  { n: "Downtown Toronto Cat Clinic", t: "416-479-0142", e: "info@torontocatclinic.com", d: "Sarah’s own vet. It’s cats only, which suits cats who get upset around dogs, and they offer mobile visits." },
  { n: "Toronto Mobile Veterinary Services", t: "647-389-4838", d: "Dr. Tina Chou’s fully mobile practice. Sarah has worked with her." },
  { n: "Midtown Mobile Veterinary Hospice Services", t: "416-817-3572", e: "info@mmvhs.ca", d: "End-of-life care at home. Sarah has turned to them for two of her own cats." },
  { n: "Toronto Animal Procedures and Surgery", t: "647-366-3838", e: "info@tapsvet.com", d: "Dr. Jess Chong’s surgical practice. Sarah worked with her for 5 years and trusts her with her own cats." },
];
export default function Page() {
  return (
    <>
      <JsonLd data={crumbsLd(crumbs)} />
      <PageHero title="Sarah’s little black book" lead="These are the Toronto vets, rescues and cat resources Sarah recommends." crumbs={crumbs} tone="turq" art={<Cat pose="sit" coat="black" collar="#c42a5b" />} />
      <section className="sec"><div className="wrap"><div className="head"><h2>Vets</h2></div><div className="cards">{vets.map((v) => <article key={v.n}><h3>{v.n}</h3><p>{v.d}</p><p><a href={`tel:+1${v.t.replace(/\D/g, "")}`}>{v.t}</a>{v.e && <><br /><a href={`mailto:${v.e}`}>{v.e}</a></>}</p></article>)}</div></div></section>
      <section className="sec lotus"><div className="wrap duo top"><div className="stack"><h2>Rescues</h2><ul className="plain"><li>Toronto Cat Rescue, <a href="tel:+14165388592">416-538-8592</a></li><li>Etobicoke Humane Society</li><li>Team Cat Rescue</li></ul><h2>Good causes</h2><ul className="plain"><li>The Paw Project, working to end declawing</li><li>Panthera</li><li>Snow Leopard Trust</li><li>National Geographic Big Cats Initiative</li></ul></div>
        <div className="stack"><h2>Books</h2><ul className="plain"><li>The Cat Owner’s Manual, David Brunner and Sam Stall</li><li>Is My Cat Crazy?, John C. Wright and Judi Wright Lashnits</li><li>Starting from Scratch, Pam Johnson-Bennett</li><li>Cat vs. Cat, Pam Johnson-Bennett</li><li>The Character of Cats, Stephen Budiansky</li></ul><h2>Online</h2><ul className="plain"><li>Cat Behavior Associates</li><li>Veterinary Partner</li><li>Jackson Galaxy</li><li>Simon’s Cat, for research purposes</li></ul></div></div></section>
    </>
  );
}
