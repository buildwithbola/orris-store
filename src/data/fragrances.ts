export type ProductCategory = "Perfume" | "Home" | "Discovery";

export type ScentFamily = "Iris and green" | "Wood and smoke" | "Rain and root" | "Warm resin";

export type TrailStrength = "Close skin" | "Soft room" | "Open room";

export interface ProductSizeOption {
  id: string;
  label: string;
  price: number;
  detail: string;
  includesSample?: boolean;
}

export interface EvolutionStage {
  window: string;
  title: string;
  notes: string;
  feel: string;
}

export interface IngredientDisclosure {
  name: string;
  origin: string;
  job: string;
  note: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  category: ProductCategory;
  family?: ScentFamily;
  concentration: string;
  noteLine: string;
  moodTags: string[];
  price: number;
  badge?: "Bestseller" | "New";
  accentHex: string;
  roomHex: string;
  highlightHex: string;
  washHex: string;
  image: string;
  imageAlt: string;
  summary: string;
  sizes: ProductSizeOption[];
  longevityLabel?: string;
  longevityPct?: number;
  trailLabel?: TrailStrength;
  trailPct?: number;
  seasonFit?: string;
  roomCoverage?: string;
  burnLife?: string;
  evolution?: EvolutionStage[];
  ingredients: IngredientDisclosure[];
  allergens: string[];
  harvestNote: string;
  pairWithSlug?: string;
  careNote: string;
  rating: number;
  reviewCount: number;
}

export interface BotanicalProfile {
  id: string;
  name: string;
  origin: string;
  harvest: string;
  role: string;
  usedIn: string[];
  image: string;
  imageAlt: string;
}

export interface DiscoveryPreset {
  id: string;
  name: string;
  description: string;
  slugs: [string, string, string];
}

export const FREE_SHIPPING_THRESHOLD = 100;
export const DISCOVERY_SET_PRICE = 38;
export const DISCOVERY_CREDIT_AMOUNT = 38;
export const PAIRING_DISCOUNT_RATE = 0.12;

export const PRODUCTS: Product[] = [
  {
    id: "orris-iris-pallida",
    slug: "iris-no-1-pallida",
    name: "Iris No. 1, Pallida",
    shortName: "Iris No. 1",
    category: "Perfume",
    family: "Iris and green",
    concentration: "Eau de parfum",
    noteLine: "Fig leaf, orris butter, vetiver",
    moodTags: ["Fig leaf", "Orris butter", "Vetiver"],
    price: 175,
    badge: "Bestseller",
    accentHex: "#7A522B",
    roomHex: "#3D2917",
    highlightHex: "#D4AF72",
    washHex: "#EFEAE0",
    image: "/images/prod-iris-pallida.jpg",
    imageAlt:
      "Heavy octagonal clear glass perfume bottle with turned walnut wood cap beside a dried iris root on dark serpentine marble",
    summary:
      "Cool green fig leaf over powdery Florentine iris root aged three years in stone, settling close to the skin with dry vetiver and soft resin.",
    sizes: [
      { id: "50ml", label: "50 ml", price: 175, detail: "Includes 2 ml try-first vial", includesSample: true },
      { id: "15ml", label: "15 ml", price: 78, detail: "Pocket spray bottle", includesSample: false },
    ],
    longevityLabel: "8 to 10 hours",
    longevityPct: 84,
    trailLabel: "Close skin",
    trailPct: 48,
    seasonFit: "Year round, morning and desk hours",
    evolution: [
      {
        window: "First 15 min",
        title: "Crushed green leaf",
        notes: "Fig leaf, cold bergamot rind, violet stem",
        feel: "Bright and green, like opening a garden shutter after rain.",
      },
      {
        window: "At 2 hours",
        title: "Powdery iris butter",
        notes: "Florentine orris pallida, white tea, cedar shavings",
        feel: "Calm and linen-soft with zero sugary sharpness.",
      },
      {
        window: "After 8 hours",
        title: "Warm stone dry-down",
        notes: "Haitian vetiver root, pale benzoin resin, clean musk",
        feel: "Rests close to your sweater collar into the evening.",
      },
    ],
    ingredients: [
      {
        name: "Iris pallida butter",
        origin: "Greve in Chianti, Italy",
        job: "Cool suede heart",
        note: "Rhizomes dry for three full winters before steam distillation.",
      },
      {
        name: "Fig leaf absolute",
        origin: "Grasse, France",
        job: "Crisp green opening",
        note: "Picked at dawn before midday warmth softens the sap.",
      },
      {
        name: "Vetiver root",
        origin: "Les Cayes, Haiti",
        job: "Steady dry base",
        note: "Adds quiet earthy structure without sharp smoke.",
      },
    ],
    allergens: ["Limonene", "Linalool", "Alpha-isomethyl ionone", "Coumarin"],
    harvestNote: "Natural oil ratio 34%. Small batch macerated for 8 weeks in Grasse.",
    pairWithSlug: "forest-stoneware-candle",
    careNote: "Store upright away from direct window heat. Unopened 50 ml boxes qualify for free 30-day return.",
    rating: 4.9,
    reviewCount: 4,
  },
  {
    id: "orris-cedre-fume",
    slug: "cedre-fume",
    name: "Cedre Fume",
    shortName: "Cedre Fume",
    category: "Perfume",
    family: "Wood and smoke",
    concentration: "Eau de parfum",
    noteLine: "Atlas cedar, black pepper, birch",
    moodTags: ["Atlas cedar", "Black pepper", "Birch"],
    price: 180,
    accentHex: "#8C4A2B",
    roomHex: "#4E2414",
    highlightHex: "#E3C48E",
    washHex: "#F3EAE4",
    image: "/images/prod-cedre-fume.jpg",
    imageAlt:
      "Octagonal clear glass bottle filled with deep smoked-tea amber perfume beside a dry cedar shaving on travertine",
    summary:
      "Dry pencil-shaving cedar warmed with cracked pepper and a restrained curl of fireplace birch. Structured, woody, and never heavy.",
    sizes: [
      { id: "50ml", label: "50 ml", price: 180, detail: "Includes 2 ml try-first vial", includesSample: true },
      { id: "15ml", label: "15 ml", price: 82, detail: "Pocket spray bottle", includesSample: false },
    ],
    longevityLabel: "9 to 12 hours",
    longevityPct: 90,
    trailLabel: "Soft room",
    trailPct: 64,
    seasonFit: "Autumn, winter, and cool evenings",
    evolution: [
      {
        window: "First 15 min",
        title: "Dry spice spark",
        notes: "Cracked black pepper, juniper berry, dry cardamom",
        feel: "Clean and wakeful rather than sweet or loud.",
      },
      {
        window: "At 2 hours",
        title: "Sun-warmed timber",
        notes: "Atlas cedarwood, smoked black tea, iris stem",
        feel: "Feels like stepping into a quiet wool-lined bookshop.",
      },
      {
        window: "After 8 hours",
        title: "Soft hearth wood",
        notes: "Silver birch tar, dry guaiac, golden benzoin",
        feel: "Stays soft on scarves through the following morning.",
      },
    ],
    ingredients: [
      {
        name: "Atlas cedarwood",
        origin: "Middle Atlas, Morocco",
        job: "Core dry timber",
        note: "Steam distilled from sustainably felled sawmill offcuts.",
      },
      {
        name: "Birch tar trace",
        origin: "Lapland, Finland",
        job: "Clean hearth smoke",
        note: "Used at a whisper-light ratio so it never smells harsh.",
      },
    ],
    allergens: ["Limonene", "Eugenol", "Isoeugenol", "Linalool"],
    harvestNote: "Natural oil ratio 38%. Vegan, phthalate-free, zero added dye.",
    pairWithSlug: "aged-brass-incense-burner",
    careNote: "Spray once on wrists and collarbone. Let settle for a full minute without rubbing.",
    rating: 4.9,
    reviewCount: 3,
  },
  {
    id: "orris-figue-verte",
    slug: "figue-verte",
    name: "Figue Verte",
    shortName: "Figue Verte",
    category: "Perfume",
    family: "Iris and green",
    concentration: "Eau de parfum",
    noteLine: "Green fig, bergamot, white wood",
    moodTags: ["Green fig", "Bergamot", "White wood"],
    price: 165,
    badge: "New",
    accentHex: "#1F352B",
    roomHex: "#14241C",
    highlightHex: "#D4AF72",
    washHex: "#EAECE8",
    image: "/images/prod-figue-verte.jpg",
    imageAlt:
      "Octagonal glass perfume bottle with pale green-gold liquid and dark walnut cap next to a fresh green fig leaf",
    summary:
      "The whole fig tree after watering: snapped green stems, unripe milky fruit, and sunlit pale bark dried gently on skin.",
    sizes: [
      { id: "50ml", label: "50 ml", price: 165, detail: "Includes 2 ml try-first vial", includesSample: true },
      { id: "15ml", label: "15 ml", price: 74, detail: "Pocket spray bottle", includesSample: false },
    ],
    longevityLabel: "6 to 8 hours",
    longevityPct: 72,
    trailLabel: "Close skin",
    trailPct: 44,
    seasonFit: "Spring, summer, and warm offices",
    evolution: [
      {
        window: "First 15 min",
        title: "Snapped green stem",
        notes: "Calabrian bergamot, crushed fig leaf, bitter petitgrain",
        feel: "Crisp citrus brightness that cuts through humid mornings.",
      },
      {
        window: "At 2 hours",
        title: "Milky unripe fruit",
        notes: "Green fig pulp, soft angelica seed, iris shadow",
        feel: "Creamy yet airy, never syrupy or tropical.",
      },
      {
        window: "After 8 hours",
        title: "Pale sun-bleached bark",
        notes: "Clean cedar bark, white musk, dry hay",
        feel: "Leaves a faint calm skin warmth at dusk.",
      },
    ],
    ingredients: [
      {
        name: "Bergamot peel",
        origin: "Calabria, Italy",
        job: "Bright morning lift",
        note: "Bergapten-free cold-pressed rind safe for daylight wear.",
      },
      {
        name: "Fig leaf",
        origin: "Provence, France",
        job: "Green leafy sap",
        note: "Gives the crisp botanical bite at first spray.",
      },
    ],
    allergens: ["Limonene", "Linalool", "Citral"],
    harvestNote: "Natural oil ratio 31%. Bottled unfiltered in heavy French glass.",
    pairWithSlug: "linen-cedar-room-spray",
    careNote: "Ideal for layering over neutral lotion on warmer days for longer wear.",
    rating: 4.8,
    reviewCount: 2,
  },
  {
    id: "orris-vetiver-pluie",
    slug: "vetiver-pluie",
    name: "Vetiver Pluie",
    shortName: "Vetiver Pluie",
    category: "Perfume",
    family: "Rain and root",
    concentration: "Eau de parfum",
    noteLine: "Wet soil, bergamot, dark vetiver",
    moodTags: ["Wet soil", "Bergamot", "Dark vetiver"],
    price: 170,
    accentHex: "#3F5238",
    roomHex: "#253121",
    highlightHex: "#D4AF72",
    washHex: "#ECEEE9",
    image: "/images/prod-vetiver-pluie.jpg",
    imageAlt:
      "Octagonal clear glass perfume bottle with cool grey-amber liquid resting on damp grey limestone beside dried vetiver grass",
    summary:
      "Cool storm air hitting stone pavement: sharp citrus peel falling straight into earthy, clean Haitian vetiver root.",
    sizes: [
      { id: "50ml", label: "50 ml", price: 170, detail: "Includes 2 ml try-first vial", includesSample: true },
      { id: "15ml", label: "15 ml", price: 76, detail: "Pocket spray bottle", includesSample: false },
    ],
    longevityLabel: "8 to 9 hours",
    longevityPct: 80,
    trailLabel: "Soft room",
    trailPct: 58,
    seasonFit: "All seasons, especially rainy days",
    evolution: [
      {
        window: "First 15 min",
        title: "Cold citrus mist",
        notes: "Green mandarin, bergamot rind, crushed cypress",
        feel: "Cool and clear like standing beneath an awning in spring rain.",
      },
      {
        window: "At 2 hours",
        title: "Clean wet root",
        notes: "Haitian vetiver heart, angelica root, damp sage",
        feel: "Grounded and calm with zero heavy cologne sharpness.",
      },
      {
        window: "After 8 hours",
        title: "Mineral moss trail",
        notes: "Smoked root vetiver, oakmoss trace, clean ambergris note",
        feel: "Quiet, crisp, and effortlessly unisex.",
      },
    ],
    ingredients: [
      {
        name: "Haitian vetiver",
        origin: "Les Cayes, Haiti",
        job: "Cool earthy core",
        note: "Washed roots yield a cleaner, greener finish than smoky Java oil.",
      },
      {
        name: "Cypress needle",
        origin: "Drôme, France",
        job: "Rain-soaked air",
        note: "Connects bright citrus rind to darker earth roots.",
      },
    ],
    allergens: ["Limonene", "Linalool", "Evernia prunastri extract", "Citronellol"],
    harvestNote: "Natural oil ratio 36%. Fair-harvest vetiver root cooperative.",
    pairWithSlug: "ceramic-reed-diffuser",
    careNote: "Great worn straight onto cotton shirt cuffs for subtle all-day lift.",
    rating: 4.9,
    reviewCount: 2,
  },
  {
    id: "orris-ambre-resine",
    slug: "ambre-resine",
    name: "Ambre Resine",
    shortName: "Ambre Resine",
    category: "Perfume",
    family: "Warm resin",
    concentration: "Eau de parfum",
    noteLine: "Benzoin tears, tonka, soft suede",
    moodTags: ["Benzoin tears", "Tonka", "Soft suede"],
    price: 185,
    accentHex: "#9A6B38",
    roomHex: "#3D2917",
    highlightHex: "#D4AF72",
    washHex: "#F4EFE6",
    image: "/images/prod-ambre-resine.jpg",
    imageAlt:
      "Octagonal glass bottle filled with rich honey-amber liquid and dark wood cap beside translucent benzoin resin pieces",
    summary:
      "Slow-melting golden benzoin resin balanced with dry cocoa-like tonka and cool suede so it glows warmly without ever turning sticky.",
    sizes: [
      { id: "50ml", label: "50 ml", price: 185, detail: "Includes 2 ml try-first vial", includesSample: true },
      { id: "15ml", label: "15 ml", price: 84, detail: "Pocket spray bottle", includesSample: false },
    ],
    longevityLabel: "10 to 12 hours",
    longevityPct: 94,
    trailLabel: "Open room",
    trailPct: 76,
    seasonFit: "Evenings, autumn, and winter coats",
    evolution: [
      {
        window: "First 15 min",
        title: "Resin warmth",
        notes: "Siam benzoin tear, pink pepper, dry orange peel",
        feel: "Soft golden warmth rather than sugary vanilla.",
      },
      {
        window: "At 2 hours",
        title: "Dry wool and suede",
        notes: "Toasted tonka bean, labdanum, powdery iris",
        feel: "Feels calm and enveloping on heavy knitwear.",
      },
      {
        window: "After 8 hours",
        title: "Deep amber skin",
        notes: "Dark sandalwood, vanilla pod husk, smoky resin",
        feel: "Lingers softly until the very end of the night.",
      },
    ],
    ingredients: [
      {
        name: "Siam benzoin resin",
        origin: "Luang Prabang, Laos",
        job: "Honeyed balsamic glow",
        note: "Hand-tapped pale resin tears dissolved slowly in wheat alcohol.",
      },
      {
        name: "Labdanum",
        origin: "Andalusia, Spain",
        job: "Warm leather depth",
        note: "Grounds the amber accord with dry herbal richness.",
      },
    ],
    allergens: ["Benzyl benzoate", "Coumarin", "Limonene", "Cinnamyl alcohol"],
    harvestNote: "Natural oil ratio 41%. Aged longest in dark ceramic tanks.",
    pairWithSlug: "forest-stoneware-candle",
    careNote: "One or two sprays carry cleanly through dinner and late evenings.",
    rating: 5.0,
    reviewCount: 2,
  },
  {
    id: "orris-discovery-set",
    slug: "three-vial-discovery-set",
    name: "3-Vial Discovery Set",
    shortName: "Discovery Set",
    category: "Discovery",
    concentration: "3 x 2 ml sprays",
    noteLine: "Pick any 3 fragrances, $38 credit",
    moodTags: ["3 x 2 ml sprays", "Cotton blotters", "$38 bottle credit"],
    price: 38,
    badge: "Bestseller",
    accentHex: "#7A522B",
    roomHex: "#12100E",
    highlightHex: "#D4AF72",
    washHex: "#EFEAE0",
    image: "/images/prod-discovery-set.jpg",
    imageAlt:
      "Three slender clear glass 2ml perfume discovery atomizer vials resting inside an unbleached linen presentation tray with brass blotter clip",
    summary:
      "Choose any three ORRIS fragrances to wear on your own skin at home. Ships in an unbleached linen tray with paper blotters and applies an automatic $38 credit toward your next 50 ml bottle.",
    sizes: [
      { id: "set-3", label: "3 x 2 ml", price: 38, detail: "Includes $38 full-bottle credit", includesSample: false },
    ],
    ingredients: [
      {
        name: "Wheat spirit base",
        origin: "Champagne, France",
        job: "Clean skin evaporation",
        note: "Organic neutral grain alcohol with zero harsh chemical sting.",
      },
    ],
    allergens: ["Varies by selected fragrances. Full list printed on each sleeve."],
    harvestNote: "Each 2 ml atomizer gives roughly 25 full sprays, enough for a week of wear.",
    careNote: "Test one fragrance per wrist without rubbing so opening notes stay clear.",
    rating: 5.0,
    reviewCount: 3,
  },
  {
    id: "orris-forest-candle",
    slug: "forest-stoneware-candle",
    name: "Forest Stoneware Candle",
    shortName: "Stoneware Candle",
    category: "Home",
    family: "Wood and smoke",
    concentration: "240 g plant wax",
    noteLine: "Wet pine, dry cedar, smoked moss",
    moodTags: ["Wet pine", "Dry cedar", "Smoked moss"],
    price: 74,
    badge: "Bestseller",
    accentHex: "#1F352B",
    roomHex: "#14241C",
    highlightHex: "#D4AF72",
    washHex: "#EAECE8",
    image: "/images/prod-forest-candle.jpg",
    imageAlt:
      "Matte dark forest green stoneware candle vessel with lit cotton wick on pale honed travertine stone",
    summary:
      "Hand-thrown matte pine stoneware poured with slow-burning rapeseed and beeswax. Scented cleanly to fill an open living room without choking the air.",
    sizes: [
      { id: "240g", label: "240 g", price: 74, detail: "55 hours burn time" },
    ],
    roomCoverage: "Open living room",
    burnLife: "55 hours",
    ingredients: [
      {
        name: "European rapeseed wax",
        origin: "Burgundy, France",
        job: "Clean slow burn",
        note: "Burns cooler with zero black paraffin soot on walls.",
      },
      {
        name: "Unbleached cotton wick",
        origin: "Lyon, France",
        job: "Even wax pool",
        note: "Trim gently to 5 mm before every lighting.",
      },
    ],
    allergens: ["Limonene", "Linalool", "Alpha-pinene"],
    harvestNote: "Reuse the heavy stoneware vessel for pens or herbs once finished.",
    pairWithSlug: "iris-no-1-pallida",
    careNote: "Burn 2 to 3 hours on your first light so the wax melts edge to edge.",
    rating: 4.9,
    reviewCount: 2,
  },
  {
    id: "orris-brass-incense",
    slug: "aged-brass-incense-burner",
    name: "Aged Brass Incense Burner",
    shortName: "Brass Burner",
    category: "Home",
    family: "Warm resin",
    concentration: "Solid cast brass",
    noteLine: "Includes 20 hinoki and vetiver cones",
    moodTags: ["Cast brass", "20 hinoki cones", "Vetiver smoke"],
    price: 95,
    accentHex: "#8C4A2B",
    roomHex: "#4E2414",
    highlightHex: "#E3C48E",
    washHex: "#F3EAE4",
    image: "/images/prod-brass-incense.jpg",
    imageAlt:
      "Geometric heavy brushed aged-brass incense burner resting beside pale dry incense cones on warm limestone",
    summary:
      "Weighted solid brass chamber that catches ash neatly inside and softens with a quiet natural patina over years of evening use.",
    sizes: [
      { id: "standard", label: "Burner + 20 cones", price: 95, detail: "Heavy 420 g cast brass" },
    ],
    roomCoverage: "Bedroom and open living room",
    burnLife: "20 minutes per cone",
    ingredients: [
      {
        name: "Japanese hinoki powder",
        origin: "Kiso Valley, Japan",
        job: "Clean woody smoke",
        note: "Zero charcoal filler or synthetic perfume dip.",
      },
    ],
    allergens: ["Natural wood smoke. Crack a window slightly while burning."],
    harvestNote: "Refill packs of hinoki cones restock every season.",
    pairWithSlug: "cedre-fume",
    careNote: "Let cool completely before lifting the top lid to empty dry ash.",
    rating: 4.9,
    reviewCount: 1,
  },
  {
    id: "orris-room-spray",
    slug: "linen-cedar-room-spray",
    name: "Linen and Cedar Room Spray",
    shortName: "Room Spray",
    category: "Home",
    family: "Iris and green",
    concentration: "100 ml glass mist",
    noteLine: "Crisp cotton, dry cedar, bergamot",
    moodTags: ["Crisp cotton", "Dry cedar", "Bergamot"],
    price: 58,
    accentHex: "#9A6B38",
    roomHex: "#3D2917",
    highlightHex: "#D4AF72",
    washHex: "#F4EFE6",
    image: "/images/prod-room-spray.jpg",
    imageAlt:
      "Dark amber apothecary glass room spray bottle with matte black fine atomizer cap on pale linen stone",
    summary:
      "Instant room refresh crafted to clear kitchen or closed-window air in two quiet mists without harsh aerosol haze.",
    sizes: [
      { id: "100ml", label: "100 ml", price: 58, detail: "Over 500 fine sprays" },
    ],
    roomCoverage: "Desk, bath, and bedroom",
    burnLife: "3 to 4 hours per mist",
    ingredients: [
      {
        name: "Dry cedar hydrosol",
        origin: "Grasse, France",
        job: "Soft airy hang",
        note: "Settles quietly on linen curtains without staining fabric.",
      },
    ],
    allergens: ["Limonene", "Linalool"],
    harvestNote: "Refillable UV-protective amber glass keeps oils bright.",
    pairWithSlug: "figue-verte",
    careNote: "Mist 30 cm away from pillows, curtains, or wooden tables.",
    rating: 4.8,
    reviewCount: 1,
  },
  {
    id: "orris-reed-diffuser",
    slug: "ceramic-reed-diffuser",
    name: "Ceramic Reed Diffuser",
    shortName: "Reed Diffuser",
    category: "Home",
    family: "Rain and root",
    concentration: "200 ml passive oil",
    noteLine: "Wet sage, iris root, pale cedar",
    moodTags: ["Wet sage", "Iris root", "Pale cedar"],
    price: 88,
    badge: "New",
    accentHex: "#3F5238",
    roomHex: "#253121",
    highlightHex: "#D4AF72",
    washHex: "#ECEEE9",
    image: "/images/prod-reed-diffuser.jpg",
    imageAlt:
      "Matte warm cream ceramic reed diffuser vase holding dark natural rattan reeds on raw honed limestone",
    summary:
      "Flame-free scent for entryways and quiet bedrooms. Uses dark rattan reeds to lift steady green sage and soft cedar for twelve weeks.",
    sizes: [
      { id: "200ml", label: "200 ml", price: 88, detail: "12 weeks steady scent" },
    ],
    roomCoverage: "Desk, bath, and bedroom",
    burnLife: "12 weeks",
    ingredients: [
      {
        name: "Plant-derived carrier base",
        origin: "France",
        job: "Slow even throw",
        note: "Zero harsh dipropylene glycol fumes.",
      },
    ],
    allergens: ["Limonene", "Linalool", "Coumarin"],
    harvestNote: "Use 3 reeds for small baths or all 6 reeds for bright hallways.",
    pairWithSlug: "vetiver-pluie",
    careNote: "Flip reeds gently every two weeks over the sink to refresh scent.",
    rating: 4.9,
    reviewCount: 1,
  },
];

export const BOTANICALS: BotanicalProfile[] = [
  {
    id: "orris-root",
    name: "Florentine orris root",
    origin: "Chianti, Italy",
    harvest: "Aged 3 years before pressing",
    role: "Creates our signature calm, powdery suede heart without sweet vanilla.",
    usedIn: ["Iris No. 1, Pallida", "Ambre Resine"],
    image: "/images/botanical-orris.jpg",
    imageAlt: "Pale dried Florentine iris root rhizomes resting on raw limestone",
  },
  {
    id: "fig-leaf",
    name: "Grasse fig leaf",
    origin: "Grasse, France",
    harvest: "Hand-cut at dawn in May",
    role: "Brings crisp green sap and cool garden air to opening notes.",
    usedIn: ["Iris No. 1, Pallida", "Figue Verte"],
    image: "/images/botanical-fig.jpg",
    imageAlt: "Fresh torn dark green fig leaves lying on warm pale stone",
  },
  {
    id: "haitian-vetiver",
    name: "Haitian vetiver",
    origin: "Les Cayes, Haiti",
    harvest: "Autumn root harvest",
    role: "Washed grass roots give clean rain-damp earth depth that lasts all day.",
    usedIn: ["Vetiver Pluie", "Iris No. 1, Pallida"],
    image: "/images/botanical-vetiver.jpg",
    imageAlt: "Bundled dried earthy vetiver roots on pale weathered stone",
  },
  {
    id: "atlas-cedar",
    name: "Atlas cedarwood",
    origin: "Middle Atlas, Morocco",
    harvest: "Sawmill offcut distillation",
    role: "Dry, calm pencil-wood backbone supporting woody perfumes and candles.",
    usedIn: ["Cedre Fume", "Forest Stoneware Candle"],
    image: "/images/botanical-cedar.jpg",
    imageAlt: "Curled dry Atlas cedarwood shavings on warm cream limestone",
  },
  {
    id: "benzoin-resin",
    name: "Siam benzoin resin",
    origin: "Luang Prabang, Laos",
    harvest: "Winter bark tapping",
    role: "Pale golden resin tears lending soft warmth and longer skin hold.",
    usedIn: ["Ambre Resine", "Iris No. 1, Pallida"],
    image: "/images/botanical-benzoin.jpg",
    imageAlt: "Translucent golden benzoin resin tears scattered on pale stone",
  },
  {
    id: "bergamot",
    name: "Calabrian bergamot",
    origin: "Reggio Calabria, Italy",
    harvest: "Cold-pressed in December",
    role: "Clean citrus lift filtered safe for sunlight wear.",
    usedIn: ["Figue Verte", "Vetiver Pluie"],
    image: "/images/botanical-bergamot.jpg",
    imageAlt: "Fresh green-yellow bergamot citrus fruits halved on pale travertine",
  },
];

export const DISCOVERY_PRESETS: DiscoveryPreset[] = [
  {
    id: "quiet-mornings",
    name: "Quiet mornings",
    description: "Clean green leaf, soft iris, and rain-damp vetiver.",
    slugs: ["iris-no-1-pallida", "figue-verte", "vetiver-pluie"],
  },
  {
    id: "wood-and-evening",
    name: "Wood and evening",
    description: "Dry cedar timber, gentle hearth smoke, and warm resin.",
    slugs: ["iris-no-1-pallida", "cedre-fume", "ambre-resine"],
  },
];

export const PERFUMES = PRODUCTS.filter((p) => p.category === "Perfume");
export const HOME_SCENTS = PRODUCTS.filter((p) => p.category === "Home");

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getDiscoverySetProduct(): Product {
  return PRODUCTS.find((p) => p.slug === "three-vial-discovery-set")!;
}
