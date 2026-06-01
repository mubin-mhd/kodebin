import { type ReactNode, useState } from "react";
import { AppSidebar } from "../organisms/app-sidebar/app-sidebar";
import { TopNavbar } from "../organisms/top-navbar/top-navbar";
import { AppLayout } from "./app-layout";
import { Container } from "./container";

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
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <AppLayout
      mobileSidebarOpen={mobileSidebarOpen}
      onMobileSidebarClose={() => setMobileSidebarOpen(false)}
      sidebar={
        <AppSidebar
          collapsed={sidebarCollapsed}
          onNavigate={() => setMobileSidebarOpen(false)}
        />
      }
      sidebarCollapsed={sidebarCollapsed}
      topbar={
        <TopNavbar
          onToggleMobileSidebar={() => setMobileSidebarOpen((open) => !open)}
          onToggleSidebar={onToggleSidebar}
          sidebarCollapsed={sidebarCollapsed}
        />
      }
    >
      <Container>{children}</Container>
    </AppLayout>
  );
}
