const VOID_TAGS = new Set([
    "area", "base", "br", "col", "embed", "hr", "img", "input",
    "link", "meta", "source", "track", "wbr",
]);

const ATTR_MAP: Record<string, string> = {
    class: "className",
    for: "htmlFor",
    tabindex: "tabIndex",
    readonly: "readOnly",
    maxlength: "maxLength",
    minlength: "minLength",
    colspan: "colSpan",
    rowspan: "rowSpan",
    autocomplete: "autoComplete",
    autofocus: "autoFocus",
    autoplay: "autoPlay",
    contenteditable: "contentEditable",
    crossorigin: "crossOrigin",
    enctype: "encType",
    novalidate: "noValidate",
    srcset: "srcSet",
    spellcheck: "spellCheck",
    "accept-charset": "acceptCharset",
    "http-equiv": "httpEquiv",
};

const BOOLEAN_ATTRS = new Set([
    "disabled", "checked", "readonly", "required", "multiple", "selected",
    "autofocus", "hidden", "open", "controls", "loop", "muted", "autoplay",
    "novalidate", "reversed", "async", "defer",
]);

const toCamel = (value: string) => value.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());

export function toPascalCase(title: string): string {
    const name = title
        .split(/[^a-zA-Z0-9]+/)
        .filter(Boolean)
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join("");

    if (!name) return "Element";
    return /^[0-9]/.test(name) ? `Element${name}` : name;
}

function styleToObject(style: string): string {
    const entries = style
        .split(";")
        .map((declaration) => declaration.trim())
        .filter(Boolean)
        .map((declaration) => {
            const index = declaration.indexOf(":");
            if (index === -1) return null;
            const property = declaration.slice(0, index).trim();
            const value = declaration.slice(index + 1).trim();
            const key = property.startsWith("--") ? JSON.stringify(property) : toCamel(property);
            return `${key}: ${JSON.stringify(value)}`;
        })
        .filter((entry): entry is string => entry !== null);

    return `{{ ${entries.join(", ")} }}`;
}

function convertAttribute(name: string, value: string): string {
    if (name === "style") return `style=${styleToObject(value)}`;

    let jsxName = ATTR_MAP[name] ?? name;

    if (jsxName === name && !name.startsWith("data-") && !name.startsWith("aria-")) {
        if (name.includes(":")) {
            jsxName = name.replace(/:([a-z])/g, (_, c: string) => c.toUpperCase());
        } else if (name.includes("-")) {
            jsxName = toCamel(name);
        }
    }

    if (BOOLEAN_ATTRS.has(name) && (value === "" || value === name)) return jsxName;

    return /["\n\r&]/.test(value)
        ? `${jsxName}={${JSON.stringify(value)}}`
        : `${jsxName}="${value}"`;
}

function escapeText(text: string): string {
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/\{/g, '{"{"}')
        .replace(/\}/g, '{"}"}');
}

function renderNode(node: Node, indent: string): string {
    if (node.nodeType === Node.TEXT_NODE) {
        const raw = node.textContent ?? "";
        if (!raw.trim()) return "";
        return `${indent}${escapeText(raw.trim())}`;
    }

    if (node.nodeType === Node.COMMENT_NODE) {
        const text = (node.textContent ?? "").replace(/\*\//g, "* /");
        return `${indent}{/*${text}*/}`;
    }

    if (node.nodeType !== Node.ELEMENT_NODE) return "";

    const element = node as Element;
    const tag = element.localName;

    if (tag === "script") return `${indent}{/* <script> removed */}`;

    const attributes = element
        .getAttributeNames()
        .map((attribute) => convertAttribute(attribute, element.getAttribute(attribute) ?? ""))
        .join(" ");
    const open = attributes ? `<${tag} ${attributes}` : `<${tag}`;

    if (VOID_TAGS.has(tag)) return `${indent}${open} />`;

    if (tag === "style") {
        const css = (element.textContent ?? "").replace(/`/g, "\\`");
        return `${indent}${open}>{\`${css}\`}</${tag}>`;
    }

    const children = Array.from(element.childNodes);

    if (children.length === 0) return `${indent}${open}></${tag}>`;

    if (children.every((child) => child.nodeType === Node.TEXT_NODE)) {
        const text = escapeText((element.textContent ?? "").trim());
        return `${indent}${open}>${text}</${tag}>`;
    }

    const inner = children
        .map((child) => renderNode(child, `${indent}  `))
        .filter(Boolean)
        .join("\n");

    return `${indent}${open}>\n${inner}\n${indent}</${tag}>`;
}

export function htmlToJsx(html: string, baseIndent = "    "): string {
    const template = document.createElement("template");
    template.innerHTML = html.trim();

    const nodes = Array.from(template.content.childNodes).filter(
        (node) => node.nodeType !== Node.TEXT_NODE || (node.textContent ?? "").trim() !== "",
    );

    if (nodes.length === 0) return `${baseIndent}<></>`;

    if (nodes.length === 1) {
        return renderNode(nodes[0] as Node, baseIndent);
    }

    const inner = nodes.map((node) => renderNode(node, `${baseIndent}  `)).join("\n");
    return `${baseIndent}<>\n${inner}\n${baseIndent}</>`;
}

export function htmlToReact(name: string, html: string, css: string): string {
    const cssImport = css.trim() ? `import "./${name}.css";\n\n` : "";
    const jsx = htmlToJsx(html);

    return `${cssImport}export default function ${name}() {\n  return (\n${jsx}\n  );\n}\n`;
}