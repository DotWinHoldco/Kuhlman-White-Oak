import type { Metadata } from "next";
import { LeafDivider } from "@/components/brand/Leaf";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { PackageCard } from "@/components/white-oak/PackageCard";
import { PACKAGES } from "@/lib/packages";

export const metadata: Metadata = {
  title: "Packages",
  description:
    "Three tributes to choose from: The Resting, The Keepsake, and The Heirloom. Each one a private cremation, with the keepsakes that set it apart.",
};

export default function PackagesPage() {
  return (
    <>
      <section className="wo-section bg-wo-paper pb-10">
        <div className="wo-container text-center">
          <Reveal>
            <p className="wo-eyebrow">The tributes</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="wo-h1 mx-auto mt-6 max-w-[14ch]">Three ways to say goodbye.</h1>
          </Reveal>
          <Reveal delay={0.12}>
            <LeafDivider className="my-8" />
          </Reveal>
          <Reveal delay={0.16}>
            <p className="wo-lede mx-auto max-w-[600px]">
              Every tribute begins the same way, with a private cremation and your pet returned
              to you. What changes is the keepsakes, so you can choose what feels right for your family.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-wo-paper-warm pb-24 pt-4">
        <div className="wo-container">
          <div className="grid gap-6 md:grid-cols-3 md:items-stretch">
            {PACKAGES.map((pkg, i) => (
              <Reveal key={pkg.id} delay={i * 0.08} className="h-full">
                <PackageCard pkg={pkg} />
              </Reveal>
            ))}
          </div>

          <Reveal className="mx-auto mt-14 max-w-[640px] rounded-[18px] border border-wo-border bg-wo-card p-8 text-center">
            <p className="wo-script text-[28px] text-wo-gold">A note on choosing</p>
            <p className="mt-3 text-[15px] leading-relaxed text-wo-text-2">
              There is no wrong choice here. If you&rsquo;re not sure, start a tribute and we&rsquo;ll
              talk it through with you, gently and without any rush. You can change your mind at any
              time before your companion comes home.
            </p>
            <Button href="/arrange" size="lg" className="mt-7">
              Begin a tribute
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
