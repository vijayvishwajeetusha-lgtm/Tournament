import React from "react"
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AdminSidebar } from "@/components/admin/admin-sidebar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  // Check if user is an admin
  const { data: adminData } = await supabase
    .from("admins")
    .select("*, states(name)")
    .eq("id", user.id)
    .single();

  if (!adminData) {
    redirect("/auth/login");
  }

  return (
    <div className="min-h-screen bg-muted flex">
      <AdminSidebar admin={adminData} />
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  );
}
