import { useState } from "react";
import { NavLink } from "react-router-dom";
import { navbarSlots } from "@design-system/components/organisms/Navbar/contract";
import { cn } from "@design-system/utils";
import { Button } from "../../atoms/button";
import { YoutubeIcon, TiktokIcon } from "../../icons";

type PublicNavItem = {
  id: string;
  label: string;
  path: string;
  badge?: string;
  external?: boolean;
};

type SocialLink = {
  id: string;
  label: string;
  path: string;
  icon: (props: { className?: string }) => JSX.Element;
};

const NAV_ITEMS: PublicNavItem[] = [
  { id: "home", label: "Home", path: "/" },
  {
    id: "performance-analyzer",
    label: "Performance Analyzer",
    path: "/performance-analyzer",
  },
  { id: "deep-dive", label: "Deep Dive", path: "/deep-dive" },
  { id: "community", label: "Community", path: "/community", badge: "NEW" },
];

const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "tiktok",
    label: "TikTok",
    path: "https://www.tiktok.com/@kodebin",
    icon: TiktokIcon,
  },
  {
    id: "youtube",
    label: "YouTube",
    path: "https://www.youtube.com/@kodebin1455",
    icon: YoutubeIcon,
  },
];

function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <span className="relative flex h-4 w-5 flex-col justify-between">
      <span
        className={cn(
          "h-0.5 w-full rounded-full bg-current transition-transform duration-300 ease-in-out",
          open ? "translate-y-[7px] rotate-45" : "",
        )}
      />
      <span
        className={cn(
          "h-0.5 w-full rounded-full bg-current transition-opacity duration-200 ease-in-out",
          open ? "opacity-0" : "opacity-100",
        )}
      />
      <span
        className={cn(
          "h-0.5 w-full rounded-full bg-current transition-transform duration-300 ease-in-out",
          open ? "-translate-y-[7px] -rotate-45" : "",
        )}
      />
    </span>
  );
}

function SocialLinks({ className }: { className?: string }) {
  return (
    <>
      {SOCIAL_LINKS.map(({ id, label, path, icon: Icon }) => (
        <a
          key={id}
          href={path}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          className={cn(
            "w-10 h-auto inline-flex items-center justify-center rounded-md p-2 text-white transition-colors hover:text-white/80",
            className,
          )}
        >
          <Icon className="h-4.5 w-4.5" />
        </a>
      ))}
    </>
  );
}

function NavItems({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      {NAV_ITEMS.map((item) => (
        <NavLink
          key={item.id}
          to={item.path}
          end={item.path === "/"}
          onClick={onNavigate}
          target={item.external ? "_blank" : undefined}
          rel={item.external ? "noreferrer" : undefined}
          className={({ isActive }) =>
            cn(
              "inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold transition-colors",
              isActive && !item.external
                ? "text-text-primary"
                : "text-text-secondary hover:text-text-primary",
            )
          }
        >
          {item.label}
          {item.badge ? (
            <span className="rounded-sm bg-warning-500 px-1.5 py-0.5 text-[10px] font-bold text-neutral-950">
              {item.badge}
            </span>
          ) : null}
        </NavLink>
      ))}
    </>
  );
}

export function PublicNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className={navbarSlots.root}>
      <div className={`${navbarSlots.container} h-14 sm:h-16`}>
        <NavLink
          to="/"
          end
          onClick={() => setMobileOpen(false)}
          className="inline-flex items-center gap-2"
        >
          <img
            alt="kodebin"
            className="h-10 w-auto object-contain"
            src="/images/logo-kodebin.webp"
          />
        </NavLink>

        <nav className="ml-4 hidden items-center gap-1 md:flex">
          <NavItems />
        </nav>

        <div className="ml-auto hidden items-center gap-2 md:flex">
          <NavLink to="/login">
            <Button size="sm" variant="ghost" type="button">
              Login
            </Button>
          </NavLink>
          <SocialLinks />
        </div>

        <Button
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          className="ml-auto md:hidden"
          onClick={() => setMobileOpen((open) => !open)}
          size="sm"
          type="button"
          variant="ghost"
        >
          <HamburgerIcon open={mobileOpen} />
        </Button>
      </div>

      <div
        className={cn(
          "grid overflow-hidden bg-bg-surface transition-[grid-template-rows] duration-300 ease-in-out md:hidden",
          mobileOpen
            ? "grid-rows-[1fr] border-t border-border-default"
            : "grid-rows-[0fr] border-t border-transparent",
        )}
      >
        <div className="overflow-hidden">
          <nav className="mx-auto flex max-w-[1440px] flex-col gap-1 px-4 py-3">
            <NavItems onNavigate={() => setMobileOpen(false)} />
            <div className="mt-2 flex items-center gap-1 border-t border-border-subtle pt-3">
              <SocialLinks />
            </div>
            <div className="flex flex-col gap-2">
              <NavLink to="/login" onClick={() => setMobileOpen(false)}>
                <Button
                  className="w-full"
                  size="sm"
                  variant="ghost"
                  type="button"
                >
                  Login
                </Button>
              </NavLink>
              <NavLink to="/signup" onClick={() => setMobileOpen(false)}>
                <Button className="w-full" size="sm" type="button">
                  Sign Up
                </Button>
              </NavLink>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
