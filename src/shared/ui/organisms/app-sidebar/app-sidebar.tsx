import { useMemo, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  sidebarModeClasses,
  sidebarSlots,
  type SidebarMode,
} from "@design-system/components/organisms/Sidebar/contract";
import { cn } from "@design-system/utils";
import { Avatar } from "@shared/ui/atoms/avatar";
import {
  HomeIcon,
  CommunityIcon,
  YoutubeIcon,
  LoginIcon,
  SignupIcon,
  BookIcon,
  GaugeIcon,
  ShieldIcon,
} from "@shared/ui/icons";
import { useAuth } from "@hooks/useAuth.js";

type MenuIconName =
  | "home"
  | "community"
  | "youtube"
  | "login"
  | "signup"
  | "deepdive"
  | "analyzer"
  | "manage-deepdive"
  | "manage-elements";

type SidebarItem = {
  badge?: string;
  icon: MenuIconName;
  id: string;
  label: string;
  path: string;
  section: "top" | "middle" | "bottom" | "admin";
};

type AppSidebarProps = {
  className?: string;
  collapsed?: boolean;
  onNavigate?: () => void;
};

type AuthUser = {
  email?: string | null;
  name?: string | null;
};

const SIDEBAR_ITEMS: SidebarItem[] = [
  { id: "pro", icon: "home", label: "Home", path: "/", section: "top" },
  {
    id: "performance-analyzer",
    icon: "analyzer",
    label: "Performance Analyzer",
    path: "/performance-analyzer",
    section: "top",
  },
  {
    id: "deep-dive",
    icon: "deepdive",
    label: "Deep Dive",
    path: "/deep-dive",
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
    id: "manage-deepdive",
    icon: "manage-deepdive",
    label: "Manage Deep Dive",
    path: "/deep-dive/admin",
    section: "admin",
  },
  {
    id: "manage-elements",
    icon: "manage-elements",
    label: "Manage Elements",
    path: "/elements/admin",
    section: "admin",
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
    case "community":
      return <CommunityIcon className={iconClass} />;
    case "youtube":
      return <YoutubeIcon className={iconClass} />;
    case "login":
      return <LoginIcon className={iconClass} />;
    case "signup":
      return <SignupIcon className={iconClass} />;
    case "deepdive":
      return <BookIcon className={iconClass} />;
    case "analyzer":
      return <GaugeIcon className={iconClass} />;
    case "manage-deepdive":
      return <ShieldIcon className={iconClass} />;
    case "manage-elements":
      return <ShieldIcon className={iconClass} />;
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

function getProfileName(user: AuthUser | null): string {
  if (!user) {
    return "Kodebin User";
  }

  const name = user.name?.trim();
  if (name) {
    return name;
  }

  const emailLocalPart = user.email?.split("@")[0]?.trim();
  if (emailLocalPart) {
    return emailLocalPart;
  }

  return "Kodebin User";
}

function getInitials(name: string): string {
  const cleaned = name.trim();
  if (!cleaned) {
    return "KB";
  }

  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase() || "KB";
  }

  return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`.toUpperCase() || "KB";
}

export function AppSidebar({
  className,
  collapsed = false,
  onNavigate,
}: AppSidebarProps) {
  const { signOut, user } = useAuth() as {
    signOut: () => Promise<{ error?: { message?: string } | null }>;
    user: AuthUser | null;
  };
  const navigate = useNavigate();
  const mode: SidebarMode = collapsed ? "collapsed" : "expanded";
  const [logoutError, setLogoutError] = useState("");
  const [logoutLoading, setLogoutLoading] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const isAuthenticated = Boolean(user);
  const profileName = getProfileName(user);
  const profileInitials = getInitials(profileName);

  const groupedItems = useMemo(() => {
    return {
      top: SIDEBAR_ITEMS.filter((item) => item.section === "top"),
      middle: SIDEBAR_ITEMS.filter((item) => item.section === "middle"),
      admin: SIDEBAR_ITEMS.filter((item) => item.section === "admin"),
      bottom: SIDEBAR_ITEMS.filter((item) => item.section === "bottom"),
    };
  }, []);

  const handleLogout = async () => {
    setLogoutError("");
    setLogoutLoading(true);

    const { error } = await signOut();
    setLogoutLoading(false);

    if (error) {
      setLogoutError(error.message ?? "Unable to logout right now.");
      return;
    }

    setProfileOpen(false);
    onNavigate?.();
    navigate("/login", { replace: true });
  };

  return (
    <aside
      className={cn(sidebarSlots.root, sidebarModeClasses[mode], className)}
    >
      <div className={sidebarSlots.content}>
        <div className="flex h-16 items-center px-3">
          <NavLink
            className="inline-flex items-center gap-2"
            end
            onClick={onNavigate}
            to="/"
          >
            <img
              alt="kodebin"
              className="h-full w-full object-cover mt-4"
              src="../../images/kodebin.webp"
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
              onClick={onNavigate}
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
              onClick={onNavigate}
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

        {isAuthenticated ? (
          <>
            <div className="my-4 h-px bg-border-subtle" />

            <nav className="space-y-1">
              {groupedItems.admin.map((item) => (
                <NavLink
                  className={({ isActive }) =>
                    cn(
                      sidebarSlots.item,
                      isActive ? "text-white" : "",
                      collapsed ? "justify-center px-2" : "",
                    )
                  }
                  key={item.id}
                  onClick={onNavigate}
                  to={item.path}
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
          </>
        ) : null}

        <div className="my-4 h-px bg-border-subtle" />

        <div className="space-y-1 pb-3">
          {!isAuthenticated
            ? groupedItems.bottom.map((item) => (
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
                  onClick={onNavigate}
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
              ))
            : null}

          {isAuthenticated ? (
            <div className="space-y-2">
              <button
                className={cn(
                  sidebarSlots.item,
                  "w-full text-left",
                  profileOpen ? "text-white" : "",
                  collapsed ? "justify-center px-2" : "",
                )}
                onClick={() => setProfileOpen((open) => !open)}
                type="button"
              >
                <Avatar
                  className="h-7 w-7 bg-primary-500/30 text-white"
                  fallback={profileInitials || "KB"}
                />
                {!collapsed ? (
                  <span className="font-semibold">{profileName}</span>
                ) : null}
              </button>

              {profileOpen ? (
                <div className="space-y-2 rounded-lg border border-border-subtle bg-white/5 p-2">
                  <NavLink
                    className="inline-flex w-full items-center justify-center rounded-md border border-border-default bg-white/5 px-3 py-2 text-sm font-semibold text-text-primary transition hover:bg-white/10"
                    onClick={() => {
                      setProfileOpen(false);
                      onNavigate?.();
                    }}
                    to="/profile"
                  >
                    View Profile
                  </NavLink>

                  <button
                    className="inline-flex w-full items-center justify-center rounded-md border border-border-default bg-danger/20 px-3 py-2 text-sm font-semibold text-danger transition hover:bg-danger/30 disabled:cursor-not-allowed disabled:opacity-60"
                    disabled={logoutLoading}
                    onClick={handleLogout}
                    type="button"
                  >
                    {logoutLoading ? "Logging out..." : "Logout"}
                  </button>

                  {logoutError ? (
                    <p className="px-1 text-xs text-danger">{logoutError}</p>
                  ) : null}
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </aside>
  );
}
