import { createClient } from "@/lib/supabase/server";
import { PlayersTable } from "@/components/admin/players-table";

export default async function PlayersPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: adminData } = await supabase
    .from("admins")
    .select("role, state_id")
    .eq("id", user?.id)
    .single();

  const isGeneralSecretary = adminData?.role === "general_secretary";

  // Fetch players based on role
  const playersQuery = supabase
    .from("players")
    .select("*, states(name), districts(name)")
    .order("created_at", { ascending: false });

  if (!isGeneralSecretary && adminData?.state_id) {
    playersQuery.eq("state_id", adminData.state_id);
  }

  const { data: players } = await playersQuery;

  // Fetch states for filtering (only for general secretary)
  const { data: states } = isGeneralSecretary
    ? await supabase.from("states").select("*").order("name")
    : { data: null };

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          {isGeneralSecretary ? "All Players" : "State Players"}
        </h1>
        <p className="text-muted-foreground">
          {isGeneralSecretary
            ? "View and manage all registered players"
            : "View players registered in your state"}
        </p>
      </div>

      <PlayersTable
        players={players || []}
        states={states}
        isGeneralSecretary={isGeneralSecretary}
      />
    </div>
  );
}
