import type { QA } from "./services";
/* Each question lives on one page only, so no two pages compete for it. */
export const faq: { id: string; title: string; items: QA[] }[] = [
  { id: "visit", title: "The visit", items: [
    { q: "Where in my home do you groom my cat?", a: "Usually the bathroom. Any room with a door and not much raised furniture works too, since cats like to hide under things. There’s no van and no salon." },
    { q: "What do I need to have ready?", a: "A plastic grocery bag for the fur if your cat is being clipped, and a towel for a bath. Sarah brings everything else." },
    { q: "Do I need to be home?", a: "Yes. Someone aged 18 or older has to be there and able to hold your cat. Kids are welcome to watch with an adult in the room." },
    { q: "What if I’m not comfortable holding my cat?", a: "Sarah can bring a helper for $30 more. Because the helper isn’t full time, those visits take longer to schedule." },
  ] },
  { id: "handling", title: "Nervous and spicy cats", items: [
    { q: "Will you groom a cat who bites or hisses?", a: "Yes. Sarah starts with as little restraint as possible, because most cats mind being held more than being clipped. If it gets risky, she may use a towel wrap or a cone." },
    { q: "Do you sedate cats?", a: "No. Sedation needs a veterinarian. Ask your vet whether a calming spray or a prescribed pill suits your cat, and try it on a quiet day first." },
    { q: "What happens if my cat gets too stressed?", a: "The groom stops. Hissing and swatting are normal, but panting or panic means it’s time to finish, even if the cut isn’t perfect. You can also call a stop at any point." },
    { q: "Does my cat need to be vaccinated?", a: "Not for a home visit, because your cat won’t meet other animals. A yearly vet check-up is still a very good idea." },
  ] },
  { id: "booking", title: "Booking and paying", items: [
    { q: "How far ahead should I book?", a: "Sarah is often booked 2 to 8 weeks ahead. Evenings go first, so a daytime visit before 5 pm is usually the soonest." },
    { q: "Do you take a deposit?", a: "New clients pay 50% by e-transfer to hold their first appointment, and sign a waiver before the visit." },
    { q: "How can I pay?", a: "Cash, cheque or e-transfer. Prices on this site include HST." },
    { q: "Can I pay extra to be seen sooner?", a: "No, bookings are first come, first served and grouped by area. Ask to join the cancellation list instead." },
  ] },
];
