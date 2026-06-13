import Link from "next/link";
import { Button } from "@/components/ui/Button";

const NAV = [
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/obituaries", label: "Obituaries" },
  { href: "/blog", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

/** NOTE: text wordmark placeholder until real Kuhlman brand assets are provided. */
export function KuhlmanHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-wo-border bg-wo-paper/90 backdrop-blur-md">
      <div className="wo-container flex h-[74px] items-center justify-between gap-6">
        <Link href="/" className="flex flex-col leading-none">
          <span className="font-display text-[24px] font-semibold tracking-[0.01em] text-wo-ink">
            Kuhlman Mortuary
          </span>
          <span className="font-label text-[10px] uppercase tracking-[0.34em] text-wo-gold">
            Est. 1947
          </span>
        </Link>
        <nav className="hidden items-center gap-7 md:flex">
          {NAV.map((i) => (
            <Link key={i.href} href={i.href} className="text-[14px] text-wo-text-2 transition-colors hover:text-wo-ink">
              {i.label}
            </Link>
          ))}
        </nav>
        <Button href="tel:+10000000000" size="md">
          Call us
        </Button>
      </div>
    </header>
  );
}
