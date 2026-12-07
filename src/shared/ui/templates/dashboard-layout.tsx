import { type ReactNode, useState } from "react";
import { useAuth } from "@hooks/useAuth.js";
import { AppSidebar } from "../organisms/app-sidebar/app-sidebar";
import { TopNavbar } from "../organisms/top-navbar/top-navbar";
import { PublicNavbar } from "../organisms/public-navbar/public-navbar";
import { AppLayout } from "./app-layout";
import { Container } from "./container";

type DashboardLayoutProps = {
  children: ReactNode;
  onToggleSidebar: () => void;
  sidebarCollapsed: boolean;
  containerClassName?: string;
  isSoon?: boolean;
};

export function DashboardLayout({
  children,
  onToggleSidebar,
  sidebarCollapsed,
  containerClassName,
  isSoon = true,
}: DashboardLayoutProps) {
  const { user } = useAuth() as { user: unknown };
  const isAuthenticated = Boolean(user);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-transparent text-text-primary">
        <PublicNavbar />
        {isSoon && (
          <div className="px-3 py-3 text-base md:text-lg w-full text-white bg-warning-500 h-14 md:h-20 flex items-center justify-center">
            <a href="/consultation" className="underline mr-2">
              <strong>Get in Touch </strong>
            </a>{" "}
            <span>to Boost & Optimize Your Website</span>
          </div>
        )}
        <main className="min-w-0">
          <Container className={containerClassName}>{children}</Container>
        </main>
      </div>
    );
  }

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
      {isSoon && (
        <div className="px-3 py-3 text-base md:text-lg w-full text-white bg-warning-500 h-14 md:h-20">
          More features are coming soon. <strong>Stay tuned.</strong>
        </div>
      )}
      <Container className={containerClassName}>{children}</Container>
    </AppLayout>
  );
}
