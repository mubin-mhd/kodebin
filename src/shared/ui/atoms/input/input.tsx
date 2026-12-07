import { forwardRef, type InputHTMLAttributes } from "react";
import {
  inputSizeClasses,
  inputStateClasses,
  type InputSize,
} from "@design-system/components/atoms/Input/contract";
import { cn } from "@design-system/utils";

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size"> & {
  hasError?: boolean;
  size?: InputSize;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, hasError = false, size = "md", ...props },
  ref,
) {
  return (
    <input
      ref={ref}
      className={cn(
        inputStateClasses.base,
        inputStateClasses.hover,
        hasError ? inputStateClasses.error : inputStateClasses.focus,
        inputStateClasses.disabled,
        inputSizeClasses[size as InputSize],
        className,
      )}
      {...props}
    />
  );
});
