import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { LeafDivider } from "@/components/brand/Leaf";

const SERVICES = [
  { title: "Funeral services", body: "Traditional and contemporary services, arranged with care and held with grace." },
  { title: "Cremation", body: "Dignified cremation options, with guidance through every decision." },
  { title: "Pre-planning", body: "Thoughtful arrangements made in advance, to spare your family later." },
  { title: "Grief support", body: "Resources and a caring ear for the days and months that follow." },
];

export default function KuhlmanHome() {
  return (
    <>
      {/* Hero */}
      <section className="wo-section bg-wo-paper">
        <div className="wo-container max-w-[820px] text-center">
          <Reveal>
            <p className="wo-eyebrow">Kuhlman Mortuary · Since 1947</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="wo-h1 mx-auto mt-6 max-w-[16ch]">Compassionate care, for generations.</h1>
          </Reveal>
          <Reveal delay={0.12}>
            <LeafDivider className="my-8" />
          </Reveal>
          <Reveal delay={0.16}>
            <p className="wo-lede mx-auto max-w-[600px]">
              For more than seventy-five years, families have trusted us to walk beside them through
              loss — with honesty, dignity, and an open door at any hour.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Button href="/contact" size="lg">Contact us</Button>
              <Button href="/services" size="lg" variant="secondary">Our services</Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="wo-section bg-wo-paper-warm">
        <div className="wo-container">
          <Reveal>
            <SectionHeader numeral="01" label="How we help" title="Services for every family." />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.07} className="h-full">
                <Card className="h-full">
                  <h3 className="font-display text-[22px] text-wo-ink">{s.title}</h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-wo-text-2">{s.body}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact band */}
      <section className="on-dark relative overflow-hidden bg-wo-charcoal">
        <div className="wo-container py-20 text-center">
          <Reveal>
            <h2 className="wo-h2 text-wo-paper-warm">We are here, any hour of any day.</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="wo-lede mx-auto mt-4 max-w-[520px]">
              When you need us, a caring member of our family will answer — to listen, and to help
              you take the next step.
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <div className="mt-8">
              <Button href="tel:+10000000000" size="lg" onDark>(000) 000-0000</Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
