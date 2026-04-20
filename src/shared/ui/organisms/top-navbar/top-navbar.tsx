import { navbarSlots } from "@design-system/components/organisms/Navbar/contract";
import { useNavigate } from "react-router-dom";
import { Button } from "../../atoms/button";

type TopNavbarProps = {
  onToggleSidebar?: () => void;
};

export function TopNavbar({ onToggleSidebar }: TopNavbarProps) {
  const navigate = useNavigate();

  return (
    <header className={navbarSlots.root}>
      <div className={navbarSlots.container}>
        <Button
          className="lg:hidden"
          onClick={onToggleSidebar}
          size="sm"
          type="button"
          variant="ghost"
        >
          Menu
        </Button>
        <p className={navbarSlots.brand}>Course Library</p>
        <div className={navbarSlots.actions}>
          <Button onClick={() => navigate("/login")} size="sm" type="button" variant="secondary">
            Login
          </Button>
          <Button onClick={() => navigate("/signup")} size="sm" type="button" variant="primary">
            Sign Up
          </Button>
        </div>
      </div>
    </header>
  );
}
