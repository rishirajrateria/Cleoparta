"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { checkPassword, endSession, requireAdmin, startSession, visitorKey } from "@/lib/auth";
import { addBooking, allow, deleteBooking, getSettings, listBookings, saveSettings, STATUSES, updateBooking, type Status } from "@/lib/store";
import { isDate } from "@/lib/dates";
import { emailConfirmed } from "@/lib/email";

const str = (f: FormData, k: string, max = 200) => String(f.get(k) ?? "").trim().slice(0, max);
const date = (f: FormData, k: string) => (isDate(str(f, k)) ? str(f, k) : "");
const time = (f: FormData, k: string) => (/^([01]\d|2[0-3]):[0-5]\d$/.test(str(f, k)) ? str(f, k) : "");

export async function login(_: string, f: FormData): Promise<string> {
  if (!(await allow(`login:${await visitorKey()}`, 8, 15))) return "Too many tries. Wait 15 minutes, then try again.";
  if (!checkPassword(String(f.get("password") ?? ""))) return "That password isn’t right.";
  await startSession();
  redirect("/admin");
}
export async function logout() {
  await endSession();
  redirect("/admin/login");
}

export async function saveBooking(_: string, f: FormData): Promise<string> {
  await requireAdmin();
  const id = str(f, "id");
  const before = (await listBookings()).find((b) => b.id === id);
  if (!before) return "This booking no longer exists.";
  const wanted = str(f, "status") as Status;
  const status = STATUSES.includes(wanted) ? wanted : before.status;
  const patch = { status, date: date(f, "date"), time: time(f, "time"), price: str(f, "price", 40), address: str(f, "address"), adminNotes: str(f, "adminNotes", 2000) };
  if (status === "confirmed" && !(patch.date && patch.time)) return "Pick a date and time to confirm.";
  const b = await updateBooking(id, patch);
  const moved = before.status !== "confirmed" || before.date !== patch.date || before.time !== patch.time;
  if (b && status === "confirmed" && moved) await emailConfirmed(b);
  revalidatePath("/admin");
  return "Saved.";
}

export async function removeBooking(f: FormData) {
  await requireAdmin();
  await deleteBooking(str(f, "id"));
  revalidatePath("/admin");
}

export async function createBooking(_: string, f: FormData): Promise<string> {
  await requireAdmin();
  const d = date(f, "date"), t = time(f, "time"), name = str(f, "name", 100);
  if (!name || !d || !t) return "Add a name, date and time.";
  await addBooking({
    status: "confirmed", source: "admin", services: f.getAll("services").map(String).slice(0, 12), cats: Math.min(20, Math.max(1, Number(f.get("cats")) || 1)),
    catNames: str(f, "catNames"), catNotes: "", area: str(f, "area"), address: str(f, "address"), preferredDate: d, preferredTime: "",
    name, email: str(f, "email"), phone: str(f, "phone", 40), date: d, time: t, price: str(f, "price", 40), adminNotes: str(f, "adminNotes", 2000),
  });
  redirect(`/admin?view=calendar&month=${d.slice(0, 7)}&day=${d}`);
}

export async function toggleDayOff(f: FormData) {
  await requireAdmin();
  const d = date(f, "day");
  if (!d) return;
  const s = await getSettings();
  await saveSettings({ ...s, blocked: s.blocked.includes(d) ? s.blocked.filter((x) => x !== d) : [...s.blocked, d].sort() });
  revalidatePath("/admin");
}
export async function saveWorkDays(f: FormData) {
  await requireAdmin();
  const days = f.getAll("days").map(Number).filter((n) => n >= 0 && n <= 6);
  await saveSettings({ ...(await getSettings()), workDays: days });
  revalidatePath("/admin");
}
