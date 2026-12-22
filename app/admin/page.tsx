import Link from "next/link";
import { Cat } from "@/components/cats";
import { bookable } from "@/content/services";
import { site } from "@/content/site";
import { requireAdmin } from "@/lib/auth";
import { monthGrid, nice, niceTime, shiftMonth, today, weekday, isDate } from "@/lib/dates";
import { getSettings, listBookings, StoreUnavailable, type Booking } from "@/lib/store";
import { logout, saveWorkDays, toggleDayOff } from "./actions";
import { BookingForm, CreateForm } from "./forms";

const LABEL = { new: "New", confirmed: "Confirmed", done: "Done", cancelled: "Cancelled" } as const;
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const bySlot = (a: Booking, b: Booking) => (a.date + a.time).localeCompare(b.date + b.time);

function Card({ b, open }: { b: Booking; open?: boolean }) {
  const when = b.date ? `${nice(b.date)}${b.time ? `, ${niceTime(b.time)}` : ""}` : `Wants ${nice(b.preferredDate)}, ${b.preferredTime.toLowerCase()}`;
  const text = b.status === "confirmed" ? `Hi ${b.name}, it’s ${site.owner} from Cleopawtra. See you ${when}!` : `Hi ${b.name}, it’s ${site.owner} from Cleopawtra about your booking request.`;
  const tel = b.phone.replace(/[^\d+]/g, "");
  return (
    <details className={`card s-${b.status}`} open={open}>
      <summary><span className={`pill s-${b.status}`}>{LABEL[b.status]}</span><strong>{b.name}</strong><span className="when">{when}</span><span className="what">{b.services.join(", ") || "No service chosen"}{b.area && ` · ${b.area}`}</span></summary>
      <div className="inner">
        <div className="row">
          {tel && <a className="btn small ghost" href={`tel:${tel}`}>Call</a>}
          {tel && <a className="btn small ghost" href={`sms:${tel}?&body=${encodeURIComponent(text)}`}>Text</a>}
          {b.email && <a className="btn small ghost" href={`mailto:${encodeURIComponent(b.email)}?subject=${encodeURIComponent("Your Cleopawtra booking")}&body=${encodeURIComponent(text)}`}>Email</a>}
          {b.address && <a className="btn small ghost" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${b.address}, ${b.area}, Ontario`)}`} target="_blank" rel="noreferrer">Map</a>}
        </div>
        <dl><div><dt>Phone</dt><dd>{b.phone || "–"}</dd></div><div><dt>Email</dt><dd>{b.email || "–"}</dd></div><div><dt>Cats</dt><dd>{b.cats}{b.catNames && ` (${b.catNames})`}</dd></div>{b.preferredTime && <div><dt>Asked for</dt><dd>{nice(b.preferredDate)}, {b.preferredTime.toLowerCase()}</dd></div>}</dl>
        {b.catNotes && <blockquote>{b.catNotes}</blockquote>}
        <BookingForm b={b} />
      </div>
    </details>
  );
}
const Empty = ({ children }: { children: string }) => <div className="empty"><Cat pose="sleep" coat="ginger" /><p>{children}</p></div>;

export default async function Admin({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  await requireAdmin();
  const p = await searchParams;
  const view = p.view ?? "new";
  let all: Booking[], settings;
  try {
    [all, settings] = await Promise.all([listBookings(), getSettings()]);
  } catch (e) {
    if (!(e instanceof StoreUnavailable)) throw e;
    return <main className="login"><div className="login-card"><h1>No database yet</h1><p>Add a <code>DATABASE_URL</code> for a Postgres database in the hosting settings, then redeploy. Bookings can’t be saved until then.</p></div></main>;
  }
  const now = today();
  const fresh = all.filter((b) => b.status === "new");
  const upcoming = all.filter((b) => b.status === "confirmed" && b.date >= now).sort(bySlot);
  const late = all.filter((b) => b.status === "confirmed" && b.date < now).sort(bySlot);
  const month = /^\d{4}-(0[1-9]|1[0-2])$/.test(p.month ?? "") ? p.month! : now.slice(0, 7);
  const day = isDate(p.day ?? "") ? p.day! : "";
  const q = (p.q ?? "").toLowerCase().trim();
  const tabs = [["new", `New${fresh.length ? ` (${fresh.length})` : ""}`], ["upcoming", "Upcoming"], ["calendar", "Calendar"], ["all", "All bookings"], ["add", "Add booking"]];
  return (
    <>
      <header className="adm-top"><div className="logo"><Cat pose="peek" coat="cream" queen />Bookings</div>
        <nav aria-label="Bookings">{tabs.map(([k, l]) => <Link key={k} href={`/admin?view=${k}`} aria-current={view === k ? "page" : undefined}>{l}</Link>)}</nav>
        <form action={logout}><button className="link">Sign out</button></form></header>
      <main className="adm-main">
        {view === "new" && <><h1>New requests</h1>{fresh.length ? fresh.map((b, i) => <Card key={b.id} b={b} open={i === 0} />) : <Empty>No new requests. Nap time.</Empty>}</>}
        {view === "upcoming" && <><h1>Upcoming visits</h1>{late.length > 0 && <><h2>Past, not marked done</h2>{late.map((b) => <Card key={b.id} b={b} />)}<h2>Coming up</h2></>}{upcoming.length ? upcoming.map((b) => <Card key={b.id} b={b} />) : <Empty>No upcoming visits.</Empty>}</>}
        {view === "add" && <><h1>Add a booking</h1><CreateForm services={bookable.map((s) => s.name)} day={day} /></>}
        {view === "all" && (() => {
          const hits = all.filter((b) => !q || [b.name, b.email, b.phone, b.catNames, b.area, b.address].join(" ").toLowerCase().includes(q));
          return <><h1>All bookings</h1><form className="search"><input type="hidden" name="view" value="all" /><label className="sr" htmlFor="q">Search</label><input id="q" name="q" type="search" defaultValue={p.q} placeholder="Name, phone, cat or area" /><button className="btn small">Search</button></form>{hits.length ? hits.map((b) => <Card key={b.id} b={b} />) : <Empty>Nothing found.</Empty>}</>;
        })()}
        {view === "calendar" && <>
          <div className="cal-head"><h1>{nice(`${month}-01`, { month: "long", year: "numeric" })}</h1><div className="row"><Link className="btn small ghost" href={`/admin?view=calendar&month=${shiftMonth(month, -1)}`}>Previous</Link><Link className="btn small ghost" href={`/admin?view=calendar&day=${now}`}>Today</Link><Link className="btn small ghost" href={`/admin?view=calendar&month=${shiftMonth(month, 1)}`}>Next</Link></div></div>
          <div className="cal">{DAYS.map((d) => <div key={d} className="dow">{d}</div>)}
            {monthGrid(month).map((d) => {
              const list = all.filter((b) => b.status !== "cancelled" && b.status !== "new" && b.date === d).sort(bySlot);
              const off = settings.blocked.includes(d) || !settings.workDays.includes(weekday(d));
              return <Link key={d} href={`/admin?view=calendar&month=${month}&day=${d}`} scroll={false} aria-label={`${nice(d)}, ${list.length} visits${off ? ", day off" : ""}`} aria-current={d === day ? "date" : undefined} className={`${d.startsWith(month) ? "" : "out"} ${off ? "off" : ""} ${d === now ? "now" : ""}`}><b>{Number(d.slice(8))}</b>{list.map((b) => <span key={b.id} className={`ev s-${b.status}`}>{niceTime(b.time)} {b.name}</span>)}</Link>;
            })}</div>
          {day && <section><div className="cal-head"><h2>{nice(day, { weekday: "long", month: "long", day: "numeric" })}</h2><div className="row"><Link className="btn small" href={`/admin?view=add&day=${day}`}>Add booking</Link><form action={toggleDayOff}><input type="hidden" name="day" value={day} /><button className="btn small ghost">{settings.blocked.includes(day) ? "Open this day" : "Take this day off"}</button></form></div></div>
            {all.filter((b) => b.date === day && b.status !== "new" && b.status !== "cancelled").sort(bySlot).map((b) => <Card key={b.id} b={b} />)}</section>}
          <form action={saveWorkDays} className="panel fields" key={settings.workDays.join()}><fieldset><legend>Days clients can ask for</legend><div className="ticks">{DAYS.map((d, i) => <label key={d} className="tick"><input type="checkbox" name="days" value={i} defaultChecked={settings.workDays.includes(i)} />{d}</label>)}</div></fieldset><button className="btn small">Save days</button></form>
        </>}
      </main>
    </>
  );
}
