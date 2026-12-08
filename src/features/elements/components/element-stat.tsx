import type { ReactNode } from "react";
import { formatCount } from "../lib/format";

export function ElementStat({
  icon,
  value,
  label,
}: {
  icon: ReactNode;
  value: number;
  label: string;
}) {
  return (
    <span
      className="inline-flex items-center gap-1.5 text-sm text-action-primary"
      title={`${value.toLocaleString()} ${label}`}
    >
      {icon}
      <span aria-label={`${value} ${label}`}>{formatCount(value)}</span>
    </span>
  );
}
