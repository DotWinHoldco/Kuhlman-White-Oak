"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn, slugify } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Leaf, LeafDivider } from "@/components/brand/Leaf";
import { Logo } from "@/components/brand/Logo";

const STEPS = [
  { numeral: "01", title: "A photo", blurb: "However they're best remembered." },
  { numeral: "02", title: "About them", blurb: "Their name and their years." },
  { numeral: "03", title: "A few words", blurb: "The obituary, in your words." },
  { numeral: "04", title: "Preview", blurb: "See their memorial page." },
] as const;

type Form = {
  name: string;
  species: string;
  birthDate: string;
  passingDate: string;
  description: string;
};

const inputClass =
  "h-12 w-full rounded-[10px] border border-wo-border bg-wo-card px-4 font-body text-[15px] " +
  "text-wo-ink placeholder:text-wo-text-mute transition-colors focus:border-wo-gold focus:outline-none";

export function MemorialWizard() {
  const [step, setStep] = useState(0);
  const [photo, setPhoto] = useState<string | null>(null);
  const [form, setForm] = useState<Form>({
    name: "",
    species: "",
    birthDate: "",
    passingDate: "",
    description: "",
  });
  const [saved, setSaved] = useState(false);

  const update =
    (key: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) setPhoto(URL.createObjectURL(file));
  }

  const canContinue = step === 1 ? form.name.trim() !== "" : true;
  const slug = slugify(form.name || "your-companion");

  // NOTE: stub. To persist: upload the file to the `pet-photos` bucket and
  // insert/update the `pets` row (owner_id = auth.uid()) via a server action.
  function save() {
    setSaved(true);
  }

  if (saved) {
    return (
      <div className="mx-auto max-w-[520px] py-10 text-center">
        <Logo lockup="mark" tone="charcoal" width={54} className="mx-auto" />
        <p className="wo-eyebrow mt-6">Thank you</p>
        <h2 className="wo-h2 mt-3">{form.name}&rsquo;s memorial is ready.</h2>
        <LeafDivider className="my-8" />
        <p className="wo-lede">
          It&rsquo;s kept safe in your portal. You can return to add or change anything, whenever you
          wish.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href={`/portal/memorial/${slug}`} size="lg">
            View memorial page
          </Button>
          <Button href="/portal" variant="secondary" size="lg">
            Back to the portal
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-10 md:grid-cols-[240px_1fr] md:gap-16">
      <aside className="md:sticky md:top-24 md:self-start">
        <p className="wo-eyebrow">Share your pet</p>
        <ol className="mt-6 flex flex-row gap-4 md:flex-col md:gap-1">
          {STEPS.map((s, i) => {
            const active = i === step;
            const done = i < step;
            return (
              <li key={s.numeral}>
                <button
                  type="button"
                  disabled={i > step}
                  onClick={() => i <= step && setStep(i)}
                  className={cn(
                    "flex items-center gap-3 rounded-[10px] py-2 text-left transition-colors md:w-full md:px-3",
                    active ? "md:bg-wo-card" : "md:hover:bg-wo-card/60",
                    i > step && "cursor-not-allowed opacity-40",
                  )}
                >
                  <span className={cn("font-label text-[13px] tracking-[0.18em]", active || done ? "text-wo-gold" : "text-wo-text-mute")}>
                    {s.numeral}
                  </span>
                  <span className="hidden md:block">
                    <span className={cn("block text-[14px]", active ? "font-semibold text-wo-ink" : "text-wo-text-2")}>{s.title}</span>
                    <span className="block text-[12px] text-wo-text-mute">{s.blurb}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </aside>

      <div className="min-h-[420px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.32, ease: [0.4, 0, 0.2, 1] }}
          >
            {step === 0 && (
              <div>
                <h2 className="wo-h2">A photo of {form.name || "your companion"}</h2>
                <p className="wo-lede mt-3">Choose however they&rsquo;re best remembered. You can change it later.</p>
                <label className="mt-8 flex aspect-[4/3] w-full max-w-[460px] cursor-pointer flex-col items-center justify-center gap-3 overflow-hidden rounded-[16px] border border-dashed border-wo-border-2 bg-wo-card text-center transition-colors hover:border-wo-gold">
                  {photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={photo} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <>
                      <Leaf tone="gold" size={30} />
                      <span className="text-[14px] text-wo-text-2">Click to choose a photo</span>
                      <span className="text-[12px] text-wo-text-mute">JPG or PNG</span>
                    </>
                  )}
                  <input type="file" accept="image/*" onChange={onFile} className="hidden" />
                </label>
              </div>
            )}

            {step === 1 && (
              <div>
                <h2 className="wo-h2">About them</h2>
                <p className="wo-lede mt-3">Just the essentials — their name is the part that matters most.</p>
                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                  <label className="block sm:col-span-2">
                    <span className="mb-2 block text-[13px] font-medium text-wo-text-2">Their name</span>
                    <input className={inputClass} value={form.name} onChange={update("name")} placeholder="Biscuit" />
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="mb-2 block text-[13px] font-medium text-wo-text-2">Kind of animal / breed</span>
                    <input className={inputClass} value={form.species} onChange={update("species")} placeholder="Golden Retriever" />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-[13px] font-medium text-wo-text-2">Year they came home</span>
                    <input className={inputClass} value={form.birthDate} onChange={update("birthDate")} placeholder="2011" />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-[13px] font-medium text-wo-text-2">Year they passed</span>
                    <input className={inputClass} value={form.passingDate} onChange={update("passingDate")} placeholder="2026" />
                  </label>
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h2 className="wo-h2">A few words</h2>
                <p className="wo-lede mt-3">Tell us about {form.name || "them"}. Write as little or as much as feels right.</p>
                <textarea
                  className={cn(inputClass, "mt-8 h-48 resize-none py-3 leading-relaxed")}
                  value={form.description}
                  onChange={update("description")}
                  placeholder="They loved the garden, slow mornings, and the people lucky enough to be theirs…"
                />
              </div>
            )}

            {step === 3 && (
              <div>
                <h2 className="wo-h2">Their memorial</h2>
                <p className="wo-lede mt-3">Here&rsquo;s how {form.name || "their"} page will look.</p>
                <div className="relative mt-8 overflow-hidden rounded-[18px] bg-wo-charcoal px-8 py-12 text-center on-dark">
                  <p className="wo-eyebrow">In loving memory</p>
                  <p className="wo-script mt-4 text-[48px] text-wo-gold-pale">{form.name || "Your companion"}</p>
                  {form.species && <p className="mt-1 font-display text-[18px] text-wo-text-on-dark">{form.species}</p>}
                  <div className="mx-auto my-6 h-40 w-40 overflow-hidden rounded-full border border-[rgba(176,137,79,0.4)]">
                    {photo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={photo} alt="" className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-wo-charcoal-2">
                        <Logo lockup="mark" tone="cream" width={64} />
                      </div>
                    )}
                  </div>
                  {form.description && (
                    <p className="wo-lede mx-auto max-w-[460px]">{form.description}</p>
                  )}
                  <p className="wo-script mt-7 text-[24px] text-wo-gold-pale">Forever in our hearts</p>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex items-center justify-between border-t border-wo-border pt-6">
          <Button variant="ghost" onClick={() => setStep((s) => Math.max(0, s - 1))} className={cn(step === 0 && "invisible")}>
            ← Back
          </Button>
          {step < STEPS.length - 1 ? (
            <Button size="lg" onClick={() => canContinue && setStep((s) => s + 1)} disabled={!canContinue}>
              Continue
            </Button>
          ) : (
            <Button size="lg" onClick={save}>
              Save memorial
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
