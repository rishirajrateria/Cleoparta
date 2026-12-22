import type { ReactNode } from "react";
import { CatPlay } from "@/components/play";
import { Footer, Header } from "@/components/ui";
import { areas } from "@/content/areas";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { abs, ID, JsonLd } from "@/lib/seo";

const graph = {
  "@graph": [
    {
      "@type": "LocalBusiness", "@id": ID.business, name: site.name, alternateName: "Cleopawtra", url: site.url, email: site.email, description: site.description,
      image: abs("/og.jpg"), foundingDate: site.founded, founder: { "@id": ID.sarah }, priceRange: "$45 to $190", currenciesAccepted: "CAD", paymentAccepted: "Cash, cheque, Interac e-Transfer",
      address: { "@type": "PostalAddress", addressLocality: "Toronto", addressRegion: "ON", addressCountry: "CA" },
      areaServed: areas.map((a) => ({ "@type": "Place", name: `${a.name}, Ontario`, url: abs(`/service-area/${a.slug}`) })),
      sameAs: [site.instagram, site.yelp],
      hasOfferCatalog: { "@type": "OfferCatalog", name: "Cat grooming and behaviour services", itemListElement: services.map((s) => ({ "@type": "Offer", price: s.from, priceCurrency: "CAD", itemOffered: { "@type": "Service", name: s.name, url: abs(s.path) } })) },
    },
    {
      "@type": "Person", "@id": ID.sarah, name: site.ownerFull, jobTitle: "Cat groomer and feline behaviour consultant", worksFor: { "@id": ID.business }, url: abs("/about"),
      hasCredential: ["Certificate in Feline Behaviour Science and Technology, Companion Animal Sciences Institute (2024)", "Fear Free Pets Groomer program", "Living and Learning with Animals certificate"].map((name) => ({ "@type": "EducationalOccupationalCredential", name })),
      memberOf: { "@type": "Organization", name: "International Association of Animal Behavior Consultants", url: "https://iaabc.org/" },
    },
    { "@type": "WebSite", "@id": ID.site, url: site.url, name: site.name, inLanguage: "en-CA", publisher: { "@id": ID.business } },
  ],
};
export default function Layout({ children }: { children: ReactNode }) {
  return <div className="site"><a className="skip" href="#main">Skip to content</a><JsonLd data={graph} /><Header /><main id="main">{children}</main><Footer /><CatPlay /></div>;
}
