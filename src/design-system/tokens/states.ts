export const interactionStates = {
    hover: "Use one tone stronger background or border",
    active: "Use two tones stronger than resting state",
    focusVisible: "2px ring using --color-focus-ring with 2px offset",
    disabled: "Reduce opacity and disable pointer interactions",
    loading: "Preserve layout dimensions and show spinner/skeleton",
    error: "Use danger border + text with clear helper message",
    empty: "Use icon + title + helper text + call to action"
} as const;
