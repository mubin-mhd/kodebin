import { courseCardSlots } from "@design-system/components/organisms/CourseCard/contract";
import { Avatar } from "@shared/ui/atoms/avatar";
import { Badge } from "@shared/ui/atoms/badge";

export type CourseCardModel = {
  id: string;
  image: string;
  price: string;
  subtitle: string;
  tag: string;
  teacher: string;
  title: string;
};

type CourseCardProps = {
  course: CourseCardModel;
  highlighted?: boolean;
};

export function CourseCard({ course, highlighted = false }: CourseCardProps) {
  return (
    <article className="overflow-hidden rounded-xl border bg-bg-surface hover:border-action-primary transition-color duration-300 hover:shadow-2xl  border-border-default shadow-sm hover:cursor-pointer">
      <div className="h-44 w-full overflow-hidden bg-neutral-900">
        <img
          alt={course.title}
          className="h-full w-full object-cover"
          src={course.image}
        />
      </div>
      <div className="space-y-3 p-4">
        <h3 className={courseCardSlots.title}>{course.title}</h3>
        <p className="line-clamp-2 text-sm text-text-secondary">
          {course.subtitle}
        </p>
        <div className="flex items-center justify-between">
          <Badge size="sm" variant={highlighted ? "danger" : "neutral"}>
            {course.tag}
          </Badge>
          <span className="text-sm font-semibold text-text-primary">
            {course.price}
          </span>
        </div>
        <div className="flex items-center gap-2 border-t border-border-subtle pt-3">
          <Avatar fallback="NN" size="sm" />
          <p className="text-sm text-text-tertiary">{course.teacher}</p>
        </div>
      </div>
    </article>
  );
}
