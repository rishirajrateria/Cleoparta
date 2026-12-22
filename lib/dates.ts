/** Dates are plain YYYY-MM-DD strings, always in Toronto time. */
export const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Toronto", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
const utc = (d: string) => new Date(`${d}T12:00:00Z`);
export const isDate = (d: string) => /^\d{4}-\d\d-\d\d$/.test(d) && !Number.isNaN(+utc(d)) && utc(d).toISOString().startsWith(d);
export const addDays = (d: string, n: number) => new Date(+utc(d) + n * 864e5).toISOString().slice(0, 10);
export const weekday = (d: string) => utc(d).getUTCDay();
export const nice = (d: string, o: Intl.DateTimeFormatOptions = { weekday: "short", month: "short", day: "numeric" }) =>
  isDate(d) ? new Intl.DateTimeFormat("en-CA", { timeZone: "UTC", ...o }).format(utc(d)) : "";
export const niceTime = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return Number.isInteger(h) && Number.isInteger(m) ? `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "am" : "pm"}` : "";
};
/** Six weeks of days covering a YYYY-MM month, starting on Sunday. */
export function monthGrid(month: string) {
  const first = `${month}-01`;
  const start = addDays(first, -weekday(first));
  const cells = Array.from({ length: 42 }, (_, i) => addDays(start, i));
  return cells[35].startsWith(month) ? cells : cells.slice(0, 35);
}
export const shiftMonth = (month: string, n: number) => {
  const [y, m] = month.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1 + n, 1)).toISOString().slice(0, 7);
};
