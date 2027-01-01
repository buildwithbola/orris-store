import {
  DISCOVERY_CREDIT_AMOUNT,
  DISCOVERY_SET_PRICE,
  FREE_SHIPPING_THRESHOLD,
  PAIRING_DISCOUNT_RATE,
  getProductBySlug,
} from "@/data/fragrances";

export interface ConciergeRecommendation {
  slug: string;
  sizeId: string;
  reason: string;
}

export interface ConciergeLink {
  href: string;
  label: string;
}

export interface ConciergeReply {
  text: string;
  recommendations?: ConciergeRecommendation[];
  link?: ConciergeLink;
}

export const QUICK_PROMPTS = [
  "Recommend a scent",
  "How does the 2 ml vial work?",
  "$38 discovery credit",
  "Shipping and returns",
] as const;

function hasAny(text: string, terms: string[]): boolean {
  return terms.some((term) => text.includes(term));
}

function rec(slug: string, sizeId: string, reason: string): ConciergeRecommendation | null {
  const product = getProductBySlug(slug);
  if (!product) return null;
  const validSize = product.sizes.some((s) => s.id === sizeId) ? sizeId : product.sizes[0].id;
  return { slug: product.slug, sizeId: validSize, reason };
}

function compact(list: (ConciergeRecommendation | null)[]): ConciergeRecommendation[] {
  return list.filter((item): item is ConciergeRecommendation => Boolean(item));
}

export function getConciergeReply(rawInput: string): ConciergeReply {
  const q = rawInput.trim().toLowerCase();

  if (!q) {
    return {
      text: "Tell me what you enjoy wearing, the room you are scenting, or ask about vials, shipping, and returns.",
      link: { href: "/atlas", label: "Take the scent quiz" },
    };
  }

  // Shipping, returns, orders, and contact
  if (hasAny(q, ["ship", "delivery", "return", "refund", "exchange", "order", "track", "contact", "email", "support"])) {
    return {
      text: `Orders over $${FREE_SHIPPING_THRESHOLD} ship free (orders under that are $12 flat). Every 50 ml bottle includes an outside 2 ml vial so you can return the unopened main box free within 30 days. Write to bonjour@orris.parfum anytime for order help.`,
      link: { href: "/contact", label: "Contact our desk" },
    };
  }

  // 2 ml try-first vial / testing
  if (hasAny(q, ["2 ml", "2ml", "vial", "sample", "try-first", "try first", "test on skin", "how to test"])) {
    return {
      text: "Every 50 ml perfume ships with a matching 2 ml spray vial tucked outside the sealed box. Mist it once a day for seven days. If it does not suit your skin, return the unopened 50 ml box free within 30 days.",
      recommendations: compact([
        rec("three-vial-discovery-set", "set-3", "Pick any 3 vials to wear at home"),
      ]),
      link: { href: "/journal/how-to-test-a-perfume-on-skin", label: "Read our skin-testing guide" },
    };
  }

  // Discovery credit, pairing savings, bundles
  if (hasAny(q, ["credit", "$38", "38", "discovery", "discount", "pair", "bundle", "12%", "save", "promo"])) {
    const pct = Math.round(PAIRING_DISCOUNT_RATE * 100);
    return {
      text: `The 3-Vial Discovery Set is $${DISCOVERY_SET_PRICE} and credits $${DISCOVERY_CREDIT_AMOUNT} back automatically when you add any 50 ml bottle (or tick the previous-set box in your bag). Adding one full perfume and one home item also unlocks ${pct}% pairing savings.`,
      recommendations: compact([
        rec("three-vial-discovery-set", "set-3", "Full $38 credit toward a 50 ml bottle"),
      ]),
      link: { href: "/discovery", label: "Open discovery tray" },
    };
  }

  // Ingredients, vegan, skin sensitivity, allergens
  if (hasAny(q, ["ingredient", "natural", "vegan", "allergen", "sensitive", "ifra", "alcohol", "dye", "phthalate", "paraben"])) {
    return {
      text: "Our five extraits range from 31% to 41% natural oil ratio inside organic Champagne wheat spirit. Every formula is vegan, phthalate-free, and bottled with zero added dye. Full harvest origins and plain-English IFRA allergen lists are published openly.",
      link: { href: "/provenance", label: "View full ingredient list" },
    };
  }

  // Home scent, room size, candles, diffusers, incense
  if (hasAny(q, ["home", "candle", "diffuser", "reed", "incense", "hinoki", "spray", "mist", "room", "bedroom", "bathroom", "living", "apartment"])) {
    return {
      text: "Match the vessel to airflow: use the 200 ml Ceramic Reed Diffuser (3 reeds) for baths and entryways, 100 ml Room Spray or 20-minute hinoki cones for bedrooms, and the 240 g Forest Stoneware Candle (55 hours) for open living rooms.",
      recommendations: compact([
        rec("forest-stoneware-candle", "240g", "55 hours clean burn for living rooms"),
        rec("ceramic-reed-diffuser", "200ml", "12 weeks flame-free scent"),
      ]),
      link: { href: "/journal/choosing-home-scent-by-room-size", label: "Read the room-size guide" },
    };
  }

  // Warm, amber, resin, evening, long lasting
  if (hasAny(q, ["warm", "amber", "resine", "resin", "evening", "night", "cozy", "sweet", "tonka", "suede", "strong", "longest", "last"])) {
    return {
      text: "For evenings and knitwear, Ambre Resine is our warmest and longest-wearing extrait (10 to 12 hours, 41% natural oil). It balances golden benzoin tears with dry tonka and soft suede so it glows without turning sugary.",
      recommendations: compact([
        rec("ambre-resine", "50ml", "Benzoin tears, tonka, soft suede"),
      ]),
      link: { href: "/product/ambre-resine", label: "Explore Ambre Resine" },
    };
  }

  // Wood, smoke, cedar, pepper, autumn, winter
  if (hasAny(q, ["wood", "cedar", "cedre", "smoke", "smoky", "pepper", "birch", "autumn", "fall", "winter", "bookshop", "dry"])) {
    return {
      text: "Cedre Fume brings dry pencil-shaving Atlas cedar, cracked black pepper, and a restrained curl of silver birch (9 to 12 hours). Pair it with the Forest Stoneware Candle to carry that dry timber mood through an evening room.",
      recommendations: compact([
        rec("cedre-fume", "50ml", "Atlas cedar, black pepper, birch"),
        rec("forest-stoneware-candle", "240g", "Pine, dry cedar, smoked moss"),
      ]),
    };
  }

  // Rain, vetiver, earthy, root, clean, unisex
  if (hasAny(q, ["rain", "pluie", "wet", "vetiver", "earth", "root", "soil", "unisex", "mineral", "clean", "calm"])) {
    return {
      text: "Vetiver Pluie captures cool storm air on stone: sharp Calabrian bergamot falling into clean, washed Haitian vetiver root (8 to 9 hours). It stays crisp and effortlessly unisex in every season.",
      recommendations: compact([
        rec("vetiver-pluie", "50ml", "Wet soil, bergamot, dark vetiver"),
        rec("ceramic-reed-diffuser", "200ml", "Wet sage, iris root, pale cedar"),
      ]),
    };
  }

  // Green, fresh, fig, citrus, spring, summer, office
  if (hasAny(q, ["green", "fresh", "fig", "figue", "citrus", "bergamot", "spring", "summer", "day", "morning", "office", "desk", "light"])) {
    return {
      text: "For bright mornings and close workspaces, start with Figue Verte for crisp snapped fig stem and bergamot, or Iris No. 1, Pallida for cool green leaf over soft Florentine iris butter.",
      recommendations: compact([
        rec("figue-verte", "50ml", "Green fig, bergamot, white wood"),
        rec("iris-no-1-pallida", "50ml", "Fig leaf, orris butter, vetiver"),
      ]),
    };
  }

  // Size, travel, 15 ml, 50 ml, price
  if (hasAny(q, ["size", "15 ml", "15ml", "50 ml", "50ml", "travel", "pocket", "price", "cost", "how much"])) {
    return {
      text: "Our five extraits come in 50 ml ($165 to $185, includes a free 2 ml try-first vial outside the sealed box) and 15 ml pocket sprays ($74 to $84). If you want to compare before committing, the 3-Vial Discovery Set is $38 with full bottle credit.",
      recommendations: compact([
        rec("iris-no-1-pallida", "15ml", "15 ml pocket spray option"),
        rec("three-vial-discovery-set", "set-3", "Compare any 3 extraits at home"),
      ]),
    };
  }

  // General recommendation, bestseller, iris, gift, starter
  if (hasAny(q, ["recommend", "suggest", "best", "popular", "favorite", "iris", "gift", "start", "choose", "which", "scent", "perfume"])) {
    return {
      text: "Iris No. 1, Pallida is our bestseller: cool green fig leaf over three-year aged Florentine orris butter and dry vetiver (8 to 10 hours). If you are buying a gift or testing from scratch, the 3-Vial Discovery Set removes all guesswork.",
      recommendations: compact([
        rec("iris-no-1-pallida", "50ml", "Bestseller, 2 ml try-first vial included"),
        rec("three-vial-discovery-set", "set-3", "Pick any 3 vials with $38 credit"),
      ]),
      link: { href: "/atlas", label: "Take the 3-question quiz" },
    };
  }

  // Greetings or fallback
  if (hasAny(q, ["hello", "hi", "hey", "bonjour", "good morning", "good evening"])) {
    return {
      text: "Bonjour. I can help you pick a perfume by mood, match home scent to room size, or explain our 2 ml try-first vial and $38 discovery credit. What are you looking for today?",
      link: { href: "/atlas", label: "Take the scent quiz" },
    };
  }

  return {
    text: "I can help with fragrance recommendations (try asking for green, woody, rain, or warm evening notes), home candles and diffusers, our 2 ml try-first vials, or shipping and returns. For a custom question, reach us at bonjour@orris.parfum.",
    recommendations: compact([
      rec("three-vial-discovery-set", "set-3", "Test 3 scents at home for $38"),
    ]),
    link: { href: "/contact", label: "Write to our desk" },
  };
}
