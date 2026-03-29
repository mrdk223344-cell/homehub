import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function POST(req: Request) {
  try {
    const { bookingId, reviewerId, proProfileId, rating, text } = await req.json();

    const { data, error } = await supabaseAdmin
      .from("reviews")
      .insert({
        booking_id: bookingId,
        reviewer_id: reviewerId,
        pro_profile_id: proProfileId,
        rating,
        text,
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    // The database trigger auto-updates the pro's rating and review_count

    return NextResponse.json({ success: true, review: data });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
