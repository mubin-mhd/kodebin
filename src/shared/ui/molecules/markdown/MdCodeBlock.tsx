"use client";

import {
  Children,
  isValidElement,
  useEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ReactElement,
  type ReactNode,
} from "react";
import type { ExtraProps } from "react-markdown";

type Props = ComponentPropsWithoutRef<"pre"> & ExtraProps;
type CodeElementProps = { className?: string; children?: ReactNode };

const LANGUAGE_LABELS: Record<string, string> = {
  js: "JavaScript",
  javascript: "JavaScript",
  jsx: "JSX",
  ts: "TypeScript",
  typescript: "TypeScript",
  tsx: "TSX",
  json: "JSON",
  html: "HTML",
  css: "CSS",
  scss: "SCSS",
  sh: "Shell",
  shell: "Shell",
  bash: "Bash",
  zsh: "Shell",
  py: "Python",
  python: "Python",
  rb: "Ruby",
  go: "Go",
  rs: "Rust",
  sql: "SQL",
  yml: "YAML",
  yaml: "YAML",
  md: "Markdown",
  markdown: "Markdown",
  diff: "Diff",
  graphql: "GraphQL",
};

/** Pulls the plain text out of a (possibly syntax-highlighted) React tree. */
function extractText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractText).join("");
  if (isValidElement(node)) {
    return extractText((node as ReactElement<CodeElementProps>).props.children);
  }
  return "";
}

function CopyIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5"
    >
      <rect x="9" y="9" width="12" height="12" rx="2" />
      <path d="M5 15V5a2 2 0 0 1 2-2h10" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5"
    >
      <path d="m5 12 5 5L20 7" />
    </svg>
  );
}

export function MdCodeBlock({
  children,
  node: _node,
  className,
  ...rest
}: Props) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  // react-markdown renders fenced code as <pre><code className="language-x">…</code></pre>.
  const first = Children.toArray(children)[0];
  const codeEl = isValidElement(first)
    ? (first as ReactElement<CodeElementProps>)
    : null;

  const codeClass = codeEl?.props.className ?? "";
  const language = /language-([\w-]+)/.exec(codeClass)?.[1]?.toLowerCase();
  const label = language ? (LANGUAGE_LABELS[language] ?? language) : "Text";
  const content = codeEl?.props.children ?? children;
  const raw = extractText(content).replace(/\n$/, "");

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(raw);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard can be blocked (insecure origin, permissions); fail quietly.
    }
  }

  return (
    <figure className="md-code my-7 overflow-hidden rounded-xl border border-slate-800 bg-[#0f1722] shadow-sm dark:border-slate-700/60">
      <figcaption className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] py-1.5 pr-2 pl-4 text-xs text-slate-400">
        <span>{label}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-slate-400 transition-colors hover:bg-white/10 hover:text-slate-100 focus-visible:outline-2 focus-visible:outline-teal-300"
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
          <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
        </button>
      </figcaption>

      {/* tabIndex lets keyboard users scroll long lines */}
      <pre
        tabIndex={0}
        className={`overflow-x-auto p-4 text-[0.875rem] leading-[1.7] text-slate-200 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-teal-300 ${className ?? ""}`}
        {...rest}
      >
        <code className={`font-mono ${codeClass}`}>{content}</code>
      </pre>
    </figure>
  );
}
