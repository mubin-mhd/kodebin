import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@shared/ui/atoms/button";
import { DashboardLayout } from "@shared/ui/templates/dashboard-layout";

const TECH_STACK_LOGOS = [
  { alt: "HTML", src: "/images/html-logo.svg" },
  { alt: "JavaScript", src: "/images/js-logo.svg" },
  { alt: "TypeScript", src: "/images/typescript-logo.svg" },
  { alt: "React", src: "/images/react-logo.svg" },
  { alt: "Node.js", src: "/images/node-logo.svg" },
  { alt: "MySQL", src: "/images/mysql.svg" },
  { alt: "GraphQL", src: "/images/graphql-logo.svg" },
  { alt: "Tailwind", src: "/images/tailwind.png" },
  { alt: "Supabase", src: "/images/supabase.png" },
  { alt: "Next.js", src: "/images/nextjs.png" },
  { alt: "Python", src: "/images/python.png" },
];

export function HomePage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const navigate = useNavigate();

  return (
    <DashboardLayout
      onToggleSidebar={() => setSidebarCollapsed((value) => !value)}
      sidebarCollapsed={sidebarCollapsed}
    >
      <div className="space-y-10 pb-10">
        <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent px-6 py-16 md:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="inline-block bg-black px-3 py-1 text-4xl font-extrabold leading-tight md:text-6xl">
              Think-Engineer
              <br />
              Not Just Coder
            </h1>
            <p className="mt-5 text-lg text-text-secondary">
              Get access to{" "}
              <span className="font-semibold text-warning-500">over 2,000</span>{" "}
              premium coding tutorials.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Button
                onClick={() => navigate("/courses")}
                size="lg"
                type="button"
                variant="primary"
              >
                Browse All Courses
              </Button>
              <Button
                className="!bg-warning-500 !text-neutral-950 hover:!bg-warning-700"
                onClick={() => navigate("/courses")}
                size="lg"
                type="button"
                variant="secondary"
              >
                Masterclass Courses
              </Button>
            </div>
          </div>
        </section>

        <section className="grid gap-6 rounded-2xl border border-white/10 bg-white/[0.04] p-6 md:grid-cols-[1.2fr_1fr] md:p-10">
          <div>
            <h2 className="inline-block bg-black px-3 py-1 text-3xl font-bold">
              New to Web Dev?
            </h2>
            <p className="mt-5 max-w-xl text-text-secondary">
              We have you covered! Get up to speed quickly with HTML, CSS,
              JavaScript and TypeScript by grabbing the
              <span className="font-semibold text-warning-500">
                {" "}
                New Coder bundle for just $10
              </span>
              , normally $21 when bought separately.
            </p>
            <Button
              className="mt-6"
              onClick={() => navigate("/courses")}
              size="md"
              type="button"
              variant="primary"
            >
              Learn More
            </Button>
            <p className="mt-6 max-w-xl text-sm text-text-tertiary">
              You can also check out our New Developer Roadmap to help you
              decide what to learn next, or check out our most popular courses
              down below.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-gradient-to-br from-pink-500/20 via-indigo-500/10 to-transparent p-4">
            <img
              alt="Course bundle"
              className="h-full w-full rounded-lg object-cover"
              src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1200&q=80"
            />
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center">
          <h3 className="inline-block bg-black px-3 py-1 text-3xl font-bold">
            Welcome to the Coding Dojo
          </h3>
          <p className="mt-4 text-text-secondary">
            Where aspiring coding ninjas train in the art of web development.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 md:gap-4">
            {TECH_STACK_LOGOS.map((logo) => (
              <div
                className="tech-logo-hover inline-flex h-14 w-14 items-center justify-center bg-transparent md:h-16 md:w-16"
                key={logo.alt}
                title={logo.alt}
              >
                <img
                  alt={logo.alt}
                  className="h-9 w-9 select-none object-contain bg-transparent md:h-10 md:w-10"
                  draggable={false}
                  loading="lazy"
                  src={logo.src}
                />
              </div>
            ))}
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
