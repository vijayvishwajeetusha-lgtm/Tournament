import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, MapPin, Calendar, TrendingUp } from "lucide-react";

export default async function AdminDashboard() {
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

  // Fetch stats based on role
  let playerCount = 0;
  let stateCount = 0;
  let eventCount = 0;
  let recentRegistrations = 0;

  if (isGeneralSecretary) {
    const [players, states, events, recent] = await Promise.all([
      supabase.from("players").select("id", { count: "exact", head: true }),
      supabase.from("states").select("id", { count: "exact", head: true }),
      supabase
        .from("events")
        .select("id", { count: "exact", head: true })
        .eq("is_active", true),
      supabase
        .from("players")
        .select("id", { count: "exact", head: true })
        .gte(
          "created_at",
          new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
        ),
    ]);

    playerCount = players.count || 0;
    stateCount = states.count || 0;
    eventCount = events.count || 0;
    recentRegistrations = recent.count || 0;
  } else {
    const [players, recent] = await Promise.all([
      supabase
        .from("players")
        .select("id", { count: "exact", head: true })
        .eq("state_id", adminData?.state_id),
      supabase
        .from("players")
        .select("id", { count: "exact", head: true })
        .eq("state_id", adminData?.state_id)
        .gte(
          "created_at",
          new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
        ),
    ]);

    playerCount = players.count || 0;
    recentRegistrations = recent.count || 0;
  }

  // Fetch recent players
  const { data: recentPlayers } = isGeneralSecretary
    ? await supabase
        .from("players")
        .select("*, states(name)")
        .order("created_at", { ascending: false })
        .limit(5)
    : await supabase
        .from("players")
        .select("*, states(name)")
        .eq("state_id", adminData?.state_id)
        .order("created_at", { ascending: false })
        .limit(5);

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here is an overview of the{" "}
          {isGeneralSecretary ? "association" : "your state"}.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Players</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{playerCount}</div>
            <p className="text-xs text-muted-foreground">
              {isGeneralSecretary ? "Across all states" : "In your state"}
            </p>
          </CardContent>
        </Card>

        {isGeneralSecretary && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">States</CardTitle>
              <MapPin className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stateCount}</div>
              <p className="text-xs text-muted-foreground">Active states</p>
            </CardContent>
          </Card>
        )}

        {isGeneralSecretary && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Active Events</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{eventCount}</div>
              <p className="text-xs text-muted-foreground">Upcoming events</p>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">New This Week</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{recentRegistrations}</div>
            <p className="text-xs text-muted-foreground">New registrations</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Players */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Registrations</CardTitle>
        </CardHeader>
        <CardContent>
          {recentPlayers && recentPlayers.length > 0 ? (
            <div className="space-y-4">
              {recentPlayers.map((player) => (
                <div
                  key={player.id}
                  className="flex items-center justify-between p-3 bg-muted rounded-lg"
                >
                  <div>
                    <p className="font-medium">{player.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {player.email} | {player.mobile}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">
                      {(player.states as { name: string } | null)?.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(player.created_at).toLocaleDateString("en-IN")}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-8">
              No recent registrations
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
