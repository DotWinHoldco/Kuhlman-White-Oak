import { cn } from "@/lib/utils";

type LeafTone = "gold" | "cream" | "charcoal";

const LEAF: Record<LeafTone, string> = {
  gold: "/Logos/leaf-gold.svg",
  cream: "/Logos/leaf-cream.svg",
  charcoal: "/Logos/leaf-charcoal.svg",
};

/** The single white-oak leaf — our quiet signature. Decorative by default. */
export function Leaf({
  tone = "gold",
  size = 28,
  className,
}: {
  tone?: LeafTone;
  size?: number;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={LEAF[tone]}
      alt=""
      aria-hidden="true"
      width={size}
      style={{ width: size, height: "auto" }}
      className={cn("select-none", className)}
    />
  );
}

/** hairline · leaf · hairline — separates hero blocks. */
export function LeafDivider({
  className,
  lineColor = "rgba(176,137,79,0.5)",
  size = 30,
}: {
  className?: string;
  lineColor?: string;
  size?: number;
}) {
  return (
    <div className={cn("flex items-center justify-center gap-[18px]", className)}>
      <span className="h-px w-16" style={{ background: lineColor }} />
      <Leaf tone="gold" size={size} />
      <span className="h-px w-16" style={{ background: lineColor }} />
    </div>
  );
}
