import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { supabaseAdmin } from "@/lib/supabase";

// IMPORTANT: Disable body parsing so we get raw body for webhook verification
export const runtime = "nodejs";

export async function POST(req: Request) {
  const body = await req.text();
  const sig = req.headers.get("stripe-signature");

  if (!sig) {
    return NextResponse.json({ error: "No signature" }, { status: 400 });
  }

  let event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err: any) {
    console.error("Webhook signature verification failed:", err.message);
    return NextResponse.json({ error: err.message }, { status: 400 });
  }

  try {
    switch (event.type) {
      // ═══ CREDIT PACK PURCHASED ═══
      case "checkout.session.completed": {
        const session = event.data.object as any;

        // Check if this is a credit purchase (has packId in metadata)
        if (session.metadata?.packId) {
          const credits = parseInt(session.metadata.credits);
          const bonus = parseInt(session.metadata.bonus);
          const userId = session.metadata.userId;

          // Get current balance
          const { data: profile } = await supabaseAdmin
            .from("pro_profiles")
            .select("credit_balance, total_credits_spent")
            .eq("user_id", userId)
            .single();

          // Add credits
          await supabaseAdmin
            .from("pro_profiles")
            .update({
              credit_balance: (profile?.credit_balance || 0) + credits + bonus,
            })
            .eq("user_id", userId);

          // Log transaction
          await supabaseAdmin.from("credit_transactions").insert({
            pro_id: userId,
            type: "purchase",
            amount: credits + bonus,
            pack_id: session.metadata.packId,
            price_paid: (session.amount_total || 0) / 100,
            stripe_payment_intent: session.payment_intent,
            description: `Purchased ${credits} credits + ${bonus} bonus`,
          });

          // Send notification
          await supabaseAdmin.from("notifications").insert({
            user_id: userId,
            type: "credits",
            title: "Credits Added!",
            body: `${credits + bonus} credits added to your account`,
          });
        }

        // Check if this is a subscription (has planId)
        if (session.metadata?.planId && session.mode === "subscription") {
          const userId = session.metadata.userId;
          const planId = session.metadata.planId;

          await supabaseAdmin
            .from("users")
            .update({ subscription: planId })
            .eq("id", userId);
        }

        break;
      }

      // ═══ SUBSCRIPTION CREATED OR UPDATED ═══
      case "customer.subscription.created":
      case "customer.subscription.updated": {
        const subscription = event.data.object as any;
        const customerId = subscription.customer;

        // Find user by Stripe customer ID
        const { data: user } = await supabaseAdmin
          .from("users")
          .select("id, role")
          .eq("stripe_customer_id", customerId)
          .single();

        if (user) {
          const planId = subscription.metadata?.planId || "free";

          // Update user subscription
          await supabaseAdmin
            .from("users")
            .update({
              subscription: planId,
              stripe_subscription_id: subscription.id,
            })
            .eq("id", user.id);

          // If pro, update pro profile too
          if (user.role === "pro") {
            await supabaseAdmin
              .from("pro_profiles")
              .update({ pro_subscription: planId })
              .eq("user_id", user.id);
          }

          // Save subscription record
          await supabaseAdmin.from("subscriptions").upsert({
            user_id: user.id,
            plan_id: planId,
            plan_name: planId,
            price: (subscription.items?.data?.[0]?.price?.unit_amount || 0) / 100,
            stripe_subscription_id: subscription.id,
            status: subscription.status,
            current_period_start: new Date(subscription.current_period_start * 1000).toISOString(),
            current_period_end: new Date(subscription.current_period_end * 1000).toISOString(),
          });

          // Notification
          await supabaseAdmin.from("notifications").insert({
            user_id: user.id,
            type: "subscription",
            title: "Subscription Active",
            body: `You're now on the ${planId} plan!`,
          });
        }
        break;
      }

      // ═══ SUBSCRIPTION CANCELLED ═══
      case "customer.subscription.deleted": {
        const subscription = event.data.object as any;

        const { data: user } = await supabaseAdmin
          .from("users")
          .select("id, role")
          .eq("stripe_customer_id", subscription.customer)
          .single();

        if (user) {
          // Downgrade to free
          await supabaseAdmin
            .from("users")
            .update({ subscription: "free", stripe_subscription_id: null })
            .eq("id", user.id);

          if (user.role === "pro") {
            await supabaseAdmin
              .from("pro_profiles")
              .update({ pro_subscription: "free" })
              .eq("user_id", user.id);
          }

          // Update subscription record
          await supabaseAdmin
            .from("subscriptions")
            .update({ status: "cancelled" })
            .eq("stripe_subscription_id", subscription.id);

          await supabaseAdmin.from("notifications").insert({
            user_id: user.id,
            type: "subscription",
            title: "Subscription Cancelled",
            body: "You've been downgraded to the Free plan.",
          });
        }
        break;
      }

      // ═══ INVOICE PAYMENT SUCCEEDED ═══
      case "payment_intent.succeeded": {
        const intent = event.data.object as any;
        if (intent.metadata?.invoice_id) {
          await supabaseAdmin
            .from("invoices")
            .update({
              status: "paid",
              stripe_payment_intent: intent.id,
            })
            .eq("id", intent.metadata.invoice_id);
        }
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }
  } catch (err: any) {
    console.error("Webhook handler error:", err);
    return NextResponse.json({ error: "Webhook handler failed" }, { status: 500 });
  }

  return NextResponse.json({ received: true });
}
