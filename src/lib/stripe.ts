import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-12-18.acacia",
});

// ══════════════════════════════════════
// YOUR STRIPE PRICE IDs
// ══════════════════════════════════════
// After creating products in Stripe Dashboard,
// paste your real price IDs here.
// Each starts with "price_"

export const PRICE_IDS = {
  // Homeowner Subscriptions
  plus: "price_REPLACE_ME_plus",
  luxe: "price_REPLACE_ME_luxe",
  family: "price_REPLACE_ME_family",

  // Pro Subscriptions
  tools: "price_REPLACE_ME_pro_tools",
  spotlight: "price_REPLACE_ME_spotlight",
  dominant: "price_REPLACE_ME_dominant",

  // Credit Packs
  credits_10: "price_REPLACE_ME_starter",
  credits_25: "price_REPLACE_ME_growth",
  credits_50: "price_REPLACE_ME_pro_pack",
  credits_100: "price_REPLACE_ME_elite",
  credits_200: "price_REPLACE_ME_whale",

  // Boosts
  verified_badge: "price_REPLACE_ME_verified",
  category_sponsor: "price_REPLACE_ME_sponsor",
};

export const CREDIT_PACKS: Record<string, { credits: number; bonus: number; priceId: string }> = {
  s: { credits: 10, bonus: 0, priceId: PRICE_IDS.credits_10 },
  g: { credits: 25, bonus: 2, priceId: PRICE_IDS.credits_25 },
  p: { credits: 50, bonus: 5, priceId: PRICE_IDS.credits_50 },
  e: { credits: 100, bonus: 15, priceId: PRICE_IDS.credits_100 },
  w: { credits: 200, bonus: 40, priceId: PRICE_IDS.credits_200 },
};
