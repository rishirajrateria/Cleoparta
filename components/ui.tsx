import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { nameOf, photo } from "@/content/photos";
import type { QA, Service } from "@/content/services";
import { site, nav } from "@/content/site";
import { Cat, Paw, ServiceArt, type CoatName, type Pose } from "./cats";
import { NapToggle } from "./play";

export function Header() {
  const links = nav.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>);
  return (
    <>
      <header className="masthead">
        <div className="wrap">
          <Link href="/" className="logo"><Cat pose="peek" coat="cream" queen />Cleopawtra</Link>
          <nav className="nav" aria-label="Main">{links}</nav>
          <Link href="/book" className="btn small">Book a visit</Link>
          <details className="menu" name="menu"><summary aria-label="Menu"><Paw /></summary><nav aria-label="Main">{links}<Link href="/blog">Blog</Link></nav></details>
        </div>
      </header>
      <div className="bar"><Link href="/book" className="btn">Book a visit</Link><a href={`mailto:${site.email}`} className="btn ghost">Email</a></div>
    </>
  );
}

export function Footer() {
  return (
    <footer className="foot lapis">
      <div className="foot-cats" aria-hidden="true">
        <div className="spot play" style={{ left: "6%", width: 150 }}><Cat pose="sleep" coat="ginger" /></div>
        <div className="spot play hide-s" style={{ left: "34%", width: 96 }}><Cat pose="back" coat="grey" /></div>
        <div className="spot play" style={{ left: "58%", width: 96 }}><Cat coat="siamese" delay={2} /></div>
        <div className="spot play hide-s" style={{ left: "82%", width: 130 }}><Cat pose="loaf" coat="tuxedo" /></div>
        <div className="stroll play" style={{ "--w": "110px", "--t": "46s", "--d": "-20s", "--rest": "44vw" } as never}><Cat pose="walk" coat="white" /></div>
      </div>
      <div className="wrap foot-grid">
        <div className="stack"><p className="foot-name">{site.name}</p><p className="muted">Cats-only grooming and behaviour help in Toronto homes since {site.founded}.</p><p><a href={`mailto:${site.email}`}>{site.email}</a><br /><a href={site.instagram} rel="me">Instagram</a></p></div>
        <nav aria-label="Grooming"><h2>Grooming</h2><ul><li><Link href="/grooming/lion-cut">Lion cuts</Link></li><li><Link href="/grooming/nail-trim">Nail trims</Link></li><li><Link href="/grooming/bath">Baths</Link></li><li><Link href="/grooming/mat-removal">Mat removal</Link></li><li><Link href="/grooming">All grooming</Link></li></ul></nav>
        <nav aria-label="Behaviour"><h2>Behaviour</h2><ul><li><Link href="/behaviour-consults/full-consult">Behaviour consults</Link></li><li><Link href="/behaviour-consults/grooming-desensitization">Learning to like grooming</Link></li><li><Link href="/behaviour-consults/new-cat">New cat sessions</Link></li><li><Link href="/behaviour-consults/senior-cat-care">Senior cats</Link></li></ul></nav>
        <nav aria-label="Good to know"><h2>Good to know</h2><ul><li><Link href="/service-area">Service area</Link></li><li><Link href="/policies">Policies</Link></li><li><Link href="/testimonials">Testimonials</Link></li><li><Link href="/recommendations">Vets and rescues</Link></li><li><Link href="/blog">Mewsings blog</Link></li></ul></nav>
      </div>
      <p className="wrap muted fine">Copyright {new Date().getFullYear()} {site.name}. Toronto, Ontario.</p>
    </footer>
  );
}

export function Crumbs({ items }: { items: { name: string; path: string }[] }) {
  return <nav aria-label="Breadcrumb" className="crumbs"><ol><li><Link href="/">Home</Link></li>{items.map((c, i) => <li key={c.path}>{i === items.length - 1 ? <span aria-current="page">{c.name}</span> : <Link href={c.path}>{c.name}</Link>}</li>)}</ol></nav>;
}

export function PageHero({ title, lead, crumbs, tone = "lotus", art, children }: { title: string; lead: ReactNode; crumbs: { name: string; path: string }[]; tone?: string; art?: ReactNode; children?: ReactNode }) {
  return (
    <section className={`phero t-${tone}`}>
      <div className={`wrap phero-in ${art ? "" : "solo"}`}><div className="stack"><Crumbs items={crumbs} /><h1>{title}</h1><p className="lead">{lead}</p>{children}</div>{art && <div className="phero-art">{art}</div>}</div>
    </section>
  );
}

export function ServiceCard({ s, big }: { s: Service; big?: boolean }) {
  return (
    <Link href={s.path} className={`tile t-${s.tone} ${big ? "big" : ""}`}>
      <ServiceArt name={s.art} />
      <div><h3>{s.name}</h3><p>{s.short}</p><span className="price">{s.startsAt && "From "}${s.from}</span></div>
    </Link>
  );
}

export function Pic({ id, sizes = "(max-width: 700px) 60vw, 300px", caption = true, priority }: { id: string; sizes?: string; caption?: boolean; priority?: boolean }) {
  const p = photo(id);
  return <figure className="pic"><Image {...p} sizes={sizes} priority={priority} />{caption && <figcaption>{nameOf(id)}</figcaption>}</figure>;
}
export const PhotoStrip = ({ ids }: { ids: string[] }) => <div className="strip">{ids.map((id) => <Pic key={id} id={id} />)}</div>;

/** A slim row of client photos that drifts from right to left. The second set only makes the loop seamless. */
export function PhotoRibbon({ title, ids }: { title: string; ids: string[] }) {
  return (
    <section className="ribbon" aria-labelledby="cats"><div className="wrap ribbon-head"><h2 id="cats">{title}</h2><Link href="/kitty-photos">See more cats</Link></div><div className="ribbon-view"><div className="ribbon-track">
      {[false, true].map((copy) => <ul key={String(copy)} aria-hidden={copy || undefined}>{ids.map((id) => { const p = photo(id); return <li key={id} style={{ aspectRatio: `${p.width} / ${p.height}` }}><Image {...p} alt={copy ? "" : p.alt} sizes="340px" /><span className="tag">{nameOf(id)}</span></li>; })}</ul>)}
    </div></div></section>
  );
}

export const Faq = ({ items }: { items: QA[] }) => (
  <div className="faq">{items.map((f) => <details key={f.q}><summary><h3>{f.q}</h3><Paw /></summary><p>{f.a}</p></details>)}</div>
);

export function BookCta({ title, text, href = "/book", label = "Book a visit", coat = "calico", pose = "roll" }: { title: string; text: string; href?: string; label?: string; coat?: CoatName; pose?: Pose }) {
  return <section className="cta"><div className="wrap cta-in"><div className="stack"><h2>{title}</h2><p className="lead">{text}</p><Link className="btn" href={href}>{label}</Link></div><div className="play cta-cat"><Cat pose={pose} coat={coat} /></div></div></section>;
}
export { NapToggle };
