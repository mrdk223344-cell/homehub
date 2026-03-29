import { NextResponse } from "next/server";
import { stripe, CREDIT_PACKS } from "@/lib/stripe";
import { supabaseAdmin } from "@/lib/supabase";

export async function POST(req: Request) {
  try {
    const { userId, packId } = await req.json();

    const pack = CREDIT_PACKS[packId];
    if (!pack || pack.priceId.includes("REPLACE_ME")) {
      return NextResponse.json({ error: "Invalid pack or price not configured" }, { status: 400 });
    }

    // Get user's Stripe customer ID
    const { data: user } = await supabaseAdmin
      .from("users")
      .select("stripe_customer_id")
      .eq("id", userId)
      .single();

    if (!user?.stripe_customer_id) {
      return NextResponse.json({ error: "No payment account found" }, { status: 400 });
    }

    // Create one-time payment checkout
    const session = await stripe.checkout.sessions.create({
      customer: user.stripe_customer_id,
      mode: "payment",
      line_items: [{ price: pack.priceId, quantity: 1 }],
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?credits=success&pack=${packId}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?credits=cancelled`,
      metadata: {
        userId,
        packId,
        credits: String(pack.credits),
        bonus: String(pack.bonus),
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
