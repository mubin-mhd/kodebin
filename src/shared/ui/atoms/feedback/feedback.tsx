import {
  skeletonClasses,
  spinnerClasses,
} from "@design-system/components/atoms/Feedback/contract";
import { cn } from "@design-system/utils";

type SpinnerProps = {
  size?: keyof typeof spinnerClasses;
};

export function Spinner({ size = "md" }: SpinnerProps) {
  return (
    <span
      className={cn(
        "inline-block animate-spin rounded-full border-solid border-neutral-400 border-t-transparent",
        spinnerClasses[size],
      )}
      aria-label="Loading"
    />
  );
}

type SkeletonProps = {
  className?: string;
  variant?: "text" | "block" | "avatar";
};

export function Skeleton({ className, variant = "block" }: SkeletonProps) {
  const variantClass =
    variant === "text"
      ? skeletonClasses.text
      : variant === "avatar"
        ? skeletonClasses.avatar
        : skeletonClasses.block;

  return <div className={cn(skeletonClasses.base, variantClass, className)} />;
}
