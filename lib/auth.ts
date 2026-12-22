import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE = "cleo_admin";
const DAYS = 14;
const sha = (s: string) => createHash("sha256").update(s).digest();
const same = (a: Buffer, b: Buffer) => a.length === b.length && timingSafeEqual(a, b);

export const adminReady = () => (process.env.ADMIN_PASSWORD ?? "").length >= 10;
/* Keyed on the password, so changing it signs every device out. */
const sign = (exp: string) => createHmac("sha256", sha(`cleopawtra-session:${process.env.ADMIN_PASSWORD}`)).update(exp).digest();

export const checkPassword = (p: string) => adminReady() && same(sha(p), sha(process.env.ADMIN_PASSWORD!));

export async function startSession() {
  const exp = String(Date.now() + DAYS * 864e5);
  (await cookies()).set(COOKIE, `${exp}.${sign(exp).toString("hex")}`, {
    httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", path: "/admin", maxAge: DAYS * 86400,
  });
}
export async function endSession() {
  (await cookies()).set(COOKIE, "", { path: "/admin", maxAge: 0 });
}
export async function isAdmin() {
  const [exp, sig] = ((await cookies()).get(COOKIE)?.value ?? "").split(".");
  if (!exp || !sig || !adminReady()) return false;
  return same(Buffer.from(sig, "hex"), sign(exp)) && Number(exp) > Date.now();
}
/** Every admin page and action calls this first. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
/** Hashed, so visitors' IP addresses are never stored. */
export async function visitorKey() {
  const h = await headers();
  const ip = h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  return sha(`visitor:${ip}`).toString("hex").slice(0, 24);
}
