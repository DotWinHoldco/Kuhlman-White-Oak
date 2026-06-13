import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { LeafDivider } from "@/components/brand/Leaf";
import { Halo } from "@/components/ui/Halo";

const COLUMNS: { heading: string; links: { href: string; label: string }[] }[] = [
  {
    heading: "Tributes",
    links: [
      { href: "/packages", label: "The Resting" },
      { href: "/packages", label: "The Keepsake" },
      { href: "/packages", label: "The Heirloom" },
    ],
  },
  {
    heading: "Care",
    links: [
      { href: "/#care", label: "Our care" },
      { href: "/#journey", label: "The journey" },
      { href: "/arrange", label: "Begin a tribute" },
    ],
  },
  {
    heading: "Portal",
    links: [
      { href: "/portal", label: "Sign in" },
      { href: "/portal/onboarding", label: "Share your pet" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="on-dark relative overflow-hidden bg-wo-charcoal">
      <Halo />
      <div className="wo-container relative py-16">
        <div className="grid gap-12 text-center md:grid-cols-[1.4fr_1fr_1fr_1fr] md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <Logo lockup="full" tone="cream" width={150} />
            <p className="wo-script mt-5 text-[26px] text-wo-gold-pale">Held with love, always</p>
          </div>
          {COLUMNS.map((col) => (
            <div key={col.heading}>
              <h4 className="font-label text-[12px] uppercase tracking-[0.24em] text-wo-gold-warm">
                {col.heading}
              </h4>
              <ul className="mt-4 flex flex-col items-center gap-3 md:items-start">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[14px] text-wo-text-on-dark transition-colors hover:text-wo-paper-warm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <LeafDivider className="my-12" lineColor="rgba(176,137,79,0.4)" />

        <div className="flex flex-col items-center justify-between gap-3 text-[12px] text-wo-text-on-dark-mute sm:flex-row">
          <span className="font-label tracking-[0.2em]">© MMXXVI White Oak Pet Memorials</span>
          <span>A gentle place for goodbyes.</span>
          <span className="font-label tracking-[0.2em]">whiteoakpetmemorials.com</span>
        </div>
      </div>
    </footer>
  );
}
