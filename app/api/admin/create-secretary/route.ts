import { NextResponse } from "next/server";
import { createClient as createServerClient } from "@/lib/supabase/server";
import { createClient } from "@supabase/supabase-js";

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(request: Request) {
  try {
    // Check if current user is general secretary
    const supabase = await createServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { data: adminData } = await supabase
      .from("admins")
      .select("role")
      .eq("id", user.id)
      .single();

    if (adminData?.role !== "general_secretary") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { name, email, password, phone, stateId } = await request.json();

    // Create auth user using admin client
    const { data: authData, error: authError } =
      await supabaseAdmin.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
      });

    if (authError) {
      console.error("Error creating auth user:", authError);
      return NextResponse.json({ error: authError.message }, { status: 400 });
    }

    // Create admin record
    const { error: insertError } = await supabaseAdmin.from("admins").insert({
      id: authData.user.id,
      email,
      name,
      phone,
      role: "state_secretary",
      state_id: stateId,
    });

    if (insertError) {
      // Rollback: delete the auth user if admin insert fails
      await supabaseAdmin.auth.admin.deleteUser(authData.user.id);
      console.error("Error creating admin record:", insertError);
      return NextResponse.json(
        { error: "Failed to create secretary" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error creating secretary:", error);
    return NextResponse.json(
      { error: "An error occurred" },
      { status: 500 }
    );
  }
}
