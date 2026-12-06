import type { ComponentPropsWithoutRef } from "react";
import type { ExtraProps } from "react-markdown";

type HeadingProps = ComponentPropsWithoutRef<"h1"> &
  ExtraProps & { level: 1 | 2 | 3 | 4 | 5 | 6 };

const styles = {
  1: "mt-2 mb-8 text-4xl font-semibold tracking-tight leading-[1.1] text-slate-950 dark:text-white sm:text-[2.6rem]",
  2: "mt-14 mb-5 border-b border-slate-200 pb-2.5 text-2xl font-semibold tracking-tight text-slate-950 dark:border-slate-800 dark:text-white",
  3: "mt-10 mb-3 text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-50",
  4: "mt-8 mb-2 text-lg font-semibold text-slate-900 dark:text-slate-100",
  5: "mt-6 mb-2 text-base font-semibold text-slate-900 dark:text-slate-100",
  6: "mt-6 mb-2 text-base font-medium text-slate-600 dark:text-slate-400",
} as const;

export function MdHeading({
  level,
  id,
  children,
  className,
  node: _node,
  ...rest
}: HeadingProps) {
  const Tag = `h${level}` as const;

  return (
    <Tag
      id={id}
      className={`group scroll-mt-24 ${styles[level]} ${className ?? ""}`}
      {...rest}
    >
      {children}
      {id && level > 1 && (
        <a
          href={`#${id}`}
          aria-label="Link to this section"
          className="ml-2 inline-block rounded text-slate-300 opacity-0 transition-opacity hover:text-teal-600 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-teal-600 group-hover:opacity-100 dark:text-slate-600 dark:hover:text-teal-300"
        >
          #
        </a>
      )}
    </Tag>
  );
}
