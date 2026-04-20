import { type LabelHTMLAttributes } from "react";
import {
  labelVariantClasses,
  type LabelVariant,
} from "@design-system/components/atoms/Label/contract";
import { cn } from "@design-system/utils";

type LabelProps = LabelHTMLAttributes<HTMLLabelElement> & {
  variant?: LabelVariant;
};

export function Label({
  className,
  variant = "default",
  ...props
}: LabelProps) {
  return (
    <label className={cn(labelVariantClasses[variant], className)} {...props} />
  );
}
