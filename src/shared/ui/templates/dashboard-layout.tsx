import { type ReactNode } from "react";
import { dashboardLayoutSlots } from "@design-system/components/organisms/DashboardLayout/contract";
import { AppSidebar } from "../organisms/app-sidebar/app-sidebar";
import { TopNavbar } from "../organisms/top-navbar/top-navbar";

type DashboardLayoutProps = {
  children: ReactNode;
  onToggleSidebar: () => void;
  sidebarCollapsed: boolean;
};

export function DashboardLayout({
  children,
  onToggleSidebar,
  sidebarCollapsed,
}: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-transparent text-text-primary">
      <div className="lg:hidden">
        <TopNavbar onToggleSidebar={onToggleSidebar} />
      </div>

      <div className={dashboardLayoutSlots.root}>
        <div className="hidden lg:block">
          <AppSidebar collapsed={sidebarCollapsed} />
        </div>
        <main className={dashboardLayoutSlots.main}>
          <section className={dashboardLayoutSlots.content}>{children}</section>
        </main>
      </div>
    </div>
  );
}
