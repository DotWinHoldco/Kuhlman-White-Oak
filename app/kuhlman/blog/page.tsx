import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Journal",
  description: "Reflections, guidance, and resources from Kuhlman Mortuary.",
};

// Placeholder posts. Swap for a CMS or MDX source, or a Supabase `posts` table.
const POSTS = [
  { slug: "understanding-grief", title: "Understanding grief, in its own time", date: "May 2026", excerpt: "There is no schedule for loss. A few gentle thoughts on giving yourself room." },
  { slug: "planning-ahead", title: "Why families choose to plan ahead", date: "April 2026", excerpt: "Pre-planning is a gift to those you love. Here's what it involves." },
  { slug: "writing-a-eulogy", title: "Writing a eulogy that feels true", date: "March 2026", excerpt: "Honoring a life in words — where to begin, and what to leave in." },
];

export default function BlogIndex() {
  return (
    <section className="wo-section bg-wo-paper">
      <div className="wo-container max-w-[820px]">
        <Reveal>
          <SectionHeader numeral="—" label="Journal" title="Reflections & resources." />
        </Reveal>
        <div className="mt-10 flex flex-col">
          {POSTS.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.06}>
              <Link
                href={`/blog/${post.slug}`}
                className="group block border-t border-wo-border py-7 transition-colors last:border-b hover:bg-wo-paper-warm/50"
              >
                <p className="font-label text-[11px] uppercase tracking-[0.22em] text-wo-gold">{post.date}</p>
                <h3 className="mt-2 font-display text-[26px] text-wo-ink">{post.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-wo-text-2">{post.excerpt}</p>
                <span className="mt-3 inline-block text-[14px] text-wo-gold transition-transform group-hover:translate-x-0.5">
                  Read →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
