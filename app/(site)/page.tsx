import type { Metadata } from "next";
import Link from "next/link";
import { Cat, Paw } from "@/components/cats";
import { HeroScene } from "@/components/hero-scene";
import { BookCta, NapToggle, PhotoRibbon, Pic, ServiceCard } from "@/components/ui";
import { ZoneMap } from "@/components/zone-map";
import { reviews } from "@/content/reviews";
import { bySlug } from "@/content/services";
import { site } from "@/content/site";
import { meta } from "@/lib/seo";

export const metadata: Metadata = { ...meta({ title: "Mobile Cat Grooming Toronto, at Home | Cleopawtra", description: "Cat grooming at your home in Toronto, by a groomer who only does cats. Lion cuts $125, baths $120, nail trims $45, tax included. Book a visit online.", path: "/" }), title: { absolute: "Mobile Cat Grooming Toronto, at Home | Cleopawtra" } };

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-copy"><h1>Toronto cat grooming that comes to you</h1><p className="lead">Sarah grooms cats, only cats, in their own homes. No carrier, no dogs, no drama.</p><div className="row"><Link className="btn" href="/book">Book a visit</Link><Link className="btn ghost" href="/grooming">See prices</Link></div></div>
        <NapToggle /><HeroScene />
      </section>
      <PhotoRibbon ids={["ollie", "sheldon", "harold", "cali", "boots", "cookie", "percy", "rumble", "eric-and-alex", "lili", "pearl", "neelo", "storm", "kitty-girl"]} />

      <section className="sec" aria-labelledby="svc"><div className="wrap">
        <div className="head"><h2 id="svc">What does your cat need?</h2></div>
        <div className="bento">{["lion-cut", "nail-trim", "bath", "mat-removal", "full-consult", "brushing", "sanitary-trim", "new-cat", "senior-cat-care"].map((s, i) => <ServiceCard key={s} s={bySlug(s)} big={i === 0 || i === 4 || i === 8} />)}</div>
        <p className="muted note">Prices include HST. <Link href="/behaviour-consults">See all behaviour sessions</Link>.</p>
      </div></section>

      <section className="sec sky wave" aria-labelledby="how"><div className="wrap">
        <div className="head"><h2 id="how">Your cat’s easiest appointment ever</h2></div>
        <ol className="path">
          <li><div className="play"><Cat pose="peek" coat="siamese" /></div><h3>Book</h3><p>Choose a service and a day. Sarah emails to confirm the time and price.</p></li>
          <li><div className="play"><Cat pose="loaf" coat="black" /></div><h3>Stay in</h3><p>She comes to you with her kit. A bathroom is all the salon she needs.</p></li>
          <li><div className="play"><Cat pose="sit" coat="ginger" mood="happy" collar="#12b8a6" /></div><h3>Strut</h3><p>Nails take 5 to 10 minutes and a lion cut 30 to 60. Treats to follow.</p></li>
        </ol>
      </div></section>

      <section className="sec" aria-labelledby="cuts"><div className="wrap">
        <div className="head"><h2 id="cuts">Real clients, real manes</h2></div>
        <div className="wall">{["pickles", "shekamo", "fig", "abby", "ginger", "alexander-hamilton", "angus", "daisy", "butters", "minerva"].map((id) => <Pic key={id} id={id} sizes="(max-width: 700px) 60vw, 420px" />)}</div>
        <p className="note"><Link href="/kitty-photos">See more cats</Link></p>
      </div></section>

      <section className="sec goldbg" aria-labelledby="sarah"><div className="wrap duo">
        <div className="polaroids"><Pic id="sarah-and-sophie" sizes="360px" caption={false} /><Pic id="jake" sizes="260px" /><Pic id="trixie" sizes="260px" /></div>
        <div className="stack"><h2 id="sarah">Meet Sarah, and her staff</h2><p className="lead">Sarah Wendling has worked with cats since {site.founded}. She’s a groomer who also studied feline behaviour, so she reads your cat while she trims.</p>
          <ul className="badges"><li><Paw />Fear Free groomer program</li><li><Paw />Feline behaviour certificate, 2024</li><li><Paw />IAABC supporting member</li><li><Paw />Former vet clinic assistant</li></ul>
          <Link className="btn gold" href="/about">Meet the team</Link></div>
      </div></section>

      <section className="sec" aria-labelledby="area"><div className="wrap duo map">
        <div className="stack"><h2 id="area">Is your cat in the pink?</h2><p className="lead">Inside the pink zone there’s no travel fee. Outside it, Sarah still visits most of the GTA for a fee based on distance.</p><Link className="btn" href="/service-area">Find your neighbourhood</Link></div>
        <ZoneMap />
      </div></section>

      <section className="sec lotus" aria-labelledby="rev"><div className="wrap">
        <div className="head"><h2 id="rev">Approved by their humans</h2></div>
        <div className="bubbles">{[reviews[1], reviews[2], reviews[8]].map((r, i) => <figure key={r.name}><blockquote><p>{r.text}</p></blockquote><figcaption><div className="play"><Cat pose="peek" coat={(["white", "grey", "calico"] as const)[i]} /></div>{r.name}{r.cat && `, ${r.cat}’s human`}</figcaption></figure>)}</div>
        <p className="note"><Link href="/testimonials">Read more testimonials</Link></p>
      </div></section>
      <BookCta title="Ready when your cat is" text="Sarah is often booked 2 to 8 weeks ahead, so save your spot now." />
    </>
  );
}
