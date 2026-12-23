import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    try {
      const { getSupabase } = await import("@/lib/supabase");
      const supabase = getSupabase();

      const { error } = await supabase.from("newsletter").insert({ email });

      if (error && error.code !== "23505") {
        console.error("Supabase error:", error);
        return NextResponse.json({ error: "Failed to subscribe" }, { status: 500 });
      }
    } catch (dbError) {
      console.error("Database not configured:", dbError);
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
