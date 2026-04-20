import { useState } from "react";
import { Button } from "@shared/ui/atoms/button";
import { DashboardLayout } from "@shared/ui/templates/dashboard-layout";

type InfoPageProps = {
  description: string;
  title: string;
};

export function InfoPage({ description, title }: InfoPageProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <DashboardLayout
      onToggleSidebar={() => setSidebarCollapsed((value) => !value)}
      sidebarCollapsed={sidebarCollapsed}
    >
      <div className="rounded-xl border border-border-default bg-bg-surface p-10">
        <h1 className="text-3xl font-bold text-text-primary">{title}</h1>
        <p className="mt-2 max-w-2xl text-text-secondary">{description}</p>
        <Button className="mt-6" type="button" variant="primary">
          Explore
        </Button>
      </div>
    </DashboardLayout>
  );
}
