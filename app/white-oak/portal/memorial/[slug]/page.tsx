import type { Metadata } from "next";
import { Halo } from "@/components/ui/Halo";
import { Logo } from "@/components/brand/Logo";
import { LeafDivider } from "@/components/brand/Leaf";
import { Button } from "@/components/ui/Button";
import { getSamplePet } from "@/lib/sample";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pet = getSamplePet(slug);
  return { title: `In memory of ${pet.name}`, description: pet.description };
}

export default async function MemorialPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  // TODO: replace with a Supabase query:
  //   select * from pets where obituary_slug = slug and obituary_published = true
  const pet = getSamplePet(slug);

  return (
    <article className="on-dark relative overflow-hidden bg-wo-charcoal">
      <Halo />
      <div className="wo-container-narrow relative py-20 text-center">
        <p className="wo-eyebrow">In loving memory</p>
        <p className="wo-script mt-6 text-[clamp(52px,12vw,76px)] leading-none text-wo-gold-pale">
          {pet.name}
        </p>
        <p className="mt-3 font-display text-[20px] text-wo-text-on-dark">
          {pet.species} · {pet.years}
        </p>

        <div className="mx-auto my-10 h-60 w-60 overflow-hidden rounded-full border border-[rgba(176,137,79,0.4)] bg-wo-charcoal-2">
          {pet.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={pet.photo} alt={pet.name} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full items-center justify-center">
              <Logo lockup="mark" tone="cream" width={92} />
            </div>
          )}
        </div>

        <LeafDivider lineColor="rgba(176,137,79,0.5)" />
        <p className="wo-lede mx-auto mt-9 max-w-[560px]">{pet.description}</p>
        <p className="wo-script mt-10 text-[28px] text-wo-gold-pale">Forever in our hearts</p>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Button href="/portal/card" size="lg" onDark>
            Memoriam card
          </Button>
          <Button href="/portal" size="lg" variant="secondary" onDark>
            Back to the portal
          </Button>
        </div>
      </div>
    </article>
  );
}
