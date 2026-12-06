import type { ComponentPropsWithoutRef } from "react";
import type { ExtraProps } from "react-markdown";

type Props = ComponentPropsWithoutRef<"a"> & ExtraProps;

const base =
  "font-medium text-teal-700 underline decoration-teal-700/30 decoration-1 underline-offset-[3px] transition-colors hover:decoration-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 dark:text-teal-300 dark:decoration-teal-300/30 dark:hover:decoration-teal-300";

function ExternalIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="ml-0.5 inline-block h-[0.75em] w-[0.75em] align-[-0.02em] opacity-60"
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function MdLink({
  href = "",
  children,
  className,
  node: _node,
  ...rest
}: Props) {
  const classes = `${base} ${className ?? ""}`;

  // In-page anchors (headings, footnotes) use a plain anchor so the browser handles the jump.
  if (href.startsWith("#")) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  // Internal routes use Next.js client-side navigation.
  if (href.startsWith("/")) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  // mailto: and tel: stay in the same tab, without the external icon.
  if (/^(mailto|tel):/i.test(href)) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={classes}
      {...rest}
    >
      {children}
      <ExternalIcon />
    </a>
  );
}
