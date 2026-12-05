import { useState } from "react";
import { DashboardLayout } from "@shared/ui/templates/dashboard-layout";

export function ElementsPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  return (
    <DashboardLayout
      isSoon={false}
      onToggleSidebar={() => setSidebarCollapsed((value) => !value)}
      sidebarCollapsed={sidebarCollapsed}
    >
      <div className="flex min-h-screen flex-col items-center justify-center gap-4  p-4 text-white">
        <h1 className="text-2xl font-bold">Elements Page</h1>
        <p className="text-center text-lg">
          This is a placeholder page for the Elements section.
        </p>
      </div>
    </DashboardLayout>
  );
}
