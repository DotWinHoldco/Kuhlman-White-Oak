import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";

const NAV = [
  { href: "/packages", label: "Packages" },
  { href: "/#care", label: "Our care" },
  { href: "/#journey", label: "The journey" },
  { href: "/portal", label: "Portal" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-wo-border bg-wo-paper/85 backdrop-blur-md">
      <div className="wo-container flex h-[72px] items-center justify-center gap-6 md:justify-between">
        <Link href="/" aria-label="White Oak Pet Memorials, home" className="flex items-center">
          <Logo lockup="horizontal" tone="charcoal" width={188} />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-body text-[14px] text-wo-text-2 transition-colors hover:text-wo-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Button href="/arrange" size="md" className="max-md:hidden">
          Begin a tribute
        </Button>
      </div>
    </header>
  );
}
