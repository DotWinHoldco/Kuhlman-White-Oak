import { Button } from "@/components/ui/Button";
import { Leaf } from "@/components/brand/Leaf";
import { cn, formatUsd } from "@/lib/utils";
import type { CremationPackage } from "@/lib/packages";

function MedallionDot({ gold }: { gold: boolean }) {
  return (
    <span
      aria-hidden
      className="h-9 w-9 rounded-full"
      style={{
        background: gold
          ? "radial-gradient(circle at 38% 32%, #F4E2BD, #B0894F 70%, #936C36)"
          : "radial-gradient(circle at 38% 32%, #84847F, #484848 70%, #2A2A27)",
        boxShadow: "inset 0 1px 3px rgba(255,255,255,0.35), 0 4px 10px rgba(0,0,0,0.25)",
      }}
    />
  );
}

export function PackageCard({
  pkg,
  href = "/arrange",
  cta,
}: {
  pkg: CremationPackage;
  href?: string;
  cta?: string;
}) {
  const gold = pkg.medallion === "gold";
  return (
    <div
      className={cn(
        "relative flex h-full flex-col rounded-[18px] border bg-wo-paper-alt p-7 transition duration-200",
        pkg.featured
          ? "border-wo-gold shadow-[0_34px_64px_-42px_rgba(0,0,0,0.55)] md:-translate-y-2"
          : "border-wo-border hover:-translate-y-1 hover:border-wo-gold",
      )}
    >
      {pkg.featured && (
        <span className="absolute -top-3 left-7 rounded-full bg-wo-ink px-3 py-1 font-label text-[10px] uppercase tracking-[0.2em] text-wo-paper">
          Most chosen
        </span>
      )}

      <div className="mb-6 flex items-center justify-between">
        <span className="wo-eyebrow">{gold ? "Champagne gold" : "Charcoal"} medallion</span>
        <MedallionDot gold={gold} />
      </div>

      <h3 className="wo-h3">{pkg.name}</h3>
      <p className="mt-1 font-display text-[19px] italic text-wo-text-2">{pkg.tagline}</p>

      <div className="mt-5 font-display text-[42px] leading-none text-wo-ink">
        {formatUsd(pkg.priceCents)}
      </div>

      <p className="mt-4 text-[14px] leading-relaxed text-wo-text-2">{pkg.summary}</p>

      <ul className="mt-6 flex flex-1 flex-col gap-3">
        {pkg.includes.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-[14px] text-wo-ink">
            <Leaf tone="gold" size={15} className="mt-[3px] shrink-0" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <Button
        href={`${href}?package=${pkg.id}`}
        variant={pkg.featured ? "primary" : "secondary"}
        className="mt-8 w-full"
      >
        {cta ?? `Choose ${pkg.name}`}
      </Button>
    </div>
  );
}
