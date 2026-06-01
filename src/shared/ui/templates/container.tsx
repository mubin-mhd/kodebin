import { type ReactNode } from "react";
import { cn } from "@design-system/utils";

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

export function Container({ children, className }: ContainerProps) {
  return (
    <div className={cn("mx-auto w-full max-w-screen-2xl px-3 py-5 sm:px-4 sm:py-6 md:px-6", className)}>
      {children}
    </div>
  );
}
