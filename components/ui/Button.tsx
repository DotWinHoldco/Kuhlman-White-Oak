import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-body font-medium rounded-[10px] " +
  "transition-colors duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] select-none " +
  "disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap";

const SIZES: Record<Size, string> = {
  md: "h-11 px-5 text-[14px]",
  lg: "h-[52px] px-7 text-[15px]",
};

function variantClasses(variant: Variant, onDark: boolean): string {
  if (onDark) {
    if (variant === "secondary")
      return "bg-transparent border border-[rgba(200,169,119,0.45)] text-wo-paper-warm hover:border-wo-gold-warm";
    if (variant === "ghost") return "text-wo-paper-warm hover:text-white";
    return "bg-wo-paper-warm text-wo-ink hover:bg-white";
  }
  if (variant === "secondary")
    return "bg-transparent border border-wo-border text-wo-ink hover:border-wo-gold";
  if (variant === "ghost") return "text-wo-ink hover:text-wo-gold";
  return "bg-wo-ink text-wo-paper hover:bg-wo-charcoal-2";
}

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  onDark?: boolean;
  href?: string;
};

export function Button({
  variant = "primary",
  size = "md",
  onDark = false,
  href,
  className,
  children,
  ...rest
}: ButtonProps) {
  const cls = cn(base, SIZES[size], variantClasses(variant, onDark), className);

  if (href) {
    const external = /^(https?:|mailto:|tel:)/.test(href);
    if (external) {
      return (
        <a href={href} className={cls}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }

  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}
