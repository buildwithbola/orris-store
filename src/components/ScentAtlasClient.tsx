"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  Armchair,
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Check,
  Clock,
  CloudRain,
  Droplets,
  Flame,
  LampDesk,
  Layers,
  Leaf,
  Moon,
  RotateCcw,
  SlidersHorizontal,
  Star,
  Sun,
} from "lucide-react";
import {
  DISCOVERY_SET_PRICE,
  PAIRING_DISCOUNT_RATE,
  PERFUMES,
  type Product,
  getProductBySlug,
} from "@/data/fragrances";
import { useStore } from "@/context/StoreProvider";
import { RiseHeading } from "@/components/TextMotion";

const ORRIS_EASE = [0.22, 1, 0.36, 1] as const;

type PerfumeSlug =
  | "iris-no-1-pallida"
  | "cedre-fume"
  | "figue-verte"
  | "vetiver-pluie"
  | "ambre-resine";

type ScoreMap = Record<PerfumeSlug, number>;

interface MoodOption {
  value: string;
  label: string;
  note: string;
  image: string;
  alt: string;
  scores: Partial<ScoreMap>;
}

interface IconOption {
  value: string;
  label: string;
  note: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  scores?: Partial<ScoreMap>;
}

interface TrailOption {
  value: string;
  label: string;
  note: string;
  fillPct: number;
  scores: Partial<ScoreMap>;
}

const MOODS: MoodOption[] = [
  {
    value: "rain",
    label: "Quiet rain and stone",
    note: "Cool citrus, damp moss, clean vetiver root",
    image: "/images/atlas-quiet-rain.jpg",
    alt: "Raindrops along a cool grey stone Parisian windowsill looking into morning mist",
    scores: { "vetiver-pluie": 4, "iris-no-1-pallida": 1 },
  },
  {
    value: "orchard",
    label: "Sunlit green garden",
    note: "Crushed fig leaf, pale bark, iris butter",
    image: "/images/atlas-sunlit-orchard.jpg",
    alt: "Morning sunlight falling through green fig tree branches against pale limestone wall",
    scores: { "figue-verte": 4, "iris-no-1-pallida": 2 },
  },
  {
    value: "library",
    label: "Warm wood and books",
    note: "Dry cedar, cracked pepper, soft resin smoke",
    image: "/images/atlas-smoked-library.jpg",
    alt: "Quiet timber reading shelf with aged cloth books and warm afternoon window shadow",
    scores: { "cedre-fume": 4, "ambre-resine": 2 },
  },
  {
    value: "linen",
    label: "Clean linen and warmth",
    note: "Powdery iris, pale musk, gentle golden amber",
    image: "/images/atlas-clean-linen.jpg",
    alt: "Unbleached folded linen sheets draped in calm soft morning daylight over stone bench",
    scores: { "iris-no-1-pallida": 4, "ambre-resine": 2 },
  },
];

const SEASONS: IconOption[] = [
  {
    value: "day",
    label: "Morning and desk hours",
    note: "Crisp, quiet wear suited for close workspaces",
    icon: Sun,
    scores: { "figue-verte": 3, "iris-no-1-pallida": 2, "vetiver-pluie": 1 },
  },
  {
    value: "rainy",
    label: "Rainy commutes and shifts",
    note: "Cool citrus lift grounded in calm damp earth",
    icon: CloudRain,
    scores: { "vetiver-pluie": 3, "cedre-fume": 1 },
  },
  {
    value: "evening",
    label: "Evenings and wool coats",
    note: "Deeper resins and dry timber that linger late",
    icon: Moon,
    scores: { "ambre-resine": 4, "cedre-fume": 3 },
  },
  {
    value: "all",
    label: "One bottle all year",
    note: "Balanced iris, wood, and fresh green structure",
    icon: Clock,
    scores: { "iris-no-1-pallida": 3, "vetiver-pluie": 2, "cedre-fume": 1 },
  },
];

const TEXTURES: IconOption[] = [
  {
    value: "green",
    label: "Crisp green stem and citrus",
    note: "Snapped fig leaf, cold bergamot, bitter petitgrain",
    icon: Leaf,
    scores: { "figue-verte": 4, "vetiver-pluie": 1 },
  },
  {
    value: "powdery",
    label: "Powdery iris and dry suede",
    note: "Three-year aged orris butter, pale tea, soft musk",
    icon: Layers,
    scores: { "iris-no-1-pallida": 4, "ambre-resine": 1 },
  },
  {
    value: "woody",
    label: "Dry timber and black pepper",
    note: "Atlas cedar shavings, juniper, faint silver birch",
    icon: Flame,
    scores: { "cedre-fume": 4, "vetiver-pluie": 1 },
  },
  {
    value: "resin",
    label: "Golden resin and gentle warmth",
    note: "Siam benzoin tears, toasted tonka, soft amber",
    icon: Droplets,
    scores: { "ambre-resine": 4, "cedre-fume": 1 },
  },
];

const TRAILS: TrailOption[] = [
  {
    value: "close",
    label: "Close to skin",
    note: "Noticed only by someone standing close",
    fillPct: 45,
    scores: { "iris-no-1-pallida": 2, "figue-verte": 3 },
  },
  {
    value: "soft",
    label: "Soft across a table",
    note: "Gentle trail through dinner and quiet rooms",
    fillPct: 65,
    scores: { "vetiver-pluie": 2, "cedre-fume": 2, "iris-no-1-pallida": 1 },
  },
  {
    value: "open",
    label: "Open evening room",
    note: "Warm lasting trail on wool scarves and coats",
    fillPct: 85,
    scores: { "ambre-resine": 3, "cedre-fume": 2 },
  },
];

const ROOMS: IconOption[] = [
  {
    value: "living",
    label: "Open living room",
    note: "Slow-burning 240 g pine and moss stoneware candle",
    icon: Armchair,
  },
  {
    value: "bedroom",
    label: "Bedroom and reading chair",
    note: "Soft room spray or twenty-minute hinoki cones",
    icon: BedDouble,
  },
  {
    value: "desk",
    label: "Desk, bath, or hallway",
    note: "Flame-free 200 ml ceramic reed diffuser",
    icon: LampDesk,
  },
  {
    value: "none",
    label: "Perfume only today",
    note: "We will still suggest an optional matching vessel",
    icon: SlidersHorizontal,
  },
];

const STEP_META = [
  { title: "Atmosphere" },
  { title: "Wear time" },
  { title: "Texture" },
  { title: "Trail" },
  { title: "Home room" },
];

function computeScores(mood: string, season: string, texture: string, trail: string): ScoreMap {
  const base: ScoreMap = {
    "iris-no-1-pallida": 1,
    "cedre-fume": 1,
    "figue-verte": 1,
    "vetiver-pluie": 1,
    "ambre-resine": 1,
  };

  const apply = (map?: Partial<ScoreMap>) => {
    if (!map) return;
    (Object.keys(map) as PerfumeSlug[]).forEach((slug) => {
      base[slug] += map[slug] ?? 0;
    });
  };

  apply(MOODS.find((o) => o.value === mood)?.scores);
  apply(SEASONS.find((o) => o.value === season)?.scores);
  apply(TEXTURES.find((o) => o.value === texture)?.scores);
  apply(TRAILS.find((o) => o.value === trail)?.scores);

  return base;
}

function getFamilyBalances(scores: ScoreMap) {
  const irisGreen = scores["iris-no-1-pallida"] + scores["figue-verte"];
  const woodSmoke = scores["cedre-fume"];
  const rainRoot = scores["vetiver-pluie"];
  const warmResin = scores["ambre-resine"];
  const maxVal = Math.max(irisGreen / 2, woodSmoke, rainRoot, warmResin, 1);

  return [
    { label: "Iris and green", pct: Math.min(100, Math.round(((irisGreen / 2) / maxVal) * 100)) },
    { label: "Wood and smoke", pct: Math.min(100, Math.round((woodSmoke / maxVal) * 100)) },
    { label: "Rain and root", pct: Math.min(100, Math.round((rainRoot / maxVal) * 100)) },
    { label: "Warm resin", pct: Math.min(100, Math.round((warmResin / maxVal) * 100)) },
  ];
}

export function ScentAtlasClient() {
  const { addItem } = useStore();
  const [step, setStep] = useState(0);
  const [mood, setMood] = useState("");
  const [season, setSeason] = useState("");
  const [texture, setTexture] = useState("");
  const [trail, setTrail] = useState("");
  const [room, setRoom] = useState("");
  const [resultSizeId, setResultSizeId] = useState("50ml");

  const isDone = step === 5;
  const progressPct = isDone ? 100 : Math.round(((step + 1) / 5) * 100);

  const scores = useMemo(
    () => computeScores(mood, season, texture, trail),
    [mood, season, texture, trail]
  );

  const ranked = useMemo(() => {
    const slugs = Object.keys(scores) as PerfumeSlug[];
    return slugs
      .sort((a, b) => scores[b] - scores[a])
      .map((slug) => getProductBySlug(slug)!)
      .filter(Boolean);
  }, [scores]);

  const primary: Product = ranked[0] ?? PERFUMES[0];
  const trio: Product[] = ranked.slice(0, 3);
  const trioSlugs = trio.map((p) => p.slug);

  const homeMatch: Product = useMemo(() => {
    if (room === "living") return getProductBySlug("forest-stoneware-candle")!;
    if (room === "bedroom") {
      return primary.family === "Wood and smoke" || primary.family === "Warm resin"
        ? getProductBySlug("aged-brass-incense-burner")!
        : getProductBySlug("linen-cedar-room-spray")!;
    }
    if (room === "desk") return getProductBySlug("ceramic-reed-diffuser")!;
    return getProductBySlug(primary.pairWithSlug ?? "forest-stoneware-candle")!;
  }, [room, primary]);

  const familyBalances = useMemo(() => getFamilyBalances(scores), [scores]);

  const activeResultSize =
    primary.sizes.find((s) => s.id === resultSizeId) ?? primary.sizes[0];

  const answers = [
    MOODS.find((o) => o.value === mood)?.label ?? "",
    SEASONS.find((o) => o.value === season)?.label ?? "",
    TEXTURES.find((o) => o.value === texture)?.label ?? "",
    TRAILS.find((o) => o.value === trail)?.label ?? "",
    ROOMS.find((o) => o.value === room)?.label ?? "",
  ];

  const duoRawTotal = activeResultSize.price + homeMatch.price;
  const duoSavings = Math.round(duoRawTotal * PAIRING_DISCOUNT_RATE);
  const duoTotal = duoRawTotal - duoSavings;

  const explanation = useMemo(() => {
    const parts: string[] = [];
    if (answers[0]) parts.push(answers[0].toLowerCase());
    if (answers[2]) parts.push(answers[2].toLowerCase());
    if (trail === "close") parts.push("a close-to-skin trail");
    else if (trail === "soft") parts.push("a soft table-distance trail");
    else if (trail === "open") parts.push("an open evening trail");
    if (parts.length === 0) return primary.summary;
    return `Matched from your preference for ${parts.join(", ")}.`;
  }, [answers, trail, primary.summary]);

  function restart() {
    setStep(0);
    setMood("");
    setSeason("");
    setTexture("");
    setTrail("");
    setRoom("");
    setResultSizeId("50ml");
  }

  function handleAddDuo() {
    addItem({ slug: primary.slug, sizeId: activeResultSize.id, openDrawer: false });
    addItem({ slug: homeMatch.slug, sizeId: homeMatch.sizes[0].id, openDrawer: true });
  }

  const trioRoles = ["Primary match", "Second choice", "Contrast pick"];

  return (
    <div className="bg-[#FAF8F4] text-[#12100E]">
      {/* Header Band */}
      <section className="bg-[#12100E] py-12 text-[#FAF8F4] md:py-16">
        <div className="orris-shell">
          <RiseHeading
            as="h1"
            immediate
            text="Find your signature"
            muted="in five quiet picks."
            mutedClassName="block italic text-[#D4AF72] sm:inline"
            className="font-display text-[clamp(2.35rem,4.6vw,4.1rem)] font-normal leading-[1.02] tracking-[-0.02em] text-[#FAF8F4]"
          />
          <p className="mt-4 max-w-[54ch] text-[15.5px] leading-[1.6] text-[#FAF8F4]/76">
            A short Parisian consultation matching your atmosphere, wear time, texture, trail, and room scent to a personalized bottle and 3-vial discovery trio.
          </p>

          <div className="mt-8 max-w-[520px]">
            <div className="flex items-center justify-between text-[12.5px] text-[#FAF8F4]/76">
              <span>{isDone ? "Consultation complete" : `Question ${step + 1} of 5`}</span>
              <span className="tabular-nums">{progressPct}%</span>
            </div>
            <div className="mt-2.5 grid grid-cols-5 gap-1.5" aria-hidden="true">
              {STEP_META.map((meta, idx) => {
                const filled = isDone || idx <= step;
                return (
                  <span
                    key={meta.title}
                    className={`h-[3px] rounded-full transition-colors duration-300 ${
                      filled ? "bg-[#D4AF72]" : "bg-white/18"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 md:py-16">
        <div className="orris-shell">
          {!isDone ? (
            <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Compact Mobile Progress Pills (<lg) */}
              <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 lg:hidden">
                {STEP_META.map((meta, idx) => {
                  const answered = Boolean(answers[idx]);
                  const current = idx === step;
                  return (
                    <button
                      key={meta.title}
                      type="button"
                      disabled={!answered && idx > step}
                      onClick={() => setStep(idx)}
                      className={`shrink-0 whitespace-nowrap rounded-[4px] border px-3 py-1.5 text-[12px] transition-colors orris-focus ${
                        current
                          ? "border-[#12100E] bg-[#12100E] font-medium text-[#FAF8F4]"
                          : answered
                            ? "border-[#7A522B]/50 bg-[#EFEAE0] text-[#12100E]"
                            : "border-[#DDD6CA] bg-[#FFFFFF] text-[#635C54] opacity-70"
                      }`}
                    >
                      {meta.title}
                    </button>
                  );
                })}
              </div>

              {/* Left 8 Cols: Active Question Stage */}
              <div className="min-w-0 lg:col-span-8">
                {step > 0 && (
                  <button
                    type="button"
                    onClick={() => setStep((s) => s - 1)}
                    className="mb-5 inline-flex h-10 items-center gap-1.5 rounded-[4px] border border-[#DDD6CA] bg-[#FFFFFF] px-4 text-[13.5px] font-medium text-[#12100E] transition-colors hover:border-[#12100E] orris-focus"
                  >
                    <ArrowLeft className="h-4 w-4" strokeWidth={1.35} />
                    <span>Back</span>
                  </button>
                )}

                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18, ease: ORRIS_EASE }}
                  >
                    {step === 0 && (
                      <div>
                        <h2 className="font-display text-[30px] font-normal leading-[1.1] text-[#12100E] sm:text-[38px]">
                          Which place feels most like you?
                        </h2>
                        <div className="mt-7 grid gap-4 sm:grid-cols-2 sm:gap-5">
                          {MOODS.map((opt) => {
                            const active = mood === opt.value;
                            return (
                              <button
                                key={opt.value}
                                type="button"
                                onClick={() => {
                                  setMood(opt.value);
                                  setStep(1);
                                }}
                                className={`group overflow-hidden rounded-[10px] border text-left transition-colors orris-focus ${
                                  active
                                    ? "border-[#7A522B] bg-[#EFEAE0]"
                                    : "border-[#DDD6CA] bg-[#FFFFFF] hover:border-[#12100E]"
                                }`}
                              >
                                <div className="aspect-[16/9] w-full overflow-hidden bg-[#EFEAE0]">
                                  <img
                                    src={opt.image}
                                    alt={opt.alt}
                                    loading="eager"
                                    decoding="async"
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                                  />
                                </div>
                                <div className="p-4 sm:p-5">
                                  <p className="font-display text-[23px] font-normal leading-[1.15] text-[#12100E] sm:text-[25px]">
                                    {opt.label}
                                  </p>
                                  <p className="mt-1 text-[13.5px] leading-[1.45] text-[#635C54]">
                                    {opt.note}
                                  </p>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {step === 1 && (
                      <div>
                        <h2 className="font-display text-[30px] font-normal leading-[1.1] text-[#12100E] sm:text-[38px]">
                          When will you wear it most?
                        </h2>
                        <div className="mt-7 grid gap-4 sm:grid-cols-2">
                          {SEASONS.map(({ value, label, note, icon: Icon }) => {
                            const active = season === value;
                            return (
                              <button
                                key={value}
                                type="button"
                                onClick={() => {
                                  setSeason(value);
                                  setStep(2);
                                }}
                                className={`flex min-h-[154px] flex-col justify-between rounded-[8px] border p-6 text-left transition-colors orris-focus ${
                                  active
                                    ? "border-[#7A522B] bg-[#EFEAE0]"
                                    : "border-[#DDD6CA] bg-[#FFFFFF] hover:border-[#12100E] hover:bg-[#EFEAE0]/60"
                                }`}
                              >
                                <Icon className="h-5 w-5 text-[#7A522B]" strokeWidth={1.35} />
                                <div className="mt-5">
                                  <p className="font-display text-[24px] font-normal leading-[1.15] text-[#12100E]">
                                    {label}
                                  </p>
                                  <p className="mt-1 text-[13.5px] leading-[1.45] text-[#635C54]">
                                    {note}
                                  </p>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {step === 2 && (
                      <div>
                        <h2 className="font-display text-[30px] font-normal leading-[1.1] text-[#12100E] sm:text-[38px]">
                          Which texture draws you in?
                        </h2>
                        <div className="mt-7 grid gap-4 sm:grid-cols-2">
                          {TEXTURES.map(({ value, label, note, icon: Icon }) => {
                            const active = texture === value;
                            return (
                              <button
                                key={value}
                                type="button"
                                onClick={() => {
                                  setTexture(value);
                                  setStep(3);
                                }}
                                className={`flex min-h-[154px] flex-col justify-between rounded-[8px] border p-6 text-left transition-colors orris-focus ${
                                  active
                                    ? "border-[#7A522B] bg-[#EFEAE0]"
                                    : "border-[#DDD6CA] bg-[#FFFFFF] hover:border-[#12100E] hover:bg-[#EFEAE0]/60"
                                }`}
                              >
                                <Icon className="h-5 w-5 text-[#7A522B]" strokeWidth={1.35} />
                                <div className="mt-5">
                                  <p className="font-display text-[24px] font-normal leading-[1.15] text-[#12100E]">
                                    {label}
                                  </p>
                                  <p className="mt-1 text-[13.5px] leading-[1.45] text-[#635C54]">
                                    {note}
                                  </p>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {step === 3 && (
                      <div>
                        <h2 className="font-display text-[30px] font-normal leading-[1.1] text-[#12100E] sm:text-[38px]">
                          How far should the trail carry?
                        </h2>
                        <div className="mt-7 grid gap-4 md:grid-cols-3">
                          {TRAILS.map((opt) => {
                            const active = trail === opt.value;
                            return (
                              <button
                                key={opt.value}
                                type="button"
                                onClick={() => {
                                  setTrail(opt.value);
                                  setStep(4);
                                }}
                                className={`flex min-h-[180px] flex-col justify-between rounded-[8px] border p-6 text-left transition-colors orris-focus ${
                                  active
                                    ? "border-[#7A522B] bg-[#EFEAE0]"
                                    : "border-[#DDD6CA] bg-[#FFFFFF] hover:border-[#12100E] hover:bg-[#EFEAE0]/60"
                                }`}
                              >
                                <div>
                                  <p className="font-display text-[25px] font-normal leading-[1.15] text-[#12100E]">
                                    {opt.label}
                                  </p>
                                  <p className="mt-2 text-[13.5px] leading-[1.45] text-[#635C54]">
                                    {opt.note}
                                  </p>
                                </div>
                                <div className="mt-6">
                                  <div className="flex justify-between text-[12px] text-[#635C54]">
                                    <span>Presence</span>
                                    <span className="tabular-nums">{opt.fillPct}%</span>
                                  </div>
                                  <div className="mt-1.5 h-[3px] w-full rounded-full bg-[#DDD6CA]">
                                    <span
                                      className="block h-full rounded-full bg-[#7A522B]"
                                      style={{ width: `${opt.fillPct}%` }}
                                    />
                                  </div>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {step === 4 && (
                      <div>
                        <h2 className="font-display text-[30px] font-normal leading-[1.1] text-[#12100E] sm:text-[38px]">
                          Which room would you scent at home?
                        </h2>
                        <div className="mt-7 grid gap-4 sm:grid-cols-2">
                          {ROOMS.map(({ value, label, note, icon: Icon }) => {
                            const active = room === value;
                            return (
                              <button
                                key={value}
                                type="button"
                                onClick={() => {
                                  setRoom(value);
                                  setStep(5);
                                }}
                                className={`flex min-h-[154px] flex-col justify-between rounded-[8px] border p-6 text-left transition-colors orris-focus ${
                                  active
                                    ? "border-[#7A522B] bg-[#EFEAE0]"
                                    : "border-[#DDD6CA] bg-[#FFFFFF] hover:border-[#12100E] hover:bg-[#EFEAE0]/60"
                                }`}
                              >
                                <Icon className="h-5 w-5 text-[#7A522B]" strokeWidth={1.35} />
                                <div className="mt-5">
                                  <p className="font-display text-[24px] font-normal leading-[1.15] text-[#12100E]">
                                    {label}
                                  </p>
                                  <p className="mt-1 text-[13.5px] leading-[1.45] text-[#635C54]">
                                    {note}
                                  </p>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right 4 Cols: Sticky Live Consultation Dossier */}
              <aside className="hidden rounded-[10px] border border-[#DDD6CA] bg-[#FFFFFF] p-6 lg:col-span-4 lg:sticky lg:top-[92px] lg:block">
                <div className="flex items-center justify-between border-b border-[#DDD6CA] pb-3.5">
                  <h2 className="font-display text-[22px] font-normal text-[#12100E]">
                    Your consultation
                  </h2>
                  {step > 0 && (
                    <button
                      type="button"
                      onClick={restart}
                      className="text-[12.5px] text-[#635C54] underline underline-offset-4 hover:text-[#12100E] orris-focus"
                    >
                      Reset
                    </button>
                  )}
                </div>

                <ol className="mt-4 divide-y divide-[#DDD6CA] text-[13px]">
                  {STEP_META.map((meta, idx) => {
                    const value = answers[idx];
                    const canJump = Boolean(value) || idx <= step;
                    return (
                      <li key={meta.title} className="py-2.5">
                        <button
                          type="button"
                          disabled={!canJump}
                          onClick={() => setStep(idx)}
                          className="flex w-full items-start justify-between gap-3 text-left disabled:opacity-60 orris-focus"
                        >
                          <div className="min-w-0">
                            <p className="text-[12px] text-[#635C54]">
                              {idx + 1}. {meta.title}
                            </p>
                            <p
                              className={`mt-0.5 truncate ${
                                value
                                  ? "font-medium text-[#12100E]"
                                  : idx === step
                                    ? "italic text-[#7A522B]"
                                    : "text-[#635C54]/70"
                              }`}
                            >
                              {value || (idx === step ? "Selecting now" : "Waiting")}
                            </p>
                          </div>
                          {value && (
                            <Check
                              className="mt-1 h-3.5 w-3.5 shrink-0 text-[#7A522B]"
                              strokeWidth={1.6}
                            />
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ol>

                {/* Live Scent Family Balance */}
                <div className="mt-5 border-t border-[#DDD6CA] pt-4">
                  <p className="text-[12.5px] font-medium text-[#12100E]">
                    Scent family balance
                  </p>
                  <div className="mt-3 space-y-2.5">
                    {familyBalances.map((fam) => (
                      <div key={fam.label}>
                        <div className="flex justify-between text-[12px] text-[#635C54]">
                          <span>{fam.label}</span>
                          <span className="tabular-nums">{fam.pct}%</span>
                        </div>
                        <div className="mt-1 h-[3px] w-full rounded-full bg-[#EFEAE0]">
                          <div
                            className="h-full rounded-full bg-[#7A522B] transition-all duration-300"
                            style={{ width: `${fam.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          ) : (
            <div>
              {/* Results Header */}
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#DDD6CA] pb-6">
                <div>
                  <p className="text-[13px] font-medium text-[#7A522B]">Your matched bottle</p>
                  <h2 className="mt-1 font-display text-[38px] font-normal leading-[1.06] text-[#12100E] sm:text-[46px]">
                    {primary.name}
                  </h2>
                  <p className="mt-2 max-w-[56ch] text-[15px] leading-[1.55] text-[#635C54]">
                    {explanation}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={restart}
                  className="inline-flex h-10 items-center gap-2 rounded-[4px] border border-[#DDD6CA] bg-[#FFFFFF] px-4 text-[13.5px] font-medium text-[#12100E] transition-colors hover:border-[#12100E] orris-focus"
                >
                  <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.35} />
                  <span>Start again</span>
                </button>
              </div>

              {/* Primary Match Split */}
              <div className="mt-10 grid items-start gap-10 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <div className="aspect-[4/5] w-full overflow-hidden rounded-[10px] bg-[#EFEAE0]">
                    <img
                      src={primary.image}
                      alt={primary.imageAlt}
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                <div className="min-w-0 lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2 text-[13.5px]">
                    <Star className="h-4 w-4 fill-[#D4AF72] text-[#D4AF72]" strokeWidth={1.35} />
                    <span className="font-medium tabular-nums">{primary.rating.toFixed(1)}</span>
                    <span className="text-[#635C54]">{primary.noteLine}</span>
                  </div>

                  <p className="mt-3 max-w-[56ch] text-[16px] leading-[1.65] text-[#635C54]">
                    {primary.summary}
                  </p>

                  {/* Wear Profile Bars */}
                  <div className="mt-6 grid gap-4 rounded-[8px] border border-[#DDD6CA] bg-[#FFFFFF] p-5 sm:grid-cols-2">
                    <div>
                      <div className="flex justify-between text-[12.5px]">
                        <span className="text-[#635C54]">Longevity</span>
                        <span className="font-medium text-[#12100E]">
                          {primary.longevityLabel}
                        </span>
                      </div>
                      <div className="mt-2 h-[3px] w-full rounded-full bg-[#EFEAE0]">
                        <div
                          className="h-full rounded-full bg-[#7A522B]"
                          style={{ width: `${primary.longevityPct ?? 80}%` }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-[12.5px]">
                        <span className="text-[#635C54]">Trail strength</span>
                        <span className="font-medium text-[#12100E]">
                          {primary.trailLabel}
                        </span>
                      </div>
                      <div className="mt-2 h-[3px] w-full rounded-full bg-[#EFEAE0]">
                        <div
                          className="h-full rounded-full bg-[#7A522B]"
                          style={{ width: `${primary.trailPct ?? 55}%` }}
                        />
                      </div>
                    </div>

                    <p className="text-[12.5px] leading-[1.45] text-[#635C54] sm:col-span-2">
                      {primary.harvestNote} Best for: {primary.seasonFit}.
                    </p>
                  </div>

                  {/* Size Toggle + Buy Actions */}
                  <div className="mt-6">
                    <div className="grid max-w-[360px] grid-cols-2 gap-1 rounded-[4px] border border-[#DDD6CA] bg-[#EFEAE0] p-1">
                      {primary.sizes.map((size) => {
                        const selected = size.id === activeResultSize.id;
                        return (
                          <button
                            key={size.id}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => setResultSizeId(size.id)}
                            className={`h-9 rounded-[3px] text-[13px] font-medium tabular-nums transition-colors orris-focus ${
                              selected
                                ? "bg-[#12100E] text-[#FAF8F4]"
                                : "text-[#635C54] hover:text-[#12100E]"
                            }`}
                          >
                            {size.label} (${size.price})
                          </button>
                        );
                      })}
                    </div>
                    <p className="mt-2 text-[12.5px] text-[#7A522B]">
                      {activeResultSize.detail}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          addItem({
                            slug: primary.slug,
                            sizeId: activeResultSize.id,
                            openDrawer: true,
                          })
                        }
                        className="inline-flex h-12 items-center rounded-[4px] bg-[#12100E] px-7 text-[14px] font-medium tracking-[0.03em] text-[#FAF8F4] transition-colors hover:bg-[#7A522B] orris-focus"
                      >
                        Add {activeResultSize.label} (${activeResultSize.price})
                      </button>
                      <Link
                        href={`/product/${primary.slug}`}
                        className="inline-flex h-12 items-center rounded-[4px] border border-[#12100E]/25 px-6 text-[14px] font-medium text-[#12100E] transition-colors hover:border-[#12100E] orris-focus"
                      >
                        View full bottle
                      </Link>
                    </div>
                  </div>

                  {/* 3-Stage Dry-Down Timeline */}
                  <div className="mt-8 divide-y divide-[#DDD6CA] border-y border-[#DDD6CA]">
                    {(primary.evolution ?? []).map((st) => (
                      <div key={st.window} className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-4">
                        <span className="text-[13px] font-medium text-[#7A522B] sm:col-span-3">
                          {st.window}
                        </span>
                        <div className="sm:col-span-9">
                          <p className="text-[14.5px] font-medium text-[#12100E]">
                            {st.title}: <span className="font-normal text-[#635C54]">{st.notes}</span>
                          </p>
                          <p className="mt-1 text-[13.5px] text-[#635C54]">{st.feel}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Matched 3-Vial Discovery Trio (Text-only to keep zero duplicate imgs) */}
              <div className="mt-12 rounded-[10px] border border-[#DDD6CA] bg-[#EFEAE0] p-6 sm:p-8">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <h3 className="font-display text-[30px] font-normal leading-[1.1] text-[#12100E]">
                      Your matched 3-vial discovery trio
                    </h3>
                    <p className="mt-1.5 max-w-[52ch] text-[14.5px] leading-[1.55] text-[#635C54]">
                      Test all three extraits across a full week. Your full ${DISCOVERY_SET_PRICE} credits straight back toward any 50 ml bottle.
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  {trio.map((item, idx) => (
                    <div
                      key={item.slug}
                      className="flex flex-col rounded-[8px] border border-[#DDD6CA] bg-[#FFFFFF] p-5"
                    >
                      <span className="text-[12px] font-medium text-[#7A522B]">
                        {trioRoles[idx]}
                      </span>
                      <p className="mt-1.5 font-display text-[23px] font-normal leading-[1.15] text-[#12100E]">
                        {item.name}
                      </p>
                      <p className="mt-1 text-[12.5px] text-[#635C54]">{item.family}</p>
                      <p className="mt-2.5 text-[13.5px] leading-[1.5] text-[#12100E]">
                        {item.noteLine}
                      </p>
                      <p className="mt-auto pt-3 text-[12px] text-[#635C54]">
                        {item.longevityLabel} wear
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      addItem({
                        slug: "three-vial-discovery-set",
                        sizeId: "set-3",
                        vials: trioSlugs,
                        openDrawer: true,
                      })
                    }
                    className="group inline-flex h-12 items-center gap-2 rounded-[4px] bg-[#D4AF72] px-7 text-[14px] font-medium tracking-[0.03em] text-[#12100E] transition-colors hover:bg-[#E3C48E] orris-focus"
                  >
                    <span>Try this 3-vial tray (${DISCOVERY_SET_PRICE})</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      strokeWidth={1.35}
                    />
                  </button>

                  <Link
                    href={`/discovery?vials=${trioSlugs.join(",")}`}
                    className="inline-flex h-12 items-center rounded-[4px] border border-[#12100E]/25 bg-[#FAF8F4] px-6 text-[14px] font-medium text-[#12100E] transition-colors hover:border-[#12100E] orris-focus"
                  >
                    Customize vials in Discovery
                  </Link>
                </div>
              </div>

              {/* Matched Home Companion Card */}
              <div className="mt-8 overflow-hidden rounded-[10px] border border-[#DDD6CA] bg-[#FFFFFF] lg:grid lg:grid-cols-12">
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#EFEAE0] lg:col-span-5 lg:aspect-auto lg:h-full">
                  <img
                    src={homeMatch.image}
                    alt={homeMatch.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7">
                  <p className="text-[12.5px] font-medium text-[#7A522B]">
                    Pair with a perfume for 12% off
                  </p>
                  <h3 className="mt-1.5 font-display text-[30px] font-normal leading-[1.12] text-[#12100E]">
                    {homeMatch.name}
                  </h3>
                  <p className="mt-2 max-w-[52ch] text-[14.5px] leading-[1.55] text-[#635C54]">
                    {homeMatch.summary}
                  </p>
                  <p className="mt-3 text-[13px] text-[#12100E]">
                    {homeMatch.roomCoverage}, {homeMatch.burnLife}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={handleAddDuo}
                      className="inline-flex h-11 items-center rounded-[4px] bg-[#12100E] px-6 text-[13.5px] font-medium tracking-[0.03em] text-[#FAF8F4] transition-colors hover:bg-[#7A522B] orris-focus"
                    >
                      Add bottle + home duo (${duoTotal}, save ${duoSavings})
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        addItem({
                          slug: homeMatch.slug,
                          sizeId: homeMatch.sizes[0].id,
                          openDrawer: true,
                        })
                      }
                      className="inline-flex h-11 items-center rounded-[4px] border border-[#12100E]/22 px-5 text-[13.5px] font-medium text-[#12100E] transition-colors hover:border-[#12100E] orris-focus"
                    >
                      Add home scent (${homeMatch.price})
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
