import Link from "next/link";
import { Cat } from "@/components/cats";
import { BookCta, Faq, PageHero } from "@/components/ui";
import { faq } from "@/content/faq";
import { services } from "@/content/services";
import { crumbsLd, faqLd, JsonLd, meta } from "@/lib/seo";
export const metadata = meta({ title: "Cat Grooming Questions, Answered", description: "Do I need to be home? Will you groom a cat who bites? Is sedation used? Straight answers about in-home cat grooming visits with Cleopawtra in Toronto.", path: "/faq" });
const crumbs = [{ name: "FAQ", path: "/faq" }];
const pose = ["peek", "roll", "loaf"] as const, coat = ["cream", "black", "calico"] as const;
export default function Page() {
  return (
    <>
      <JsonLd data={{ "@graph": [faqLd(faq.flatMap((g) => g.items)), crumbsLd(crumbs)] }} />
      <PageHero title="Curious? Good. Cats are too." lead="Here’s how visits work, what happens with nervous cats, and how to book and pay." crumbs={crumbs} tone="sky" art={<Cat pose="peek" coat="siamese" />} />
      {faq.map((g, i) => <section key={g.id} id={g.id} className={`sec tight ${i === 1 ? "lotus" : ""}`}><div className="wrap duo faqduo"><div className="stack sticky"><h2>{g.title}</h2><div className="play faqcat"><Cat pose={pose[i]} coat={coat[i]} /></div></div><Faq items={g.items} /></div></section>)}
      <section className="sec goldbg"><div className="wrap"><div className="head"><h2>Questions about one service</h2><p>Each service page answers its own.</p></div><ul className="chips">{services.map((s) => <li key={s.slug}><Link href={s.path}>{s.name}</Link></li>)}</ul></div></section>
      <BookCta title="Anything else?" text="Put it in your booking notes, or email Sarah. She usually replies on weekday mornings." coat="grey" pose="sit" />
    </>
  );
}
