import type { ComponentPropsWithoutRef } from "react";
import type { ExtraProps } from "react-markdown";

type Props = ComponentPropsWithoutRef<"code"> & ExtraProps;

export function MdInlineCode({ className, node: _node, ...rest }: Props) {
  return (
    <code
      className={`break-words rounded-md border border-slate-200 bg-slate-100 px-1.5 py-0.5 font-mono text-[0.875em] text-teal-800 dark:border-slate-700/70 dark:bg-slate-800/70 dark:text-action-primary ${className ?? ""}`}
      {...rest}
    />
  );
}
