import { Cat } from "@/components/cats";
import { BookCta, PageHero, Pic } from "@/components/ui";
import { abs, crumbsLd, ID, JsonLd, meta } from "@/lib/seo";
export const metadata = meta({ title: "About Sarah Wendling, Toronto Cat Groomer", description: "Sarah Wendling founded Cleopawtra in 2005. Meet the Toronto cat groomer and behaviour consultant, plus Trixie and Detective Jake Purralta.", path: "/about" });
const crumbs = [{ name: "About", path: "/about" }];
const time = [
  ["The beginning", "Spot, an orange tabby, moves himself into the Wendling house in St. Thomas, Ontario. Sarah is a cat person from then on."],
  ["2005", "After film school and volunteering in the Toronto Humane Society’s kitten nursery, Sarah starts Cleopawtra."],
  ["2006 to 2013", "She also works in vet clinics as an assistant, receptionist and hospital coordinator."],
  ["2023", "Behaviour consults join the menu, and so does Jake."],
  ["2024", "Sarah earns her certificate in Feline Behaviour Science and Technology."],
];
export default function Page() {
  return (
    <>
      <JsonLd data={{ "@graph": [{ "@type": "ProfilePage", url: abs("/about"), mainEntity: { "@id": ID.sarah } }, crumbsLd(crumbs)] }} />
      <PageHero title="One human, two cats, zero dogs" lead="Cleopawtra is Sarah Wendling, a Toronto cat groomer and behaviour consultant who has worked with cats since 2005." crumbs={crumbs} tone="gold" art={<Pic id="sarah-and-sophie" sizes="360px" caption={false} priority />} />
      <section className="sec"><div className="wrap"><div className="head"><h2>How it happened</h2></div><ol className="timeline">{time.map(([w, t], i) => <li key={w}><div className="play"><Cat pose={(["sit", "walk", "loaf", "sit", "roll"] as const)[i]} coat={(["ginger", "calico", "grey", "tuxedo", "cream"] as const)[i]} /></div><h3>{w}</h3><p>{t}</p></li>)}</ol><p className="lead center gap-top">Off duty, she loves bad movies, video games and D&amp;D.</p></div></section>
      <section className="sec lotus"><div className="wrap"><div className="head"><h2>Current office staff</h2></div>
        <div className="staff"><article><Pic id="trixie" sizes="(max-width: 800px) 90vw, 540px" caption={false} /><h3>Trixie Meowtel</h3><p>Trixie manages social media from bed. She arrived in 2022 very shy of people, and now insists on her daily brushing and the treats that come with it.</p></article>
          <article><Pic id="jake" sizes="(max-width: 800px) 90vw, 540px" caption={false} /><h3>Detective Jake Purralta</h3><p>On the case since March 2023. Jake is investigating the neighbourhood birds, his empty bowl and why anyone would sleep during playtime. You’d never guess he has pins in his hips.</p></article></div></div></section>
      <section className="sec"><div className="wrap"><div className="head"><h2>Forever on the team</h2></div><div className="strip staffstrip">{[["max", "Max kept Sarah company for 20 years and was always the boss. 2020."], ["sophie", "Sophie was a foster kitten who never left. She hid every pen in the house. 2021."], ["jack", "Captain Jack was a one-eyed pirate and a champion snuggler. 2022."]].map(([id, t]) => <div key={id}><Pic id={id} /><p>{t}</p></div>)}</div></div></section>
      <section className="sec turqbg"><div className="wrap duo"><div className="stack"><h2>Training and memberships</h2><ul className="plain"><li><a href="https://www.casinstitute.com/fbst">Feline Behaviour Science and Technology certificate</a>, Companion Animal Sciences Institute</li><li><a href="https://fearfreepets.com/">Fear Free Pets</a> groomer program</li><li><a href="https://iaabc.org/en/supporting-membership">Supporting member</a>, International Association of Animal Behavior Consultants</li><li><a href="https://www.behaviorworks.org/htm/lla_professional_overview.html">Living and Learning with Animals</a> certificate</li></ul></div>
        <div className="stack"><h2>In the news</h2><ul className="plain"><li><a href="https://www.redfin.com/blog/4-catio-ideas-your-indoor-cat-will-love/">Redfin: 4 catio ideas your indoor cat will love</a>, June 2025</li><li><a href="https://www.boredpanda.com/cats-being-funny-jerks-memes-pics/">Bored Panda: are cats jerks or just misunderstood?</a>, October 2024</li></ul></div></div></section>
      <BookCta title="Say hi to Sarah" text="Book a visit, and introduce her to the real boss of your house." coat="black" pose="sit" />
    </>
  );
}
