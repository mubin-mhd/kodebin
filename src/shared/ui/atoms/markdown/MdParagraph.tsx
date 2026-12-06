import type { ComponentPropsWithoutRef } from "react";
import type { ExtraProps } from "react-markdown";

type Props = ComponentPropsWithoutRef<"p"> & ExtraProps;

export function MdParagraph({ className, node: _node, ...rest }: Props) {
  return (
    <p
      className={`my-5 text-[1.0625rem] leading-[1.75] text-slate-700 dark:text-slate-300 ${className ?? ""}`}
      {...rest}
    />
  );
}
