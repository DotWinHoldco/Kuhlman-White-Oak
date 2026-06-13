import { Logo } from "@/components/brand/Logo";
import { Leaf, LeafDivider } from "@/components/brand/Leaf";
import { Halo } from "@/components/ui/Halo";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PackageCard } from "@/components/white-oak/PackageCard";
import { JourneyTimeline, JOURNEY_STEPS } from "@/components/portal/JourneyTimeline";
import { PACKAGES } from "@/lib/packages";

const VALUES = [
  { title: "Gentle", body: "We use plain, kind words and take our time. Nothing clinical, nothing rushed." },
  { title: "Dignified", body: "We treat your pet like one of the family, from your first call to the day they come home." },
  { title: "Reassuring", body: "We always tell you what happens next, so you never have to wonder where your companion is." },
];

export default function WhiteOakHome() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="on-dark relative overflow-hidden bg-wo-charcoal">
        <Halo />
        <div className="wo-container relative flex min-h-[86vh] flex-col items-center justify-center py-24 text-center">
          <Reveal>
            <Logo lockup="mark" tone="cream" width={60} className="mx-auto" />
          </Reveal>
          <Reveal delay={0.05}>
            <p className="wo-eyebrow mt-8">White Oak Pet Memorials</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="wo-h1 mt-6 text-wo-paper-warm">
              A gentle place
              <br />
              for goodbyes.
            </h1>
          </Reveal>
          <Reveal delay={0.15}>
            <LeafDivider className="my-9" lineColor="rgba(176,137,79,0.5)" />
          </Reveal>
          <Reveal delay={0.2}>
            <p className="wo-script text-[34px] text-wo-gold-pale">Held with love, always</p>
          </Reveal>
          <Reveal delay={0.25}>
            <p className="wo-lede mx-auto mt-7 max-w-[560px]">
              A life so loved deserves a tender farewell. We hold your companion with the same care
              you always have, and stay close beside you, so no part of this is yours to carry alone.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Button href="/arrange" size="lg" onDark>
                Begin a tribute
              </Button>
              <Button href="/packages" size="lg" variant="secondary" onDark>
                See the packages
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Our care ---------- */}
      <section id="care" className="wo-section bg-wo-paper">
        <div className="wo-container">
          <Reveal>
            <SectionHeader
              numeral="01"
              label="Our care"
              title="Cared for like one of the family."
              intro="From the moment your pet is in our hands, nothing is rushed and nothing is hidden. We tell you what happens next, in plain and honest words."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {VALUES.map((value, i) => (
              <Reveal key={value.title} delay={i * 0.08} className="h-full">
                <Card className="h-full">
                  <Leaf tone="gold" size={26} />
                  <h3 className="wo-h3 mt-5">{value.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-wo-text-2">{value.body}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Packages ---------- */}
      <section id="packages" className="wo-section bg-wo-paper-warm">
        <div className="wo-container">
          <Reveal>
            <SectionHeader
              numeral="02"
              label="The tributes"
              title="Three ways to say goodbye."
              intro="Each one begins with a private cremation and your companion returned to you. What changes is the keepsakes you take home to remember them by."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3 md:items-stretch">
            {PACKAGES.map((pkg, i) => (
              <Reveal key={pkg.id} delay={i * 0.08} className="h-full">
                <PackageCard pkg={pkg} />
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 text-center">
            <Button href="/arrange" size="lg">
              Choose a tribute
            </Button>
          </Reveal>
        </div>
      </section>

      {/* ---------- The journey ---------- */}
      <section id="journey" className="on-dark wo-section relative overflow-hidden bg-wo-charcoal-2">
        <div className="wo-container relative">
          <Reveal>
            <SectionHeader
              dark
              numeral="03"
              label="The journey"
              title="You'll never wonder what's happening."
              intro="As soon as you have arranged things, a private portal opens for you. We mark off each step as we go, so you always know where your pet is. There is nothing you need to do."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-12 rounded-[18px] border border-[rgba(176,137,79,0.3)] bg-[rgba(0,0,0,0.12)] p-8 md:p-10">
              <JourneyTimeline current="in_care" dark />
              <div className="mt-9 grid gap-5 sm:grid-cols-2 md:grid-cols-4">
                {JOURNEY_STEPS.map((step) => (
                  <div key={step.key}>
                    <p className="font-label text-[11px] uppercase tracking-[0.18em] text-wo-gold-warm">
                      {step.label}
                    </p>
                    <p className="mt-2 text-[13px] leading-relaxed text-wo-text-on-dark">{step.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.15} className="mt-8 text-center">
            <Button href="/portal" variant="secondary" onDark>
              Visit the portal
            </Button>
          </Reveal>
        </div>
      </section>

      {/* ---------- Closing ---------- */}
      <section className="on-dark relative overflow-hidden bg-wo-charcoal">
        <Halo />
        <div className="wo-container relative flex flex-col items-center py-24 text-center">
          <Reveal>
            <p className="wo-script text-[34px] text-wo-gold-pale">When you&rsquo;re ready</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="wo-h2 mt-4 text-wo-paper-warm">
              We&rsquo;re here, and we&rsquo;ll walk you
              <br />
              through every step.
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <LeafDivider className="my-9" lineColor="rgba(176,137,79,0.5)" />
          </Reveal>
          <Reveal delay={0.2}>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button href="/arrange" size="lg" onDark>
                Begin a tribute
              </Button>
              <Button href="/packages" size="lg" variant="secondary" onDark>
                See the packages
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
