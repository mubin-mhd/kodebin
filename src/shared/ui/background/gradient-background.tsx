import { useMemo, useState, type MouseEvent, type ReactNode } from "react";
import { cn } from "@design-system/utils";

type GradientBackgroundProps = {
  animated?: boolean;
  children: ReactNode;
  className?: string;
};

const DOT_GRID = "radial-gradient(circle, rgba(148,163,184,0.26) 1.1px, transparent 1.1px)";
const DOT_GRID_BRIGHT = "radial-gradient(circle, rgba(191,219,254,0.95) 1.25px, transparent 1.25px)";

type CursorState = {
  active: boolean;
  x: number;
  y: number;
};

export function GradientBackground({
  animated = false,
  children,
  className
}: GradientBackgroundProps) {
  const [cursor, setCursor] = useState<CursorState>({
    active: false,
    x: 0,
    y: 0
  });

  const spotlightMask = useMemo(() => {
    const radius = animated ? 250 : 220;

    if (!cursor.active) {
      return "radial-gradient(200px circle at 50% 30%, rgba(0,0,0,0.35), rgba(0,0,0,0))";
    }

    return `radial-gradient(${radius}px circle at ${cursor.x}px ${cursor.y}px, rgba(0,0,0,1), rgba(0,0,0,0))`;
  }, [animated, cursor.active, cursor.x, cursor.y]);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();

    setCursor({
      active: true,
      x: event.clientX - rect.left,
      y: event.clientY - rect.top
    });
  };

  const handleMouseLeave = () => {
    setCursor((previous) => ({ ...previous, active: false }));
  };

  return (
    <div
      className={cn("relative isolate", className)}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-slate-950" />

        <div
          className="absolute inset-0 opacity-80"
          style={{
            backgroundImage: DOT_GRID,
            backgroundSize: "12px 12px"
          }}
        />

        <div
          className={cn("absolute inset-0 transition-opacity duration-200", cursor.active ? "opacity-100" : "opacity-60")}
          style={{
            backgroundImage: DOT_GRID_BRIGHT,
            backgroundSize: "12px 12px",
            WebkitMaskImage: spotlightMask,
            maskImage: spotlightMask
          }}
        />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.14),transparent_48%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_100%,rgba(217,70,239,0.12),transparent_42%)]" />

        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(2,6,23,0.08), rgba(2,6,23,0.55) 78%, rgba(2,6,23,0.78) 100%)"
          }}
        />
      </div>

      <div className="relative z-10">{children}</div>
    </div>
  );
}
