
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createClient as createAdminClient } from "@supabase/supabase-js";

async function authorizeAdmin() {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return {
      error: NextResponse.json(
        { error: "Please log in." },
        { status: 401 }
      ),
    };
  }

  const { data: admin, error: adminError } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (adminError || !admin) {
    return {
      error: NextResponse.json(
        { error: "You are not authorized." },
        { status: 403 }
      ),
    };
  }

  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

  if (!serviceKey || !supabaseUrl) {
    return {
      error: NextResponse.json(
        { error: "Supabase configuration is missing." },
        { status: 500 }
      ),
    };
  }

  return {
    client: createAdminClient(supabaseUrl, serviceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }),
  };
}

// GET: Load contact messages
export async function GET() {
  try {
    const result = await authorizeAdmin();

    if (result.error) return result.error;

    const { data, error } = await result.client!
      .from("contact_messages")
      .select("id, name, email, subject, message, created_at")
      .order("created_at", { ascending: false });

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      messages: data ?? [],
    });
  } catch (error) {
    console.error("Messages API error:", error);

    return NextResponse.json(
      { error: "Could not load messages." },
      { status: 500 }
    );
  }
}

// DELETE: Delete a contact message
export async function DELETE(request: Request) {
  try {
    const result = await authorizeAdmin();

    if (result.error) return result.error;

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "Message ID is required." },
        { status: 400 }
      );
    }

    const { error } = await result.client!
      .from("contact_messages")
      .delete()
      .eq("id", id);

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete message error:", error);

    return NextResponse.json(
      { error: "Could not delete message." },
      { status: 500 }
    );
  }
}
