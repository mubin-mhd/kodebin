import CodeMirror from "@uiw/react-codemirror";
import { html as htmlLang } from "@codemirror/lang-html";
import { css as cssLang } from "@codemirror/lang-css";
import { oneDark } from "@codemirror/theme-one-dark";
import { CheckIcon, CopyIcon } from "./element-icons";

export type CodeTab = "html" | "css";

interface Props {
  tab: CodeTab;
  onTabChange: (tab: CodeTab) => void;
  html: string;
  css: string;
  onHtmlChange: (value: string) => void;
  onCssChange: (value: string) => void;
  dirty: boolean;
  onReset: () => void;
  copied: boolean;
  onCopy: () => void;
}

export function ElementCodePanel({
  tab,
  onTabChange,
  html,
  css,
  onHtmlChange,
  onCssChange,
  dirty,
  onReset,
  copied,
  onCopy,
}: Props) {
  return (
    <div className="flex h-full min-h-[420px] flex-col bg-[#1f1f1f] w-full overflow-x-auto">
      <div className="flex items-center justify-between px-4 py-3.5">
        <div role="tablist" aria-label="Code language" className="flex gap-1">
          {(["html", "css"] as const).map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={tab === key}
              onClick={() => onTabChange(key)}
              className={`rounded-md px-3 py-1.5 text-sm font-medium uppercase ${
                tab === key
                  ? "text-white"
                  : "text-text-tertiary hover:text-text-primary"
              }`}
            >
              {key}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onCopy}
          className="inline-flex items-center gap-2 rounded-lg bg-white/5 px-3 py-1.5 text-sm text-white hover:bg-white/10"
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
          <span aria-live="polite">{copied ? "Copied!" : "Copy"}</span>
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-auto px-1">
        {tab === "html" ? (
          <CodeMirror
            value={html}
            height="100%"
            theme={oneDark}
            extensions={[htmlLang()]}
            onChange={onHtmlChange}
            basicSetup={{ lineNumbers: true, foldGutter: false }}
          />
        ) : (
          <CodeMirror
            value={css}
            height="100%"
            theme={oneDark}
            extensions={[cssLang()]}
            onChange={onCssChange}
            basicSetup={{ lineNumbers: true, foldGutter: false }}
          />
        )}
      </div>

      <div className="flex items-center gap-3 px-4 pb-3 font-mono text-sm text-amber-300">
        {dirty ? (
          <>
            <span>Unsaved changes</span>
            <button
              type="button"
              onClick={onReset}
              className="underline hover:text-amber-200"
            >
              Reset
            </button>
          </>
        ) : (
          <div className="flex items-center gap-1 pt-2 justify-end w-full">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-text-tertiary text-xs">Live edit</span>
          </div>
        )}
      </div>
    </div>
  );
}
