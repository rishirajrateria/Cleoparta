"use client";
import { useActionState } from "react";
import type { Booking } from "@/lib/store";
import { createBooking, login, removeBooking, saveBooking } from "./actions";

export function LoginForm() {
  const [msg, action, busy] = useActionState(login, "");
  return (
    <form action={action} className="fields">
      <label>Password<input type="password" name="password" autoComplete="current-password" required autoFocus /></label>
      <p role="alert" className="msg">{msg}</p>
      <button className="btn" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
    </form>
  );
}

export function BookingForm({ b }: { b: Booking }) {
  const [msg, action, busy] = useActionState(saveBooking, "");
  const act = (status: string, label: string, cls = "") => <button key={status + label} name="status" value={status} className={`btn small ${cls}`} disabled={busy}>{label}</button>;
  return (
    <>
      <form action={action} className="fields" key={`${b.status}${b.date}${b.time}`}>
        <input type="hidden" name="id" value={b.id} />
        <div className="cols">
          <label>Date<input type="date" name="date" defaultValue={b.date || b.preferredDate} /></label>
          <label>Start time<input type="time" name="time" step={300} defaultValue={b.time} /></label>
          <label>Price<input name="price" defaultValue={b.price} placeholder="$" /></label>
        </div>
        <label>Address<input name="address" defaultValue={b.address} /></label>
        <label>Private notes<textarea name="adminNotes" rows={2} defaultValue={b.adminNotes} /></label>
        <div className="row">
          {b.status === "new" && [act("confirmed", "Confirm visit"), act("new", "Save for later", "ghost"), act("cancelled", "Decline", "ghost")]}
          {b.status === "confirmed" && [act("confirmed", "Save changes"), act("done", "Mark done", "gold"), act("cancelled", "Cancel visit", "ghost")]}
          {(b.status === "done" || b.status === "cancelled") && [act(b.status, "Save"), act("new", "Reopen", "ghost")]}
          <span role="status" className="msg">{msg}</span>
        </div>
      </form>
      <form action={removeBooking} onSubmit={(e) => { if (!confirm(`Delete ${b.name}’s booking for good?`)) e.preventDefault(); }}>
        <input type="hidden" name="id" value={b.id} /><button className="link">Delete this booking</button>
      </form>
    </>
  );
}

export function CreateForm({ services, day }: { services: string[]; day: string }) {
  const [msg, action, busy] = useActionState(createBooking, "");
  return (
    <form action={action} className="fields panel">
      <div className="cols"><label>Client name<input name="name" required /></label><label>Phone<input name="phone" type="tel" /></label><label>Email<input name="email" type="email" /></label></div>
      <div className="cols"><label>Date<input name="date" type="date" required defaultValue={day} /></label><label>Start time<input name="time" type="time" step={300} required /></label><label>Price<input name="price" placeholder="$" /></label></div>
      <fieldset><legend>Services</legend><div className="ticks">{services.map((s) => <label key={s} className="tick"><input type="checkbox" name="services" value={s} />{s}</label>)}</div></fieldset>
      <div className="cols"><label>Number of cats<input name="cats" type="number" min={1} max={20} defaultValue={1} /></label><label>Cat names<input name="catNames" /></label><label>Area<input name="area" /></label></div>
      <label>Address<input name="address" /></label>
      <label>Private notes<textarea name="adminNotes" rows={2} /></label>
      <div className="row"><button className="btn" disabled={busy}>Add booking</button><span role="alert" className="msg">{msg}</span></div>
    </form>
  );
}
