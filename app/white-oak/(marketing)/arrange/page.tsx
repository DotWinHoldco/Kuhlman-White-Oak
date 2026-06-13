import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { LeafDivider } from "@/components/brand/Leaf";
import { Logo } from "@/components/brand/Logo";
import { ArrangeWizard } from "@/components/wizard/ArrangeWizard";

export const metadata: Metadata = {
  title: "Begin a tribute",
  description: "Choose a tribute for your pet and arrange their care, gently and without any rush.",
};

function CheckoutSuccess() {
  return (
    <div className="mx-auto max-w-[560px] py-10 text-center">
      <Logo lockup="mark" tone="charcoal" width={56} className="mx-auto" />
      <p className="wo-eyebrow mt-7">Thank you</p>
      <h1 className="wo-h2 mt-4">Your companion is in our care.</h1>
      <LeafDivider className="my-8" />
      <p className="wo-lede">
        We&rsquo;ve received your tribute and sent your portal access by email. When you feel ready,
        you can add a photo and a few words about them. There&rsquo;s no hurry at all.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button href="/portal/onboarding" size="lg">
          Share your pet
        </Button>
        <Button href="/portal" variant="secondary" size="lg">
          Go to the portal
        </Button>
      </div>
    </div>
  );
}

export default async function ArrangePage({
  searchParams,
}: {
  searchParams: Promise<{ package?: string; status?: string; session_id?: string }>;
}) {
  const sp = await searchParams;

  return (
    <section className="wo-section bg-wo-paper">
      <div className="wo-container">
        {sp.status === "success" ? (
          <CheckoutSuccess />
        ) : (
          <>
            {sp.status === "cancelled" && (
              <p className="mx-auto mb-10 max-w-[640px] rounded-[10px] border border-wo-border bg-wo-paper-alt px-5 py-4 text-center text-[14px] text-wo-text-2">
                No payment was taken, and your tribute is just as you left it. Pick up again whenever
                you&rsquo;re ready.
              </p>
            )}
            <ArrangeWizard initialPackage={sp.package} />
          </>
        )}
      </div>
    </section>
  );
}
