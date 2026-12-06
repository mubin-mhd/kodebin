import {
  Children,
  cloneElement,
  isValidElement,
  type ComponentPropsWithoutRef,
  type ReactElement,
  type ReactNode,
} from "react";
import type { ExtraProps } from "react-markdown";

type Props = ComponentPropsWithoutRef<"blockquote"> & ExtraProps;
type CalloutType = "note" | "tip" | "important" | "warning" | "caution";

const MARKER = /^\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*/i;

const CALLOUTS: Record<
  CalloutType,
  { title: string; box: string; icon: string; path: string }
> = {
  note: {
    title: "Note",
    box: "border-sky-500 bg-sky-50 text-sky-950 dark:border-sky-400 dark:bg-sky-950/40 dark:text-sky-100",
    icon: "text-sky-600 dark:text-sky-300",
    path: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M12 16v-4 M12 8h.01",
  },
  tip: {
    title: "Tip",
    box: "border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-400 dark:bg-emerald-950/40 dark:text-emerald-100",
    icon: "text-emerald-600 dark:text-emerald-300",
    path: "M9 18h6 M10 22h4 M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2.3h6c0-1.1.4-1.8 1-2.3A7 7 0 0 0 12 2z",
  },
  important: {
    title: "Important",
    box: "border-violet-500 bg-violet-50 text-violet-950 dark:border-violet-400 dark:bg-violet-950/40 dark:text-violet-100",
    icon: "text-violet-600 dark:text-violet-300",
    path: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z M12 7v4 M12 14h.01",
  },
  warning: {
    title: "Warning",
    box: "border-amber-500 bg-amber-50 text-amber-950 dark:border-amber-400 dark:bg-amber-950/40 dark:text-amber-100",
    icon: "text-amber-600 dark:text-amber-300",
    path: "M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z M12 9v4 M12 17h.01",
  },
  caution: {
    title: "Caution",
    box: "border-rose-500 bg-rose-50 text-rose-950 dark:border-rose-400 dark:bg-rose-950/40 dark:text-rose-100",
    icon: "text-rose-600 dark:text-rose-300",
    path: "M7.9 2h8.2L22 7.9v8.2L16.1 22H7.9L2 16.1V7.9z M12 8v4 M12 16h.01",
  },
};

/**
 * Detects `> [!NOTE]` style markers at the start of the first paragraph.
 * Returns the callout type and the body with the marker removed.
 */
function parseCallout(
  children: ReactNode,
): { type: CalloutType; body: ReactNode[] } | null {
  const nodes = Children.toArray(children);
  const index = nodes.findIndex((n) => isValidElement(n));
  const first = nodes[index];
  if (!isValidElement(first)) return null;

  const paragraph = first as ReactElement<{ children?: ReactNode }>;
  const inner = Children.toArray(paragraph.props.children);
  const lead = inner[0];
  if (typeof lead !== "string") return null;

  const match = MARKER.exec(lead);
  if (!match) return null;

  const remainder = lead.slice(match[0].length);
  const newInner = [...(remainder ? [remainder] : []), ...inner.slice(1)];

  const body = [...nodes];
  if (newInner.length === 0) {
    body.splice(index, 1); // marker was alone in its paragraph
  } else {
    body[index] = cloneElement(paragraph, undefined, ...newInner);
  }

  return { type: match[1].toLowerCase() as CalloutType, body };
}

export function MdBlockquote({
  children,
  className,
  node: _node,
  ...rest
}: Props) {
  const callout = parseCallout(children);

  if (callout) {
    const c = CALLOUTS[callout.type];
    return (
      <aside
        role="note"
        className={`my-7 rounded-r-xl border-l-4 px-5 py-4 ${c.box} ${className ?? ""}`}
      >
        <div className="flex items-center gap-2 text-[0.9375rem] font-semibold">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`h-[1.1rem] w-[1.1rem] ${c.icon}`}
          >
            <path d={c.path} />
          </svg>
          {c.title}
        </div>
        <div className="mt-2 [&_p]:text-inherit [&>p]:my-2 [&>p:first-child]:mt-0 [&>p:last-child]:mb-0">
          {callout.body}
        </div>
      </aside>
    );
  }

  return (
    <blockquote
      className={`my-7 border-l-[3px] border-slate-300 pl-5 text-slate-600 dark:border-slate-600 dark:text-slate-400 [&>p]:my-3 [&>p]:text-inherit [&>p:first-child]:mt-0 [&>p:last-child]:mb-0 ${className ?? ""}`}
      {...rest}
    >
      {children}
    </blockquote>
  );
}
