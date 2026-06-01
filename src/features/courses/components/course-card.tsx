import { courseCardSlots } from "@design-system/components/organisms/CourseCard/contract";
import { Avatar } from "@shared/ui/atoms/avatar";
import { Badge } from "@shared/ui/atoms/badge";

export type CourseCardModel = {
  authorAvatarUrl?: string | null;
  authorName: string;
  categoryName: string;
  description: string;
  id: string;
  priceLabel: string;
  thumbnailUrl: string;
  title: string;
};

type CourseCardProps = {
  course: CourseCardModel;
  highlighted?: boolean;
};

export function CourseCard({ course, highlighted = false }: CourseCardProps) {
  const nameParts = course.authorName.trim().split(/\s+/).filter(Boolean);
  const avatarFallback =
    nameParts.length > 1
      ? `${nameParts[0][0] ?? ""}${nameParts[1][0] ?? ""}`.toUpperCase()
      : (nameParts[0]?.slice(0, 2).toUpperCase() ?? "KB");

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-border-default bg-bg-surface shadow-sm transition-colors duration-300 hover:cursor-pointer hover:border-action-primary hover:shadow-2xl">
      <div className="aspect-[16/9] w-full overflow-hidden bg-neutral-900">
        <img
          alt={course.title}
          className="h-full w-full object-cover"
          src={course.thumbnailUrl}
        />
      </div>
      <div className="flex flex-1 flex-col space-y-3 p-3 sm:p-4">
        <h3 className={`${courseCardSlots.title} line-clamp-2 min-h-[2.75rem] text-base sm:text-lg`}>
          {course.title}
        </h3>
        <p className="line-clamp-2 min-h-[2.5rem] text-sm text-text-secondary">
          {course.description}
        </p>
        <div className="mt-auto flex items-center justify-between gap-2">
          <Badge size="sm" variant={highlighted ? "danger" : "neutral"}>
            {course.categoryName}
          </Badge>
          <span className="shrink-0 text-sm font-semibold text-text-primary">
            {course.priceLabel}
          </span>
        </div>
        <div className="flex items-center gap-2 border-t border-border-subtle pt-3">
          <Avatar
            fallback={avatarFallback || "KB"}
            size="sm"
            src={course.authorAvatarUrl ?? undefined}
          />
          <p className="line-clamp-1 text-sm text-text-tertiary">{course.authorName}</p>
        </div>
      </div>
    </article>
  );
}
