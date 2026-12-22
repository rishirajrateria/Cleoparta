export const site = {
  name: "Cleopawtra Cat Services",
  short: "Cleopawtra",
  owner: "Sarah",
  ownerFull: "Sarah Wendling",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.cleopawtra.ca").replace(/\/$/, ""),
  email: "info@cleopawtra.ca",
  instagram: "https://www.instagram.com/cleopawtracatservices/",
  yelp: "https://www.yelp.ca/biz/cleopawtra-spa-for-cats-toronto",
  founded: "2005",
  description: "Cleopawtra is a cats-only grooming and behaviour service in Toronto. Sarah Wendling grooms cats in their own homes: lion cuts, nail trims, baths and mat removal. She also runs behaviour consults, usually by video, for litter box trouble, scratching, yowling and fighting cats.",
};
export const nav = [
  { href: "/grooming", label: "Grooming" },
  { href: "/behaviour-consults", label: "Behaviour" },
  { href: "/service-area", label: "Areas" },
  { href: "/about", label: "About" },
  { href: "/kitty-photos", label: "Photos" },
  { href: "/faq", label: "FAQ" },
];
