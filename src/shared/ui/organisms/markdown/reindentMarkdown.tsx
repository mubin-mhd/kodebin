// reindent.ts
const BRACE_LANGS =
  /^(js|javascript|jsx|ts|typescript|tsx|json|css|scss|java|c|cpp|go|rs|rust|php|kotlin|swift|cs|csharp)$/i;

function reindentCode(code: string, size = 2): string {
  const lines = code.split("\n");

  if (lines.some((l) => /^\s+\S/.test(l))) return code;

  let depth = 0;
  return lines
    .map((raw) => {
      const line = raw.trim();
      if (!line) return "";

      const opens = (line.match(/[{[(]/g) ?? []).length;
      const closes = (line.match(/[}\])]/g) ?? []).length;
      const leadingClose = Math.min(/^[}\])]+/.exec(line)?.[0].length ?? 0, 1);

      const printed = Math.max(depth - leadingClose, 0);
      depth = Math.max(depth + Math.max(-1, Math.min(1, opens - closes)), 0);

      return " ".repeat(printed * size) + line;
    })
    .join("\n");
}

export function reindentFences(md: string): string {
  return md.replace(
    /^(```|~~~)([\w+-]*)\n([\s\S]*?)\n\1[ \t]*$/gm,
    (match, fence: string, lang: string, code: string) =>
      BRACE_LANGS.test(lang)
        ? `${fence}${lang}\n${reindentCode(code)}\n${fence}`
        : match,
  );
}
