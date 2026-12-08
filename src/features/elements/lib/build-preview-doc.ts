interface PreviewDocInput {
    html: string;
    css: string;
    background: string;
    dark: boolean;
}

const HEX = /^#[0-9a-fA-F]{6}$/;

export function buildPreviewDoc({ html, css, background, dark }: PreviewDocInput): string {
    const bg = HEX.test(background) ? background : "#e8e8e8";
    const safeCss = css.replace(/<\/style/gi, "<\\/style");

    return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<style>
*,*::before,*::after{box-sizing:border-box}
html,body{height:100%;margin:0}
body{display:flex;align-items:center;justify-content:center;background:${bg};color:${dark ? "#ffffff" : "#111111"};font-family:Inter,system-ui,sans-serif}
${safeCss}
</style>
</head>
<body>${html}</body>
</html>`;
}