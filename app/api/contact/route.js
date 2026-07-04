import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { isSupabaseAdminConfigured } from "@/lib/supabase/config";
import { isResendConfigured, sendContactEmail } from "@/lib/resend";

export async function POST(request) {
  if (!isSupabaseAdminConfigured() && !isResendConfigured()) {
    return NextResponse.json(
      { error: "Contact service is not configured. Add credentials to .env" },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const fullname = body.fullname?.trim();
    const email = body.email?.trim();
    const message = body.message?.trim();

    if (!fullname || !email || !message) {
      return NextResponse.json(
        { error: "Full name, email, and message are required." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    let savedId = null;

    if (isSupabaseAdminConfigured()) {
      const supabase = createAdminClient();

      const { data, error } = await supabase
        .from("contact_messages")
        .insert({ fullname, email, message })
        .select("id")
        .single();

      if (error) {
        console.error("Supabase contact insert error:", error);
        return NextResponse.json(
          { error: "Failed to save your message. Please try again." },
          { status: 500 }
        );
      }

      savedId = data.id;
    }

    if (isResendConfigured()) {
      try {
        await sendContactEmail({ fullname, email, message });
      } catch (emailError) {
        console.error("Resend email error:", emailError);
        return NextResponse.json(
          { error: "Failed to send your message. Please try again." },
          { status: 500 }
        );
      }
    }

    return NextResponse.json({
      success: true,
      id: savedId,
      message: "Your message has been sent successfully.",
    });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
