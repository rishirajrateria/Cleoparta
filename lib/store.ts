import "server-only";
import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import postgres from "postgres";

export const STATUSES = ["new", "confirmed", "done", "cancelled"] as const;
export type Status = (typeof STATUSES)[number];

export type Booking = {
  id: string; createdAt: string; status: Status; source: "website" | "admin";
  services: string[]; cats: number; catNames: string; catNotes: string;
  area: string; address: string; preferredDate: string; preferredTime: string;
  name: string; email: string; phone: string;
  /** Set by the owner when she confirms. */
  date: string; time: string; price: string; adminNotes: string;
};
export type Settings = { workDays: number[]; blocked: string[] };
export type NewBooking = Omit<Booking, "id" | "createdAt">;
export const DEFAULT_SETTINGS: Settings = { workDays: [0, 1, 2, 3, 4, 5, 6], blocked: [] };

/** Thrown when no storage is set up, so a request is never silently lost. */
export class StoreUnavailable extends Error {}

type Db = { bookings: Booking[]; settings: Settings; attempts: { key: string; at: number }[] };

const url = process.env.DATABASE_URL;
const fileAllowed = process.env.NODE_ENV !== "production" || process.env.ALLOW_FILE_STORE === "1";
const FILE = path.join(process.cwd(), ".data", "db.json");

/* ---------- Postgres ---------- */
const sql = url ? postgres(url, { max: 3, idle_timeout: 20, prepare: false, onnotice: () => {} }) : null;
let ready: Promise<unknown> | null = null;
async function pg() {
  if (!sql) throw new StoreUnavailable("DATABASE_URL is not set");
  ready ??= sql
    .unsafe(
      `create table if not exists bookings (id text primary key, created_at timestamptz not null default now(), data jsonb not null);
       create table if not exists settings (id int primary key, data jsonb not null);
       create table if not exists attempts (key text not null, at timestamptz not null default now());
       create index if not exists attempts_key on attempts (key, at);`,
    )
    .catch((e) => {
      ready = null;
      throw e;
    });
  await ready;
  return sql;
}

/* ---------- Local file, for development ---------- */
let queue: Promise<unknown> = Promise.resolve();
async function readDb(): Promise<Db> {
  if (!fileAllowed) throw new StoreUnavailable("DATABASE_URL is not set");
  try {
    return JSON.parse(await readFile(FILE, "utf8"));
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code !== "ENOENT") throw e;
    return { bookings: [], settings: DEFAULT_SETTINGS, attempts: [] };
  }
}
function withDb<T>(fn: (db: Db) => T): Promise<T> {
  const run = queue.then(async () => {
    const db = await readDb();
    const out = fn(db);
    await mkdir(path.dirname(FILE), { recursive: true });
    await writeFile(`${FILE}.tmp`, JSON.stringify(db, null, 1));
    await rename(`${FILE}.tmp`, FILE);
    return out;
  });
  queue = run.catch(() => {});
  return run;
}

/* ---------- API ---------- */
export async function addBooking(b: NewBooking): Promise<Booking> {
  const row: Booking = { ...b, id: randomUUID(), createdAt: new Date().toISOString() };
  if (url) {
    const q = await pg();
    await q`insert into bookings (id, created_at, data) values (${row.id}, ${row.createdAt}, ${q.json(row)})`;
  } else await withDb((db) => void db.bookings.push(row));
  return row;
}

export async function listBookings(): Promise<Booking[]> {
  if (url) {
    const q = await pg();
    return (await q`select data from bookings order by created_at desc`).map((r) => r.data as Booking);
  }
  return (await readDb()).bookings.toReversed();
}

export async function updateBooking(id: string, patch: Partial<NewBooking>): Promise<Booking | null> {
  if (url) {
    const q = await pg();
    const rows = await q`update bookings set data = data || ${q.json(patch)}::jsonb where id = ${id} returning data`;
    return (rows[0]?.data as Booking) ?? null;
  }
  return withDb((db) => {
    const b = db.bookings.find((x) => x.id === id);
    return b ? Object.assign(b, patch) : null;
  });
}

export async function deleteBooking(id: string) {
  if (url) {
    const q = await pg();
    await q`delete from bookings where id = ${id}`;
  } else await withDb((db) => void (db.bookings = db.bookings.filter((b) => b.id !== id)));
}

export async function getSettings(): Promise<Settings> {
  if (url) {
    const q = await pg();
    const rows = await q`select data from settings where id = 1`;
    return { ...DEFAULT_SETTINGS, ...(rows[0]?.data as Settings | undefined) };
  }
  return { ...DEFAULT_SETTINGS, ...(await readDb()).settings };
}

export async function saveSettings(s: Settings) {
  if (url) {
    const q = await pg();
    await q`insert into settings (id, data) values (1, ${q.json(s)}) on conflict (id) do update set data = excluded.data`;
  } else await withDb((db) => void (db.settings = s));
}

/** Records an attempt and reports whether the key is still within its limit. */
export async function allow(key: string, max: number, minutes: number): Promise<boolean> {
  if (url) {
    const q = await pg();
    await q`delete from attempts where at < now() - interval '1 day'`;
    await q`insert into attempts (key) values (${key})`;
    const [r] = await q`select count(*)::int as n from attempts where key = ${key} and at > now() - make_interval(mins => ${minutes})`;
    return r.n <= max;
  }
  return withDb((db) => {
    const now = Date.now();
    db.attempts = db.attempts.filter((a) => a.at > now - 864e5);
    db.attempts.push({ key, at: now });
    return db.attempts.filter((a) => a.key === key && a.at > now - minutes * 6e4).length <= max;
  });
}
