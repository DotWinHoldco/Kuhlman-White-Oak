import Link from "next/link";
import { SAMPLE_PET } from "@/lib/sample";
import { JourneyTimeline, JOURNEY_STEPS } from "@/components/portal/JourneyTimeline";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

function ActionCard({ href, title, body }: { href: string; title: string; body: string }) {
  return (
    <Link
      href={href}
      className="group rounded-[14px] border border-wo-border bg-wo-card p-5 transition duration-200 hover:-translate-y-0.5 hover:border-wo-gold"
    >
      <h3 className="font-display text-[20px] text-wo-ink">{title}</h3>
      <p className="mt-1.5 text-[13px] leading-relaxed text-wo-text-2">{body}</p>
      <span className="mt-3 inline-block text-[13px] text-wo-gold transition-transform group-hover:translate-x-0.5">
        Open →
      </span>
    </Link>
  );
}

export default function PortalHome() {
  const pet = SAMPLE_PET;
  const current = JOURNEY_STEPS.find((s) => s.key === pet.journey);

  return (
    <div className="wo-container py-12">
      <div className="mx-auto max-w-[840px]">
        <p className="wo-eyebrow">Your companion is in our care</p>
        <h1 className="wo-h2 mt-3">{pet.name}&rsquo;s journey</h1>
        <p className="wo-lede mt-3 max-w-[560px]">
          We&rsquo;ll let you know the moment each step is complete. There is nothing you need to do
          right now.
        </p>

        <Card className="mt-8 p-8 md:p-10">
          <JourneyTimeline current={pet.journey} />
          <p className="mt-8 text-center font-display text-[22px] text-wo-ink">{current?.note}</p>
        </Card>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          <ActionCard href={`/portal/memorial/${pet.slug}`} title="Memorial page" body="See your companion's obituary, set in their name." />
          <ActionCard href="/portal/card" title="Memoriam card" body="Download a card to keep close or share with family." />
          <ActionCard href="/portal/onboarding" title="Share your pet" body="Add a photo and a few words for their memorial." />
        </div>

        <div className="mt-8 rounded-[10px] border border-wo-border bg-wo-card px-5 py-4 text-[13px] leading-relaxed text-wo-text-mute">
          Preview with sample data. To go live: in this Server Component, call
          <code className="mx-1 rounded bg-wo-paper-warm px-1.5 py-0.5 text-wo-text-2">createClient()</code>
          from <code className="mx-1 rounded bg-wo-paper-warm px-1.5 py-0.5 text-wo-text-2">@/lib/supabase/server</code>,
          query the signed-in owner&rsquo;s <code className="mx-1 rounded bg-wo-paper-warm px-1.5 py-0.5 text-wo-text-2">pets</code> row,
          and pass its <code className="mx-1 rounded bg-wo-paper-warm px-1.5 py-0.5 text-wo-text-2">journey_status</code> to the timeline.
        </div>
      </div>
    </div>
  );
}
