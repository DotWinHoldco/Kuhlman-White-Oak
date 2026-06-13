/**
 * The three White Oak cremation packages.
 *
 * Pricing is set. Confirm names, inclusions, and Stripe price wiring with White Oak before launch.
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
    tagline: "A simple, private goodbye.",
    priceCents: 39700,
    stripePriceIdEnv: "STRIPE_PRICE_RESTING",
    medallion: "charcoal",
    summary:
      "A private cremation, with your companion returned in a hand-finished wooden urn and a certificate of care.",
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
    priceCents: 44700,
    stripePriceIdEnv: "STRIPE_PRICE_KEEPSAKE",
    medallion: "charcoal",
    featured: true,
    summary:
      "Everything in The Resting, with a photo urn or keepsake box that holds your pet's picture, and a lock of their fur kept safe.",
    includes: [
      "Everything in The Resting",
      "Photo urn or keepsake box with your pet's picture",
      "A lock of fur, kept safe",
      "Set of six memoriam cards",
    ],
  },
  {
    id: "heirloom",
    name: "The Heirloom",
    tagline: "Made to last a lifetime.",
    priceCents: 59700,
    stripePriceIdEnv: "STRIPE_PRICE_HEIRLOOM",
    medallion: "gold",
    summary:
      "Our finest tribute, built around a solid white-oak urn. Hand-finished and engraved in champagne gold, with a cast paw print and a framed obituary to keep.",
    includes: [
      "Everything in The Keepsake",
      "Solid, hand-finished white-oak urn",
      "Engraved with their name in champagne gold",
      "Cast paw print",
      "Framed obituary",
    ],
  },
];

export function getPackage(id: string): CremationPackage | undefined {
  return PACKAGES.find((p) => p.id === id);
}
