import type { Config } from "tailwindcss";
import { colorPalette, radius, shadows, spacing, typography, zIndex } from "../tokens";

export const designSystemTailwindPreset: Partial<Config> = {
    theme: {
        extend: {
            colors: {
                primary: colorPalette.primary,
                secondary: colorPalette.secondary,
                neutral: colorPalette.neutral,
                success: colorPalette.success,
                warning: colorPalette.warning,
                danger: colorPalette.danger,
                info: colorPalette.info,
                bg: {
                    canvas: "var(--color-bg-canvas)",
                    surface: "var(--color-bg-surface)",
                    muted: "var(--color-bg-muted)"
                },
                text: {
                    primary: "var(--color-text-primary)",
                    secondary: "var(--color-text-secondary)",
                    tertiary: "var(--color-text-tertiary)",
                    inverse: "var(--color-text-inverse)"
                },
                border: {
                    default: "var(--color-border-default)",
                    strong: "var(--color-border-strong)",
                    subtle: "var(--color-border-subtle)"
                },
                action: {
                    primary: "var(--color-action-primary)",
                    "primary-hover": "var(--color-action-primary-hover)",
                    "primary-active": "var(--color-action-primary-active)"
                }
            },
            fontFamily: {
                sans: [...typography.fontFamily.sans],
                mono: [...typography.fontFamily.mono]
            },
            fontSize: Object.fromEntries(
                Object.entries(typography.fontSize).map(([key, [size, options]]) => [
                    key,
                    [size, { ...options }]
                ])
            ),
            spacing,
            borderRadius: radius,
            boxShadow: shadows,
            zIndex: Object.fromEntries(
                Object.entries(zIndex).map(([key, value]) => [key, String(value)])
            ),
            ringColor: {
                focus: "var(--color-focus-ring)"
            }
        }
    }
};
