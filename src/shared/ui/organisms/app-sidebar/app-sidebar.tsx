import { useMemo } from "react";
import { NavLink } from "react-router-dom";
import {
  sidebarModeClasses,
  sidebarSlots,
  type SidebarMode,
} from "@design-system/components/organisms/Sidebar/contract";
import { cn } from "@design-system/utils";
import {
  HomeIcon,
  CoursesIcon,
  CommunityIcon,
  YoutubeIcon,
  LoginIcon,
  SignupIcon,
} from "@shared/ui/icons";

type MenuIconName =
  | "home"
  | "courses"
  | "community"
  | "youtube"
  | "login"
  | "signup";

type SidebarItem = {
  badge?: string;
  icon: MenuIconName;
  id: string;
  label: string;
  path: string;
  section: "top" | "middle" | "bottom";
};

type AppSidebarProps = {
  collapsed?: boolean;
};

const SIDEBAR_ITEMS: SidebarItem[] = [
  { id: "pro", icon: "home", label: "Home", path: "/", section: "top" },
  {
    id: "courses",
    icon: "courses",
    label: "All Courses",
    path: "/courses",
    section: "top",
  },
  {
    id: "community",
    icon: "community",
    label: "Community",
    path: "/community",
    section: "top",
    badge: "NEW",
  },
  {
    id: "youtube",
    icon: "youtube",
    label: "YouTube Channel",
    path: "https://www.youtube.com/@kodebin1455",
    section: "middle",
  },
  {
    id: "login",
    icon: "login",
    label: "Login",
    path: "/login",
    section: "bottom",
  },
  {
    id: "signup",
    icon: "signup",
    label: "Sign Up",
    path: "/signup",
    section: "bottom",
  },
];

function MenuIcon({ icon }: { icon: MenuIconName }) {
  const iconClass = "h-4.5 w-4.5";

  switch (icon) {
    case "home":
      return <HomeIcon className={iconClass} />;
    case "courses":
      return <CoursesIcon className={iconClass} />;
    case "community":
      return <CommunityIcon className={iconClass} />;
    case "youtube":
      return <YoutubeIcon className={iconClass} />;
    case "login":
      return <LoginIcon className={iconClass} />;
    case "signup":
      return <SignupIcon className={iconClass} />;
    default:
      return null;
  }
}

function MenuItemIcon({
  icon,
  isActive,
}: {
  icon: MenuIconName;
  isActive: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-lg bg-white/5 transition-colors group-hover:bg-white/10",
        isActive
          ? "text-white group-hover:bg-white/10"
          : "text-text-secondary group-hover:text-text-primary",
      )}
    >
      <MenuIcon icon={icon} />
    </span>
  );
}

export function AppSidebar({ collapsed = false }: AppSidebarProps) {
  const mode: SidebarMode = collapsed ? "collapsed" : "expanded";

  const groupedItems = useMemo(() => {
    return {
      top: SIDEBAR_ITEMS.filter((item) => item.section === "top"),
      middle: SIDEBAR_ITEMS.filter((item) => item.section === "middle"),
      bottom: SIDEBAR_ITEMS.filter((item) => item.section === "bottom"),
    };
  }, []);

  return (
    <aside className={cn(sidebarSlots.root, sidebarModeClasses[mode])}>
      <div className={sidebarSlots.content}>
        <div className="flex h-16 items-center px-3">
          <NavLink className="inline-flex items-center gap-2" end to="/">
            <img
              alt="kodebin"
              className="h-full w-full object-cover mt-4"
              src="./images/kodebin.png"
            />
          </NavLink>
        </div>

        <div className="my-4 h-px bg-border-subtle" />

        <nav className="mt-4 space-y-1">
          {groupedItems.top.map((item) => (
            <NavLink
              className={({ isActive }) =>
                cn(
                  sidebarSlots.item,
                  isActive ? "text-white" : "",
                  collapsed ? "justify-center px-2" : "",
                )
              }
              end={item.path === "/"}
              key={item.id}
              to={item.path}
              target={item.path.startsWith("http") ? "_blank" : undefined}
            >
              {({ isActive }) => (
                <>
                  <MenuItemIcon icon={item.icon} isActive={isActive} />
                  {!collapsed ? (
                    <span className="inline-flex items-center gap-2 font-semibold">
                      {item.label}
                      {item.badge ? (
                        <span className="rounded-sm bg-warning-500 px-1.5 py-0.5 text-[10px] font-bold text-neutral-950">
                          {item.badge}
                        </span>
                      ) : null}
                    </span>
                  ) : null}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="my-4 h-px bg-border-subtle" />

        <nav className="space-y-1">
          {groupedItems.middle.map((item) => (
            <NavLink
              className={({ isActive }) =>
                cn(
                  sidebarSlots.item,
                  isActive ? "text-white" : "",
                  collapsed ? "justify-center px-2" : "",
                )
              }
              end={item.path === "/"}
              key={item.id}
              to={item.path}
              target={item.path.startsWith("http") ? "_blank" : undefined}
            >
              {({ isActive }) => (
                <>
                  <MenuItemIcon icon={item.icon} isActive={isActive} />
                  {!collapsed ? (
                    <span className="font-semibold">{item.label}</span>
                  ) : null}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="my-4 h-px bg-border-subtle" />

        <div className="space-y-1 pb-3">
          {groupedItems.bottom.map((item) => (
            <NavLink
              className={({ isActive }) =>
                cn(
                  sidebarSlots.item,
                  isActive ? "text-white" : "",
                  collapsed ? "justify-center px-2" : "",
                )
              }
              end={item.path === "/"}
              key={item.id}
              to={item.path}
              target={item.path.startsWith("http") ? "_blank" : undefined}
            >
              {({ isActive }) => (
                <>
                  <MenuItemIcon icon={item.icon} isActive={isActive} />
                  {!collapsed ? (
                    <span className="font-semibold">{item.label}</span>
                  ) : null}
                </>
              )}
            </NavLink>
          ))}
        </div>
      </div>
    </aside>
  );
}
