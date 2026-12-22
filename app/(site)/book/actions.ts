"use server";
import { bookable } from "@/content/services";
import { visitorKey } from "@/lib/auth";
import { addDays, isDate, today, weekday } from "@/lib/dates";
import { emailNewRequest } from "@/lib/email";
import { addBooking, allow, getSettings } from "@/lib/store";
import { TIMES } from "./options";

export type Result = { ok?: true; error?: string };

export async function requestBooking(f: FormData): Promise<Result> {
  const s = (k: string, max: number) => String(f.get(k) ?? "").trim().slice(0, max);
  if (s("website", 10)) return { ok: true }; // Hidden field: only bots fill it in.
  const services = f.getAll("services").map(String).filter((n) => bookable.some((b) => b.name === n));
  const name = s("name", 100), email = s("email", 200), phone = s("phone", 40), area = s("area", 100), preferredDate = s("date", 10), preferredTime = s("time", 20);
  if (!services.length) return { error: "Choose at least one service." };
  if (!isDate(preferredDate) || preferredDate <= today() || preferredDate > addDays(today(), 190)) return { error: "Choose a date from tomorrow onward." };
  if (!TIMES.some((t) => t.name === preferredTime)) return { error: "Choose a time of day." };
  if (!name || !area) return { error: "Add your name and neighbourhood." };
  if (!/^\S+@\S+\.\S+$/.test(email)) return { error: "Check your email address." };
  if (phone.replace(/\D/g, "").length < 10) return { error: "Check your phone number. It needs 10 digits." };
  try {
    if (!(await allow(`book:${await visitorKey()}`, 6, 60))) return { error: "That’s a lot of requests in an hour. Please get in touch directly instead." };
    const set = await getSettings();
    if (set.blocked.includes(preferredDate) || !set.workDays.includes(weekday(preferredDate))) return { error: "That day just became unavailable. Please pick another." };
    const b = await addBooking({
      status: "new", source: "website", services, cats: Math.min(10, Math.max(1, Number(f.get("cats")) || 1)), catNames: s("catNames", 200), catNotes: s("catNotes", 1500),
      area, address: "", preferredDate, preferredTime, name, email, phone, date: "", time: "", price: "", adminNotes: "",
    });
    await emailNewRequest(b);
    return { ok: true };
  } catch (e) {
    console.error("Booking request was not saved:", (e as Error).message);
    return { error: "Your request didn’t go through. Please contact us directly and we’ll book you in." };
  }
}
