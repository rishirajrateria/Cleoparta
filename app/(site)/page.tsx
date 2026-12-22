import type { Metadata } from "next";
import Link from "next/link";
import { Cat, Paw, ServiceArt } from "@/components/cats";
import { HeroScene } from "@/components/hero-scene";
import { BookCta, NapToggle, PhotoRibbon, Pic, ServiceCard } from "@/components/ui";
import { ZoneMap } from "@/components/zone-map";
import { reviews } from "@/content/reviews";
import { behaviour, bySlug } from "@/content/services";
import { site } from "@/content/site";
import { meta } from "@/lib/seo";

export const metadata: Metadata = { ...meta({ title: "Cat Grooming and Behaviour Help Toronto | Cleopawtra", description: "At-home cat grooming and cat behaviour consults in Toronto. Lion cuts $125, nail trims $45, behaviour sessions $120, tax included. Book online.", path: "/" }), title: { absolute: "Cat Grooming and Behaviour Help Toronto | Cleopawtra" } };

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-copy"><h1>Toronto cat grooming and behaviour help</h1><p className="lead">Sarah grooms cats in their own homes, and helps you fix litter box trouble, scratching and 4 am yowling.</p><div className="row"><Link className="btn" href="/book">Book grooming</Link><Link className="btn turq" href="/book?service=Behaviour%20consult">Book behaviour help</Link></div></div>
        <NapToggle /><HeroScene />
      </section>
      <PhotoRibbon ids={["ollie", "sheldon", "harold", "cali", "boots", "cookie", "percy", "rumble", "eric-and-alex", "lili", "pearl", "neelo", "storm", "kitty-girl"]} />

      <section className="sec" aria-labelledby="svc"><div className="wrap">
        <div className="head"><h2 id="svc">Two ways Sarah can help</h2></div>
        <div className="doors">
          <Link href="/grooming" className="door t-gold"><ServiceArt name="lion" /><div><h3>Grooming</h3><p>Lion cuts, baths, nails and mats, all done at your home.</p><span className="btn small">See grooming, from $45</span></div></Link>
          <Link href="/behaviour-consults" className="door t-turq"><ServiceArt name="behaviour" /><div><h3>Behaviour</h3><p>Find out why your cat does that, and get a plan to change it.</p><span className="btn small">See behaviour help, $120</span></div></Link>
        </div>
      </div></section>

      <section className="sec goldbg" aria-labelledby="groom"><div className="wrap">
        <div className="head"><h2 id="groom">Grooming, at your home</h2></div>
        <div className="bento">{["lion-cut", "nail-trim", "bath", "mat-removal", "sanitary-trim", "brushing"].map((s, i) => <ServiceCard key={s} s={bySlug(s)} big={i === 0 || i === 5} />)}</div>
        <p className="note">Prices include HST. <Link href="/grooming">Compare all grooming</Link></p>
      </div></section>

      <section className="sec turqbg" aria-labelledby="behave"><div className="wrap">
        <div className="head"><h2 id="behave">Behaviour help, usually by video</h2><p className="lead">Your cat isn’t being bad. Sarah has a certificate in feline behaviour, and she’ll work out what’s bothering them.</p></div>
        <ul className="woes">{[["Missing the litter box", "/blog/litter-box-problems"], ["Shredding the sofa", "/blog/choosing-a-scratching-post"], ["Yowling at 4 am", "/behaviour-consults/full-consult"], ["Fighting with the other cat", "/behaviour-consults/full-consult"], ["Hating the brush", "/behaviour-consults/grooming-desensitization"]].map(([t, h]) => <li key={t}><Link href={h}>{t}</Link></li>)}</ul>
        <div className="bento">{behaviour.map((s) => <ServiceCard key={s.slug} s={s} />)}</div>
        <p className="note"><Link className="btn" href="/book?service=Behaviour%20consult">Book behaviour help</Link></p>
      </div></section>

      <section className="sec sky wave" aria-labelledby="how"><div className="wrap">
        <div className="head"><h2 id="how">Your cat’s easiest grooming ever</h2></div>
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

      <section className="sec lotus" aria-labelledby="sarah"><div className="wrap duo">
        <div className="polaroids"><Pic id="sarah-and-sophie" sizes="360px" caption={false} /><Pic id="jake" sizes="260px" /><Pic id="trixie" sizes="260px" /></div>
        <div className="stack"><h2 id="sarah">Meet Sarah, and her staff</h2><p className="lead">Sarah Wendling has worked with cats since {site.founded}. She’s a groomer who also studied feline behaviour, so she reads your cat while she trims.</p>
          <ul className="badges"><li><Paw />Fear Free groomer program</li><li><Paw />Feline behaviour certificate, 2024</li><li><Paw />IAABC supporting member</li><li><Paw />Former vet clinic assistant</li></ul>
          <Link className="btn gold" href="/about">Meet the team</Link></div>
      </div></section>

      <section className="sec" aria-labelledby="area"><div className="wrap duo map">
        <div className="stack"><h2 id="area">Is your cat in the pink?</h2><p className="lead">Inside the pink zone there’s no travel fee. Outside it, Sarah still visits most of the GTA for a fee based on distance.</p><Link className="btn" href="/service-area">Find your neighbourhood</Link></div>
        <ZoneMap />
      </div></section>

      <section className="sec goldbg" aria-labelledby="rev"><div className="wrap">
        <div className="head"><h2 id="rev">Approved by their humans</h2></div>
        <div className="bubbles">{[reviews[1], reviews[2], reviews[8]].map((r, i) => <figure key={r.name}><blockquote><p>{r.text}</p></blockquote><figcaption><div className="play"><Cat pose="peek" coat={(["white", "grey", "calico"] as const)[i]} /></div>{r.name}{r.cat && `, ${r.cat}’s human`}</figcaption></figure>)}</div>
        <p className="note"><Link href="/testimonials">Read more testimonials</Link></p>
      </div></section>
      <BookCta title="Ready when your cat is" text="Sarah is often booked 2 to 8 weeks ahead, so save your spot now." />
    </>
  );
}
