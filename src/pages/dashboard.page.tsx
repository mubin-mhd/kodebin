import { useMemo, useState } from "react";
import { useCourses } from "@features/courses/hooks/useCourses";
import type { Course } from "@features/courses/model/course.types";
import { Button } from "@shared/ui/atoms/button";
import { Skeleton } from "@shared/ui/atoms/feedback";
import { SearchField } from "@shared/ui/molecules/search-field/search-field";
import { DashboardLayout } from "@shared/ui/templates/dashboard-layout";
import {
  CourseCard,
  type CourseCardModel,
} from "@features/courses/components/course-card";

function formatPrice(course: Course): string {
  if (course.isPro) {
    return "$9/month";
  }

  if (typeof course.price === "number") {
    return `$${course.price}`;
  }

  return "Free";
}

function toCourseCardModel(course: Course): CourseCardModel {
  return {
    authorAvatarUrl: course.author.avatarUrl,
    authorName: course.author.name,
    categoryName: course.category.name,
    description: course.description,
    id: course.id,
    priceLabel: formatPrice(course),
    thumbnailUrl: course.thumbnailUrl,
    title: course.title,
  };
}

function CourseGridSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          className="space-y-3 rounded-xl border border-border-default bg-bg-surface p-3 sm:p-4"
          key={`course-skeleton-${index}`}
        >
          <Skeleton className="aspect-[16/9] w-full rounded-lg" />
          <Skeleton className="h-5 w-3/4" variant="text" />
          <Skeleton className="h-4 w-full" variant="text" />
          <Skeleton className="h-4 w-2/3" variant="text" />
          <div className="flex items-center justify-between">
            <Skeleton className="h-6 w-20 rounded-full" />
            <Skeleton className="h-5 w-16" variant="text" />
          </div>
          <div className="flex items-center gap-2 border-t border-border-subtle pt-3">
            <Skeleton className="h-8 w-8" variant="avatar" />
            <Skeleton className="h-4 w-32" variant="text" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function DashboardPage() {
  const [query, setQuery] = useState("");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { data: courses = [], error, isError, isLoading } = useCourses();

  const visibleCourses = useMemo<CourseCardModel[]>(() => {
    const text = query.trim().toLowerCase();
    const normalizedCourses = courses.map(toCourseCardModel);

    if (!text) {
      return normalizedCourses;
    }

    return normalizedCourses.filter(
      (course) =>
        course.title.toLowerCase().includes(text) ||
        course.description.toLowerCase().includes(text) ||
        course.categoryName.toLowerCase().includes(text),
    );
  }, [courses, query]);

  return (
    <DashboardLayout
      onToggleSidebar={() => setSidebarCollapsed((value) => !value)}
      sidebarCollapsed={sidebarCollapsed}
    >
      <div className="space-y-5 sm:space-y-6 md:space-y-7">
        <header className="space-y-2 border-b border-border-subtle pb-4 sm:space-y-3 sm:pb-5">
          <h1 className="text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
            Course Library
          </h1>
          <p className="text-sm text-text-secondary sm:text-base">
            Get access to{" "}
            <strong className="text-text-primary">every single course</strong>{" "}
            by signing up for a{" "}
            <span className="rounded-md bg-success px-2 py-1 text-sm font-semibold text-warning-500">
              Kodebin
            </span>{" "}
            membership.
          </p>
        </header>

        <section className="flex flex-col gap-3 sm:gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-1">
            <Button
              className="w-full min-w-0 justify-start sm:min-w-36"
              size="md"
              type="button"
              variant="secondary"
            >
              Category: All
            </Button>
          </div>

          <div className="w-full md:max-w-[340px]">
            <SearchField
              onChange={setQuery}
              onClear={() => setQuery("")}
              placeholder="Find a course"
              value={query}
            />
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-text-primary sm:text-2xl">
            Courses
          </h2>

          {isLoading ? (
            <CourseGridSkeleton />
          ) : isError ? (
            <div className="rounded-lg border border-danger/40 bg-danger/10 p-6 text-center sm:p-10">
              <p className="text-lg font-semibold text-danger">
                Failed to load courses
              </p>
              <p className="mt-1 text-sm text-text-secondary">
                {(error as Error)?.message ||
                  "Please refresh the page and try again."}
              </p>
            </div>
          ) : visibleCourses.length ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
              {visibleCourses.map((course, index) => (
                <CourseCard
                  course={course}
                  highlighted={index === 0}
                  key={course.id}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-border-default bg-bg-surface p-6 text-center sm:p-10">
              <p className="text-lg font-semibold text-text-primary">
                No courses found
              </p>
              <p className="mt-1 text-sm text-text-secondary">
                {courses.length
                  ? "Try a different keyword or clear the search to view all courses."
                  : "No courses are published yet."}
              </p>
            </div>
          )}
        </section>
      </div>
    </DashboardLayout>
  );
}
