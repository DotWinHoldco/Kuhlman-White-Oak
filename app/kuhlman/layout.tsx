import type { Metadata } from "next";
import { KuhlmanHeader } from "@/components/kuhlman/Header";
import { KuhlmanFooter } from "@/components/kuhlman/Footer";

export const metadata: Metadata = {
  title: { default: "Kuhlman Mortuary — Compassionate care, for generations", template: "%s · Kuhlman Mortuary" },
  description: "A family-owned funeral home serving our community with dignity and compassion since 1947.",
};

export default function KuhlmanLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-wo-paper">
      <KuhlmanHeader />
      <main className="flex-1">{children}</main>
      <KuhlmanFooter />
    </div>
  );
}
