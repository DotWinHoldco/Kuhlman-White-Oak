import { cn } from "@/lib/utils";

type Lockup = "full" | "horizontal" | "mark";
type Tone = "charcoal" | "cream";

/**
 * Brand lockups from /public/Logos. Pre-toned SVGs (charcoal / cream).
 * The "full" charcoal uses the recolorable file, which defaults to #484848.
 */
const SRC: Record<Lockup, Record<Tone, string>> = {
  full: { charcoal: "/Logos/full-recolorable.svg", cream: "/Logos/full-cream.svg" },
  horizontal: { charcoal: "/Logos/horizontal-charcoal.svg", cream: "/Logos/horizontal-cream.svg" },
  mark: { charcoal: "/Logos/oak-mark-charcoal.svg", cream: "/Logos/oak-mark-cream.svg" },
};

const DEFAULT_WIDTH: Record<Lockup, number> = { full: 200, horizontal: 230, mark: 44 };

export function Logo({
  lockup = "horizontal",
  tone = "charcoal",
  width,
  className,
  alt = "White Oak Pet Memorials",
}: {
  lockup?: Lockup;
  tone?: Tone;
  width?: number;
  className?: string;
  alt?: string;
}) {
  const w = width ?? DEFAULT_WIDTH[lockup];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={SRC[lockup][tone]}
      alt={alt}
      width={w}
      style={{ width: w, height: "auto" }}
      className={cn("select-none", className)}
    />
  );
}
