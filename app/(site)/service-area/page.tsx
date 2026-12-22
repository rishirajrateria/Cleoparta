import Link from "next/link";
import { AreaScene } from "@/components/area-scene";
import { BookCta, PageHero } from "@/components/ui";
import { ZoneMap } from "@/components/zone-map";
import { areas } from "@/content/areas";
import { crumbsLd, JsonLd, meta } from "@/lib/seo";
export const metadata = meta({ title: "Service Area: Toronto Neighbourhoods and the GTA", description: "Find your neighbourhood. Cleopawtra has no travel fee from Royal York Road to Cherry Street, south of Eglinton, and visits much of the GTA for a quoted fee.", path: "/service-area" });
const crumbs = [{ name: "Service area", path: "/service-area" }];
const groups = [{ h: "No travel fee", z: ["free"] }, { h: "On the border, so ask", z: ["edge"] }, { h: "Travel fee by distance", z: ["fee"] }];
export default function Page() {
  return (
    <>
      <JsonLd data={crumbsLd(crumbs)} />
      <PageHero title="Where Sarah roams" lead="There’s no travel fee between Royal York Road and Cherry Street, from the lake up to Eglinton. Farther out, Sarah visits most of the GTA for a fee based on distance." crumbs={crumbs} tone="sky" />
      <section className="sec tight"><div className="wrap"><ZoneMap /><p className="muted note">Tap a paw to open that neighbourhood. The pink zone follows the map Sarah publishes, and its edges are approximate.</p></div></section>
      {groups.map((g) => <section key={g.h} className="sec tight"><div className="wrap"><div className="head"><h2>{g.h}</h2></div><ul className="agrid">{areas.map((a, i) => g.z.includes(a.zone) && <li key={a.slug}><Link href={`/service-area/${a.slug}`}><AreaScene area={a} index={i} /><h3>{a.name}</h3></Link></li>)}</ul></div></section>)}
      <BookCta title="Can’t see your street?" text="Add your nearest intersection when you book, and Sarah will tell you if there’s a fee." coat="brown" />
    </>
  );
}
