import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  getToken,
  clearToken,
  isAuthenticated,
  getAdminProfile,
} from "@/lib/admin-store";

export const Route = createFileRoute("/admin/")({
  component: DashboardPage,
  beforeLoad: () => {
    if (!isAuthenticated()) {
      throw new Error("redirect:/admin/login");
    }
  },
});

function DashboardPage() {
  const navigate = useNavigate();
  const [admin, setAdmin] = useState<{ id: string; email: string } | null>(
    null
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isAuthenticated()) {
      getAdminProfile()
        .then((data) => setAdmin(data.admin))
        .catch(() => {
          clearToken();
          navigate({ to: "/admin/login" });
        })
        .finally(() => setLoading(false));
    } else {
      navigate({ to: "/admin/login" });
    }
  }, [navigate]);

  function handleLogout() {
    clearToken();
    navigate({ to: "/admin/login" });
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-muted">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted">
      <header className="flex items-center justify-between border-b bg-card px-6 py-4">
        <h1 className="font-display text-lg font-bold">Admin Dashboard</h1>
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground">
            {admin?.email}
          </span>
          <button
            onClick={handleLogout}
            className="rounded-full bg-destructive px-4 py-1.5 text-sm font-semibold text-white"
          >
            Sign out
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border bg-card p-6 shadow-sm">
            <h2 className="font-display text-sm font-semibold text-muted-foreground">
              Welcome
            </h2>
            <p className="mt-2 text-2xl font-bold">
              {admin?.email}
            </p>
          </div>

          <div className="rounded-2xl border bg-card p-6 shadow-sm">
            <h2 className="font-display text-sm font-semibold text-muted-foreground">
              Status
            </h2>
            <p className="mt-2 text-2xl font-bold text-green-600">
              Authenticated
            </p>
          </div>

          <div className="rounded-2xl border bg-card p-6 shadow-sm">
            <h2 className="font-display text-sm font-semibold text-muted-foreground">
              API Connection
            </h2>
            <p className="mt-2 text-2xl font-bold text-amber-600">
              Configure
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border bg-card p-8 text-center shadow-sm">
          <h2 className="font-display text-lg font-semibold">
            Dashboard Content
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Add your dashboard widgets here — inquiries, applications,
            student management, etc.
          </p>
        </div>
      </main>
    </div>
  );
}
