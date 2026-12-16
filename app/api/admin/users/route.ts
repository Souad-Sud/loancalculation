
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createClient as createAdminClient } from "@supabase/supabase-js";
import { connection } from "next/server";

export async function GET() {
  try {
    // Tell Next.js to wait for an incoming request
    // before accessing request-specific information.
    await connection();
    // Verify logged-in user
    const supabase = await createClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: "Please log in." },
        { status: 401 }
      );
    }

    // Check whether the logged-in user is an admin
    const { data: admin, error: adminError } = await supabase
      .from("admin_users")
      .select("user_id")
      .eq("user_id", user.id)
      .maybeSingle();

    if (adminError || !admin) {
      return NextResponse.json(
        { error: "You are not authorized to access this page." },
        { status: 403 }
      );
    }

    // Supabase service role configuration
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

    if (!serviceKey || !supabaseUrl) {
      return NextResponse.json(
        { error: "Supabase server configuration is missing." },
        { status: 500 }
      );
    }

    const adminSupabase = createAdminClient(
      supabaseUrl,
      serviceKey,
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      }
    );

    // Get registered Auth users
    const { data: usersData, error: usersError } =
      await adminSupabase.auth.admin.listUsers({
        page: 1,
        perPage: 1000,
      });

    if (usersError) {
      return NextResponse.json(
        { error: usersError.message },
        { status: 500 }
      );
    }

    // Get all administrator IDs
    const { data: admins, error: adminsError } =
      await adminSupabase
        .from("admin_users")
        .select("user_id");

    if (adminsError) {
      return NextResponse.json(
        { error: adminsError.message },
        { status: 500 }
      );
    }

    const adminIds = new Set(
      admins.map((admin) => admin.user_id)
    );

    // Exclude admins by ID and the specified admin email
    const normalUsers = usersData.users.filter((item) => {
      const isAdminById = adminIds.has(item.id);

      const isAdminByEmail =
        item.email?.toLowerCase() ===
        "taki.souad-90@hotmail.com";

      return !isAdminById && !isAdminByEmail;
    });

    // Get down-payment calculations
    const { data: downPayments, error: downError } =
      await adminSupabase
        .from("down_payment_calculations")
        .select("user_id");

    if (downError) {
      return NextResponse.json(
        { error: downError.message },
        { status: 500 }
      );
    }

    // Get mortgage calculations
    const { data: mortgages, error: mortgageError } =
      await adminSupabase
        .from("mortgage_calculations")
        .select("user_id");

    if (mortgageError) {
      return NextResponse.json(
        { error: mortgageError.message },
        { status: 500 }
      );
    }

    // Build normal users list
    const users = normalUsers.map((item) => {
      const downPaymentCount =
        downPayments.filter(
          (x) => x.user_id === item.id
        ).length;

      const mortgageCount =
        mortgages.filter(
          (x) => x.user_id === item.id
        ).length;

      return {
        id: item.id,
        email: item.email ?? "",
        username:
          item.user_metadata?.full_name ??
          item.user_metadata?.username ??
          "",
        created_at: item.created_at,
        downPaymentCount,
        mortgageCount,
      };
    });

    // Return statistics and registered users
    return NextResponse.json({
      totalUsers: users.length,

      totalDownPayments: users.reduce(
        (sum, item) => sum + item.downPaymentCount,
        0
      ),

      totalMortgages: users.reduce(
        (sum, item) => sum + item.mortgageCount,
        0
      ),

      users,
    });

  } catch (error) {
    console.error("Admin API error:", error);

    return NextResponse.json(
      { error: "An unexpected server error occurred." },
      { status: 500 }
    );
  }
}
