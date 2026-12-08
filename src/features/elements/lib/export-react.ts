import JSZip from "jszip";
import { htmlToReact, toPascalCase } from "./html-to-react";

function downloadBlob(blob: Blob, filename: string) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
}

export async function downloadReactExport(input: {
    title: string;
    html: string;
    css: string;
}): Promise<void> {
    const name = toPascalCase(input.title);
    const jsx = htmlToReact(name, input.html, input.css);

    if (!input.css.trim()) {
        downloadBlob(new Blob([jsx], { type: "text/javascript" }), `${name}.jsx`);
        return;
    }

    const zip = new JSZip();
    zip.file(`${name}.jsx`, jsx);
    zip.file(`${name}.css`, input.css);

    const blob = await zip.generateAsync({ type: "blob" });
    downloadBlob(blob, `${name}.zip`);
}