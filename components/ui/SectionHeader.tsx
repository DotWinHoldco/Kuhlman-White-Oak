/**
 * Reusable section-header pattern from the design spec:
 *   [Cinzel numeral · gold] ——hairline—— [Cinzel label · muted]
 *   H2 (Cormorant)
 *   short intro (Hanken)
 */
export function SectionHeader({
  numeral,
  label,
  title,
  intro,
  dark = false,
  className,
}: {
  numeral?: string;
  label?: string;
  title?: string;
  intro?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="mb-4 flex items-center gap-5">
        {numeral && <span className="wo-numeral">{numeral}</span>}
        <span
          className="h-px flex-1"
          style={{ background: dark ? "rgba(255,255,255,0.16)" : "var(--color-wo-border-2)" }}
        />
        {label && (
          <span
            className="font-label text-[12px] uppercase tracking-[0.28em]"
            style={{ color: dark ? "var(--color-wo-text-on-dark-mute)" : "var(--color-wo-text-mute)" }}
          >
            {label}
          </span>
        )}
      </div>
      {title && <h2 className="wo-h2">{title}</h2>}
      {intro && <p className="wo-lede mt-3 max-w-[560px]">{intro}</p>}
    </div>
  );
}
