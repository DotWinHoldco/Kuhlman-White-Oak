import { Logo } from "@/components/brand/Logo";
import { Leaf } from "@/components/brand/Leaf";
import type { SamplePet } from "@/lib/sample";

export function MemoriamCard({ pet }: { pet: SamplePet }) {
  return (
    <div className="memoriam-card w-full max-w-[440px] rounded-[16px] border border-wo-border bg-wo-card p-2 shadow-[0_30px_60px_-40px_rgba(0,0,0,0.5)]">
      <div className="rounded-[12px] border border-[#EBE1CC] px-8 py-10 text-center">
        <Logo lockup="mark" tone="charcoal" width={54} className="mx-auto" />
        <p className="mt-3 font-label text-[12px] uppercase tracking-[0.22em] text-wo-gold">
          In loving memory
        </p>
        <p className="wo-script mt-3 text-[44px] text-wo-ink">{pet.name}</p>
        <p className="mt-1 text-[13px] text-wo-text-mute">
          A beloved {pet.species} · {pet.years}
        </p>
        <div className="my-6 flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-wo-border" />
          <Leaf tone="gold" size={24} />
          <span className="h-px w-8 bg-wo-border" />
        </div>
        <p className="font-display text-[20px] leading-relaxed text-wo-text-2">
          Grief is the price we pay for love. May the memory of {pet.name} bring you gentle comfort
          in the days ahead.
        </p>
        <p className="wo-script mt-6 text-[22px] text-wo-gold">With gratitude for a life well loved</p>
        <p className="mt-5 font-label text-[10px] uppercase tracking-[0.2em] text-wo-text-mute">
          White Oak Pet Memorials · {pet.reference}
        </p>
      </div>
    </div>
  );
}
