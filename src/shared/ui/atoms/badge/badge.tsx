import { type HTMLAttributes } from "react";
import {
  badgeSizeClasses,
  badgeVariantClasses,
  type BadgeSize,
  type BadgeVariant,
} from "@design-system/components/atoms/Badge/contract";
import { cn } from "@design-system/utils";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  size?: BadgeSize;
  variant?: BadgeVariant;
};

export function Badge({
  children,
  className,
  size = "md",
  variant = "neutral",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center font-semibold",
        badgeVariantClasses[variant],
        badgeSizeClasses[size],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
