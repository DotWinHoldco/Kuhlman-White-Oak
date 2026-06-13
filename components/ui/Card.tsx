import { cn } from "@/lib/utils";

/** Cream/white well with a hairline border and soft single shadow. */
export function Card({
  interactive = false,
  className,
  children,
}: {
  interactive?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-[14px] border border-wo-border bg-wo-card p-6 shadow-[0_22px_40px_-30px_rgba(0,0,0,0.5)]",
        interactive && "transition duration-200 hover:-translate-y-0.5 hover:border-wo-gold",
        className,
      )}
    >
      {children}
    </div>
  );
}
