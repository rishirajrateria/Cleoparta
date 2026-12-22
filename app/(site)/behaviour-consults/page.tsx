import Link from "next/link";
import { Cat, ServiceArt, type ArtName } from "@/components/cats";
import { BookCta, PageHero, ServiceCard } from "@/components/ui";
import { behaviour } from "@/content/services";
import { abs, crumbsLd, JsonLd, meta } from "@/lib/seo";
export const metadata = meta({ title: "Cat Behaviour Help: Litter Box, Scratching and More", description: "Video cat behaviour consults with a Toronto groomer who studied feline behaviour. Litter box, scratching, meowing and fighting cats. Sessions are $120.", path: "/behaviour-consults" });
const crumbs = [{ name: "Behaviour", path: "/behaviour-consults" }];
const signs: { art: ArtName; h: string; p: string; href: string }[] = [
  { art: "sanitary", h: "Missing the litter box", p: "Check the box, its spot and the number of them.", href: "/blog/litter-box-problems" },
  { art: "behaviour", h: "Shredding the sofa", p: "Find a post your cat likes better.", href: "/blog/choosing-a-scratching-post" },
  { art: "sitting", h: "Bored indoors", p: "Turn dinner into a hunt.", href: "/blog/cat-food-puzzles" },
];
export default function Page() {
  return (
    <>
      <JsonLd data={{ "@graph": [crumbsLd(crumbs), { "@type": "ItemList", itemListElement: behaviour.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name, url: abs(s.path) })) }] }} />
      <PageHero title="Your cat isn’t being bad" lead="Something’s bothering them, and Sarah can help you work out what. Sessions are $120 with tax, usually by video, and you get a written plan." crumbs={crumbs} tone="turq" art={<ServiceArt name="behaviour" />}><Link className="btn" href="/book?service=Behaviour%20consult">Book a consult</Link></PageHero>
      <section className="sec"><div className="wrap"><div className="head"><h2>Pick a session</h2></div><div className="bento pairs">{behaviour.map((s) => <ServiceCard key={s.slug} s={s} big />)}</div></div></section>
      <section className="sec lotus"><div className="wrap"><div className="head"><h2>Try this first, for free</h2></div><div className="path">{signs.map((x) => <div key={x.h}><ServiceArt name={x.art} /><h3><Link href={x.href}>{x.h}</Link></h3><p>{x.p}</p></div>)}</div></div></section>
      <section className="sec"><div className="wrap duo"><Cat pose="loaf" coat="tuxedo" /><div className="stack"><h2>Who you’ll talk to</h2><p className="lead">Sarah earned her certificate in Feline Behaviour Science and Technology from the Companion Animal Sciences Institute in 2024, and she’s a supporting member of the IAABC.</p><Link href="/about">More about Sarah</Link></div></div></section>
      <BookCta title="Let’s figure it out" text="Tell Sarah what’s been happening and choose a day for your call." href="/book?service=Behaviour%20consult" label="Book a consult" coat="siamese" pose="sit" />
    </>
  );
}
