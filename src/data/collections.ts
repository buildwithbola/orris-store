export interface CollectionSpec {
  slug: "perfume" | "home" | "discovery" | "gifts";
  navLabel: string;
  title: string;
  mutedTitle: string;
  description: string;
  heroImage: string;
  heroAlt: string;
  categories: string[];
}

export const COLLECTIONS: CollectionSpec[] = [
  {
    slug: "perfume",
    navLabel: "Perfume",
    title: "Eau de parfum,",
    mutedTitle: "with 2 ml sample.",
    description:
      "Five small-batch fragrances composed between Paris and Grasse. Every 50 ml bottle arrives with a matching 2 ml vial so you test on your own skin first.",
    heroImage: "/images/col-perfume.jpg",
    heroAlt: "Five octagonal clear glass perfume bottles lined on pale Parisian limestone in morning light",
    categories: ["Perfume"],
  },
  {
    slug: "home",
    navLabel: "Home",
    title: "Home scent,",
    mutedTitle: "matched by room size.",
    description:
      "Slow-burning stoneware candles, solid cast brass incense burners, linen room sprays, and flame-free rattan diffusers labeled honestly by room footprint.",
    heroImage: "/images/col-home.jpg",
    heroAlt: "Dark forest green stoneware candle burning beside aged brass incense holder on travertine shelf",
    categories: ["Home"],
  },
  {
    slug: "discovery",
    navLabel: "Discovery",
    title: "Try it home,",
    mutedTitle: "with $38 credit.",
    description:
      "Build a custom 3-vial discovery tray to live with over several mornings. Whenever you are ready for a full 50 ml bottle, your $38 applies automatically.",
    heroImage: "/images/col-discovery.jpg",
    heroAlt: "Unbleached linen box holding glass sample vials and crisp cotton scent strips on limestone",
    categories: ["Discovery", "Perfume"],
  },
  {
    slug: "gifts",
    navLabel: "Gifts",
    title: "Ready to give,",
    mutedTitle: "wrapped in linen.",
    description:
      "Complimentary unbleached gift boxes and handwritten card notes on every order. Pair a perfume with a home piece to save 12% automatically.",
    heroImage: "/images/col-gifts.jpg",
    heroAlt: "Unbleached linen gift box tied with natural cotton ribbon beside blank cream note card",
    categories: ["Perfume", "Home", "Discovery"],
  },
];

export function getCollectionBySlug(slug: string): CollectionSpec | undefined {
  return COLLECTIONS.find((c) => c.slug === slug);
}
