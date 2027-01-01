export interface WearerReview {
  id: string;
  productSlug: string;
  author: string;
  city: string;
  rating: number;
  sizeNote: string;
  title: string;
  body: string;
  date: string;
}

export const INITIAL_REVIEWS: WearerReview[] = [
  {
    id: "rev-1",
    productSlug: "iris-no-1-pallida",
    author: "Claire M.",
    city: "Lyon",
    rating: 5,
    sizeNote: "50 ml via 2 ml sample",
    title: "Finally bought a full bottle with zero regret",
    body: "The little outside sample let me wear Iris No. 1 to work for four days first. It opens cool and green, then smells like clean linen and warm wood on my coat at night.",
    date: "Nov 2026",
  },
  {
    id: "rev-2",
    productSlug: "iris-no-1-pallida",
    author: "Hannah R.",
    city: "London",
    rating: 5,
    sizeNote: "50 ml",
    title: "Soft enough for shared studio spaces",
    body: "Most iris perfumes go powdery or headache-sweet. This one stays crisp and quiet right at collar distance for a full eight-hour shift.",
    date: "Oct 2026",
  },
  {
    id: "rev-3",
    productSlug: "iris-no-1-pallida",
    author: "Devon K.",
    city: "Chicago",
    rating: 5,
    sizeNote: "15 ml",
    title: "Lasts cleanly on knitwear",
    body: "Sprayed twice at 8 am and still caught a soft hint of vetiver on my sweater sleeve when folding it later that night.",
    date: "Oct 2026",
  },
  {
    id: "rev-4",
    productSlug: "iris-no-1-pallida",
    author: "Nadia B.",
    city: "Paris",
    rating: 4,
    sizeNote: "50 ml",
    title: "Dry, calm, and understated",
    body: "Zero sharp alcohol sting at first spray. If you like big trail projection look at Ambre Resine, but for daily skin scent this is unmatched.",
    date: "Sep 2026",
  },
  {
    id: "rev-5",
    productSlug: "cedre-fume",
    author: "Tomas G.",
    city: "Madrid",
    rating: 5,
    sizeNote: "50 ml",
    title: "Dry cedar without barbecue smoke",
    body: "So many smoky wood perfumes overdo the birch tar. Cedre Fume smells like dry library shelves and crisp pepper.",
    date: "Nov 2026",
  },
  {
    id: "rev-6",
    productSlug: "cedre-fume",
    author: "Maya S.",
    city: "New York",
    rating: 5,
    sizeNote: "50 ml via Discovery Set",
    title: "Worth ordering the 3-vial tray first",
    body: "I expected to pick Figue Verte, ended up falling for Cedre Fume on day three, and used my automatic $38 credit right away.",
    date: "Oct 2026",
  },
  {
    id: "rev-7",
    productSlug: "figue-verte",
    author: "Sofia L.",
    city: "Milan",
    rating: 5,
    sizeNote: "50 ml",
    title: "Real green fig leaf, zero coconut candy",
    body: "Crisp and green right off the wrist, settling gently into pale bark. My easiest reach in warm weather.",
    date: "Sep 2026",
  },
  {
    id: "rev-8",
    productSlug: "vetiver-pluie",
    author: "Owen P.",
    city: "Dublin",
    rating: 5,
    sizeNote: "50 ml",
    title: "Smells exactly like rain on pavement",
    body: "Cool bergamot opens fast and fades into clean earthy vetiver that feels fresh from morning straight through evening.",
    date: "Oct 2026",
  },
  {
    id: "rev-9",
    productSlug: "ambre-resine",
    author: "Ines C.",
    city: "Brussels",
    rating: 5,
    sizeNote: "50 ml",
    title: "Golden warmth without heavy sugar",
    body: "The benzoin and suede feel grown-up and tailored. Two sprays last straight through winter dinners.",
    date: "Nov 2026",
  },
  {
    id: "rev-10",
    productSlug: "three-vial-discovery-set",
    author: "Leah W.",
    city: "Toronto",
    rating: 5,
    sizeNote: "3 x 2 ml",
    title: "Smartest way to buy scent online",
    body: "Came wrapped in an unbleached linen tray with thick blotters and enough sprays to test each scent over multiple mornings.",
    date: "Nov 2026",
  },
  {
    id: "rev-11",
    productSlug: "forest-stoneware-candle",
    author: "Maren T.",
    city: "Copenhagen",
    rating: 5,
    sizeNote: "240 g",
    title: "Fills our open living room gently",
    body: "Clean burn with zero soot and a genuinely calm pine-cedar note. Keeping the green ceramic cup once it finishes.",
    date: "Oct 2026",
  },
];

export function getReviewsForSlug(slug: string): WearerReview[] {
  return INITIAL_REVIEWS.filter((r) => r.productSlug === slug);
}
