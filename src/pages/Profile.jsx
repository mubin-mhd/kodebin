import { useMemo, useState } from "react";
import { Avatar } from "@shared/ui/atoms/avatar";
import { DashboardLayout } from "@shared/ui/templates/dashboard-layout";
import { useAuth } from "@hooks/useAuth";
import { useDocumentMeta } from "@shared/hooks";

function getDisplayName(user) {
  if (user?.name && user.name.trim()) {
    return user.name.trim();
  }

  return user?.email?.split("@")[0] || "Kodebin User";
}

function getInitials(name) {
  const value = name?.trim() || "";

  if (!value) {
    return "KB";
  }

  const parts = value.split(/\s+/).filter(Boolean);

  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase() || "KB";
  }

  return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`.toUpperCase() || "KB";
}

function formatJoinDate(createdAt) {
  if (!createdAt) {
    return "-";
  }

  try {
    return new Date(createdAt).toLocaleDateString(undefined, {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return "-";
  }
}

export function ProfilePage() {
  const { user } = useAuth();

  useDocumentMeta({ title: "Profile | Kodebin", noindex: true });

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const displayName = useMemo(() => getDisplayName(user), [user]);
  const avatarFallback = useMemo(() => getInitials(displayName), [displayName]);
  const joinDate = useMemo(
    () => formatJoinDate(user?.createdAt),
    [user?.createdAt],
  );

  return (
    <DashboardLayout
      onToggleSidebar={() => setSidebarCollapsed((value) => !value)}
      sidebarCollapsed={sidebarCollapsed}
    >
      <div className="mx-auto w-full max-w-3xl space-y-6">
        <header>
          <h1 className="text-3xl font-semibold text-text-primary">Profile</h1>
          <p className="mt-2 text-text-secondary">
            Manage your personal information and account details.
          </p>
        </header>

        <section className="rounded-2xl border border-border-default bg-bg-surface p-6 mt-4">
          <div className="flex items-center gap-4">
            <Avatar
              className="h-16 w-16 bg-primary-500/20 text-lg text-white"
              fallback={avatarFallback}
            />
            <div>
              <p className="text-lg font-semibold text-text-primary">
                {displayName}
              </p>
              <p className="text-sm text-text-secondary">Joined {joinDate}</p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="space-y-1 sm:col-span-2">
              <span className="text-sm font-medium text-text-secondary">
                Full Name
              </span>
              <p className="w-full rounded-lg border border-border-default bg-white/5 px-3 py-2 text-text-primary">
                {user?.name || "-"}
              </p>
            </div>

            <div className="space-y-1 sm:col-span-2">
              <span className="text-sm font-medium text-text-secondary">
                Email
              </span>
              <p className="w-full rounded-lg border border-border-default bg-white/5 px-3 py-2 text-text-primary">
                {user?.email || "-"}
              </p>
            </div>

            <div className="space-y-1 sm:col-span-2">
              <span className="text-sm font-medium text-text-secondary">
                Join Date
              </span>
              <p className="w-full rounded-lg border border-border-default bg-white/5 px-3 py-2 text-text-secondary">
                {joinDate}
              </p>
            </div>
          </div>

          <p className="mt-6 text-sm text-text-secondary">
            Profile editing isn&apos;t available yet.
          </p>
        </section>
      </div>
    </DashboardLayout>
  );
}
