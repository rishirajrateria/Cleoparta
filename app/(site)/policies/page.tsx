import { Cat } from "@/components/cats";
import { PageHero } from "@/components/ui";
import { crumbsLd, JsonLd, meta } from "@/lib/seo";
export const metadata = meta({ title: "Booking and Cancellation Policies", description: "How Cleopawtra handles deposits, cancellations, missed appointments, late arrivals, stressed cats and who needs to be there for a cat grooming visit.", path: "/policies" });
const crumbs = [{ name: "Policies", path: "/policies" }];
export default function Page() {
  return (
    <>
      <JsonLd data={crumbsLd(crumbs)} />
      <PageHero title="House rules, the short version" lead="Please give 48 hours’ notice for changes, be home on time and have an adult there to help. Everything else is below." crumbs={crumbs} tone="lotus" art={<Cat pose="loaf" coat="tuxedo" />} />
      <section className="sec"><div className="wrap prose">
        <h2>Deposits</h2><p>New clients pay a 50% deposit by e-transfer for their first appointment, and sign a Release from Liability and Waiver of Claims beforehand. The deposit isn’t refundable if you’re not home for the appointment or cancel with less than 24 hours’ notice.</p>
        <h2>Changing or cancelling</h2><p>Please make changes at least 48 hours, or 2 business days, ahead. For cancellations with less notice than that:</p>
        <table className="prices"><tbody><tr><th scope="row">First time</th><td>No fee</td></tr><tr><th scope="row">Second time</th><td>50% deposit to rebook</td></tr><tr><th scope="row">Third time and after</th><td>Full price in advance</td></tr></tbody></table>
        <p>These deposits aren’t refundable if you cancel or reschedule again with under 48 hours’ notice. Frequent late rescheduling may be treated the same way. Cancelling less than 1 hour ahead counts as a missed appointment.</p>
        <h2>Missed appointments</h2><p>If you’re not home, Sarah will try to reach you and will leave after 5 to 10 minutes.</p>
        <table className="prices"><tbody><tr><th scope="row">First missed visit</th><td>50% of the fee</td></tr><tr><th scope="row">Second missed visit</th><td>100% of the fee, plus full payment in advance to rebook</td></tr></tbody></table>
        <p>These charges are non-refundable and don’t go toward your next visit. Missed appointments add up over time. After two, every new booking needs a full deposit.</p>
        <h2>Running late</h2><p>If you’ll be late, tell Sarah and she’ll do her best, but your appointment may be shorter. Past 10 minutes she’ll probably need to reschedule. If Sarah is late, you still get your full appointment.</p>
        <h2>Older, ill or stressed cats</h2><p>What’s necessary comes before what’s pretty. On a badly matted older cat, the mats come off first, and Sarah styles the rest only if your cat is coping. Hissing and swatting are fine. Panting or panic means it’s time to stop. You can ask her to stop whenever you like.</p>
        <h2>Who needs to be there</h2><p>An adult aged 18 or older has to be there to help hold your cat. Even a gentle cat can scratch while trying to get away, so children can’t fill in. They’re welcome to watch with a parent or guardian present.</p>
        <h2>Holidays</h2><p>Sarah doesn’t work on statutory holidays.</p>
        <h2>Parting ways</h2><p>Sarah accepts and declines appointments at her discretion, and either of you can end the relationship at any time in writing. An appointment that’s already booked will still go ahead, under the same policies.</p>
      </div></section>
    </>
  );
}
