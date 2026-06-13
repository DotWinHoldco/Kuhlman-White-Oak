import Link from "next/link";

export function KuhlmanFooter() {
  return (
    <footer className="border-t border-wo-border bg-wo-paper-warm">
      <div className="wo-container grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-[22px] text-wo-ink">Kuhlman Mortuary</p>
          <p className="mt-3 max-w-[320px] text-[14px] leading-relaxed text-wo-text-2">
            Serving our community with dignity and compassion since 1947. Available to you, any hour
            of any day.
          </p>
        </div>
        <div>
          <h4 className="font-label text-[12px] uppercase tracking-[0.24em] text-wo-gold">Visit</h4>
          <p className="mt-4 text-[14px] leading-relaxed text-wo-text-2">
            000 Main Street
            <br />
            Anytown, ST 00000
            <br />
            <a href="tel:+10000000000" className="hover:text-wo-ink">(000) 000-0000</a>
          </p>
        </div>
        <div>
          <h4 className="font-label text-[12px] uppercase tracking-[0.24em] text-wo-gold">Explore</h4>
          <ul className="mt-4 flex flex-col gap-2.5 text-[14px] text-wo-text-2">
            <li><Link href="/services" className="hover:text-wo-ink">Services</Link></li>
            <li><Link href="/obituaries" className="hover:text-wo-ink">Obituaries</Link></li>
            <li><Link href="/blog" className="hover:text-wo-ink">Journal</Link></li>
            <li><Link href="/contact" className="hover:text-wo-ink">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-wo-border">
        <div className="wo-container flex flex-col items-center justify-between gap-2 py-5 text-[12px] text-wo-text-mute sm:flex-row">
          <span>© {new Date().getFullYear()} Kuhlman Mortuary. All rights reserved.</span>
          <span>A family-owned funeral home.</span>
        </div>
      </div>
    </footer>
  );
}
