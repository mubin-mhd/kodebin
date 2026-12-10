import { navbarSlots } from "@design-system/components/organisms/Navbar/contract";
import { Button } from "../../atoms/button";

type TopNavbarProps = {
  onToggleMobileSidebar?: () => void;
  onToggleSidebar?: () => void;
  sidebarCollapsed?: boolean;
};

export function TopNavbar({
  onToggleMobileSidebar,
  onToggleSidebar,
  sidebarCollapsed = false,
}: TopNavbarProps) {
  return (
    <header className={navbarSlots.root}>
      <div
        className={`${navbarSlots.container} h-14 sm:h-16 flex items-center`}
      >
        <Button
          aria-label="Open sidebar"
          className="md:hidden"
          onClick={onToggleMobileSidebar}
          size="sm"
          type="button"
          variant="ghost"
        >
          <span className="text-2xl">☰</span>
        </Button>

        <Button
          aria-label="Toggle sidebar size"
          className="hidden md:inline-flex lg:hidden"
          onClick={onToggleSidebar}
          size="sm"
          type="button"
          variant="ghost"
        >
          {sidebarCollapsed ? ">>" : "<<"}
        </Button>

        <h3
          className={`${navbarSlots.brand} truncate text-xl md:text-base md:hidden`}
        >
          Kodebin
        </h3>
      </div>
    </header>
  );
}
