import Link from "next/link";
import { Logo } from "@/components/brand/Logo";

export function PortalHeader({ subtitle }: { subtitle?: string }) {
  return (
    <header className="no-print border-b border-wo-border bg-wo-paper">
      <div className="wo-container flex h-16 items-center justify-between">
        <Link href="/portal" className="flex items-center gap-2.5">
          <Logo lockup="mark" tone="charcoal" width={28} />
          <span className="font-label text-[14px] font-semibold tracking-[0.04em] text-wo-ink">
            White Oak Portal
          </span>
        </Link>
        {subtitle && <span className="text-[13px] text-wo-text-mute">{subtitle}</span>}
      </div>
    </header>
  );
}
