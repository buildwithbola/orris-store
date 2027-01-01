import {
  DISCOVERY_CREDIT_AMOUNT,
  FREE_SHIPPING_THRESHOLD,
  PAIRING_DISCOUNT_RATE,
  getProductBySlug,
} from "@/data/fragrances";

export interface BagLine {
  key: string;
  slug: string;
  sizeId: string;
  quantity: number;
  vials?: string[];
}

export interface ComputedBag {
  subtotal: number;
  discoveryCreditApplied: number;
  pairingSavings: number;
  discountTotal: number;
  total: number;
  shippingRemaining: number;
  freeShipping: boolean;
  fullBottleCount: number;
  hasDiscoverySet: boolean;
  sampleVialLabels: string[];
}

export function computeBagTotals(
  items: BagLine[],
  applyPastCredit: boolean
): ComputedBag {
  let subtotal = 0;
  let fullBottleCount = 0;
  let hasDiscoverySet = false;
  let perfumeValueForPairing = 0;
  let homeValueForPairing = 0;
  const sampleVialLabels: string[] = [];

  for (const line of items) {
    const product = getProductBySlug(line.slug);
    if (!product) continue;
    const size = product.sizes.find((s) => s.id === line.sizeId) ?? product.sizes[0];
    const lineTotal = size.price * line.quantity;
    subtotal += lineTotal;

    if (product.category === "Discovery") {
      hasDiscoverySet = true;
    }

    if (product.category === "Perfume") {
      perfumeValueForPairing += lineTotal;
      if (size.includesSample) {
        fullBottleCount += line.quantity;
        for (let i = 0; i < line.quantity; i++) {
          sampleVialLabels.push(`${product.shortName} (2 ml try-first vial)`);
        }
      }
    }

    if (product.category === "Home") {
      homeValueForPairing += lineTotal;
    }
  }

  // Automatic $38 discovery credit applies when a full 50 ml bottle is paired with
  // either a Discovery Set in the bag or an existing discovery credit toggle.
  const discoveryCreditApplied =
    fullBottleCount > 0 && (hasDiscoverySet || applyPastCredit)
      ? Math.min(DISCOVERY_CREDIT_AMOUNT, subtotal)
      : 0;

  // Automatic 12% savings on matched Perfume + Home pairs (capped cleanly to 1 pair per unit value).
  const pairingBase = Math.min(perfumeValueForPairing, homeValueForPairing);
  const pairingSavings =
    pairingBase > 0 ? Math.round(pairingBase * PAIRING_DISCOUNT_RATE) : 0;

  const discountTotal = discoveryCreditApplied + pairingSavings;
  const total = Math.max(0, subtotal - discountTotal);
  const shippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - total);

  return {
    subtotal,
    discoveryCreditApplied,
    pairingSavings,
    discountTotal,
    total,
    shippingRemaining,
    freeShipping: total >= FREE_SHIPPING_THRESHOLD || items.length === 0,
    fullBottleCount,
    hasDiscoverySet,
    sampleVialLabels,
  };
}
