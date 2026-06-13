import Stripe from "stripe";
import { requireEnv } from "@/lib/env";

let _stripe: Stripe | null = null;

/** Lazily construct Stripe so the app builds/boots without a real key. */
export function getStripe(): Stripe {
  if (!_stripe) {
    _stripe = new Stripe(requireEnv("STRIPE_SECRET_KEY"));
  }
  return _stripe;
}
