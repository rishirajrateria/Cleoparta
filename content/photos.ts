import sizes from "./photo-sizes.json";
/* Client cats and Sarah's own, from her website. Alt text describes what each photo shows. */
const alt: Record<string, string> = {
  fig: "Fig, an orange cat with a fresh lion cut and a full mane", shekamo: "Shekamo, a black cat with a lion cut, fluffy head and pom-pom tail", pickles: "Pickles, an orange cat with a lion cut, sitting on a garden bench",
  minerva: "Minerva, a brown and white cat with a short body cut and fluffy face", jake: "Jake, a grey and white cat, stretching both front paws at the camera", ollie: "Ollie, a tabby cat with green eyes, resting on a wooden ledge",
  frannie: "Frannie, a black and white cat, asleep with pink toes showing", casper: "Casper, a white cat, on a grey cushion", cali: "Cali, a white Persian kitten, on a wood floor", neelo: "Neelo, a silver long-haired cat, perched on a sofa",
  lili: "Lili, a fluffy brown and white cat, on a bathroom counter", percy: "Percy, a colourpoint cat with a long dark tail, beside a mirror", harry: "Harry, a smoky long-haired cat, on a white fur throw", patsy: "Patsy, a long-haired black and white cat, draped over an armchair",
  milly: "Milly, a long-haired calico, stretched out on a rug", "kitty-girl": "Kitty Girl, a fluffy grey cat, rolling on a tiled floor", storm: "Storm, a long-haired cat with a dark face, on a carpet", pearl: "Pearl, a long-haired black cat, on top of a cat tree",
  harold: "Harold, a cream Persian, sitting on a bed", lucy: "Lucy, a grey Persian, with her front paws together", butters: "Butters, an orange and white cat with a short body cut", belle: "Belle, a white and calico cat, on a green pillow",
  polly: "Polly, a black and white cat, lying on her side", helium: "Helium, a white and black cat, stretched along a window ledge", trixie: "Trixie, a long-haired black and white cat, on a cat tree at dusk", "timbit-and-boo": "Timbit and Boo, an orange cat and a black cat, side by side on a bed",
  "eric-and-alex": "Eric and Alex, two orange cats, sharing a blanket", boots: "Boots, an orange and white cat, smelling pink garden flowers", sheldon: "Sheldon, a long-haired tabby, in a green striped sweater", mikey: "Mikey, a cream cat, curled on a wooden chair",
  pumpkin: "Pumpkin, a long-haired cream cat, on a footstool", cookie: "Cookie, a black and white cat with a short body cut", precious: "Precious, a tortoiseshell cat, on a beige sofa", lucas: "Lucas, a cream cat, looking up from a patio", alberto: "Alberto, a black cat with yellow eyes, on white sheets",
  max: "Max, Sarah’s late black cat, in profile", angus: "Angus, a brown tabby with a lion cut, on a chair in the sun", ginger: "Ginger, an orange cat with a lion cut, on a green armchair", jiggs: "Jiggs, a pale colourpoint cat with a lion cut", abby: "Abby, a black cat with a lion cut and pom-pom tail",
  "alexander-hamilton": "Alexander Hamilton, a black cat with a lion cut, in a bathtub", benjamin: "Benjamin, a black and white cat with a short body cut, on a sofa", daisy: "Daisy, a white and orange cat with a lion cut, on a wrapped gift", "miss-diva": "Miss Diva, a white Persian, sitting outdoors",
  gizmo: "Gizmo, an orange and white Persian with a lion cut", rumble: "Rumble, a long-haired tabby, in a black and white sweater", jiji: "Jiji, a calico cat, asleep on a holiday blanket", sophie: "Sophie, Sarah’s late long-haired cat, beside a sewing machine", jack: "Jack, Sarah’s late orange cat with one eye, on a cat tree",
  "sarah-and-sophie": "Sarah Wendling holding her cat Sophie on her shoulder",
};
export const nameOf = (id: string) => id.split("-").map((w) => (w === "and" ? "and" : w[0].toUpperCase() + w.slice(1))).join(" ");
export function photo(id: string) {
  const [width, height] = (sizes as unknown as Record<string, [number, number]>)[id];
  return { src: `/cats/${id}.jpg`, width, height, alt: alt[id] ?? nameOf(id) };
}
export const lionCuts = ["fig", "shekamo", "pickles", "abby", "ginger", "alexander-hamilton", "daisy", "angus"];
