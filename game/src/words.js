// SPLICE — the blend lexicon.
//
// Every entry is one portmanteau: two ordinary source words melted into a
// brand-new word. Definitions are written for this game in plain words.
// tier 1 = short blends, tier 2 = medium, tier 3 = long blends.

export const BLENDS = [
  // ---- tier 1: short blends (4-6 letters) ----
  { blend: "BRUNCH", a: "BREAKFAST", defA: "the morning meal", b: "LUNCH", defB: "the midday meal", tier: 1 },
  { blend: "SMOG", a: "SMOKE", defA: "grey haze from fire", b: "FOG", defB: "thick mist in the air", tier: 1 },
  { blend: "MOTEL", a: "MOTOR", defA: "a car engine, or driving", b: "HOTEL", defB: "a place to sleep while travelling", tier: 1 },
  { blend: "SPORK", a: "SPOON", defA: "for scooping soup", b: "FORK", defB: "for spearing food", tier: 1 },
  { blend: "BLOG", a: "WEB", defA: "the internet", b: "LOG", defB: "a diary or record", tier: 1 },
  { blend: "BIT", a: "BINARY", defA: "counting with only 0 and 1", b: "DIGIT", defB: "a single number", tier: 1 },
  { blend: "PIXEL", a: "PICTURE", defA: "a photo or image", b: "ELEMENT", defB: "one small part of a whole", tier: 1 },
  { blend: "VLOG", a: "VIDEO", defA: "moving pictures", b: "BLOG", defB: "an online diary", tier: 1 },
  { blend: "ZORSE", a: "ZEBRA", defA: "a striped horse-like animal", b: "HORSE", defB: "a farm animal you can ride", tier: 1 },
  { blend: "LIGER", a: "LION", defA: "king of the jungle", b: "TIGER", defB: "a striped big cat", tier: 1 },
  { blend: "TIGON", a: "TIGER", defA: "a striped big cat", b: "LION", defB: "king of the jungle", tier: 1 },
  { blend: "FROYO", a: "FROZEN", defA: "turned to ice", b: "YOGURT", defB: "a tangy milk snack", tier: 1 },
  { blend: "PHABLET", a: "PHONE", defA: "a handset you call on", b: "TABLET", defB: "a flat touch-screen computer", tier: 1 },
  { blend: "MALWARE", a: "MALICIOUS", defA: "meant to cause harm", b: "SOFTWARE", defB: "programs that run a computer", tier: 1 },
  { blend: "WEBCAST", a: "WEB", defA: "the internet", b: "BROADCAST", defB: "a show sent out to many people", tier: 1 },

  // ---- tier 2: medium blends (7-8 letters) ----
  { blend: "EMOTICON", a: "EMOTION", defA: "a feeling, like joy or sadness", b: "ICON", defB: "a small picture symbol", tier: 2 },
  { blend: "NETIZEN", a: "INTERNET", defA: "the online world", b: "CITIZEN", defB: "a member of a community", tier: 2 },
  { blend: "SITCOM", a: "SITUATION", defA: "how things stand", b: "COMEDY", defB: "a funny show", tier: 2 },
  { blend: "ROMCOM", a: "ROMANTIC", defA: "about falling in love", b: "COMEDY", defB: "a funny show", tier: 2 },
  { blend: "DRAMEDY", a: "DRAMA", defA: "a serious story", b: "COMEDY", defB: "a funny show", tier: 2 },
  { blend: "BIOPIC", a: "BIOGRAPHY", defA: "the story of a real life", b: "PICTURE", defB: "a film", tier: 2 },
  { blend: "TELETHON", a: "TELEVISION", defA: "the TV box", b: "MARATHON", defB: "a very long event", tier: 2 },
  { blend: "FRENEMY", a: "FRIEND", defA: "someone you like and trust", b: "ENEMY", defB: "someone against you", tier: 2 },
  { blend: "BROMANCE", a: "BROTHER", defA: "a close male friend, like family", b: "ROMANCE", defB: "a love story", tier: 2 },
  { blend: "CHILLAX", a: "CHILL", defA: "to relax and cool down", b: "RELAX", defB: "to unwind and rest", tier: 2 },
  { blend: "WEBINAR", a: "WEB", defA: "the internet", b: "SEMINAR", defB: "a teaching class", tier: 2 },
  { blend: "SPANGLISH", a: "SPANISH", defA: "the language of Spain", b: "ENGLISH", defB: "the language of England", tier: 2 },
  { blend: "FRANGLAIS", a: "FRENCH", defA: "the language of France", b: "ENGLISH", defB: "the language of England", tier: 2 },
  { blend: "JEGGINGS", a: "JEANS", defA: "denim trousers", b: "LEGGINGS", defB: "tight stretchy trousers", tier: 2 },
  { blend: "ALCOPOP", a: "ALCOHOL", defA: "the drink in beer and wine", b: "POP", defB: "a fizzy sweet drink", tier: 2 },

  // ---- tier 3: long blends (9+ letters) ----
  { blend: "INFOMERCIAL", a: "INFORMATION", defA: "facts you are told", b: "COMMERCIAL", defB: "an advert on TV", tier: 3 },
  { blend: "EDUTAINMENT", a: "EDUCATION", defA: "learning and teaching", b: "ENTERTAINMENT", defB: "fun that keeps you watching", tier: 3 },
  { blend: "INFOTAINMENT", a: "INFORMATION", defA: "facts and news", b: "ENTERTAINMENT", defB: "fun that keeps you watching", tier: 3 },
  { blend: "WORKAHOLIC", a: "WORK", defA: "your job", b: "ALCOHOLIC", defB: "someone hooked on a habit", tier: 3 },
  { blend: "SHOPAHOLIC", a: "SHOP", defA: "to buy things", b: "ALCOHOLIC", defB: "someone hooked on a habit", tier: 3 },
  { blend: "CHOCOHOLIC", a: "CHOCOLATE", defA: "the sweet brown treat", b: "ALCOHOLIC", defB: "someone hooked on a habit", tier: 3 },
  { blend: "STAYCATION", a: "STAY", defA: "to remain at home", b: "VACATION", defB: "a holiday trip away", tier: 3 },
  { blend: "MOCKUMENTARY", a: "MOCK", defA: "to make fun of something", b: "DOCUMENTARY", defB: "a factual film about real life", tier: 3 },
  { blend: "DOCUDRAMA", a: "DOCUMENTARY", defA: "a factual film about real life", b: "DRAMA", defB: "a serious acted story", tier: 3 },
  { blend: "ADVERTORIAL", a: "ADVERTISEMENT", defA: "a paid message selling something", b: "EDITORIAL", defB: "a magazine or newspaper article", tier: 3 },
  { blend: "BREATHALYZER", a: "BREATH", defA: "the air you breathe out", b: "ANALYZER", defB: "a device that tests something", tier: 3 },
  { blend: "CAMCORDER", a: "CAMERA", defA: "a device that takes photos", b: "RECORDER", defB: "a device that saves sound or film", tier: 3 },
  { blend: "FANTABULOUS", a: "FANTASTIC", defA: "wonderful and amazing", b: "FABULOUS", defB: "wonderful and splendid", tier: 3 },
  { blend: "HUMONGOUS", a: "HUGE", defA: "very, very big", b: "MONSTROUS", defB: "enormously big", tier: 3 },
  { blend: "GINORMOUS", a: "GIGANTIC", defA: "huge beyond normal", b: "ENORMOUS", defB: "extremely large", tier: 3 },
  { blend: "LABRADOODLE", a: "LABRADOR", defA: "a friendly retriever dog", b: "POODLE", defB: "a curly-coated dog", tier: 3 },
  { blend: "SPLINTERNET", a: "SPLIT", defA: "broken into pieces", b: "INTERNET", defB: "the online world", tier: 3 },
  { blend: "FLEXITARIAN", a: "FLEXIBLE", defA: "able to bend and adapt", b: "VEGETARIAN", defB: "someone who eats no meat", tier: 3 },
  { blend: "NETIQUETTE", a: "INTERNET", defA: "the online world", b: "ETIQUETTE", defB: "polite manners", tier: 3 },
  { blend: "INTERCOM", a: "INTERNAL", defA: "inside a building", b: "COMMUNICATION", defB: "talking to each other", tier: 3 },
];

/** How many seconds the forge stays hot for a round of this tier. */
export function timeForTier(tier) {
  return tier === 1 ? 45 : tier === 2 ? 60 : 75;
}

/** Split point of the blend: how many letters come from word A.
 *  Scores every cut by how much of the blend's head word A really
 *  starts and how much of its tail word B really ends, preferring the
 *  most balanced cut on a tie. */
export function splicePoint(entry) {
  const blend = entry.blend;
  const n = blend.length;
  let best = null;
  for (let c = 1; c < n; c++) {
    const head = entry.a.startsWith(blend.slice(0, c));
    const tail = entry.b.endsWith(blend.slice(c));
    if (!head && !tail) continue;
    const score = (head ? c : 0) + (tail ? n - c : 0);
    const balance = Math.min(c, n - c);
    if (!best || score > best.score || (score === best.score && balance > best.balance)) {
      best = { c, score, balance };
    }
  }
  return best ? best.c : Math.ceil(n / 2);
}
