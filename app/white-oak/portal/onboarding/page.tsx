import type { Metadata } from "next";
import { MemorialWizard } from "@/components/wizard/MemorialWizard";

export const metadata: Metadata = { title: "Share your pet" };

export default function OnboardingPage() {
  return (
    <div className="wo-container py-12">
      <div className="mx-auto max-w-[900px]">
        <MemorialWizard />
      </div>
    </div>
  );
}
