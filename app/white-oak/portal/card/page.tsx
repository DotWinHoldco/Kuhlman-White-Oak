import type { Metadata } from "next";
import { SAMPLE_PET } from "@/lib/sample";
import { MemoriamCard } from "@/components/portal/MemoriamCard";
import { PrintButton } from "@/components/portal/PrintButton";

export const metadata: Metadata = { title: "Memoriam card" };

export default function CardPage() {
  const pet = SAMPLE_PET;
  return (
    <div className="wo-container py-12">
      <div className="mx-auto max-w-[640px]">
        <div className="no-print text-center">
          <p className="wo-eyebrow">Memoriam card</p>
          <h1 className="wo-h2 mt-3">A card to keep, or to share.</h1>
          <p className="wo-lede mx-auto mt-3 max-w-[480px]">
            {pet.name}&rsquo;s card, set in their name. Download it to print at home or send to
            family.
          </p>
        </div>

        <div className="mt-10 flex justify-center">
          <MemoriamCard pet={pet} />
        </div>

        <div className="no-print mt-8 flex justify-center">
          <PrintButton />
        </div>
      </div>
    </div>
  );
}
