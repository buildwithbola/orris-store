export interface JournalSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  tip?: string;
}

export interface JournalTable {
  title: string;
  columns: string[];
  rows: string[][];
}

export interface JournalFaq {
  q: string;
  a: string;
}

export interface JournalPost {
  slug: string;
  title: string;
  mutedTitle: string;
  category: string;
  readTime: string;
  published: string;
  author: string;
  summary: string;
  intro: string;
  coverImage: string;
  coverAlt: string;
  takeaways: string[];
  sections: JournalSection[];
  quickGuide: JournalTable;
  faqs: JournalFaq[];
  relatedSlugs: string[];
}

export const JOURNAL_POSTS: JournalPost[] = [
  {
    slug: "how-to-test-a-perfume-on-skin",
    title: "How to test perfume",
    mutedTitle: "without rushing.",
    category: "Wearing guide",
    readTime: "7 min read",
    published: "November 2026",
    author: "ORRIS Grasse Desk",
    summary:
      "Why paper strips only show the first fifteen minutes, and a calm week-long routine to tell whether a fragrance truly suits your skin.",
    intro:
      "Most perfume regrets happen at a bright shop counter in under three minutes. Your nose quickly tires out, the room is full of competing sprays, and you only smell the lightest citrus or green leaf at the top of the bottle. Testing calmly at home over several days gives the heart and base notes time to speak, so you only keep a 50 ml bottle you still love on day seven.",
    coverImage: "/images/journal-skin-test.jpg",
    coverAlt:
      "White cotton perfume blotter strips resting beside a ceramic dish on pale morning stone",
    takeaways: [
      "Mist once onto clean, dry skin and never rub your wrists together.",
      "Check the scent at three moments: 15 minutes, 2 hours, and 8 hours.",
      "Wear one fragrance per day so your nose can reset between tests.",
      "Use the outside 2 ml vial for a full week before breaking the 50 ml seal.",
    ],
    sections: [
      {
        id: "start-on-skin",
        heading: "Why paper blotters only tell half the story",
        paragraphs: [
          "Blotter strips are useful for sorting out scents you clearly dislike in the first ten seconds. They give you a clean picture of bright openings such as Calabrian bergamot, green fig leaf, and black pepper because cotton paper holds cold volatile molecules longer than warm skin.",
          "What paper cannot predict is how a perfume warms against your body chemistry, natural moisture, and clothing. Ingredients like Florentine orris butter, benzoin resin, and washed Haitian vetiver soften and round out over hours on skin, whereas they often stay flat and linear on a card.",
        ],
        tip: "If a blotter smells promising after twenty minutes, tuck it in your coat pocket and revisit it the next morning before deciding whether to try that vial on skin.",
      },
      {
        id: "skip-rubbing",
        heading: "Mist once and skip rubbing your wrists",
        paragraphs: [
          "Pressing your wrists together is a habit almost everyone picks up, yet it creates friction heat that flashes off delicate top notes too early. Crushed green leaf and citrus rind need slow air evaporation so the perfume moves cleanly from opening into heart.",
          "Hold the atomizer about 15 centimeters from the inside of one wrist or your collarbone, spray once, and let the liquid settle undisturbed for sixty seconds. If you want to test on fabric too, mist the cuff of a clean cotton shirt from slightly farther back.",
        ],
        bullets: [
          "Test on clean skin after a shower with unscented lotion so dry skin does not drink the oil too fast.",
          "Keep competing scented body wash, hair oil, or strong coffee away from your wrist during the first hour.",
          "Apply two different perfumes on opposite wrists only if they come from similar families, such as two green scents.",
        ],
      },
      {
        id: "three-checkpoints",
        heading: "Follow the three-checkpoint rule",
        paragraphs: [
          "Fine fragrance behaves like a slow room change rather than a single flat note. A scent built with 31% to 41% natural oil ratio unfolds in three clear waves, and the middle and dry-down phases account for most of your actual wearing day.",
          "Write down two quick words in your phone notes at each checkpoint. You do not need formal perfume vocabulary; simple notes like clean rain, dry cedar, cozy wool, or too sharp help you compare vials clearly at the end of the week.",
        ],
        bullets: [
          "First 15 minutes: Notice the spark. Green stems, cold bergamot, and dry spice sit here.",
          "At 2 hours: Judge the heart. This is the truest face of the bottle when iris butter, fig pulp, or Atlas cedar settle in.",
          "After 8 hours: Check the close dry-down. Does the vetiver, benzoin, or soft suede still feel welcome on your collar at dinner?",
        ],
      },
      {
        id: "nose-fatigue",
        heading: "Reset your nose between samples",
        paragraphs: [
          "After smelling more than three fragrances in a row, your brain quietly stops registering lighter molecules to protect itself from overload. Everything begins to blur into the same sweet or dusty impression, which is why testing five vials in one afternoon rarely works.",
          "Instead of chasing coffee beans, step outside into cool fresh air or breathe calmly into the clean cotton sleeve of your shirt. Plain neutral skin and moving air reset olfactory fatigue faster and more accurately than another strong smell.",
        ],
        tip: "Set one 2 ml vial aside on your nightstand each morning and leave the others tucked inside the linen tray until the following day.",
      },
      {
        id: "weather-and-rooms",
        heading: "Test in two temperatures before you commit",
        paragraphs: [
          "Air temperature changes how far a perfume travels. Warm office air and sunny walks lift green and citrus openings quickly, while cool rainy evenings slow everything down and pull warm resins closer to the surface.",
          "That is why a single good spray before bed does not replace a full day test. Wear your sample across a quiet morning at your desk, a brisk walk outdoors, and an evening meal to learn whether it stays calm or feels too loud inside closed spaces.",
        ],
        bullets: [
          "Lighter green compositions like Figue Verte shine cleanly in spring sun and close workspaces.",
          "Structured woods and resins such as Cedre Fume and Ambre Resine feel balanced against knitwear and cooler air.",
          "Rain-rooted profiles like Vetiver Pluie carry evenly across damp commutes and shifting seasons.",
        ],
      },
      {
        id: "try-first-routine",
        heading: "Use the seven-day try-first box routine",
        paragraphs: [
          "Every 50 ml ORRIS bottle arrives with a matching 2 ml spray vial tucked outside the sealed main box. Each 2 ml vial holds roughly twenty-five full sprays, which gives you enough liquid for a full week of real wear without risking an open bottle you cannot return.",
          "If you are starting without a favorite yet, choose any three scents inside the $38 Discovery Set. When you come back for a 50 ml bottle, the full $38 tray cost credits straight off your bag automatically, and any unopened 50 ml box qualifies for free 30-day returns.",
        ],
        tip: "Keep the cellophane box seal intact until day seven. Once a vial wins you over on both rainy and bright days, open the full bottle with confidence.",
      },
    ],
    quickGuide: {
      title: "Skin-testing timeline at a glance",
      columns: ["Time window", "What opens", "What to check", "Keep if you notice"],
      rows: [
        [
          "0 to 15 min",
          "Top notes: bergamot, fig leaf, pepper",
          "Brightness and first skin comfort",
          "Clean lift without sting",
        ],
        [
          "1 to 3 hours",
          "Heart: orris butter, cedar, green fig",
          "True daily character and softness",
          "Calm scent you enjoy catching",
        ],
        [
          "4 to 8 hours",
          "Base: vetiver, benzoin, birch, suede",
          "Dry-down balance and sweater linger",
          "Warm, dry finish never sticky",
        ],
        [
          "Days 2 to 7",
          "Full cycle across rooms and weather",
          "Whether you reach for it naturally",
          "Zero headache or fatigue",
        ],
      ],
    },
    faqs: [
      {
        q: "How many sprays should I use from a 2 ml try-first vial?",
        a: "Start with one spray on an inner wrist or collarbone. Because our eau de parfum sits at a 31% to 41% natural oil ratio, one or two light mists give a clear full-day reading without overwhelming a quiet room.",
      },
      {
        q: "Can I return a 50 ml bottle if the matching 2 ml sample is not for me?",
        a: "Yes. As long as the main 50 ml box seal remains unopened, you have 30 days to send it back free of charge after wearing the outside 2 ml vial.",
      },
      {
        q: "Why does the same perfume smell different on my friend?",
        a: "Natural skin oils, hydration, climate, and even laundry detergent alter evaporation speed. Testing directly on your own skin is the only reliable way to know how a formula settles on you.",
      },
    ],
    relatedSlugs: ["three-vial-discovery-set", "iris-no-1-pallida", "figue-verte"],
  },
  {
    slug: "choosing-home-scent-by-room-size",
    title: "Matching home scent",
    mutedTitle: "to room size.",
    category: "Home care",
    readTime: "6 min read",
    published: "October 2026",
    author: "ORRIS Studio Team",
    summary:
      "Avoid overpowering a small bathroom or losing a candle completely inside a bright living room with clear room-by-room pairings.",
    intro:
      "A home fragrance that feels balanced inside a bright living room can quickly turn sharp inside a closed hallway or guest bath. Choosing the right vessel has far less to do with strong scent oil and far more to do with room footprint, ceiling height, and airflow. Match the delivery method to how you use the room and the air stays quietly welcoming all day.",
    coverImage: "/images/journal-room-scent.jpg",
    coverAlt:
      "Sunlit quiet apartment corner with linen curtains, oak stool, and ceramic vessel on stone floor",
    takeaways: [
      "Use passive reed diffusers with 3 reeds in tight entryways, desks, and baths.",
      "Keep room spray and short 20-minute hinoki cones for evening transitions.",
      "Choose a 240 g stoneware candle for open living rooms with moving air.",
      "Let every candle burn 2 to 3 hours on the first light to prevent tunneling.",
    ],
    sections: [
      {
        id: "airflow-first",
        heading: "Start with airflow before picking a scent note",
        paragraphs: [
          "Measure the space by how air moves through it rather than chasing exact square footage alone. A small bedroom with cracked windows clears scent faster than a narrow entry hall with a shut front door, while high-ceilinged living rooms disperse light mist upward within minutes.",
          "Think about what you want the vessel to do during the day. Steady passive background notes belong in rooms you walk through briefly, whereas active flame or incense works best when you are actually sitting down to read, cook, or host friends.",
        ],
        bullets: [
          "Drafty spaces near open windows need heavier wax pools or extra rattan reeds.",
          "Closed shelves and small bathrooms hold gentle scent longest with fewer reeds.",
          "Dining tables stay happiest when scent clears fully before food arrives.",
        ],
      },
      {
        id: "small-rooms",
        heading: "Desk corners, entryways, and bathrooms",
        paragraphs: [
          "Tight rooms benefit from steady, flame-free scent that never demands lighting a match or remembering to blow out a wick. Our 200 ml Ceramic Reed Diffuser uses a plant-derived carrier base paired with wet sage, iris root, and pale cedar so the throw stays gentle for up to twelve weeks.",
          "You can tune the strength simply by adjusting reed count. Start with three dark rattan reeds inside a smaller bath or coat hall, then step up to all six reeds only if the door opens straight into a larger bright hallway.",
        ],
        tip: "Flip the reeds gently over a sink once every two weeks to wake up the scent without splashing oil onto raw stone or finished oak.",
      },
      {
        id: "bedrooms-and-reading",
        heading: "Bedrooms and quiet reading corners",
        paragraphs: [
          "Where you sleep or wind down, sharp constant fragrance quickly feels tiring. An instant reset works better: two fine mists of our 100 ml Linen and Cedar Room Spray freshen closed-window air for three to four hours and settle cleanly without heavy aerosol haze.",
          "For a slower end-of-day mark, light a single Japanese hinoki and vetiver cone inside the Aged Brass Incense Burner. Each cone burns quietly for twenty minutes, releasing clean woody smoke without charcoal filler before shutting off on its own inside the weighted brass chamber.",
        ],
        bullets: [
          "Mist room spray about 30 centimeters away from pillows, linen drapes, and wood surfaces.",
          "Crack a window by a finger width while burning incense so fresh air keeps the smoke crisp.",
          "Wait until the cast brass chamber feels cool before lifting the lid to empty dry ash.",
        ],
      },
      {
        id: "open-living-rooms",
        heading: "Open living spaces and longer evenings",
        paragraphs: [
          "Larger shared rooms absorb delicate sprays fast, which is where slow-burning plant wax shines. Our 240 g Forest Stoneware Candle combines European rapeseed and beeswax for a clean, cooler burn lasting up to 55 hours with zero black paraffin soot on pale walls.",
          "First-burn care decides how evenly a candle ages. Let the flame stay lit for two to three hours on the very first evening until melted wax reaches the matte stoneware rim. Stopping early creates a narrow pit that traps future heat and wastes half the wax along the walls.",
        ],
        tip: "Trim the unbleached cotton wick to 5 mm before every lighting. A steady low flame prevents smoke marks and stretches burn time noticeably.",
      },
      {
        id: "pairing-with-perfume",
        heading: "How to layer home scent with skin perfume",
        paragraphs: [
          "Your apartment does not need to smell identical to your sweater collar. Good pairings share one quiet backbone note, such as dry cedarwood or wet vetiver, while keeping the room slightly fresher and airier than what you wear on skin.",
          "If you wear Cedre Fume on winter evenings, the Aged Brass Incense Burner extends its dry timber mood across the whole room. Bright daytime wearers of Figue Verte often enjoy misting Linen and Cedar Room Spray after airing out the bedroom in the morning.",
        ],
        bullets: [
          "Iris No. 1, Pallida pairs naturally with the pine and smoked moss of Forest Stoneware Candle.",
          "Vetiver Pluie echoes the calm damp sage inside Ceramic Reed Diffuser.",
          "When you add one full perfume and one home item together, your bag takes an automatic 12% pairing discount.",
        ],
      },
      {
        id: "vessel-reuse",
        heading: "Care and reuse after the last burn",
        paragraphs: [
          "Heavy matte stoneware and cast brass are meant to stay out on your shelf long after the wax or cones are gone. Rather than discarding finished vessels, pour warm water carefully into the cooled candle cup to lift leftover wax cleanly without scratching the matte glaze.",
          "Once washed dry, the stoneware vessel works cleanly as a desk pen cup, bud vase, or bathroom brush holder. Amber glass room spray bottles and ceramic diffuser vessels stay away from direct midday sun so natural oils keep their clarity right to the final drop.",
        ],
      },
    ],
    quickGuide: {
      title: "Room-size and vessel pairing chart",
      columns: ["Room type", "Best vessel", "How to dial it in", "Expected life"],
      rows: [
        [
          "Desk, bath, entryway",
          "Ceramic Reed Diffuser (200 ml)",
          "3 reeds for tight rooms, 6 for halls",
          "12 weeks steady scent",
        ],
        [
          "Bedroom or closed window",
          "Linen and Cedar Room Spray (100 ml)",
          "2 light mists 30 cm from linen",
          "Over 500 sprays (3 to 4h lift)",
        ],
        [
          "Reading corner or study",
          "Aged Brass Incense Burner",
          "1 hinoki cone, window cracked slightly",
          "20 minutes per cone",
        ],
        [
          "Open living room",
          "Forest Stoneware Candle (240 g)",
          "2 to 3 hour first burn, trim wick to 5 mm",
          "55 hours clean burn",
        ],
      ],
    },
    faqs: [
      {
        q: "How many reeds should I put in my Ceramic Reed Diffuser on day one?",
        a: "Begin with three reeds for a bathroom, desk corner, or narrow entryway. Add the remaining three reeds if the scent feels too soft in a larger room with steady airflow.",
      },
      {
        q: "Is the Forest Stoneware Candle safe to burn near pale painted walls?",
        a: "Yes. Our rapeseed and beeswax blend burns cooler than paraffin, and keeping the unbleached cotton wick trimmed to 5 mm prevents black soot and flicker.",
      },
      {
        q: "Does the room spray stain linen curtains or pillowcases?",
        a: "No, as long as you spray from at least 30 centimeters away so the cedar hydrosol disperses as a fine mist rather than wetting one spot.",
      },
    ],
    relatedSlugs: [
      "forest-stoneware-candle",
      "ceramic-reed-diffuser",
      "linen-cedar-room-spray",
    ],
  },
  {
    slug: "why-orris-root-waits-three-years",
    title: "Why orris root",
    mutedTitle: "waits three years.",
    category: "Harvest notes",
    readTime: "8 min read",
    published: "September 2026",
    author: "ORRIS Grasse Desk",
    summary:
      "Fresh iris roots carry almost no scent at all. Patience inside cool Tuscan stone rooms is what turns them into soft, butter-like perfume.",
    intro:
      "Every summer outside Florence, growers dig pale knobbly roots from rocky limestone hillsides and wash them clean in cool water. If you broke one open on harvest day, you would smell damp potato and faint green earth rather than fine perfume. Only three full winters of slow air drying transform those silent roots into orris butter, the quiet signature at the heart of our house.",
    coverImage: "/images/journal-grasse-aging.jpg",
    coverAlt:
      "Pale dried iris roots resting in woven linen trays inside a sunlit stone workshop room",
    takeaways: [
      "Freshly harvested iris pallida roots contain almost zero classic violet or suede aroma.",
      "Peeling and aging takes 36 full months in breathable stone rooms outside Florence.",
      "Slow oxidation turns raw root starches into calm, linen-like irones.",
      "We pair orris butter with crisp green fig leaf and vetiver so it never feels powdery or heavy.",
    ],
    sections: [
      {
        id: "harvest-in-chianti",
        heading: "Nothing happens fast with iris pallida",
        paragraphs: [
          "The plants grow in Greve in Chianti for roughly three years before their underground rhizomes even reach harvest size. Growers pick them by hand in late summer once the pale lilac petals have long faded and the leaves begin to dry back.",
          "Right after lifting the roots from dry stone soil, workers peel the thin outer skin carefully by hand with curved knives. Leaving the core intact allows moisture to escape evenly over the coming seasons without bruising or sealing pockets of dampness inside.",
        ],
        tip: "Fresh iris smells green and starchy. Trying to distill the root in its first year yields almost no usable aromatic butter at all.",
      },
      {
        id: "three-winters",
        heading: "Thirty-six months of cool stone air",
        paragraphs: [
          "Once washed and trimmed, the pale pieces are laid flat on woven linen screens inside thick-walled Tuscan barns where windows stay cracked for dry breeze rather than direct sun. Every week during the first season, caretakers turn them gently so air reaches all sides evenly.",
          "Over three full winters and summers, steady oxidation gradually converts raw starches and fatty acids inside the rhizome into aromatic molecules called irones. Those irones create the calm scent many people recognize immediately as soft suede, warm linen, cool dry violet, and sunlit stone.",
        ],
        bullets: [
          "No ovens or forced heat are used; rushing the drying curve burns away the soft suede texture.",
          "Dried rhizomes shrink sharply in weight, concentrating natural aroma while turning creamy pale ivory.",
          "Batches vary subtly with rainfall each year, which is why small-batch houses note harvest character rather than hiding it.",
        ],
      },
      {
        id: "steam-to-butter",
        heading: "Turning dry root into orris butter",
        paragraphs: [
          "After three full years of waiting, the flint-hard roots are milled gently into coarse powder and soaked before slow steam distillation. Rather than dripping out as a clear thin oil like bergamot peel, the distillate rises and cools into a waxy, pale gold solid known as orris butter.",
          "Because that butter contains rich natural fatty acids alongside its aromatic irones, it moves differently on skin than light synthetic musks. It settles calmly, holds green leaves and citrus peels steady for hours longer, and keeps a smooth matte warmth rather than a sharp gloss.",
        ],
        tip: "Orris butter is one of the slowest materials in classic French perfumery, taking roughly six years from planting the bulb to bottling the finished perfume.",
      },
      {
        id: "grasse-maceration",
        heading: "Eight weeks resting in Grasse",
        paragraphs: [
          "Our patience does not stop once the orris butter reaches France. After blending Florentine orris with Grasse fig leaf absolute, cold-pressed Calabrian bergamot, and washed Haitian vetiver inside organic Champagne wheat spirit, we let every batch rest in cool dark ceramic tanks for eight weeks.",
          "That quiet maceration period smooths the sharp alcohol edge and gives sticky plant resins time to knit seamlessly with crisp leaves. When you mist Iris No. 1, Pallida from its octagonal bottle, the transition from snapped green stem to powdery dry suede feels smooth instead of abrupt.",
        ],
        bullets: [
          "Zero synthetic color dye is ever added, so natural harvest tints shift gently across bottles.",
          "Phthalate-free and vegan formulas rely on botanical structure rather than heavy sugar fixatives.",
          "Natural oil ratios sit between 31% and 41% across our five core extraits.",
        ],
      },
      {
        id: "modern-pairing",
        heading: "Blending orris without old-fashioned sweetness",
        paragraphs: [
          "Many vintage iris perfumes bury the root under dense vanilla syrup or loud candy violet, which can feel heavy inside modern rooms. We wanted the honest texture of aged rhizome to stand clearly on its own.",
          "In Iris No. 1, Pallida, dawn-cut fig leaf lifts the opening bright and green while earthy Haitian vetiver anchors the base cool and dry. In Ambre Resine, a restrained touch of iris rounds the golden glow of Siam benzoin tears and soft suede so warmth never turns sticky.",
        ],
      },
      {
        id: "transparent-origins",
        heading: "Why we name every grower region openly",
        paragraphs: [
          "Knowing where a root grew explains how it smells. Haitian vetiver from Les Cayes reads cleaner and greener than smoky root grown elsewhere, and Moroccan Atlas cedar distilled from sawmill offcuts carries crisp dry timber without harsh tar.",
          "Every ORRIS bottle page and our full ingredients sheet publish exact harvest regions, natural oil ratios, and plain-English IFRA allergen names. When you know what sits inside the glass, choosing a daily scent becomes far simpler.",
        ],
      },
    ],
    quickGuide: {
      title: "From Tuscan soil to finished bottle",
      columns: ["Stage", "Location", "Duration", "What changes"],
      rows: [
        [
          "Field growing",
          "Greve in Chianti, Italy",
          "3 years",
          "Rhizomes grow firm underground in rocky soil",
        ],
        [
          "Hand peeling and drying",
          "Cool stone rooms, Tuscany",
          "36 months",
          "Starches slowly turn into soft violet-suede irones",
        ],
        [
          "Slow steam distillation",
          "Grasse, France",
          "Slow run",
          "Dry milled root becomes waxy pale orris butter",
        ],
        [
          "Small-batch maceration",
          "Dark ceramic tanks, Grasse",
          "8 weeks",
          "Orris knits smoothly with fig leaf and vetiver",
        ],
      ],
    },
    faqs: [
      {
        q: "Does orris butter smell strongly like sweet violet candy?",
        a: "No. Aged Florentine orris smells cool, dry, and softly woody, closer to pressed linen, clean suede, and pale violet leaf than sugary sweets.",
      },
      {
        q: "Why does ORRIS use 2 ml sample vials for iris fragrances?",
        a: "Orris reacts warmly to individual skin over two to three hours. Wearing Iris No. 1, Pallida from the outside 2 ml vial lets you feel how the root settles after the green fig leaf fades.",
      },
      {
        q: "Are your iris perfumes vegan and free from added dye?",
        a: "Yes. Every ORRIS perfume is vegan, phthalate-free, made in organic Champagne wheat spirit, and bottled unfiltered with zero added dye.",
      },
    ],
    relatedSlugs: ["iris-no-1-pallida", "vetiver-pluie", "ambre-resine"],
  },
];

export function getJournalBySlug(slug: string): JournalPost | undefined {
  return JOURNAL_POSTS.find((j) => j.slug === slug);
}
