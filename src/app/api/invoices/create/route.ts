import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function POST(req: Request) {
  try {
    const {
      proId, clientName, clientEmail, clientAddress, clientPhone,
      companyName, items, taxRate, theme, notes, paymentTerms,
    } = await req.json();

    // Generate invoice number
    const { count } = await supabaseAdmin
      .from("invoices")
      .select("*", { count: "exact", head: true })
      .eq("pro_id", proId);

    const invoiceNumber = `INV-${String((count || 0) + 1).padStart(4, "0")}`;

    // Calculate due date
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + parseInt(paymentTerms || "15"));

    // Create the invoice
    const { data, error } = await supabaseAdmin
      .from("invoices")
      .insert({
        invoice_number: invoiceNumber,
        pro_id: proId,
        client_name: clientName,
        client_email: clientEmail,
        client_address: clientAddress,
        client_phone: clientPhone,
        company_name: companyName,
        items: JSON.stringify(items),
        tax_rate: taxRate || 8.8,
        theme: theme || "mid",
        notes,
        payment_terms: paymentTerms || "15",
        due_date: dueDate.toISOString(),
        status: "pending",
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ success: true, invoice: data });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
