import { useState } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { html as htmlLang } from "@codemirror/lang-html";
import { css as cssLang } from "@codemirror/lang-css";
import { oneDark } from "@codemirror/theme-one-dark";
import { Button } from "@shared/ui/atoms/button";
import type {
  ElementFormValues,
  ElementStatus,
  ElementType,
} from "../elements.types";
import { useDebounce } from "../hooks/use-debounce";
import { slugify } from "../lib/slugify";
import { ElementPreview } from "./element-preview";
import { ElementPreviewToolbar } from "./element-preview-toolbar";

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const RESERVED_SLUGS = ["admin", "favorites", "new"];
const CATEGORY_SUGGESTIONS = [
  "Form",
  "Button",
  "Profile",
  "Dashboard",
  "Data",
  "Navigation",
  "Card",
  "Feedback",
];

const inputClass =
  "w-full rounded-lg bg-bg-canvas px-3 py-2 text-sm text-text-primary outline-none transition-colors focus:bg-bg-muted";
const labelClass =
  "mb-1 block text-xs font-semibold uppercase tracking-wide text-text-tertiary";

interface Props {
  mode: "create" | "edit";
  initial: ElementFormValues;
  submitting: boolean;
  errorMessage: string | null;
  onSubmit: (values: ElementFormValues) => void;
  onCancel: () => void;
}

export function ElementForm({
  mode,
  initial,
  submitting,
  errorMessage,
  onSubmit,
  onCancel,
}: Props) {
  const editing = mode === "edit";

  const [values, setValues] = useState<ElementFormValues>(initial);
  const [slugTouched, setSlugTouched] = useState(editing);
  const [codeTab, setCodeTab] = useState<"html" | "css">("html");
  const [background, setBackground] = useState("#e8e8e8");
  const [dark, setDark] = useState(false);

  const debouncedHtml = useDebounce(values.htmlCode, 300);
  const debouncedCss = useDebounce(values.cssCode, 300);

  const patch = (next: Partial<ElementFormValues>) =>
    setValues((current) => ({ ...current, ...next }));

  const slugError = !values.slug
    ? "Slug is required"
    : !SLUG_RE.test(values.slug)
      ? "Use lowercase letters, numbers and dashes"
      : RESERVED_SLUGS.includes(values.slug)
        ? `"${values.slug}" is reserved`
        : null;

  const invalid =
    Boolean(slugError) ||
    !values.title.trim() ||
    !values.category.trim() ||
    !values.htmlCode.trim();

  const handleToggleDark = () => {
    const next = !dark;
    setDark(next);
    setBackground(next ? "#111111" : "#e8e8e8");
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Details */}
        <div className="space-y-4 rounded-xl bg-bg-surface p-4">
          <div>
            <label className={labelClass} htmlFor="el-title">
              Title
            </label>
            <input
              id="el-title"
              type="text"
              value={values.title}
              onChange={(event) => {
                const title = event.target.value;
                patch(
                  slugTouched ? { title } : { title, slug: slugify(title) },
                );
              }}
              placeholder="Search Input"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass} htmlFor="el-slug">
              Slug {editing ? "(locked)" : ""}
            </label>
            <input
              id="el-slug"
              type="text"
              value={values.slug}
              disabled={editing}
              onChange={(event) => {
                setSlugTouched(true);
                patch({ slug: event.target.value.toLowerCase() });
              }}
              placeholder="search-input"
              className={`${inputClass} disabled:opacity-60`}
            />
            {!editing && slugError && values.slug ? (
              <p className="mt-1 text-xs text-danger-700">{slugError}</p>
            ) : null}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="el-type">
                Type
              </label>
              <select
                id="el-type"
                value={values.type}
                onChange={(event) =>
                  patch({ type: event.target.value as ElementType })
                }
                className={inputClass}
              >
                <option value="ATOM">Atom</option>
                <option value="MOLECULE">Molecule</option>
                <option value="ORGANISM">Organism</option>
              </select>
            </div>

            <div>
              <label className={labelClass} htmlFor="el-status">
                Status
              </label>
              <select
                id="el-status"
                value={values.status}
                onChange={(event) =>
                  patch({ status: event.target.value as ElementStatus })
                }
                className={inputClass}
              >
                <option value="DRAFT">Draft</option>
                <option value="PUBLISHED">Published</option>
                <option value="ARCHIVED">Archived</option>
              </select>
            </div>
          </div>

          <div>
            <label className={labelClass} htmlFor="el-category">
              Category
            </label>
            <input
              id="el-category"
              type="text"
              list="el-category-list"
              value={values.category}
              onChange={(event) => patch({ category: event.target.value })}
              placeholder="Form"
              className={inputClass}
            />
            <datalist id="el-category-list">
              {CATEGORY_SUGGESTIONS.map((category) => (
                <option key={category} value={category} />
              ))}
            </datalist>
          </div>

          <div>
            <label className={labelClass} htmlFor="el-description">
              Description
            </label>
            <textarea
              id="el-description"
              value={values.description}
              onChange={(event) => patch({ description: event.target.value })}
              rows={3}
              placeholder="One line shown on the card"
              className={inputClass}
            />
          </div>
        </div>

        {/* Live preview */}
        <div className="flex min-h-[320px] flex-col overflow-hidden rounded-xl border border-border-subtle">
          <ElementPreviewToolbar
            background={background}
            onBackgroundChange={setBackground}
            dark={dark}
            onToggleDark={handleToggleDark}
          />
          <div className="min-h-[260px] flex-1">
            <ElementPreview
              html={debouncedHtml}
              css={debouncedCss}
              background={background}
              dark={dark}
              interactive
              title={values.title || "New element"}
            />
          </div>
        </div>
      </div>

      {/* Code */}
      <div className="overflow-hidden rounded-xl bg-[#1f1f1f]">
        <div
          role="tablist"
          aria-label="Code language"
          className="flex gap-1 px-4 pt-3"
        >
          {(["html", "css"] as const).map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={codeTab === key}
              onClick={() => setCodeTab(key)}
              className={`rounded-md px-3 py-1.5 text-sm font-medium uppercase ${
                codeTab === key
                  ? "text-white"
                  : "text-text-tertiary hover:text-text-primary"
              }`}
            >
              {key}
            </button>
          ))}
        </div>
        <div className="px-2 py-3">
          {codeTab === "html" ? (
            <CodeMirror
              value={values.htmlCode}
              height="320px"
              theme={oneDark}
              extensions={[htmlLang()]}
              onChange={(value) => patch({ htmlCode: value })}
              basicSetup={{ lineNumbers: true, foldGutter: false }}
            />
          ) : (
            <CodeMirror
              value={values.cssCode}
              height="320px"
              theme={oneDark}
              extensions={[cssLang()]}
              onChange={(value) => patch({ cssCode: value })}
              basicSetup={{ lineNumbers: true, foldGutter: false }}
            />
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button
          type="button"
          variant="primary"
          size="sm"
          onClick={() => onSubmit(values)}
          disabled={submitting || invalid}
        >
          {submitting ? "Saving…" : editing ? "Save changes" : "Create element"}
        </Button>
        <Button type="button" variant="ghost" size="sm" onClick={onCancel}>
          Cancel
        </Button>
        {errorMessage ? (
          <span className="text-sm text-danger-700">{errorMessage}</span>
        ) : null}
      </div>
    </div>
  );
}
