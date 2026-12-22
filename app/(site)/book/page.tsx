import { Cat } from "@/components/cats";
import { Crumbs } from "@/components/ui";
import { ServiceArt } from "@/components/cats";
import { areas } from "@/content/areas";
import { bookable } from "@/content/services";
import { crumbsLd, JsonLd, meta } from "@/lib/seo";
import { Wizard } from "./wizard";
export const metadata = meta({ title: "Book a Cat Grooming Visit or Behaviour Consult", description: "Request a cat grooming visit in Toronto or a video behaviour consult. Pick a service, a day and a time. Sarah confirms by email, usually on weekday mornings.", path: "/book" });
const crumbs = [{ name: "Book", path: "/book" }];
export default function Page() {
  return (
    <section className="bookpage">
      <JsonLd data={crumbsLd(crumbs)} />
      <div className="wrap"><Crumbs items={crumbs} /><h1>Book a visit</h1>
        <Wizard services={bookable} areas={areas.map((a) => ({ name: a.name, zone: a.zone }))} art={Object.fromEntries(bookable.map((b) => [b.name, <ServiceArt key={b.name} name={b.art} />]))} cats={[<Cat key="0" pose="peek" coat="cream" queen />, <Cat key="1" pose="loaf" coat="calico" />, <Cat key="2" pose="sit" coat="tuxedo" />, <Cat key="3" pose="walk" coat="ginger" />, <Cat key="4" pose="roll" coat="grey" />]} />
      </div>
    </section>
  );
}
