/**
 * The three White Oak cremation packages.
 *
 * ⚠️  PLACEHOLDER pricing, names, and inclusions — confirm with White Oak before launch.
 * Each package maps to a Stripe Price via an env var (see stripePriceIdEnv); set those
 * in .env.local once the products exist in the Stripe dashboard.
 */
export type MedallionFinish = "charcoal" | "gold";

export type CremationPackage = {
  id: string;
  name: string;
  tagline: string;
  priceCents: number;
  stripePriceIdEnv: string;
  medallion: MedallionFinish;
  featured?: boolean;
  summary: string;
  includes: string[];
};

export const PACKAGES: CremationPackage[] = [
  {
    id: "resting",
    name: "The Resting",
    tagline: "A private goodbye, simply held.",
    priceCents: 19500,
    stripePriceIdEnv: "STRIPE_PRICE_RESTING",
    medallion: "charcoal",
    summary:
      "A private cremation, with your companion returned in a hand-finished wooden urn and a certificate of our care.",
    includes: [
      "Private cremation",
      "Hand-finished wooden urn",
      "Certificate of cremation",
      "Clay paw impression",
      "Online memorial page",
    ],
  },
  {
    id: "keepsake",
    name: "The Keepsake",
    tagline: "Something to hold onto.",
    priceCents: 34500,
    stripePriceIdEnv: "STRIPE_PRICE_KEEPSAKE",
    medallion: "charcoal",
    featured: true,
    summary:
      "Everything in The Resting, with an engraved charcoal medallion, a set of memoriam cards, and a lock of fur kept safe.",
    includes: [
      "Everything in The Resting",
      "Engraved charcoal urn medallion",
      "Set of six memoriam cards",
      "A lock of fur, kept safe",
      "Printed obituary keepsake",
    ],
  },
  {
    id: "heirloom",
    name: "The Heirloom",
    tagline: "A tribute meant to last.",
    priceCents: 59500,
    stripePriceIdEnv: "STRIPE_PRICE_HEIRLOOM",
    medallion: "gold",
    summary:
      "Our most complete tribute: a solid white-oak urn, a brushed champagne-gold medallion, and a framed obituary to keep.",
    includes: [
      "Everything in The Keepsake",
      "Solid white-oak urn",
      "Champagne-gold engraved medallion",
      "Framed obituary",
      "A hand-written condolence note",
    ],
  },
];

export function getPackage(id: string): CremationPackage | undefined {
  return PACKAGES.find((p) => p.id === id);
}
