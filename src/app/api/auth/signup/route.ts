import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { stripe } from "@/lib/stripe";

export async function POST(req: Request) {
  try {
    const { email, password, fullName, role, phone } = await req.json();

    // 1. Create auth user in Supabase
    const { data: authData, error: authError } =
      await supabaseAdmin.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
      });

    if (authError) {
      return NextResponse.json({ error: authError.message }, { status: 400 });
    }

    // 2. Create Stripe customer (for payments later)
    const customer = await stripe.customers.create({
      email,
      name: fullName,
      metadata: { supabase_id: authData.user.id, role },
    });

    // 3. Save user to our database
    const { error: dbError } = await supabaseAdmin.from("users").insert({
      id: authData.user.id,
      email,
      full_name: fullName,
      role,
      phone,
      stripe_customer_id: customer.id,
    });

    if (dbError) {
      return NextResponse.json({ error: dbError.message }, { status: 400 });
    }

    // 4. If they're a pro, create their business profile
    if (role === "pro") {
      await supabaseAdmin.from("pro_profiles").insert({
        user_id: authData.user.id,
        business_name: fullName,
        category: "handyman",
      });
    }

    return NextResponse.json({
      success: true,
      user: { id: authData.user.id, email },
      customerId: customer.id,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
