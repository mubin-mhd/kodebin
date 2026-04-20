export const layout = {
    container: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1440px"
    },
    sidebar: {
        expanded: "260px",
        collapsed: "72px"
    },
    grid: {
        mobileColumns: 4,
        tabletColumns: 8,
        desktopColumns: 12,
        gap: {
            compact: "16px",
            comfortable: "24px"
        }
    },
    breakpoints: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px"
    }
} as const;
