import { type ReactNode } from "react";
import { cn } from "@design-system/utils";
import { MobileDrawer } from "./mobile-drawer";

type AppLayoutProps = {
  children: ReactNode;
  mobileSidebarOpen: boolean;
  onMobileSidebarClose: () => void;
  sidebar: ReactNode;
  sidebarCollapsed?: boolean;
  topbar: ReactNode;
};

export function AppLayout({
  children,
  mobileSidebarOpen,
  onMobileSidebarClose,
  sidebar,
  sidebarCollapsed = false,
  topbar,
}: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-transparent text-text-primary">
      <MobileDrawer onClose={onMobileSidebarClose} open={mobileSidebarOpen}>
        {sidebar}
      </MobileDrawer>

      <aside
        className={cn(
          "hidden border-r border-border-default bg-bg-surface md:fixed md:inset-y-0 md:left-0 md:z-30 md:block",
          sidebarCollapsed ? "md:w-[84px] lg:w-[260px]" : "md:w-[260px]",
        )}
      >
        {sidebar}
      </aside>

      <div
        className={cn(
          "min-h-screen",
          sidebarCollapsed ? "md:pl-[84px] lg:pl-[260px]" : "md:pl-[260px]",
        )}
      >
        {topbar}
        <main className="min-w-0">{children}</main>
      </div>
    </div>
  );
}
