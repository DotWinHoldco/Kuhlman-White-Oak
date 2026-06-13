/**
 * Hand-written placeholder types. Replace with generated types once the
 * project is linked:  npm run db:types
 */
export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

export type JourneyStatus = "received" | "in_care" | "complete" | "ready";
export type OrderStatus = "pending" | "paid" | "fulfilled" | "cancelled";

export interface OrderRow {
  id: string;
  created_at: string;
  user_id: string | null;
  email: string;
  full_name: string | null;
  package_id: string;
  amount_cents: number;
  currency: string;
  status: OrderStatus;
  stripe_session_id: string | null;
  stripe_payment_intent: string | null;
}

export interface PetRow {
  id: string;
  created_at: string;
  order_id: string | null;
  owner_id: string | null;
  name: string;
  species: string | null;
  breed: string | null;
  sex: string | null;
  birth_date: string | null;
  passing_date: string | null;
  description: string | null;
  photo_path: string | null;
  obituary_slug: string | null;
  obituary_published: boolean;
  journey_status: JourneyStatus;
}

export interface JourneyEventRow {
  id: string;
  pet_id: string;
  status: JourneyStatus;
  note: string | null;
  created_at: string;
}
