import { type ReactNode } from "react";
import { cn } from "@design-system/utils";

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

export function Container({ children, className }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[1440px] px-3 py-5 sm:px-4 sm:py-6 md:px-8",
        className,
      )}
    >
      {children}
    </div>
  );
}
