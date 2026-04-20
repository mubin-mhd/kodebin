export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl";
export type AvatarShape = "circle" | "rounded" | "square";

export const avatarSizeClasses: Record<AvatarSize, string> = {
    xs: "h-6 w-6 text-xs",
    sm: "h-8 w-8 text-xs",
    md: "h-10 w-10 text-sm",
    lg: "h-12 w-12 text-base",
    xl: "h-16 w-16 text-lg"
};

export const avatarShapeClasses: Record<AvatarShape, string> = {
    circle: "rounded-full",
    rounded: "rounded-md",
    square: "rounded-none"
};
