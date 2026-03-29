import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function POST(req: Request) {
  try {
    const { homeownerId, proId, proProfileId, category, title, description, budget, date, timePreference } = await req.json();

    // Check booking limit for free users (3/month)
    const { data: user } = await supabaseAdmin
      .from("users")
      .select("subscription")
      .eq("id", homeownerId)
      .single();

    if (user?.subscription === "free") {
      const thisMonth = new Date();
      thisMonth.setDate(1);
      thisMonth.setHours(0, 0, 0, 0);

      const { count } = await supabaseAdmin
        .from("bookings")
        .select("*", { count: "exact", head: true })
        .eq("homeowner_id", homeownerId)
        .gte("created_at", thisMonth.toISOString());

      if ((count || 0) >= 3) {
        return NextResponse.json(
          { error: "Free plan limit: 3 bookings per month. Upgrade to Plus for unlimited." },
          { status: 403 }
        );
      }
    }

    // Create the booking
    const { data: booking, error } = await supabaseAdmin
      .from("bookings")
      .insert({
        homeowner_id: homeownerId,
        pro_id: proId,
        pro_profile_id: proProfileId,
        category,
        title,
        description,
        budget,
        date,
        time_preference: timePreference,
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    // Create a lead for the pro
    await supabaseAdmin.from("leads").insert({
      booking_id: booking.id,
      pro_id: proId,
      service: title,
      budget,
      urgency: "medium",
    });

    // Send notification to the pro
    await supabaseAdmin.from("notifications").insert({
      user_id: proId,
      type: "new_lead",
      title: "New Lead!",
      body: `${title} — ${budget}`,
      data: { bookingId: booking.id },
    });

    return NextResponse.json({ success: true, booking });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
