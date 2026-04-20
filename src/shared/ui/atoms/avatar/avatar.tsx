import { type HTMLAttributes } from "react";
import {
  avatarShapeClasses,
  avatarSizeClasses,
  type AvatarShape,
  type AvatarSize,
} from "@design-system/components/atoms/Avatar/contract";
import { cn } from "@design-system/utils";

type AvatarProps = HTMLAttributes<HTMLDivElement> & {
  fallback: string;
  shape?: AvatarShape;
  size?: AvatarSize;
  src?: string;
};

export function Avatar({
  className,
  fallback,
  shape = "circle",
  size = "md",
  src,
}: AvatarProps) {
  return (
    <div
      className={cn(
        "inline-flex shrink-0 items-center justify-center overflow-hidden bg-neutral-700 text-neutral-100",
        avatarSizeClasses[size],
        avatarShapeClasses[shape],
        className,
      )}
      title={fallback}
    >
      {src ? (
        <img alt={fallback} className="h-full w-full object-cover" src={src} />
      ) : (
        <span className="font-semibold">{fallback}</span>
      )}
    </div>
  );
}
