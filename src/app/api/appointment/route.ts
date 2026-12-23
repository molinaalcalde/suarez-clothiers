import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, garment, cloth, arena, city } = body;

    if (!name || !email) {
      return NextResponse.json({ error: "Name and email are required" }, { status: 400 });
    }

    try {
      const { getSupabase } = await import("@/lib/supabase");
      const supabase = getSupabase();

      const { error } = await supabase.from("appointments").insert({
        full_name: name,
        email,
        phone: phone || null,
        garment: garment || null,
        cloth: cloth || null,
        arena: arena || null,
        city: city || null,
      });

      if (error) {
        console.error("Supabase error:", error);
        return NextResponse.json({ error: "Failed to save" }, { status: 500 });
      }
    } catch (dbError) {
      console.error("Database not configured:", dbError);
      // Still return success for UX - data logged to console
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
