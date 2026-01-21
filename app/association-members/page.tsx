import { createClient } from "@/lib/supabase/server";
import { TopHeader } from "@/components/top-header";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { User, Users } from "lucide-react";

export const metadata = {
  title: "Association Members - T10 TBCA",
  description:
    "Meet the national and state level office bearers of T10 Tennis Ball Cricket Association of India.",
};

export default async function AssociationMembersPage() {
  const supabase = await createClient();

  const { data: members } = await supabase
    .from("association_members")
    .select("*, states(name)")
    .order("is_national", { ascending: false })
    .order("display_order", { ascending: true });

  const nationalMembers = members?.filter((m) => m.is_national) || [];
  const stateMembers = members?.filter((m) => !m.is_national) || [];

  // Group state members by state
  const stateGroups: { [key: string]: typeof stateMembers } = {};
  stateMembers.forEach((member) => {
    const stateName = (member.states as { name: string } | null)?.name || "Other";
    if (!stateGroups[stateName]) {
      stateGroups[stateName] = [];
    }
    stateGroups[stateName].push(member);
  });

  return (
    <div className="min-h-screen flex flex-col">
      <TopHeader />
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-primary py-16">
          <div className="container mx-auto px-4 text-center">
            <span className="inline-block bg-accent text-accent-foreground px-4 py-1 rounded-full text-sm font-medium mb-4">
              Our Team
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
              Association Members
            </h1>
            <p className="text-primary-foreground/90 max-w-xl mx-auto">
              Meet the dedicated leaders driving the growth of T10 Tennis Ball Cricket
              across India.
            </p>
          </div>
        </section>

        {/* National Members */}
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <Users className="h-6 w-6 text-primary" />
                  National Office Bearers
                </CardTitle>
              </CardHeader>
              <CardContent>
                {nationalMembers.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                    {nationalMembers.map((member) => (
                      <div
                        key={member.id}
                        className="text-center group"
                      >
                        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 mx-auto mb-4 overflow-hidden flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                          {member.photo_url ? (
                            <img
                              src={member.photo_url || "/placeholder.svg"}
                              alt={member.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <User className="h-16 w-16 text-primary" />
                          )}
                        </div>
                        <h3 className="font-semibold text-lg">{member.name}</h3>
                        <p className="text-primary font-medium">
                          {member.designation}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-center py-8 text-muted-foreground">
                    National office bearers will be announced soon.
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </section>

        {/* State Members */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8 text-center">
              State Level Representatives
            </h2>

            {Object.keys(stateGroups).length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Object.entries(stateGroups)
                  .sort((a, b) => a[0].localeCompare(b[0]))
                  .map(([stateName, stateMembers]) => (
                    <Card key={stateName}>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-lg">{stateName}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {stateMembers.map((member) => (
                            <div
                              key={member.id}
                              className="flex items-center gap-3"
                            >
                              <div className="w-12 h-12 rounded-full bg-primary/10 flex-shrink-0 overflow-hidden flex items-center justify-center">
                                {member.photo_url ? (
                                  <img
                                    src={member.photo_url || "/placeholder.svg"}
                                    alt={member.name}
                                    className="w-full h-full object-cover"
                                  />
                                ) : (
                                  <User className="h-6 w-6 text-primary" />
                                )}
                              </div>
                              <div>
                                <p className="font-medium">{member.name}</p>
                                <p className="text-sm text-primary">
                                  {member.designation}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Users className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold mb-2">
                  State Representatives Coming Soon
                </h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                  We are in the process of appointing state level representatives
                  across all states of India. Check back soon for updates.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
