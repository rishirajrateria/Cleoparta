"use client";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { addDays, monthGrid, nice, shiftMonth, today, weekday } from "@/lib/dates";
import { requestBooking } from "./actions";
import { TIMES } from "./options";

type S = { name: string; from: number; startsAt?: boolean; minutes: string; kind: "grooming" | "behaviour"; tone: string };
type Props = { services: S[]; areas: { name: string; zone: "free" | "edge" | "fee" }[]; art: Record<string, ReactNode>; cats: ReactNode[] };
const STEPS = ["Service", "Your cat", "Day", "You"];

export function Wizard({ services, areas, art, cats }: Props) {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<string[]>([]);
  const [count, setCount] = useState(1);
  const [area, setArea] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [month, setMonth] = useState("");
  const [off, setOff] = useState<{ workDays: number[]; blocked: string[] }>({ workDays: [0, 1, 2, 3, 4, 5, 6], blocked: [] });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const head = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    const q = new URLSearchParams(location.search), s = q.get("service"), a = q.get("area");
    if (s && services.some((x) => x.name === s)) setPicked([s]);
    if (a && areas.some((x) => x.name === a)) setArea(a);
    setMonth(addDays(today(), 1).slice(0, 7));
    fetch("/api/availability").then((r) => (r.ok ? r.json() : null)).then((d) => d && setOff(d)).catch(() => {});
  }, [services, areas]);
  useEffect(() => { if (moved.current) head.current?.focus(); }, [step, done]);

  const first = month ? addDays(today(), 1) : "", last = month ? addDays(today(), 180) : "";
  const free = (d: string) => d >= first && d <= last && !off.blocked.includes(d) && off.workDays.includes(weekday(d));
  const zone = areas.find((a) => a.name.toLowerCase() === area.trim().toLowerCase())?.zone;
  const homeVisit = !picked.length || picked.some((p) => services.find((s) => s.name === p)?.kind === "grooming");
  const go = (n: number) => { moved.current = true; setError(""); setStep(n); };

  function next(form: HTMLFormElement) {
    if (step === 0 && !picked.length) return setError("Pick at least one service.");
    if (step === 2 && !date) return setError("Pick a day.");
    if (step === 2 && !time) return setError("Pick a time of day.");
    const bad = [...form.querySelectorAll<HTMLInputElement>(`[data-step="${step}"] :is(input, textarea)`)].find((el) => !el.checkValidity());
    if (bad) return void bad.reportValidity();
    go(step + 1);
  }
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (step < 3) return next(form);
    setBusy(true); setError("");
    try {
      const r = await requestBooking(new FormData(form));
      if (r.ok) { moved.current = true; setDone(true); } else setError(r.error ?? "Something went wrong. Please try again.");
    } catch {
      setError("We couldn’t reach the server. Check your connection and try again.");
    }
    setBusy(false);
  }

  if (done) return (
    <div className="done"><div className="done-cat play">{cats[4]}</div><h2 ref={head} tabIndex={-1}>Purrfect. It’s on its way to Sarah.</h2>
      <p className="lead">You asked for {nice(date, { weekday: "long", month: "long", day: "numeric" })}, {time.toLowerCase()}. This isn’t confirmed yet.</p>
      <p>Sarah will email you with the time and price, usually on a weekday morning. New clients then send a 50% deposit and sign a short waiver.</p></div>
  );
  return (
    <form className="wiz" onSubmit={submit} noValidate>
      <div className="wiz-main">
        <ol className="steps" aria-label="Booking steps">{STEPS.map((s, i) => <li key={s} aria-current={i === step ? "step" : undefined} className={i < step ? "past" : ""}><button type="button" disabled={i >= step} onClick={() => go(i)}>{s}</button></li>)}</ol>

        <fieldset data-step="0" hidden={step !== 0}><h2 ref={step === 0 ? head : null} tabIndex={-1}>What can Sarah help with?</h2>
          {(["grooming", "behaviour"] as const).map((k) => <div key={k}><h3 className="kind">{k === "grooming" ? "Grooming, at your home" : "Behaviour, usually by video"}</h3><div className={`picks ${k === "behaviour" ? "few" : ""}`}>{services.filter((s) => s.kind === k).map((s) => (
            <label key={s.name} className={`pick t-${s.tone}`}><input type="checkbox" name="services" value={s.name} checked={picked.includes(s.name)} onChange={(e) => { setError(""); setPicked(e.target.checked ? [...picked, s.name] : picked.filter((p) => p !== s.name)); }} />{art[s.name]}<strong>{s.name}</strong><span>{s.startsAt && "from "}${s.from}</span></label>))}</div></div>)}
        </fieldset>

        <fieldset data-step="1" hidden={step !== 1} className="fields"><h2 ref={step === 1 ? head : null} tabIndex={-1}>Tell us about your cat</h2>
          <div className="count"><span id="cc">How many cats?</span><div><button type="button" aria-label="Fewer cats" onClick={() => setCount(Math.max(1, count - 1))}>−</button><output aria-labelledby="cc">{count}</output><button type="button" aria-label="More cats" onClick={() => setCount(Math.min(10, count + 1))}>+</button></div><input type="hidden" name="cats" value={count} /></div>
          <label>{count > 1 ? "Their names" : "Name"}<input name="catNames" maxLength={200} autoComplete="off" /></label>
          <label>Anything Sarah should know? <small>Age, long or short hair, mats, nerves, health, biting</small><textarea name="catNotes" rows={4} maxLength={1200} /></label>
          <label>Your neighbourhood<input name="area" list="areas" required maxLength={100} value={area} onChange={(e) => setArea(e.target.value)} autoComplete="off" /></label>
          <datalist id="areas">{areas.map((a) => <option key={a.name} value={a.name} />)}</datalist>
          {homeVisit && zone && <p className={`fee ${zone}`}>{zone === "free" ? "Good news: there’s no travel fee here." : zone === "edge" ? "You’re on the border. Sarah will confirm if there’s a travel fee." : "There’s a travel fee here. Sarah will quote it before you commit."}</p>}
        </fieldset>

        <fieldset data-step="2" hidden={step !== 2}><h2 ref={step === 2 ? head : null} tabIndex={-1}>When works for you?</h2>
          <p className="muted">Sarah is often booked 2 to 8 weeks ahead, and daytime is easiest to get.</p>
          {month && <div className="cal2"><div className="cal2-head"><button type="button" aria-label="Previous month" disabled={month <= first.slice(0, 7)} onClick={() => setMonth(shiftMonth(month, -1))}>‹</button><strong aria-live="polite">{nice(`${month}-01`, { month: "long", year: "numeric" })}</strong><button type="button" aria-label="Next month" disabled={month >= last.slice(0, 7)} onClick={() => setMonth(shiftMonth(month, 1))}>›</button></div>
            <div className="cal2-grid">{["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => <span key={d} aria-hidden="true">{d}</span>)}{monthGrid(month).map((d) => d.startsWith(month) ? <button key={d} type="button" disabled={!free(d)} aria-pressed={d === date} aria-label={nice(d, { weekday: "long", month: "long", day: "numeric" })} onClick={() => { setDate(d); setError(""); }}>{Number(d.slice(8))}</button> : <i key={d} />)}</div></div>}
          <input type="hidden" name="date" value={date} />
          <h3 className="kind" id="tt">Time of day</h3><div className="times" role="radiogroup" aria-labelledby="tt">{TIMES.map((t) => <label key={t.name}><input type="radio" name="time" value={t.name} checked={time === t.name} onChange={() => { setTime(t.name); setError(""); }} /><strong>{t.name}</strong><span>{t.hint}</span></label>)}</div>
        </fieldset>

        <fieldset data-step="3" hidden={step !== 3} className="fields"><h2 ref={step === 3 ? head : null} tabIndex={-1}>And who are you?</h2>
          <label>Your name<input name="name" required maxLength={100} autoComplete="name" /></label>
          <label>Email<input name="email" type="email" required maxLength={200} autoComplete="email" /></label>
          <label>Phone <small>For the day of the visit</small><input name="phone" type="tel" required maxLength={40} autoComplete="tel" /></label>
          <label className="hp" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
          <p className="muted">Sarah uses these details only to arrange your booking.</p>
        </fieldset>

        <p role="alert" className="wiz-err">{error}</p>
        <div className="row">{step > 0 && <button type="button" className="btn ghost" onClick={() => go(step - 1)}>Back</button>}<button className="btn" disabled={busy}>{step < 3 ? "Continue" : busy ? "Sending…" : "Send request"}</button></div>
      </div>
      <aside className="slip" aria-label="Your request"><div className="slip-cat play">{cats[step]}</div><h2>Your request</h2>
        <dl><div><dt>Service</dt><dd>{picked.length ? picked.map((p) => { const s = services.find((x) => x.name === p)!; return <span key={p}>{p}, {s.startsAt && "from "}${s.from}</span>; }) : "Not chosen yet"}</dd></div><div><dt>Cats</dt><dd>{count}</dd></div>{area && <div><dt>Area</dt><dd>{area}</dd></div>}<div><dt>When</dt><dd>{date ? `${nice(date)}${time ? `, ${time.toLowerCase()}` : ""}` : "Not chosen yet"}</dd></div></dl>
        <p className="muted">{picked.length > 1 || count > 1 ? "Prices are for each service alone, for one cat. Combined visits often cost less, so Sarah will confirm your total." : "Prices include HST. No payment now."}</p></aside>
    </form>
  );
}
