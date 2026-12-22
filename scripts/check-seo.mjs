// Checks every page in the sitemap of a running site: node scripts/check-seo.mjs http://localhost:3000
const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const get = async (p) => { const r = await fetch(base + p, { redirect: "manual" }); return { status: r.status, html: await r.text(), to: r.headers.get("location") }; };
const xml = (await get("/sitemap.xml")).html;
const paths = [...xml.matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)].map((m) => m[1] || "/");
const bad = [], seen = { title: new Map(), description: new Map(), h1: new Map() }, links = new Set(), text = [];
const dec = (s) => s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"');
for (let i = 0; i < paths.length; i += 10) await Promise.all(paths.slice(i, i + 10).map(async (p) => {
  const { status, html } = await get(p), say = (m) => bad.push(`${p}: ${m}`);
  if (status !== 200) return say(`status ${status}`);
  const title = dec(html.match(/<title>([^<]*)/)?.[1] ?? ""), description = dec(html.match(/<meta name="description" content="([^"]*)/)?.[1] ?? ""), h1s = [...html.matchAll(/<h1[^>]*>(.*?)<\/h1>/gs)].map((m) => m[1].replace(/<[^>]+>/g, ""));
  if (h1s.length !== 1) say(`${h1s.length} h1 tags`);
  if (title.length < 20 || title.length > 75) say(`title is ${title.length} characters: ${title}`);
  if (description.length < 80 || description.length > 165) say(`description is ${description.length} characters`);
  for (const [k, v] of Object.entries({ title, description, h1: h1s[0] })) { if (seen[k].has(v)) say(`same ${k} as ${seen[k].get(v)}`); seen[k].set(v, p); }
  const canon = html.match(/<link rel="canonical" href="https?:\/\/[^/"]+([^"]*)"/)?.[1]; if ((canon || "/") !== p) say(`canonical is ${canon}`);
  if (/<meta name="robots"[^>]*noindex/.test(html)) say("noindex");
  for (const m of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) try { JSON.parse(m[1]); } catch { say("broken structured data"); }
  for (const m of html.matchAll(/<img(?![^>]*alt=)[^>]*>/g)) say(`image without alt ${m[0].slice(0, 80)}`);
  for (const m of html.matchAll(/<a[^>]+href="(\/[^"#?]*)/g)) links.add(m[1]);
  const main = html.match(/<main.*?<\/main>/s)?.[0].replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ") ?? "";
  const w = main.toLowerCase().split(" "); text.push([p, new Set(w.slice(4).map((_, j) => w.slice(j, j + 5).join(" "))), w.length]);
}));
for (const l of links) { const r = await get(l); if (r.status !== 200) bad.push(`link to ${l} gives ${r.status}`); }
let top = [0]; for (let i = 0; i < text.length; i++) for (let j = 0; j < i; j++) { const [a, A] = text[i], [b, B] = text[j]; let n = 0; for (const x of A) if (B.has(x)) n++; const s = n / Math.min(A.size, B.size); if (s > top[0]) top = [s, a, b]; if (s > 0.35) bad.push(`${a} and ${b} share ${Math.round(s * 100)}% of their wording`); }
console.log(`${paths.length} pages, ${links.size} internal links. Most similar pair: ${Math.round(top[0] * 100)}% (${top[1]}, ${top[2]}).`);
console.log(bad.length ? `${bad.length} problems\n${bad.join("\n")}` : "No problems found.");
process.exit(bad.length ? 1 : 0);
