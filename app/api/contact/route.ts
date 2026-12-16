import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { validateContactForm } from "@/lib/contact/validations";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Validate submitted form data
    const validation = validateContactForm(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: validation.error },
        { status: 400 }
      );
    }

    // Connect to Supabase
    const supabase = await createClient();

    // Save contact message
    const { error } = await supabase
      .from("contact_messages")
      .insert(validation.data);

    if (error) {
      console.error("Contact message save error:", error);

      return NextResponse.json(
        {
          error: "Your message could not be saved. Please try again.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Your message has been sent successfully!",
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Contact API error:", error);

    return NextResponse.json(
      { error: "Invalid request. Please try again." },
      { status: 400 }
    );
  }
}