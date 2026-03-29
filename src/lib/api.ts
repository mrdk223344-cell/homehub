// ══════════════════════════════════════════════
// HomeHub API Helper — Real Supabase + Stripe
// ══════════════════════════════════════════════
// This file replaces all mock/demo data with real API calls.
// Import this in your HomeHub component and use these functions
// instead of hardcoded data.

import { supabase } from "./supabase";

// ═══ AUTH ═══

export async function signUp(email: string, password: string, fullName: string, role: string, phone?: string) {
  const res = await fetch("/api/auth/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, fullName, role, phone }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  // Sign them in after creating account
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}

export async function signIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw new Error(error.message);
  return data;
}

export async function signInWithGoogle() {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: `${window.location.origin}/api/auth/callback` },
  });
  if (error) throw error;
  return data;
}

export async function signOut() {
  await supabase.auth.signOut();
}

export async function resetPassword(email: string) {
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/reset-password`,
  });
  if (error) throw error;
}

export async function getCurrentUser() {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session?.user) return null;
  const { data } = await supabase.from("users").select("*").eq("id", session.user.id).single();
  return data;
}

// ═══ CATEGORIES ═══

export async function getCategories() {
  const { data } = await supabase.from("categories").select("*").order("sort_order");
  return (data || []).map((c: any) => ({
    id: c.id, n: c.name, i: c.icon, c: c.color,
  }));
}

// ═══ PROS ═══

export async function getPros(filters?: { category?: string; search?: string; limit?: number }) {
  let query = supabase
    .from("pro_profiles")
    .select("*, users!inner(email, full_name, phone)")
    .order("rating", { ascending: false });

  if (filters?.category) query = query.eq("category", filters.category);
  if (filters?.search) query = query.or(`business_name.ilike.%${filters.search}%,services.cs.{${filters.search}}`);
  if (filters?.limit) query = query.limit(filters.limit);

  const { data } = await query;
  return (data || []).map(mapProFromDb);
}

export async function getProById(userId: string) {
  const { data } = await supabase
    .from("pro_profiles")
    .select("*, users!inner(email, full_name, phone)")
    .eq("user_id", userId)
    .single();
  return data ? mapProFromDb(data) : null;
}

function mapProFromDb(p: any) {
  return {
    id: p.id,
    userId: p.user_id,
    nm: p.business_name,
    av: p.business_name.split(" ").map((w: string) => w[0]).join("").substring(0, 2).toUpperCase(),
    rt: parseFloat(p.rating) || 0,
    rv: p.review_count || 0,
    hr: p.hired_count || 0,
    cat: p.category,
    rsp: p.response_time || "< 2hr",
    vf: p.verified,
    el: p.elite,
    yr: p.years_experience || 0,
    lic: p.license_number || "",
    ins: p.insured,
    bio: p.bio || "",
    loc: `${p.users?.full_name || ""}`,
    dst: "Nearby",
    cr: p.completion_rate || 95,
    sv: p.services || [],
    pr: p.price_range || "$50–$150/hr",
    cl: p.color || "#34D399",
    lat: parseFloat(p.lat) || 40.868,
    lng: parseFloat(p.lng) || -73.921,
    on: p.online,
    soc: {
      ig: p.instagram || "",
      tk: p.tiktok || "",
      fb: p.facebook || "",
      web: p.website || "",
    },
    photos: [],
    port: [],
    badges: [
      ...(p.verified ? ["Verified"] : []),
      ...(p.elite ? ["Top Pro 2025"] : []),
      ...(p.insured ? ["Licensed & Insured"] : []),
    ],
    avail: p.availability || "Mon–Sat",
    creditBalance: p.credit_balance || 0,
    proSubscription: p.pro_subscription || "free",
    totalRevenue: parseFloat(p.total_revenue) || 0,
  };
}

// ═══ REVIEWS ═══

export async function getReviews(proProfileId: string) {
  const { data } = await supabase
    .from("reviews")
    .select("*, users!reviewer_id(full_name)")
    .eq("pro_profile_id", proProfileId)
    .order("created_at", { ascending: false });

  return (data || []).map((r: any) => ({
    id: r.id,
    pid: r.pro_profile_id,
    au: r.users?.full_name || "Anonymous",
    rt: r.rating,
    dt: timeAgo(r.created_at),
    tx: r.text || "",
    hp: r.helpful_count || 0,
  }));
}

export async function submitReview(bookingId: string, reviewerId: string, proProfileId: string, rating: number, text: string) {
  const res = await fetch("/api/reviews/create", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ bookingId, reviewerId, proProfileId, rating, text }),
  });
  return res.json();
}

// ═══ BOOKINGS ═══

export async function createBooking(data: {
  homeownerId: string; proId: string; proProfileId: string;
  category: string; title: string; description: string;
  budget: string; date: string; timePreference: string;
}) {
  const res = await fetch("/api/bookings/create", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const result = await res.json();
  if (!res.ok) throw new Error(result.error);
  return result;
}

export async function getBookings(userId: string, role: string) {
  const col = role === "pro" ? "pro_id" : "homeowner_id";
  const { data } = await supabase
    .from("bookings")
    .select("*, pro_profiles!pro_profile_id(business_name, color)")
    .eq(col, userId)
    .order("created_at", { ascending: false });
  return data || [];
}

// ═══ MESSAGES ═══

export async function getMessages(bookingId: string) {
  const { data } = await supabase
    .from("messages")
    .select("*")
    .eq("booking_id", bookingId)
    .order("created_at");
  return data || [];
}

export async function sendMessage(bookingId: string, senderId: string, senderType: string, text: string) {
  const { data, error } = await supabase.from("messages").insert({
    booking_id: bookingId,
    sender_id: senderId,
    sender_type: senderType,
    text,
  }).select().single();
  if (error) throw error;
  return data;
}

// Subscribe to real-time messages
export function subscribeToMessages(bookingId: string, callback: (msg: any) => void) {
  return supabase
    .channel(`messages:${bookingId}`)
    .on("postgres_changes", {
      event: "INSERT",
      schema: "public",
      table: "messages",
      filter: `booking_id=eq.${bookingId}`,
    }, (payload) => callback(payload.new))
    .subscribe();
}

// ═══ LEADS ═══

export async function getLeads(proId: string) {
  const { data } = await supabase
    .from("leads")
    .select("*, bookings!booking_id(title, description, budget)")
    .eq("pro_id", proId)
    .order("created_at", { ascending: false });
  return (data || []).map((l: any) => ({
    id: l.id,
    nm: l.homeowner_name || "Client",
    sv: l.service || l.bookings?.title || "Service",
    bg: l.budget || l.bookings?.budget || "$100–$500",
    st: l.status,
    ds: l.distance || "Nearby",
    ug: l.urgency || "medium",
  }));
}

export async function acceptLead(proId: string, leadId: string) {
  const res = await fetch("/api/leads/accept", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ proId, leadId }),
  });
  const result = await res.json();
  if (!res.ok) throw new Error(result.error);
  return result;
}

// ═══ INVOICES ═══

export async function getInvoices(userId: string) {
  const { data } = await supabase
    .from("invoices")
    .select("*")
    .eq("pro_id", userId)
    .order("created_at", { ascending: false });
  return (data || []).map((iv: any) => ({
    id: iv.invoice_number,
    cl: iv.client_name,
    pn: iv.company_name,
    dt: new Date(iv.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
    st: iv.status,
    items: typeof iv.items === "string" ? JSON.parse(iv.items) : iv.items,
    tx: iv.tax_rate,
    th: iv.theme,
  }));
}

export async function createInvoice(data: any) {
  const res = await fetch("/api/invoices/create", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

// ═══ CREDITS ═══

export async function getCreditBalance(userId: string) {
  const { data } = await supabase
    .from("pro_profiles")
    .select("credit_balance")
    .eq("user_id", userId)
    .single();
  return data?.credit_balance || 0;
}

export async function purchaseCredits(userId: string, packId: string) {
  const res = await fetch("/api/credits/purchase", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, packId }),
  });
  const data = await res.json();
  if (data.url) window.location.href = data.url; // Redirect to Stripe Checkout
  return data;
}

// ═══ SUBSCRIPTIONS ═══

export async function subscribe(userId: string, planId: string) {
  const res = await fetch("/api/subscribe", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, planId }),
  });
  const data = await res.json();
  if (data.url) window.location.href = data.url; // Redirect to Stripe Checkout
  return data;
}

export async function getUserSubscription(userId: string) {
  const { data } = await supabase
    .from("users")
    .select("subscription")
    .eq("id", userId)
    .single();
  return data?.subscription || "free";
}

// ═══ FAVORITES ═══

export async function getFavorites(userId: string) {
  const { data } = await supabase
    .from("favorites")
    .select("pro_profile_id")
    .eq("user_id", userId);
  return new Set((data || []).map((f: any) => f.pro_profile_id));
}

export async function toggleFavorite(userId: string, proProfileId: string) {
  const { data: existing } = await supabase
    .from("favorites")
    .select("id")
    .eq("user_id", userId)
    .eq("pro_profile_id", proProfileId)
    .single();

  if (existing) {
    await supabase.from("favorites").delete().eq("id", existing.id);
    return false; // unfavorited
  } else {
    await supabase.from("favorites").insert({ user_id: userId, pro_profile_id: proProfileId });
    return true; // favorited
  }
}

// ═══ NOTIFICATIONS ═══

export async function getNotifications(userId: string) {
  const { data } = await supabase
    .from("notifications")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(20);
  return (data || []).map((n: any) => ({
    id: n.id,
    ti: n.title,
    tx: n.body,
    rd: n.read,
    tm: timeAgo(n.created_at),
    type: n.type,
  }));
}

export async function markNotificationRead(notifId: string) {
  await supabase.from("notifications").update({ read: true }).eq("id", notifId);
}

// Subscribe to real-time notifications
export function subscribeToNotifications(userId: string, callback: (notif: any) => void) {
  return supabase
    .channel(`notifications:${userId}`)
    .on("postgres_changes", {
      event: "INSERT",
      schema: "public",
      table: "notifications",
      filter: `user_id=eq.${userId}`,
    }, (payload) => callback(payload.new))
    .subscribe();
}

// ═══ PRO PHOTOS ═══

export async function getProPhotos(proProfileId: string) {
  const { data } = await supabase
    .from("pro_photos")
    .select("*")
    .eq("pro_profile_id", proProfileId)
    .order("sort_order");
  return (data || []).map((p: any) => p.url);
}

// ═══ HELPERS ═══

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days}d ago`;
  const weeks = Math.floor(days / 7);
  if (weeks < 4) return `${weeks}w ago`;
  return `${Math.floor(days / 30)}mo ago`;
}
