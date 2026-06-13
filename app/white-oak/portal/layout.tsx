import { PortalHeader } from "@/components/portal/PortalHeader";

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-wo-paper-warm">
      <PortalHeader subtitle="A gentle place for goodbyes" />
      <main className="flex-1">{children}</main>
    </div>
  );
}
