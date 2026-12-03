// SPLICE — small seeded random helpers. One tiny PRNG keeps rounds
// reproducible from a seed (screenshot scenes use a fixed seed).

/** mulberry32: a small, fast seeded PRNG. */
export function makeRng(seed) {
  let s = seed >>> 0;
  return function next() {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Fisher-Yates shuffle that returns a new array, driven by rng. */
export function shuffle(items, rng) {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = out[i];
    out[i] = out[j];
    out[j] = tmp;
  }
  return out;
}

/** Pick n distinct items from a list, driven by rng. */
export function pickDistinct(items, n, rng) {
  return shuffle(items, rng).slice(0, n);
}

/** A seed from the clock, for real play (screenshot scenes pass their own). */
export function clockSeed() {
  return (Date.now() ^ (Math.random() * 0xffffffff)) >>> 0;
}
