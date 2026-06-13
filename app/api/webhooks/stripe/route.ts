import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { getStripe } from "@/lib/stripe/server";
import { requireEnv } from "@/lib/env";
import { createAdminClient } from "@/lib/supabase/server";

export const runtime = "nodejs";

/**
 * POST /api/webhooks/stripe
 * Verifies the signature, then records paid orders with the service-role client.
 * Configure the endpoint + signing secret in the Stripe dashboard.
 */
export async function POST(req: Request) {
  const body = await req.text();
  const signature = req.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Missing signature." }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    const stripe = getStripe();
    event = stripe.webhooks.constructEvent(body, signature, requireEnv("STRIPE_WEBHOOK_SECRET"));
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid signature.";
    return NextResponse.json({ error: message }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    try {
      const supabase = createAdminClient();
      await supabase.from("orders").upsert(
        {
          stripe_session_id: session.id,
          stripe_payment_intent:
            typeof session.payment_intent === "string" ? session.payment_intent : null,
          email: session.customer_details?.email ?? session.customer_email ?? "",
          full_name: session.customer_details?.name ?? null,
          package_id: session.metadata?.package_id ?? "",
          amount_cents: session.amount_total ?? 0,
          currency: session.currency ?? "usd",
          status: "paid",
        },
        { onConflict: "stripe_session_id" },
      );
    } catch (err) {
      // Log and 500 so Stripe retries.
      console.error("Failed to record order:", err);
      return NextResponse.json({ error: "Failed to record order." }, { status: 500 });
    }
  }

  return NextResponse.json({ received: true });
}
