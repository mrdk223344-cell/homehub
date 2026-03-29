import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function POST(req: Request) {
  try {
    const { proId, leadId } = await req.json();

    // Check credit balance
    const { data: profile } = await supabaseAdmin
      .from("pro_profiles")
      .select("credit_balance")
      .eq("user_id", proId)
      .single();

    if (!profile || profile.credit_balance < 1) {
      return NextResponse.json(
        { error: "Not enough credits. Buy more to accept leads." },
        { status: 400 }
      );
    }

    // Deduct 1 credit
    await supabaseAdmin
      .from("pro_profiles")
      .update({
        credit_balance: profile.credit_balance - 1,
        total_credits_spent: (profile as any).total_credits_spent + 1,
      })
      .eq("user_id", proId);

    // Update lead status
    await supabaseAdmin
      .from("leads")
      .update({ status: "accepted" })
      .eq("id", leadId);

    // Log the transaction
    await supabaseAdmin.from("credit_transactions").insert({
      pro_id: proId,
      type: "spend",
      amount: -1,
      description: "Lead accepted",
    });

    return NextResponse.json({ success: true, creditsRemaining: profile.credit_balance - 1 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
