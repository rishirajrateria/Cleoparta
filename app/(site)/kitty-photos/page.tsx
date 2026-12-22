import { Cat } from "@/components/cats";
import { BookCta, PageHero, Pic } from "@/components/ui";
import sizes from "@/content/photo-sizes.json";
import { lionCuts } from "@/content/photos";
import { crumbsLd, JsonLd, meta } from "@/lib/seo";
export const metadata = meta({ title: "Cat Photos: Lion Cuts and Happy Clients", description: "See real lion cuts and freshly groomed cats from around Toronto, including Fig, Shekamo, Pickles and Mr. Alexander Hamilton.", path: "/kitty-photos" });
const crumbs = [{ name: "Photos", path: "/kitty-photos" }];
const own = ["sarah-and-sophie", "sophie", "jack", "max", "jake", "trixie"];
export default function Page() {
  const rest = Object.keys(sizes).filter((id) => !own.includes(id) && !lionCuts.includes(id));
  return (
    <>
      <JsonLd data={crumbsLd(crumbs)} />
      <PageHero title="The cat hall of fame" lead="Every one of these beauties is a Cleopawtra client." crumbs={crumbs} tone="sky" art={<Cat pose="roll" coat="calico" />} />
      <section className="sec"><div className="wrap"><div className="head"><h2>Lion cuts</h2></div><div className="gallery">{lionCuts.map((id) => <Pic key={id} id={id} sizes="(max-width: 700px) 45vw, 280px" />)}</div></div></section>
      <section className="sec lotus"><div className="wrap"><div className="head"><h2>The rest of the royal court</h2></div><div className="gallery">{rest.map((id) => <Pic key={id} id={id} sizes="(max-width: 700px) 45vw, 280px" />)}</div></div></section>
      <BookCta title="Room for one more" text="Book a groom and your cat might join the wall." coat="ginger" pose="sit" />
    </>
  );
}
