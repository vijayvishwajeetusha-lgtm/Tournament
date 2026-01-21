import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { StateSecretariesManager } from "@/components/admin/state-secretaries-manager";

export default async function StateSecretariesPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: adminData } = await supabase
    .from("admins")
    .select("role")
    .eq("id", user?.id)
    .single();

  // Only general secretary can access this page
  if (adminData?.role !== "general_secretary") {
    redirect("/admin");
  }

  // Fetch state secretaries
  const { data: secretaries } = await supabase
    .from("admins")
    .select("*, states(name)")
    .eq("role", "state_secretary")
    .order("created_at", { ascending: false });

  // Fetch all states
  const { data: states } = await supabase
    .from("states")
    .select("*")
    .order("name");

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">State Secretaries</h1>
        <p className="text-muted-foreground">
          Manage state secretaries and their access
        </p>
      </div>

      <StateSecretariesManager
        secretaries={secretaries || []}
        states={states || []}
      />
    </div>
  );
}
