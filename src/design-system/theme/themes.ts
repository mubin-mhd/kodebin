export const themes = {
    light: "theme-light",
    dark: "theme-dark"
} as const;

export type ThemeName = keyof typeof themes;

export const defaultTheme: ThemeName = "light";
