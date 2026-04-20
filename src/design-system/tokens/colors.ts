export const colorPalette = {
    primary: {
        50: "#ecfeff",
        100: "#cffafe",
        200: "#a5f3fc",
        300: "#67e8f9",
        400: "#22d3ee",
        500: "#06b6d4",
        600: "#0891b2",
        700: "#0e7490",
        800: "#155e75",
        900: "#164e63"
    },
    secondary: {
        50: "#eff6ff",
        100: "#dbeafe",
        200: "#bfdbfe",
        300: "#93c5fd",
        400: "#60a5fa",
        500: "#3b82f6",
        600: "#2563eb",
        700: "#1d4ed8",
        800: "#1e40af",
        900: "#1e3a8a"
    },
    neutral: {
        0: "#ffffff",
        50: "#f8fafc",
        100: "#f1f5f9",
        200: "#e2e8f0",
        300: "#cbd5e1",
        400: "#94a3b8",
        500: "#64748b",
        600: "#475569",
        700: "#334155",
        800: "#1e293b",
        900: "#0f172a",
        950: "#020617"
    },
    success: {
        100: "#dcfce7",
        500: "#22c55e",
        700: "#15803d"
    },
    warning: {
        100: "#fef3c7",
        500: "#f59e0b",
        700: "#b45309"
    },
    danger: {
        100: "#fee2e2",
        500: "#ef4444",
        700: "#b91c1c"
    },
    info: {
        100: "#dbeafe",
        500: "#3b82f6",
        700: "#1d4ed8"
    }
} as const;

export const semanticColors = {
    light: {
        bgCanvas: colorPalette.neutral[50],
        bgSurface: colorPalette.neutral[0],
        bgMuted: colorPalette.neutral[100],
        textPrimary: colorPalette.neutral[900],
        textSecondary: colorPalette.neutral[700],
        textTertiary: colorPalette.neutral[500],
        textInverse: colorPalette.neutral[0],
        borderDefault: colorPalette.neutral[200],
        borderStrong: colorPalette.neutral[300],
        borderSubtle: colorPalette.neutral[100],
        actionPrimary: colorPalette.primary[600],
        actionPrimaryHover: colorPalette.primary[700],
        actionPrimaryActive: colorPalette.primary[800],
        focusRing: colorPalette.primary[500],
        success: colorPalette.success[500],
        warning: colorPalette.warning[500],
        danger: colorPalette.danger[500],
        info: colorPalette.info[500]
    },
    dark: {
        bgCanvas: colorPalette.neutral[950],
        bgSurface: colorPalette.neutral[900],
        bgMuted: colorPalette.neutral[800],
        textPrimary: colorPalette.neutral[50],
        textSecondary: colorPalette.neutral[300],
        textTertiary: colorPalette.neutral[400],
        textInverse: colorPalette.neutral[900],
        borderDefault: colorPalette.neutral[700],
        borderStrong: colorPalette.neutral[600],
        borderSubtle: colorPalette.neutral[800],
        actionPrimary: colorPalette.primary[500],
        actionPrimaryHover: colorPalette.primary[400],
        actionPrimaryActive: colorPalette.primary[300],
        focusRing: colorPalette.primary[400],
        success: "#4ade80",
        warning: "#fbbf24",
        danger: "#f87171",
        info: "#60a5fa"
    }
} as const;
