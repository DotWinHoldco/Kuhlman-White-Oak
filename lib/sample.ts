import type { JourneyStatus } from "@/types/database";

export type SamplePet = {
  name: string;
  species: string;
  slug: string;
  years: string;
  reference: string;
  dateOfCare: string;
  journey: JourneyStatus;
  description: string;
  photo: string | null;
};

/** Sample data so the portal renders before auth/DB are wired. */
export const SAMPLE_PET: SamplePet = {
  name: "Biscuit",
  species: "Golden Retriever",
  slug: "biscuit",
  years: "2011 — 2026",
  reference: "WO-4471",
  dateOfCare: "June 4, 2026",
  journey: "in_care",
  description:
    "Biscuit was a gentle soul who loved the garden, slow mornings, and the people lucky enough to be his. He greeted each day as if it were a gift, and made fifteen years feel both long and far too short.",
  photo: null,
};

export function getSamplePet(slug?: string): SamplePet {
  if (!slug || slug === "biscuit") return SAMPLE_PET;
  const name = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
  return {
    ...SAMPLE_PET,
    name,
    slug,
    species: "Beloved companion",
    description: `${name} was dearly loved, and is dearly missed.`,
  };
}
