"use client";
import { useEffect, useState } from "react";

const LINES = ["Mrrrow!", "Pet me.", "Purrrr…", "Is it dinner?", "Mew?", "Chirp!", "I allow it.", "More, please."];

/** Click a cat and it hops and talks. One delegated listener for the whole site. */
export function CatPlay() {
  useEffect(() => {
    let n = 0;
    const onClick = (e: MouseEvent) => {
      const cat = (e.target as Element).closest?.(".play");
      if (!cat) return;
      const box = cat.getBoundingClientRect();
      cat.classList.remove("hop");
      void (cat as HTMLElement).offsetWidth;
      cat.classList.add("hop");
      const b = document.createElement("span");
      b.className = "meow";
      b.setAttribute("aria-hidden", "true");
      b.textContent = LINES[n++ % LINES.length];
      b.style.left = `${Math.min(Math.max(8, box.left + box.width * 0.55), innerWidth - 150)}px`;
      b.style.top = `${box.top + scrollY - 34}px`;
      document.body.append(b);
      setTimeout(() => b.remove(), 1750);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}

/** Pauses all movement, for anyone who finds it distracting. */
export function NapToggle() {
  const [nap, setNap] = useState(false);
  useEffect(() => {
    document.documentElement.toggleAttribute("data-nap", nap);
    return () => document.documentElement.removeAttribute("data-nap");
  }, [nap]);
  return (
    <button type="button" className="nap" aria-pressed={nap} onClick={() => setNap(!nap)}>
      {nap ? "Wake the cats" : "Pause the cats"}
    </button>
  );
}
