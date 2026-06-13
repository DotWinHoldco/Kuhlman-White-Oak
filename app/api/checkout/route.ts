import { NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe/server";
import { getPackage } from "@/lib/packages";
import { siteUrl } from "@/lib/env";

export const runtime = "nodejs";

/**
 * POST /api/checkout
 * Body: { packageId: string, email?: string, petName?: string }
 * Returns: { url } — the Stripe-hosted Checkout URL to redirect to.
 */
export async function POST(req: Request) {
  try {
    const { packageId, email, petName } = await req.json();
    const pkg = getPackage(packageId);
    if (!pkg) {
      return NextResponse.json({ error: "Unknown package." }, { status: 400 });
    }

    const stripe = getStripe();
    const priceId = process.env[pkg.stripePriceIdEnv];

    const lineItem = priceId
      ? { price: priceId, quantity: 1 }
      : {
          // Fallback for local dev before Stripe Prices are created.
          price_data: {
            currency: "usd",
            unit_amount: pkg.priceCents,
            product_data: {
              name: `White Oak — ${pkg.name}`,
              description: pkg.summary,
            },
          },
          quantity: 1,
        };

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [lineItem as never],
      customer_email: email || undefined,
      success_url: `${siteUrl}/arrange?status=success&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/arrange?status=cancelled`,
      metadata: {
        package_id: pkg.id,
        pet_name: petName ?? "",
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Checkout failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
