import raw from "./posts.json";
export type Block = { t: "p" | "h2" | "h3"; h: string } | { t: "ul" | "ol"; items: string[] } | { t: "img"; src: string; w: number; h: number; alt: string; orig: string };
export type Post = { slug: string; old: string; title: string; date: string; modified: string; blocks: Block[]; excerpt: string; metaTitle: string; cover?: Extract<Block, { t: "img" }> };
/* Search titles and summaries for Sarah's posts. The posts themselves are in her words. */
const seo: Record<string, [title: string, excerpt: string]> = {
  "how-to-give-a-cat-pills": ["How to Give a Cat Pills Without a Fight", "How Sarah taught her suspicious cat Trixie to eat pills on her own, using empty gel caps, tube treats and a lot of patience."],
  "hidden-cat-matting": ["Hidden Cat Matting: How to Find It and Stop It", "Detective Jake Purralta investigates why mats seem to appear overnight, where they hide and how to prevent them."],
  "cat-food-puzzles": ["Cat Food Puzzles: Benefits and How to Choose One", "Food puzzles ease boredom and slow down fast eaters. Here’s how to pick one, plus a few you can make from recycling."],
  "litter-box-problems": ["Cat Litter Box Problems and How to Fix Them", "Lids, location, litter and number of boxes: the usual reasons a cat avoids the box, and what to change first."],
  "choosing-a-scratching-post": ["How to Choose a Scratching Post Cats Will Use", "Match the angle, size and texture your cat already loves to scratch, and your sofa stands a chance."],
  "senior-cat-arthritis": ["Senior Cat Arthritis: Signs and Home Comforts", "Arthritis is common in older cats and easy to miss. Learn the quiet signs and the small changes that help."],
  "how-to-build-a-catio": ["How to Build a Raccoon-Proof Catio from Shelves", "Follow along as Sarah turns open wooden shelving into a safe deck catio for Jake and Trixie."],
  "ban-declawing-ontario": ["Help Ban Cat Declawing in Ontario", "What declawing really is, and how to ask your MPP to end it, including the letter Sarah sent to hers."],
  "cat-facts": ["Cat Senses: Facts from Detective Jake Purralta", "How cats hear, smell, see and use their whiskers, as reported by Cleopawtra’s resident detective."],
  "why-not-to-declaw": ["Thinking About Declawing Your Cat? Read This First", "Sarah saw declawing up close in vet clinics. Here’s why she’s against it, and what to try instead."],
};
const clean = (s: string) => s.replace(/\.(jpe?g|png)$/i, "").replace(/\(\d+\)|\+|%28|%29|\(Copy\)/g, " ").replace(/^unsplash.*|^image-asset.*|^Signature.*|^Portrait.*/i, "").replace(/\s+/g, " ").trim();
export const posts: Post[] = (raw as unknown as Omit<Post, "excerpt" | "metaTitle">[]).map((p) => {
  const blocks = p.blocks.map((b) => (b.t === "img" ? { ...b, alt: b.alt.replace(/\(Copy\)/g, "").trim() || clean(b.orig) || `Photo from “${p.title}”` } : b));
  return { ...p, blocks, metaTitle: seo[p.slug][0], excerpt: seo[p.slug][1], cover: blocks.find((b) => b.t === "img" && b.w > 700 && b.h > 400) as Post["cover"] };
});
/** Every address from her old site keeps working. */
export const oldPaths = Object.fromEntries(posts.map((p) => [p.old, `/blog/${p.slug}`]));
