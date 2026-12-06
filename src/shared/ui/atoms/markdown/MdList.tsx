import type { ComponentPropsWithoutRef } from "react";
import type { ExtraProps } from "react-markdown";

type UlProps = ComponentPropsWithoutRef<"ul"> & ExtraProps;
type OlProps = ComponentPropsWithoutRef<"ol"> & ExtraProps;
type LiProps = ComponentPropsWithoutRef<"li"> & ExtraProps;
type InputProps = ComponentPropsWithoutRef<"input"> & ExtraProps;

// `[li_&]` targets a list nested inside an <li>, so nested lists sit tight under their parent.
const spacing = "my-5 space-y-2 [li_&]:my-2";

export function MdUl({ className, node: _node, ...rest }: UlProps) {
  const isTaskList = className?.includes("contains-task-list");
  const look = isTaskList
    ? "list-none pl-0"
    : "list-disc pl-6 marker:text-teal-600/70 dark:marker:text-teal-400/70";

  return <ul className={`${spacing} ${look} ${className ?? ""}`} {...rest} />;
}

export function MdOl({ className, node: _node, ...rest }: OlProps) {
  const isTaskList = className?.includes("contains-task-list");
  const look = isTaskList
    ? "list-none pl-0"
    : "list-decimal pl-6 marker:font-medium marker:tabular-nums marker:text-slate-500 dark:marker:text-slate-400";

  return <ol className={`${spacing} ${look} ${className ?? ""}`} {...rest} />;
}

export function MdLi({ className, node: _node, ...rest }: LiProps) {
  return (
    <li
      className={`pl-1 text-[1.0625rem] leading-[1.75] text-slate-700 dark:text-slate-300 [&>p]:my-2 ${className ?? ""}`}
      {...rest}
    />
  );
}

/** Renders the read-only checkbox that remark-gfm emits for `- [x] task` items. */
export function MdCheckbox({
  type,
  checked,
  node: _node,
  ...rest
}: InputProps) {
  if (type !== "checkbox") {
    return <input type={type} checked={checked} {...rest} />;
  }

  return (
    <span
      role="checkbox"
      aria-checked={!!checked}
      aria-disabled="true"
      className={`mr-2.5 inline-flex h-[1.1rem] w-[1.1rem] translate-y-[0.22rem] items-center justify-center rounded-[5px] border ${
        checked
          ? "border-teal-600 bg-teal-600 text-white dark:border-teal-400 dark:bg-teal-400 dark:text-slate-900"
          : "border-slate-300 bg-transparent dark:border-slate-600"
      }`}
    >
      {checked && (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-3 w-3"
        >
          <path d="m5 12 5 5L20 7" />
        </svg>
      )}
    </span>
  );
}
