import { codeToHtml } from "shiki";

const SHIKI_THEME = "houston";

function getCodeText(codeEl: Element): string {
    const source = codeEl.cloneNode(true) as HTMLElement;

    source.querySelectorAll("br").forEach((lineBreak) => {
        lineBreak.replaceWith("\n");
    });

    return source.textContent ?? "";
}

function resolveLanguage(className: string | null): string {
    const match = className?.match(/language-(\S+)/);
    return match?.[1] || "plaintext";
}

export async function highlightCodeBlocks(html: string): Promise<string> {
    const container = document.createElement("div");
    container.innerHTML = html;

    const codeBlocks = Array.from(
        container.querySelectorAll("pre > code[class*='language-']"),
    );

    if (codeBlocks.length === 0) {
        return html;
    }

    await Promise.all(
        codeBlocks.map(async (codeEl) => {
            const pre = codeEl.parentElement;
            if (!pre) return;

            const lang = resolveLanguage(codeEl.getAttribute("class"));
            const code = getCodeText(codeEl);

            let highlighted: string;
            try {
                highlighted = await codeToHtml(code, { lang, theme: SHIKI_THEME });
            } catch {
                highlighted = await codeToHtml(code, { lang: "plaintext", theme: SHIKI_THEME });
            }

            const wrapper = document.createElement("div");
            wrapper.innerHTML = highlighted;
            const shikiPre = wrapper.firstElementChild;
            if (shikiPre) {
                (shikiPre as HTMLElement).style.removeProperty("background-color");
                pre.replaceWith(shikiPre);
            }
        }),
    );

    return container.innerHTML;
}
