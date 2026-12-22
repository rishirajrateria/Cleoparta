import { getSettings } from "@/lib/store";
/** Which days the booking calendar should grey out. */
export async function GET() {
  try {
    const { workDays, blocked } = await getSettings();
    return Response.json({ workDays, blocked }, { headers: { "Cache-Control": "public, s-maxage=60" } });
  } catch {
    return Response.json({ workDays: [0, 1, 2, 3, 4, 5, 6], blocked: [] }, { headers: { "Cache-Control": "no-store" } });
  }
}
export const dynamic = "force-dynamic";
