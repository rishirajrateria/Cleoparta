import "server-only";
import { site } from "@/content/site";
import type { Booking } from "./store";
import { nice, niceTime } from "./dates";

/** Sends through Resend when RESEND_API_KEY and EMAIL_FROM are set. A failed email never fails a booking. */
async function send(to: string, subject: string, text: string, replyTo?: string) {
  const key = process.env.RESEND_API_KEY, from = process.env.EMAIL_FROM;
  if (!key || !from || !to) return;
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST", signal: AbortSignal.timeout(6000),
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to, subject, text, reply_to: replyTo }),
    });
    if (!r.ok) console.error("Email was not sent:", r.status);
  } catch (e) {
    console.error("Email was not sent:", (e as Error).name);
  }
}

const summary = (b: Booking) =>
  [`Services: ${b.services.join(", ")}`, `Cats: ${b.cats}${b.catNames ? ` (${b.catNames})` : ""}`, `Area: ${b.area}`, `Preferred: ${nice(b.preferredDate)}, ${b.preferredTime}`, b.catNotes && `Notes: ${b.catNotes}`].filter(Boolean).join("\n");

export async function emailNewRequest(b: Booking) {
  await Promise.all([
    send(process.env.OWNER_EMAIL ?? "", `New booking request: ${b.name}`, `${b.name}\n${b.phone}\n${b.email}\n\n${summary(b)}\n\nOpen it: ${site.url}/admin`, b.email),
    send(b.email, "We have your booking request", `Hi ${b.name},\n\nThanks for your request. ${site.owner} will get back to you to confirm the date, time and price. Nothing is booked until then.\n\n${summary(b)}\n\n${site.name}\n${site.url}`, process.env.OWNER_EMAIL),
  ]);
}
export const emailConfirmed = (b: Booking) =>
  send(b.email, `Your visit is confirmed for ${nice(b.date)}`, `Hi ${b.name},\n\nYour visit is confirmed for ${nice(b.date, { weekday: "long", month: "long", day: "numeric" })} at ${niceTime(b.time)}.\n\nServices: ${b.services.join(", ")}\n${b.price ? `Price: ${b.price}\n` : ""}\nTo change anything, reply to this email.\n\n${site.owner}\n${site.name}`, process.env.OWNER_EMAIL);
