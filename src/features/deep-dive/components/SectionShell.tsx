import { type ReactNode } from "react";
import { cn } from "@design-system/utils";

type SectionShellProps = {
  /** Uppercase eyebrow label, e.g. "WATCH". */
  eyebrow: string;
  title?: string | null;
  children: ReactNode;
  className?: string;
};

/** Consistent card + eyebrow layout shared by every Deep Dive section. */
export function SectionShell({
  eyebrow,
  title,
  children,
  className,
}: SectionShellProps) {
  return (
    <section
      className={cn(
        "scroll-mt-24 rounded-xl border border-border-default bg-bg-surface p-5 sm:p-6 md:p-8",
        className,
      )}
    >
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-text-tertiary">
        {eyebrow}
      </p>
      {title ? (
        <h2 className="mt-2 text-xl font-bold text-text-primary sm:text-2xl">
          {title}
        </h2>
      ) : null}
      <div className={cn(title ? "mt-4" : "mt-3")}>{children}</div>
    </section>
  );
}
