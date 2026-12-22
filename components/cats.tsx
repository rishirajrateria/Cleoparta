import type { CSSProperties, ReactNode } from "react";
import { RawSvg } from "./raw";

/* Every cat on the site is drawn here, as inline SVG: no image requests, crisp at any size. */

type Pattern = "tabby" | "plain" | "tuxedo" | "calico" | "points";
type Coat = { base: string; shade: string; light: string; ear: string; pattern: Pattern; eye?: string };

export const COATS = {
  ginger: { base: "#f99a3c", shade: "#e0742a", light: "#ffe3bd", ear: "#ffb9a8", pattern: "tabby" },
  black: { base: "#37325c", shade: "#262145", light: "#4a4475", ear: "#7a6aa8", pattern: "plain", eye: "#ffd447" },
  tuxedo: { base: "#37325c", shade: "#262145", light: "#ffffff", ear: "#f3a5bd", pattern: "tuxedo", eye: "#a8e05f" },
  grey: { base: "#a3acc9", shade: "#7a84a8", light: "#eef1fa", ear: "#f7bccb", pattern: "tabby" },
  calico: { base: "#fffaf2", shade: "#e9dccb", light: "#ffffff", ear: "#ffc2cd", pattern: "calico" },
  siamese: { base: "#fbeed9", shade: "#6d5160", light: "#fff8ec", ear: "#8d6c7a", pattern: "points", eye: "#58b9f2" },
  white: { base: "#ffffff", shade: "#dfe2f2", light: "#ffffff", ear: "#ffc2cd", pattern: "plain" },
  cream: { base: "#ffdca3", shade: "#f0b768", light: "#fff4dc", ear: "#ffbfae", pattern: "tabby" },
  brown: { base: "#b98660", shade: "#85583c", light: "#f3dcc3", ear: "#f0a898", pattern: "tabby" },
} satisfies Record<string, Coat>;

export type CoatName = keyof typeof COATS;
export type Mood = "open" | "closed" | "happy";
export type Pose = "sit" | "walk" | "sleep" | "loaf" | "peek" | "roll" | "back";

const INK = "#1f1a52";

function Eyes({ mood, coat, delay = 0 }: { mood: Mood; coat: Coat; delay?: number }) {
  const line = coat.base === "#37325c" ? "#fff" : INK;
  if (mood === "closed")
    return <path d="M-31 6q9 8 18 0M13 6q9 8 18 0" fill="none" stroke={line} strokeWidth="3.6" strokeLinecap="round" />;
  if (mood === "happy")
    return <path d="M-31 8q9-11 18 0M13 8q9-11 18 0" fill="none" stroke={line} strokeWidth="3.8" strokeLinecap="round" />;
  return (
    <g className="c-blink" style={{ animationDelay: `${delay}s` }}>
      {[-22, 22].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy="4" rx="9.5" ry="11" fill={coat.eye ?? INK} />
          {coat.eye && <ellipse cx={x} cy="4.5" rx="6" ry="9" fill={INK} />}
          <circle cx={x + 3} cy="0" r="3.4" fill="#fff" />
          <circle cx={x - 3} cy="8" r="1.7" fill="#fff" />
        </g>
      ))}
    </g>
  );
}

export function Head({ coat, mood = "open", fluffy, queen, delay }: { coat: CoatName; mood?: Mood; fluffy?: boolean; queen?: boolean; delay?: number }) {
  const c: Coat = COATS[coat];
  const pts = c.pattern === "points";
  const earL = c.pattern === "calico" ? "#f99a3c" : pts ? c.shade : c.base;
  const earR = c.pattern === "calico" ? "#4a4475" : pts ? c.shade : c.base;
  const dark = c.base === "#37325c";
  const ear = "M-49-6C-55-40-50-66-41-66-31-66-14-50-6-38Z";
  const inner = "M-42-20C-45-42-42-54-38-54-32-53-23-44-18-37Z";
  return (
    <g>
      {queen && (
        <g>
          <path d="M0-58C38-58 62-38 64-8L80 58Q56 72 40 54L0 40-40 54Q-56 72-80 58L-64-8C-62-38-38-58 0-58Z" fill="#2b3bb8" />
          <path d="M-64 0l22 6M-68 18l24 6M-73 36l27 6M64 0l-22 6M68 18l-24 6M73 36l-27 6" stroke="#ffc83d" strokeWidth="7" strokeLinecap="round" />
        </g>
      )}
      {fluffy && (
        <path d="M0-50l14 6 16-6 8 14 18 2 0 16 14 10-10 12 6 16-16 4-4 14-16-2-12 10-18-8-18 8-12-10-16 2-4-14-16-4 6-16-10-12 14-10 0-16 18-2 8-14 16 6Z" fill={c.shade} stroke={c.shade} strokeWidth="8" strokeLinejoin="round" />
      )}
      <g className="c-ear"><path d={ear} fill={earL} /><path d={inner} fill={c.ear} /></g>
      <g transform="scale(-1 1)"><path d={ear} fill={earR} /><path d={inner} fill={c.ear} /></g>
      <path d="M0-43C35-43 55-22 55 4 55 31 33 43 0 43-33 43-55 31-55 4-55-22-35-43 0-43Z" fill={c.base} />
      {c.pattern === "tabby" && (
        <path d="M0-41v15M-13-40l3 11M13-40l-3 11M-54 2l12 2M-52 14l11-1M54 2l-12 2M52 14l-11-1" stroke={c.shade} strokeWidth="5.5" strokeLinecap="round" fill="none" />
      )}
      {c.pattern === "calico" && (
        <>
          <path d="M-5-43C-36-42-55-22-55 4-38 12-12-2-5-43Z" fill="#f99a3c" />
          <path d="M12-42C38-40 55-20 55 2 42 6 18-8 12-42Z" fill="#4a4475" />
        </>
      )}
      {pts && <path d="M0-20C20-20 34 0 32 18 29 36 16 40 0 40-16 40-29 36-32 18-34 0-20-20 0-20Z" fill={c.shade} opacity=".78" />}
      {c.pattern === "tuxedo" && <path d="M0-22C5-8 8 2 20 8 34 20 24 42 0 42-24 42-34 20-20 8-8 2-5-8 0-22Z" fill="#fff" />}
      {c.pattern === "tabby" && <ellipse cy="23" rx="21" ry="15" fill={c.light} />}
      <ellipse cx="-38" cy="20" rx="8" ry="5" fill="#ff7f9f" opacity=".55" />
      <ellipse cx="38" cy="20" rx="8" ry="5" fill="#ff7f9f" opacity=".55" />
      {queen && (
        <path d="M-31 2q-9 2-16-4M-26 14q-2 8-9 9M31 2q9 2 16-4M26 14q2 8 9 9" fill="none" stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
      )}
      <Eyes mood={mood} coat={c} delay={delay} />
      <path d="M-5 15h10q1 5-5 7-6-2-5-7Z" fill={pts ? "#ffb3c2" : "#f0668a"} />
      <path d="M0 21q-1 8-8 8-4 0-6-3M0 21q1 8 8 8 4 0 6-3" fill="none" stroke={(dark && c.pattern !== "tuxedo") || pts ? "#fff" : INK} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M-46 24l-22-3M-45 30l-20 5M46 24l22-3M45 30l20 5" stroke={dark ? "#8d86bd" : INK} strokeWidth="1.8" strokeLinecap="round" opacity=".5" />
      {queen && (
        <g>
          <path d="M-54-4C-50-30-30-45 0-45 30-45 50-30 54-4 40-22 22-30 0-30-22-30-40-22-54-4Z" fill="#ffc83d" />
          <circle cy="-38" r="7" fill="#12b8a6" stroke="#fff3c9" strokeWidth="2.5" />
        </g>
      )}
    </g>
  );
}

function Usekh() {
  return (
    <g fill="none" strokeLinecap="round">
      <path d="M44 96q36 38 72 0" stroke="#ffc83d" strokeWidth="22" />
      <path d="M46 99q34 34 68 0" stroke="#12b8a6" strokeWidth="6" />
      <path d="M43 104q37 40 74 0" stroke="#f0668a" strokeWidth="5" strokeDasharray="1 10" />
    </g>
  );
}

export type CatProps = {
  pose?: Pose; coat?: CoatName; mood?: Mood; fluffy?: boolean; queen?: boolean; delay?: number;
  className?: string; style?: CSSProperties; title?: string; collar?: string;
};

export function Cat({ pose = "sit", coat = "ginger", mood, fluffy, queen, delay = 0, className = "", style, title, collar }: CatProps) {
  const c: Coat = COATS[coat];
  const tail = c.pattern === "points" ? c.shade : c.pattern === "calico" ? "#f99a3c" : c.base;
  const foot = c.pattern === "tuxedo" ? "#fff" : c.pattern === "points" ? c.shade : c.light;
  const d = { animationDelay: `${-delay}s` };
  let vb = "0 0 180 200";
  let art: ReactNode;

  if (pose === "sit" || pose === "back") {
    const back = pose === "back";
    art = (
      <>
        <path className="c-tail" style={d} d="M118 178c34 6 50-16 40-36-6-12-20-10-20 2" fill="none" stroke={tail} strokeWidth="17" strokeLinecap="round" />
        <path d="M80 80c34 0 50 48 50 90 0 16-14 22-50 22s-50-6-50-22c0-42 16-90 50-90Z" fill={c.base} />
        {c.pattern === "tabby" && <path d="M33 140l16 3M31 156l17 1M127 140l-16 3M129 156l-17 1" stroke={c.shade} strokeWidth="6" strokeLinecap="round" />}
        {c.pattern === "calico" && <path d="M108 98c14 18 22 46 22 72-20 4-34-40-22-72Z" fill="#f99a3c" />}
        {!back && (
          <>
            {!(c.pattern === "plain") && <path d="M80 98c16 0 24 24 24 46s-8 40-24 40-24-18-24-40 8-46 24-46Z" fill={c.light} />}
            <path d="M80 152v34" stroke={c.shade} strokeWidth="2.5" strokeLinecap="round" opacity=".6" />
            <ellipse cx="62" cy="186" rx="16" ry="10" fill={foot} /><ellipse cx="98" cy="186" rx="16" ry="10" fill={foot} />
            <path d="M58 182v7M66 182v7M94 182v7M102 182v7" stroke={c.shade} strokeWidth="2" strokeLinecap="round" opacity=".5" />
          </>
        )}
        {queen && <Usekh />}
        {collar && !back && <><path d="M50 100q30 18 60 0" fill="none" stroke={collar} strokeWidth="8" strokeLinecap="round" /><circle cx="80" cy="114" r="7" fill="#ffc83d" /></>}
        {back ? (
          <g transform="translate(80 64)">
            <path d="M-49-6C-55-40-50-66-41-66-31-66-14-50-6-38ZM49-6C55-40 50-66 41-66 31-66 14-50 6-38Z" fill={c.pattern === "points" ? c.shade : c.base} />
            <path d="M0-43C35-43 55-22 55 4 55 31 33 43 0 43-33 43-55 31-55 4-55-22-35-43 0-43Z" fill={c.base} />
            {c.pattern === "tabby" && <path d="M0-34v22M-15-32l3 18M15-32l-3 18" stroke={c.shade} strokeWidth="6" strokeLinecap="round" />}
          </g>
        ) : (
          <g className="c-head" style={d}><g transform="translate(80 66)"><Head coat={coat} mood={mood} fluffy={fluffy} queen={queen} delay={delay} /></g></g>
        )}
      </>
    );
  } else if (pose === "walk") {
    vb = "0 0 240 170";
    const leg = (x: number, cls: string, far?: boolean) => (
      <g className={`c-leg ${cls}`} style={{ transformOrigin: `${x + 9}px 108px`, ...d }}>
        <rect x={x} y="98" width="19" height="62" rx="9.5" fill={far ? c.shade : c.base} />
        <path d={`M${x} 148h19v3q0 10-9.5 10t-9.5-10Z`} fill={far ? c.shade : foot} />
      </g>
    );
    art = (
      <>
        <path className="c-tailup" style={d} d="M58 86C30 84 22 60 30 40c5-13 20-10 18 2" fill="none" stroke={tail} strokeWidth="16" strokeLinecap="round" />
        {leg(72, "a", true)}{leg(150, "b", true)}
        <g className="c-bob" style={d}>
          <rect x="46" y="62" width="142" height="66" rx="33" fill={c.base} />
          {c.pattern === "tabby" && <path d="M84 63v18M102 62v24M120 62v18" stroke={c.shade} strokeWidth="8" strokeLinecap="round" />}
          {c.pattern === "calico" && <path d="M76 62h42c6 22-10 36-24 34S70 78 76 62Z" fill="#4a4475" />}
          {c.pattern === "tuxedo" && <path d="M120 128h40q22-4 27-26-30 0-67 26Z" fill="#fff" />}
        </g>
        {leg(54, "b")}{leg(134, "a")}
        <g className="c-bob" style={d}><g transform="translate(180 64) scale(.92)"><Head coat={coat} mood={mood} fluffy={fluffy} queen={queen} delay={delay} /></g></g>
      </>
    );
  } else if (pose === "sleep") {
    vb = "0 0 230 140";
    art = (
      <>
        <g className="c-breathe" style={d}>
          <path d="M118 28c56 0 96 34 96 70 0 26-20 34-96 34S22 124 22 98c0-36 40-70 96-70Z" fill={c.base} />
          {c.pattern === "tabby" && <path d="M130 29l-3 20M152 34l-7 19M173 45l-11 16" stroke={c.shade} strokeWidth="8" strokeLinecap="round" />}
          {c.pattern === "calico" && <path d="M140 30c44 6 74 38 74 66-34 2-80-22-74-66Z" fill="#4a4475" />}
        </g>
        <g transform="translate(74 88) rotate(-6) scale(.86)"><Head coat={coat} mood="closed" fluffy={fluffy} queen={queen} /></g>
        <path d="M204 104c4 24-34 27-62 26-22 0-36-2-40-8" fill="none" stroke={tail === c.base ? c.shade : tail} strokeWidth="17" strokeLinecap="round" />
        <g fill={INK} fontWeight="800" fontFamily="inherit" aria-hidden="true">
          <text className="c-z" x="118" y="30" fontSize="16">z</text>
          <text className="c-z z2" x="132" y="20" fontSize="22">z</text>
          <text className="c-z z3" x="150" y="8" fontSize="28">z</text>
        </g>
      </>
    );
  } else if (pose === "loaf") {
    vb = "0 0 200 160";
    art = (
      <>
        <g className="c-breathe" style={d}>
          <path d="M100 58c52 0 84 30 84 66 0 24-14 30-84 30s-84-6-84-30c0-36 32-66 84-66Z" fill={c.base} />
          {c.pattern === "tabby" && <path d="M178 96l-16 5M184 114l-17 3M22 96l16 5M16 114l17 3" stroke={c.shade} strokeWidth="7" strokeLinecap="round" />}
        </g>
        <path d="M70 146q14-12 28 2M102 148q14-14 28-2" fill={foot} stroke={c.shade} strokeWidth="3" strokeLinecap="round" />
        <path className="c-tail" style={d} d="M178 140c-8 14-34 13-52 12" fill="none" stroke={tail === c.base ? c.shade : tail} strokeWidth="14" strokeLinecap="round" />
        <g className="c-head" style={d}><g transform="translate(100 76)"><Head coat={coat} mood={mood} fluffy={fluffy} queen={queen} delay={delay} /></g></g>
      </>
    );
  } else if (pose === "peek") {
    vb = "0 0 160 104";
    art = (
      <>
        <g className="c-peek" style={d}><g transform="translate(80 70)"><Head coat={coat} mood={mood} fluffy={fluffy} queen={queen} delay={delay} /></g></g>
        {[22, 138].map((x) => <g key={x}><rect x={x - 14} y="82" width="28" height="30" rx="13" fill={foot === c.light && c.pattern !== "tuxedo" ? c.base : foot} /><path d={`M${x - 4} 95v8M${x + 4} 95v8`} stroke={c.shade} strokeWidth="2.4" strokeLinecap="round" /></g>)}
      </>
    );
  } else {
    vb = "0 0 240 150";
    const paw = (x: number, y: number, r: number, i: number) => (
      <g className="c-paw" style={{ transformOrigin: `${x}px ${y + 30}px`, animationDelay: `${-i * 0.35}s` }}>
        <rect x={x - 10} y={y} width="20" height="50" rx="10" fill={c.base} transform={`rotate(${r} ${x} ${y + 40})`} />
        <g transform={`rotate(${r} ${x} ${y + 40})`}><circle cx={x} cy={y + 9} r="11" fill={foot} /><circle cx={x} cy={y + 11} r="4.4" fill="#ff9cb3" /></g>
      </g>
    );
    art = (
      <>
        <path className="c-tail" style={d} d="M200 122c26 4 34-16 26-32" fill="none" stroke={tail} strokeWidth="15" strokeLinecap="round" />
        <path d="M130 56c50 0 82 26 82 54 0 24-24 32-82 32s-82-8-82-32c0-28 32-54 82-54Z" fill={c.base} />
        <path d="M140 64c34 0 54 18 54 36s-20 22-54 22-54-4-54-22 20-36 54-36Z" fill={c.light} />
        {paw(104, 36, -14, 0)}{paw(128, 30, 8, 1)}{paw(172, 38, -4, 2)}{paw(194, 46, 18, 3)}
        <g transform="translate(58 96) rotate(-24) scale(.92)"><Head coat={coat} mood={mood ?? "happy"} fluffy={fluffy} queen={queen} /></g>
      </>
    );
  }
  return (
    <RawSvg art={art} viewBox={vb} className={`cat cat-${pose} ${className}`} style={style} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true} focusable="false" />
  );
}

/* ---------- Service illustrations ---------- */

export type ArtName = "lion" | "nails" | "mats" | "bath" | "sanitary" | "behaviour" | "brush" | "sitting" | "senior" | "training";

export function ServiceArt({ name, title }: { name: ArtName; title?: string }) {
  const a11y = title ? { role: "img", "aria-label": title } : { "aria-hidden": true as const };
  const wrap = (children: ReactNode) => <RawSvg art={children} viewBox="0 0 260 220" className="art" {...a11y} />;
  const shadow = <ellipse cx="130" cy="206" rx="96" ry="9" fill={INK} opacity=".1" />;
  switch (name) {
    case "lion":
      return wrap(<>
        {shadow}
        <path className="c-tailup" d="M70 128C40 124 36 96 42 76" fill="none" stroke="#ffc98b" strokeWidth="9" strokeLinecap="round" />
        <circle className="c-tailup" cx="42" cy="68" r="17" fill="#e0742a" />
        <rect x="62" y="104" width="126" height="54" rx="27" fill="#ffc98b" />
        {[76, 98, 150, 172].map((x, i) => <g key={x}><rect x={x} y="140" width="15" height="56" rx="7" fill={i % 3 ? "#ffc98b" : "#f7b670"} /><path d={`M${x - 5} 176q12-10 25 0l3 12q-3 14-15 14t-16-14Z`} fill="#e0742a" /></g>)}
        <g transform="translate(182 88)">
          <g className="c-mane">{Array.from({ length: 14 }, (_, i) => <ellipse key={i} cx="0" cy="-50" rx="19" ry="27" fill={i % 2 ? "#e0742a" : "#f08a30"} transform={`rotate(${(i * 360) / 14})`} />)}</g>
          <g transform="scale(.9)"><Head coat="ginger" mood="happy" /></g>
        </g>
      </>);
    case "nails":
      return wrap(<>
        {shadow}
        <path d="M84 210V112q0-52 46-52t46 52v98Z" fill="#a3acc9" />
        <path d="M84 150h22M84 172h18M176 150h-22M176 172h-18" stroke="#7a84a8" strokeWidth="8" strokeLinecap="round" />
        {[[88, 62, -22], [114, 40, -7], [146, 40, 7], [172, 62, 22]].map(([x, y, r], i) => (
          <g key={i} transform={`rotate(${r} ${x} ${y})`}><path d={`M${x - 5} ${y - 16}q5-14 10 0Z`} fill="#fff" stroke="#ffc83d" strokeWidth="2.5" /><ellipse cx={x} cy={y + 4} rx="17" ry="22" fill="#eef1fa" /><ellipse cx={x} cy={y + 6} rx="9" ry="12" fill="#ff9cb3" /></g>
        ))}
        <path d="M130 84c18 0 34 16 30 32-3 12-17 9-30 9s-27 3-30-9c-4-16 12-32 30-32Z" fill="#ff9cb3" />
        <g className="c-snip"><path d="M204 72l34-34M204 40l34 34" stroke="#12b8a6" strokeWidth="9" strokeLinecap="round" /><circle cx="244" cy="32" r="10" fill="none" stroke="#2b3bb8" strokeWidth="7" /><circle cx="244" cy="80" r="10" fill="none" stroke="#2b3bb8" strokeWidth="7" /></g>
        <path className="c-twinkle" d="M40 60l5 13 13 5-13 5-5 13-5-13-13-5 13-5Z" fill="#ffc83d" />
      </>);
    case "bath":
      return wrap(<>
        {shadow}
        <g className="c-head"><g transform="translate(130 92)"><Head coat="white" mood="happy" /><path d="M-34-40q-2-18 14-18 4-14 20-10 16-6 20 8 16 0 14 18-34 14-68 2Z" fill="#fff" stroke="#cfe9ff" strokeWidth="3" /></g></g>
        <path d="M34 124h192q8 0 7 9-6 63-62 63H89q-56 0-62-63-1-9 7-9Z" fill="#2b3bb8" />
        <path d="M24 120h212" stroke="#ffc83d" strokeWidth="14" strokeLinecap="round" />
        <path d="M74 150l12 14 12-14 12 14 12-14 12 14 12-14 12 14 12-14 12 14" fill="none" stroke="#12b8a6" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M76 196v10M184 196v10" stroke="#ffc83d" strokeWidth="12" strokeLinecap="round" />
        {[[44, 108, 15], [66, 100, 19], [204, 104, 18], [184, 110, 12], [222, 112, 11]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fff" stroke="#cfe9ff" strokeWidth="3" />)}
        {[[40, 60, 9], [214, 52, 12], [70, 30, 7], [192, 22, 6]].map(([x, y, r], i) => <circle key={i} className="c-bubble" style={{ animationDelay: `${-i * 1.1}s` }} cx={x} cy={y} r={r} fill="#ffffffaa" stroke="#7cc7ff" strokeWidth="3" />)}
      </>);
    case "mats":
      return wrap(<>
        {shadow}
        <path d="M130 88l22-6 14 14 20 2 4 20 16 12-6 20 10 18-14 14-2 16-24 4H90l-24-4-2-16-14-14 10-18-6-20 16-12 4-20 20-2 14-14Z" fill="#b98660" stroke="#b98660" strokeWidth="10" strokeLinejoin="round" />
        {[[82, 150], [174, 140], [92, 184]].map(([x, y], i) => <path key={i} d={`M${x} ${y}m-9 0a9 9 0 1 1 9 9a6 6 0 1 1 5-9`} fill="none" stroke="#85583c" strokeWidth="5" strokeLinecap="round" />)}
        <ellipse cx="112" cy="200" rx="16" ry="9" fill="#f3dcc3" /><ellipse cx="148" cy="200" rx="16" ry="9" fill="#f3dcc3" />
        <g transform="translate(130 82) scale(.95)"><Head coat="brown" fluffy /></g>
        <g className="c-comb"><rect x="196" y="112" width="18" height="78" rx="8" fill="#ffc83d" /><path d="M197 120h-20M197 131h-20M197 142h-20M197 153h-20M197 164h-20M197 175h-20" stroke="#2b3bb8" strokeWidth="5" strokeLinecap="round" /></g>
      </>);
    case "sanitary":
      return wrap(<>
        {shadow}
        <path className="c-wag" d="M130 120C126 84 152 66 138 30" fill="none" stroke="#f0b768" strokeWidth="20" strokeLinecap="round" />
        <path d="M130 96c50 0 74 34 74 70 0 28-22 38-74 38s-74-10-74-38c0-36 24-70 74-70Z" fill="#ffdca3" />
        <path d="M130 150c-8-16-34-10-28 10 4 14 20 20 28 28 8-8 24-14 28-28 6-20-20-26-28-10Z" fill="#fff4dc" />
        <path d="M122 142l16 12M138 142l-16 12" stroke="#f0668a" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="86" cy="200" rx="18" ry="9" fill="#fff4dc" /><ellipse cx="174" cy="200" rx="18" ry="9" fill="#fff4dc" />
        <path d="M74 112L68 78l26 18M186 112l6-34-26 18" fill="#ffdca3" stroke="#ffdca3" strokeWidth="8" strokeLinejoin="round" />
        <path className="c-twinkle" d="M40 70l5 13 13 5-13 5-5 13-5-13-13-5 13-5ZM222 90l4 10 10 4-10 4-4 10-4-10-10-4 10-4Z" fill="#12b8a6" />
      </>);
    case "behaviour":
      return wrap(<>
        {shadow}
        <rect x="184" y="46" width="28" height="150" rx="8" fill="#ffdca3" /><path d="M184 66l28 10M184 86l28 10M184 106l28 10M184 126l28 10M184 146l28 10M184 166l28 10" stroke="#f0b768" strokeWidth="5" /><rect x="162" y="190" width="72" height="16" rx="8" fill="#2b3bb8" /><rect x="170" y="34" width="56" height="16" rx="8" fill="#2b3bb8" />
        <g transform="translate(8 6)"><path className="c-tail" d="M60 178c-34 6-46-18-34-34" fill="none" stroke="#fffaf2" strokeWidth="16" strokeLinecap="round" /><path d="M98 80c34 0 50 48 50 90 0 16-14 24-50 24s-50-8-50-24c0-42 16-90 50-90Z" fill="#fffaf2" /><path d="M132 128l46-36" stroke="#fffaf2" strokeWidth="19" strokeLinecap="round" /><ellipse cx="82" cy="190" rx="16" ry="9" fill="#fff" stroke="#e9dccb" strokeWidth="2" /><ellipse cx="116" cy="190" rx="16" ry="9" fill="#fff" stroke="#e9dccb" strokeWidth="2" /><g transform="translate(98 72)"><Head coat="calico" /></g></g>
        <g className="c-twinkle"><path d="M22 22h56q12 0 12 12v14q0 12-12 12H52l-12 12V60H22q-12 0-12-12V34q0-12 12-12Z" fill="#fff" /><path d="M42 35q8-8 14 0 4 7-6 11M50 52v1" fill="none" stroke="#f0668a" strokeWidth="5" strokeLinecap="round" /></g>
      </>);
    case "senior":
      return wrap(<>
        {shadow}
        <path d="M28 176q0-26 34-26h136q34 0 34 26 0 30-34 30H62q-34 0-34-30Z" fill="#c42a5b" /><path d="M40 176h180" stroke="#ff9cb3" strokeWidth="6" strokeLinecap="round" strokeDasharray="1 16" />
        <svg x="42" y="22" width="176" height="146" viewBox="0 0 200 166"><path className="c-breathe" d="M100 58c52 0 84 30 84 66 0 24-14 30-84 30s-84-6-84-30c0-36 32-66 84-66Z" fill="#a3acc9" /><path d="M70 146q14-12 28 2M102 148q14-14 28-2" fill="#eef1fa" stroke="#7a84a8" strokeWidth="3" strokeLinecap="round" /><g transform="translate(100 76)"><Head coat="grey" mood="closed" /><g fill="#ffffff66" stroke="#1f1a52" strokeWidth="4"><circle cx="-22" cy="8" r="15" /><circle cx="22" cy="8" r="15" /><path d="M-7 7q7-5 14 0" fill="none" /></g></g></svg>
        <path className="c-twinkle" d="M212 40c-7-14-28-10-24 8 3 11 15 17 24 25 9-8 21-14 24-25 4-18-17-22-24-8Z" fill="#c42a5b" />
      </>);
    case "training":
      return wrap(<>
        {shadow}
        <svg x="14" y="16" width="170" height="190" viewBox="0 0 180 200"><path className="c-tail" d="M118 178c34 6 50-16 40-36" fill="none" stroke="#f99a3c" strokeWidth="17" strokeLinecap="round" /><path d="M80 80c34 0 50 48 50 90 0 16-14 22-50 22s-50-6-50-22c0-42 16-90 50-90Z" fill="#f99a3c" /><path d="M80 98c16 0 24 24 24 46s-8 40-24 40-24-18-24-40 8-46 24-46Z" fill="#ffe3bd" /><path d="M118 122l34-34" stroke="#f99a3c" strokeWidth="19" strokeLinecap="round" /><circle cx="153" cy="86" r="11" fill="#ffe3bd" /><ellipse cx="62" cy="186" rx="16" ry="10" fill="#ffe3bd" /><g transform="translate(80 66)"><Head coat="ginger" /></g></svg>
        <g className="c-bubble"><path d="M182 74c18-24 42-20 52-6l16-12v36l-16-12c-10 14-34 18-52-6Z" fill="#12b8a6" /><circle cx="198" cy="71" r="4" fill="#1f1a52" /></g>
        <path className="c-twinkle" d="M206 118l7 17 17 7-17 7-7 17-7-17-17-7 17-7Z" fill="#ffc83d" />
      </>);
    case "sitting":
      return wrap(<>
        {shadow}
        <path d="M44 206V92l86-66 86 66v114Z" fill="#ffc2d6" /><path d="M30 100l100-76 100 76" fill="none" stroke="#2b3bb8" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="74" y="96" width="112" height="96" rx="14" fill="#cfeeff" stroke="#fff" strokeWidth="10" />
        <svg x="82" y="92" width="96" height="98" viewBox="0 0 180 192"><g transform="translate(10 0)"><path d="M80 80c34 0 50 48 50 90v24H30v-24c0-42 16-90 50-90Z" fill="#37325c" /><g transform="translate(80 66)"><Head coat="tuxedo" /></g></g></svg>
        <rect x="64" y="184" width="132" height="14" rx="7" fill="#ffc83d" />
      </>);
    default:
      return wrap(<>
        {shadow}
        <svg x="30" y="16" width="170" height="190" viewBox="0 0 180 200"><path className="c-tail" d="M118 178c34 6 50-16 40-36" fill="none" stroke="#a3acc9" strokeWidth="20" strokeLinecap="round" /><path d="M80 80c34 0 50 48 50 90 0 16-14 22-50 22s-50-6-50-22c0-42 16-90 50-90Z" fill="#a3acc9" /><path d="M80 98l14 10 8 18-2 26-20 30-20-30-2-26 8-18Z" fill="#eef1fa" /><ellipse cx="62" cy="186" rx="16" ry="10" fill="#eef1fa" /><ellipse cx="98" cy="186" rx="16" ry="10" fill="#eef1fa" /><g transform="translate(80 66)"><Head coat="grey" mood="happy" fluffy /></g></svg>
        <g className="c-comb"><rect x="176" y="86" width="60" height="26" rx="13" fill="#f0668a" /><rect x="224" y="93" width="34" height="12" rx="6" fill="#ffc83d" /><path d="M186 112v12M196 112v12M206 112v12M216 112v12M226 112v10" stroke="#1f1a52" strokeWidth="4" strokeLinecap="round" /></g>
      </>);
  }
}

export function Paw({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={`paw ${className}`} aria-hidden="true">
      <path fill="currentColor" d="M24 22c7 0 13 7 13 13 0 7-7 6-13 6s-13 1-13-6c0-6 6-13 13-13ZM9 17c3-1 6 2 7 5s0 6-3 7-6-2-7-5 0-6 3-7ZM39 17c3 1 4 4 3 7s-4 6-7 5-4-4-3-7 4-6 7-5ZM18 7c3 0 5 3 5 7s-2 6-5 6-5-3-5-6 2-7 5-7ZM30 7c3 0 5 3 5 7s-2 6-5 6-5-3-5-6 2-7 5-7Z" />
    </svg>
  );
}
