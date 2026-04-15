import type { Metadata } from "next";
import { cookies } from "next/headers";

import { AdminDashboard } from "@/components/ui/admin-dashboard";
import { AdminLoginForm } from "@/components/ui/admin-login-form";
import { ADMIN_SESSION_COOKIE, hasValidAdminSession } from "@/lib/admin-auth";

export const metadata: Metadata = {
  title: "Admin",
  description: "Internal admin dashboard for portfolio leads and analytics."
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  const isAuthenticated = await hasValidAdminSession(token);

  return (
    <section className="shell py-10 sm:py-14 lg:py-20">
      {isAuthenticated ? <AdminDashboard /> : <AdminLoginForm />}
    </section>
  );
}
