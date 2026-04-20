import { useMemo, useState } from "react";
import { Button } from "@shared/ui/atoms/button";
import { Label } from "@shared/ui/atoms/label";
import { SearchField } from "@shared/ui/molecules/search-field/search-field";
import { DashboardLayout } from "@shared/ui/templates/dashboard-layout";
import {
  CourseCard,
  type CourseCardModel,
} from "@features/courses/components/course-card";

const COURSES: CourseCardModel[] = [
  {
    id: "1",
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80",
    price: "$9/month",
    subtitle:
      "Access all courses in the Pro library including every Masterclass.",
    tag: "115 Course Bundle",
    teacher: "Net Ninja (Shaun)",
    title: "Net Ninja Pro",
  },
  {
    id: "2",
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80",
    price: "$15",
    subtitle:
      "Master AI-driven development workflows with Claude Code in depth.",
    tag: "Masterclass",
    teacher: "Net Ninja (Shaun)",
    title: "Claude Code Masterclass",
  },
  {
    id: "3",
    image:
      "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&w=1200&q=80",
    price: "$10",
    subtitle:
      "Learn Git and GitHub workflows that scale for real product teams.",
    tag: "Masterclass",
    teacher: "Net Ninja (Shaun)",
    title: "Git and GitHub Masterclass",
  },
  {
    id: "4",
    image:
      "https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&w=1200&q=80",
    price: "$12",
    subtitle:
      "Build strong algorithm intuition with practical coding exercises.",
    tag: "Foundations",
    teacher: "Net Ninja (Shaun)",
    title: "Algorithms Masterclass",
  },
  {
    id: "5",
    image:
      "https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?auto=format&fit=crop&w=1200&q=80",
    price: "$14",
    subtitle: "Create production-ready Flutter apps with clean architecture.",
    tag: "New Course",
    teacher: "Net Ninja (Shaun)",
    title: "Flutter Masterclass",
  },
  {
    id: "6",
    image:
      "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?auto=format&fit=crop&w=1200&q=80",
    price: "$8",
    subtitle: "Learn Claude Code from setup to advanced task automation.",
    tag: "Tutorial",
    teacher: "Net Ninja (Shaun)",
    title: "Claude Code Tutorial",
  },
];

export function DashboardPage() {
  const [query, setQuery] = useState("");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const visibleCourses = useMemo(() => {
    const text = query.trim().toLowerCase();

    if (!text) {
      return COURSES;
    }

    return COURSES.filter(
      (course) =>
        course.title.toLowerCase().includes(text) ||
        course.subtitle.toLowerCase().includes(text),
    );
  }, [query]);

  return (
    <DashboardLayout
      onToggleSidebar={() => setSidebarCollapsed((value) => !value)}
      sidebarCollapsed={sidebarCollapsed}
    >
      <div className="space-y-7">
        <header className="space-y-3 border-b border-border-subtle pb-5">
          <h1 className="text-3xl font-semibold tracking-tight text-text-primary">
            Course Library
          </h1>
          <p className="text-text-secondary">
            Get access to{" "}
            <strong className="text-text-primary">every single course</strong>{" "}
            by signing up for a{" "}
            <span className="rounded-md bg-success px-2 py-1 text-sm font-semibold text-warning-500">
              Kodebin
            </span>{" "}
            membership.
          </p>
        </header>

        <section className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-1">
            <Button
              className="min-w-36 justify-start"
              size="md"
              type="button"
              variant="secondary"
            >
              Category: All
            </Button>
          </div>

          <div className="w-full md:w-[340px]">
            <SearchField
              onChange={setQuery}
              onClear={() => setQuery("")}
              placeholder="Find a course"
              value={query}
            />
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-text-primary">Courses</h2>

          {visibleCourses.length ? (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {visibleCourses.map((course, index) => (
                <CourseCard
                  course={course}
                  highlighted={index === 0}
                  key={course.id}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-border-default bg-bg-surface p-10 text-center">
              <p className="text-lg font-semibold text-text-primary">
                No courses found
              </p>
              <p className="mt-1 text-sm text-text-secondary">
                Try a different keyword or clear the search to view all courses.
              </p>
            </div>
          )}
        </section>
      </div>
    </DashboardLayout>
  );
}
