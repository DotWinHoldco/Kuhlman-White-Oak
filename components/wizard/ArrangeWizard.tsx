"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PACKAGES, getPackage } from "@/lib/packages";
import { cn, formatUsd } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Leaf } from "@/components/brand/Leaf";

const STEPS = [
  { key: "choose", numeral: "01", title: "Choose a tribute", blurb: "Select what feels right." },
  { key: "companion", numeral: "02", title: "Your companion", blurb: "Who we'll be caring for." },
  { key: "words", numeral: "03", title: "A few words", blurb: "Anything we should know." },
  { key: "review", numeral: "04", title: "Review", blurb: "Confirm and continue." },
] as const;

type Form = {
  petName: string;
  species: string;
  ownerName: string;
  email: string;
  notes: string;
};

const inputClass =
  "h-12 w-full rounded-[10px] border border-wo-border bg-wo-card px-4 font-body text-[15px] " +
  "text-wo-ink placeholder:text-wo-text-mute transition-colors focus:border-wo-gold focus:outline-none";

function Field({
  label,
  children,
  hint,
}: {
  label: string;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block font-body text-[13px] font-medium text-wo-text-2">{label}</span>
      {children}
      {hint && <span className="mt-1.5 block text-[12px] text-wo-text-mute">{hint}</span>}
    </label>
  );
}

export function ArrangeWizard({ initialPackage }: { initialPackage?: string }) {
  const hasInitial = !!getPackage(initialPackage ?? "");
  const [step, setStep] = useState(hasInitial ? 1 : 0);
  const [packageId, setPackageId] = useState(hasInitial ? initialPackage! : "keepsake");
  const [form, setForm] = useState<Form>({
    petName: "",
    species: "",
    ownerName: "",
    email: "",
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const pkg = getPackage(packageId);
  const update =
    (key: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const canContinue =
    step === 0
      ? !!packageId
      : step === 1
        ? form.petName.trim() !== "" &&
          form.ownerName.trim() !== "" &&
          /.+@.+\..+/.test(form.email)
        : true;

  async function checkout() {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ packageId, email: form.email, petName: form.petName }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        throw new Error(data.error || "We couldn't start checkout just now. Please try again.");
      }
      window.location.href = data.url as string;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
      setSubmitting(false);
    }
  }

  return (
    <div className="grid gap-10 md:grid-cols-[260px_1fr] md:gap-16">
      {/* ---- step rail ---- */}
      <aside className="md:sticky md:top-28 md:self-start">
        <p className="wo-eyebrow">Begin a tribute</p>
        <ol className="mt-6 flex flex-row gap-4 md:flex-col md:gap-1">
          {STEPS.map((s, i) => {
            const active = i === step;
            const done = i < step;
            const reachable = i <= step;
            return (
              <li key={s.key}>
                <button
                  type="button"
                  disabled={!reachable}
                  onClick={() => reachable && setStep(i)}
                  className={cn(
                    "flex items-center gap-3 rounded-[10px] py-2 text-left transition-colors md:w-full md:px-3",
                    active ? "md:bg-wo-paper-warm" : "md:hover:bg-wo-paper-warm/60",
                    !reachable && "cursor-not-allowed opacity-40",
                  )}
                >
                  <span
                    className={cn(
                      "font-label text-[13px] tracking-[0.18em]",
                      active || done ? "text-wo-gold" : "text-wo-text-mute",
                    )}
                  >
                    {s.numeral}
                  </span>
                  <span className="hidden md:block">
                    <span
                      className={cn(
                        "block font-body text-[14px]",
                        active ? "font-semibold text-wo-ink" : "text-wo-text-2",
                      )}
                    >
                      {s.title}
                    </span>
                    <span className="block text-[12px] text-wo-text-mute">{s.blurb}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </aside>

      {/* ---- step content ---- */}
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
                <h2 className="wo-h2">Choose a tribute</h2>
                <p className="wo-lede mt-3">Each is a private cremation. Choose how you&rsquo;d like to remember them.</p>
                <div className="mt-8 flex flex-col gap-4">
                  {PACKAGES.map((p) => {
                    const selected = p.id === packageId;
                    const gold = p.medallion === "gold";
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setPackageId(p.id)}
                        className={cn(
                          "flex items-center gap-5 rounded-[14px] border bg-wo-card p-5 text-left transition-all",
                          selected
                            ? "border-wo-gold ring-1 ring-wo-gold"
                            : "border-wo-border hover:border-wo-gold-soft",
                        )}
                      >
                        <span
                          aria-hidden
                          className="h-10 w-10 shrink-0 rounded-full"
                          style={{
                            background: gold
                              ? "radial-gradient(circle at 38% 32%, #F4E2BD, #B0894F 70%, #936C36)"
                              : "radial-gradient(circle at 38% 32%, #84847F, #484848 70%, #2A2A27)",
                            boxShadow: "inset 0 1px 3px rgba(255,255,255,0.35)",
                          }}
                        />
                        <span className="flex-1">
                          <span className="block font-display text-[22px] text-wo-ink">{p.name}</span>
                          <span className="block text-[13px] text-wo-text-2">{p.tagline}</span>
                        </span>
                        <span className="font-display text-[26px] text-wo-ink">
                          {formatUsd(p.priceCents)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 1 && (
              <div>
                <h2 className="wo-h2">Your companion</h2>
                <p className="wo-lede mt-3">Just a few details so we can care for them by name.</p>
                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                  <Field label="Your pet's name">
                    <input className={inputClass} value={form.petName} onChange={update("petName")} placeholder="Biscuit" />
                  </Field>
                  <Field label="Kind of animal">
                    <input className={inputClass} value={form.species} onChange={update("species")} placeholder="Dog, cat, …" />
                  </Field>
                  <Field label="Your name">
                    <input className={inputClass} value={form.ownerName} onChange={update("ownerName")} placeholder="Margaret Hale" />
                  </Field>
                  <Field label="Email" hint="Where we'll send your portal access.">
                    <input className={inputClass} type="email" value={form.email} onChange={update("email")} placeholder="you@example.com" />
                  </Field>
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h2 className="wo-h2">A few words</h2>
                <p className="wo-lede mt-3">Anything you&rsquo;d like us to know. There&rsquo;s no need to write much.</p>
                <div className="mt-8">
                  <Field label="Notes for our care team" hint="Timing, special requests, or simply how you're feeling.">
                    <textarea
                      className={cn(inputClass, "h-40 resize-none py-3 leading-relaxed")}
                      value={form.notes}
                      onChange={update("notes")}
                      placeholder="Biscuit was a gentle soul who loved the garden…"
                    />
                  </Field>
                </div>
              </div>
            )}

            {step === 3 && pkg && (
              <div>
                <h2 className="wo-h2">Review</h2>
                <p className="wo-lede mt-3">A last look before we continue to payment.</p>

                <div className="mt-8 rounded-[14px] border border-wo-border bg-wo-paper-alt p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="wo-eyebrow">{pkg.medallion === "gold" ? "Champagne gold" : "Charcoal"} medallion</p>
                      <p className="mt-1 font-display text-[26px] text-wo-ink">{pkg.name}</p>
                    </div>
                    <p className="font-display text-[30px] text-wo-ink">{formatUsd(pkg.priceCents)}</p>
                  </div>
                  <hr className="wo-hairline my-5" />
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {pkg.includes.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-[14px] text-wo-text-2">
                        <Leaf tone="gold" size={14} className="mt-1 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <hr className="wo-hairline my-5" />
                  <dl className="grid gap-3 text-[14px] sm:grid-cols-2">
                    <div>
                      <dt className="text-wo-text-mute">Pet</dt>
                      <dd className="text-wo-ink">{form.petName || "Not added yet"}</dd>
                    </div>
                    <div>
                      <dt className="text-wo-text-mute">In the care of</dt>
                      <dd className="text-wo-ink">{form.ownerName || "Not added yet"}</dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-wo-text-mute">Portal access</dt>
                      <dd className="text-wo-ink">{form.email || "Not added yet"}</dd>
                    </div>
                  </dl>
                </div>

                {error && (
                  <p className="mt-5 rounded-[10px] border border-[#D8B4A8] bg-[#F7ECE6] px-4 py-3 text-[14px] text-[#8A4B39]">
                    {error}
                  </p>
                )}
                <p className="mt-5 text-[13px] leading-relaxed text-wo-text-mute">
                  You&rsquo;ll be taken to our secure payment partner to complete your tribute. After
                  payment, your private portal opens so you can share a photo and a few words.
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* ---- nav ---- */}
        <div className="mt-10 flex items-center justify-between border-t border-wo-border pt-6">
          <Button
            variant="ghost"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className={cn(step === 0 && "invisible")}
          >
            ← Back
          </Button>

          {step < STEPS.length - 1 ? (
            <Button onClick={() => canContinue && setStep((s) => s + 1)} disabled={!canContinue} size="lg">
              Continue
            </Button>
          ) : (
            <Button onClick={checkout} disabled={submitting} size="lg">
              {submitting ? "One moment…" : "Continue to payment"}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
