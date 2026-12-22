import Link from "next/link";
import { areas, corners, shore } from "@/content/areas";

const BOX = { n: 43.712, s: 43.594, w: -79.572, e: -79.292 };
const X = (lng: number) => ((lng - BOX.w) / (BOX.e - BOX.w)) * 1000;
const Y = (lat: number) => ((BOX.n - lat) / (BOX.n - BOX.s)) * 582;
const lake: [number, number][] = [[43.585, -79.53], [43.6, -79.5], ...shore.toReversed(), [43.6425, -79.355], [43.654, -79.325], [43.664, -79.31], [43.669, -79.28], [43.585, -79.28]];
const pt = ([la, ln]: [number, number]) => `${X(ln).toFixed(0)} ${Y(la).toFixed(0)}`;

/** The no-fee zone, drawn from the corners on Sarah's own map, with a paw for each neighbourhood. */
export function ZoneMap({ current }: { current?: string }) {
  const pins = areas.filter((a) => a.lat < BOX.n && a.lat > BOX.s && a.lng > BOX.w && a.lng < BOX.e);
  return (
    <div className="zmap">
      <svg viewBox="0 0 1000 582" role="group" aria-label="Map of the area with no travel fee, from Royal York Road to Cherry Street and from the lake to Eglinton Avenue">
        <path d="M0 0h1000v582H0Z" fill="#fff0c2" />
        <path d={`M${lake.map(pt).join("L")}Z`} fill="#7cc7ff" stroke="#7cc7ff" strokeWidth="10" strokeLinejoin="round" />
        <path className="c-bubble" d="M520 500q20-12 40 0t40 0M740 440q20-12 40 0t40 0M430 540q20-12 40 0t40 0" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d={`M${corners.map((c) => pt(c.at)).join("L")}L${shore.map(pt).join("L")}Z`} fill="#ffc2d6" stroke="#c42a5b" strokeWidth="7" strokeLinejoin="round" strokeDasharray="2 14" strokeLinecap="round" />
        {corners.map((c) => <g key={c.label}><circle cx={X(c.at[1])} cy={Y(c.at[0])} r="9" fill="#c42a5b" />{!current && <text x={X(c.at[1]) + (c.side === "l" ? -16 : 16)} y={Y(c.at[0]) + (c.side === "l" ? 6 : -10)} textAnchor={c.side === "l" ? "end" : "start"} className="corner">{c.label}</text>}</g>)}
        {pins.map((a) => {
          const on = a.slug === current;
          return (
            <Link key={a.slug} href={`/service-area/${a.slug}`} className={`pin ${on ? "on" : ""} ${a.zone}`} aria-label={a.name} aria-current={on ? "page" : undefined}>
              <g transform={`translate(${X(a.lng).toFixed(0)} ${Y(a.lat).toFixed(0)})`}>
                <circle r={on ? 30 : 20} className="dot" />
                <path transform={`scale(${on ? 1 : 0.62}) translate(-24 -24)`} fill="#fff" d="M24 22c7 0 13 7 13 13 0 7-7 6-13 6s-13 1-13-6c0-6 6-13 13-13ZM9 17c3-1 6 2 7 5s0 6-3 7-6-2-7-5 0-6 3-7ZM39 17c3 1 4 4 3 7s-4 6-7 5-4-4-3-7 4-6 7-5ZM18 7c3 0 5 3 5 7s-2 6-5 6-5-3-5-6 2-7 5-7ZM30 7c3 0 5 3 5 7s-2 6-5 6-5-3-5-6 2-7 5-7Z" />
                <g className="tag"><rect x={-(a.name.length * 6.5 + 14)} y="-70" width={a.name.length * 13 + 28} height="40" rx="20" fill="#1f1a52" /><text y="-43" textAnchor="middle" fill="#fff">{a.name}</text></g>
              </g>
            </Link>
          );
        })}
      </svg>
    </div>
  );
}
