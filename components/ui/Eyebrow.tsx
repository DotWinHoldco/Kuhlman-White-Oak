import { cn } from "@/lib/utils";

/** Cinzel uppercase, wide-tracked, gold. Section labels & kickers. */
export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <span className={cn("wo-eyebrow", className)}>{children}</span>;
}
