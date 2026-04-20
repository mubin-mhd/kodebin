import { type ButtonHTMLAttributes, type ReactNode } from "react";
import {
  buttonSizeClasses,
  buttonStateClasses,
  buttonVariantClasses,
  type ButtonSize,
  type ButtonVariant,
} from "@design-system/components/atoms/Button/contract";
import { cn } from "@design-system/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
};

export function Button({
  children,
  className,
  disabled,
  loading = false,
  size = "md",
  variant = "primary",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 font-medium transition-colors",
        buttonVariantClasses[variant],
        buttonSizeClasses[size],
        buttonStateClasses.focus,
        buttonStateClasses.disabled,
        loading ? buttonStateClasses.loading : "",
        className,
      )}
      disabled={disabled || loading}
      {...props}
    >
      {children}
    </button>
  );
}
