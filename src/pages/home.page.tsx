import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@shared/ui/atoms/button";
import { DashboardLayout } from "@shared/ui/templates/dashboard-layout";
import { useDocumentMeta } from "@shared/hooks";
import {
  AccessibilityIcon,
  ArrowRightIcon,
  BookIcon,
  ChartIcon,
  CloudIcon,
  CommunityIcon,
  DownloadIcon,
  GaugeIcon,
  PulseIcon,
  SeoIcon,
  ShieldIcon,
  SignalIcon,
  YoutubeIcon,
} from "@shared/ui/icons";

const FEATURE_CARDS = [
  {
    title: "Performance Checker",
    description:
      "Run a free audit and get clear, prioritized fixes to boost your Core Web Vitals score.",
    Icon: GaugeIcon,
    iconWrapClass: "bg-success-500/10 text-success-500",
    linkClass: "text-success-500 hover:text-success-700",
    linkLabel: "Start Testing",
    href: "/performance-analyzer",
  },
  {
    title: "Tech Shop",
    description:
      "Browse and download battle-tested tools, checklists, and guides built for faster sites.",
    Icon: DownloadIcon,
    iconWrapClass: "bg-info-500/10 text-info-500",
    linkClass: "text-info-500 hover:text-info-700",
    linkLabel: "Browse Tools",
    href: "/signup",
  },
  {
    title: "Tutorials & Guides",
    description:
      "Learn how to optimize your website with step-by-step tutorials and real case studies.",
    Icon: BookIcon,
    iconWrapClass: "bg-purple-500/10 text-purple-400",
    linkClass: "text-purple-400 hover:text-purple-300",
    linkLabel: "Read Tutorials",
    href: "/signup",
  },
  {
    title: "YouTube Channel",
    description:
      "Watch quick tips, deep dives, and real-world performance optimization breakdowns.",
    Icon: YoutubeIcon,
    iconWrapClass: "bg-danger-500/10 text-danger-500",
    linkClass: "text-danger-500 hover:text-danger-700",
    linkLabel: "Watch Now",
    href: "https://www.youtube.com/@kodebin1455",
  },
];

const SCORE_METRICS = [
  { label: "Performance", value: 84, color: "#22c55e" },
  { label: "Accessibility", value: 100, color: "#3b82f6" },
  { label: "SEO", value: 100, color: "#a855f7" },
  { label: "Best Practices", value: 100, color: "#f59e0b" },
];

const TECH_STACK_TOOLS = [
  { label: "Performance", Icon: GaugeIcon },
  { label: "Core Web Vitals", Icon: PulseIcon },
  { label: "SEO", Icon: SeoIcon },
  { label: "Accessibility", Icon: AccessibilityIcon },
  { label: "Security", Icon: ShieldIcon },
  { label: "CDN & Caching", Icon: CloudIcon },
  { label: "Analytics", Icon: ChartIcon },
  { label: "Uptime Monitoring", Icon: SignalIcon },
];

export function HomePage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const navigate = useNavigate();

  useDocumentMeta({
    title: "Kodebin — Website Speed & Performance Toolkit",
    description:
      "Test your website speed, browse performance tools, and learn proven techniques to make your site faster with Kodebin — all in one place.",
  });

  return (
    <DashboardLayout
      onToggleSidebar={() => setSidebarCollapsed((value) => !value)}
      sidebarCollapsed={sidebarCollapsed}
    >
      <div className="space-y-10 pb-10">
        <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent px-6 py-16 md:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="inline-block no-wrap bg-black px-3 py-1 text-2xl font-extrabold leading-tight md:text-5xl">
              Optimize Your Website
              <br />
              Power Your Performance
            </h1>
            <p className="mt-5 text-lg text-text-secondary">
              Test your website speed, explore powerful tools. learn proven
              techniques and stay update with the latest tips{" "}
              <span className="font-semibold text-warning-500">
                -all in one place{" "}
              </span>
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Button
                onClick={() => navigate("/performance-analyzer")}
                size="lg"
                type="button"
                variant="primary"
              >
                Check Your Website Now
              </Button>
              <Button
                className="!bg-warning-500 !text-neutral-950 hover:!bg-warning-700"
                onClick={() => navigate("/signup")}
                size="lg"
                type="button"
                variant="secondary"
              >
                Explore Tech Shop
              </Button>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-6 md:p-10">
          <div className="max-w-2xl">
            <h2 className="inline-block bg-black px-3 py-1 text-2xl font-bold md:text-3xl">
              Everything You Need to Go Faster
            </h2>
            <p className="mt-4 text-text-secondary">
              From testing and tools to tutorials and tips — your complete web
              performance hub.
            </p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <div className="grid gap-4 sm:grid-cols-2">
              {FEATURE_CARDS.map((card) => (
                <div
                  className="flex flex-col rounded-xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-white/20 hover:bg-white/[0.06]"
                  key={card.title}
                >
                  <span
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-lg ${card.iconWrapClass}`}
                  >
                    <card.Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-text-primary">
                    {card.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-text-secondary">
                    {card.description}
                  </p>
                  <button
                    className={`mt-4 inline-flex items-center gap-1.5 text-sm font-semibold transition-colors ${card.linkClass}`}
                    onClick={() => navigate(card.href)}
                    type="button"
                  >
                    {card.linkLabel}
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-gradient-to-br from-success-500/10 via-white/[0.02] to-transparent p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-text-tertiary">
                    Live Site Score
                  </p>
                  <p className="mt-1 text-sm text-text-secondary">
                    kodebin.dev
                  </p>
                </div>
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-4 border-success-500/30">
                  <span className="text-xl font-extrabold text-success-500">
                    96
                  </span>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {SCORE_METRICS.map((metric) => (
                  <div key={metric.label}>
                    <div className="flex items-center justify-between text-xs text-text-secondary">
                      <span>{metric.label}</span>
                      <span className="font-semibold text-text-primary">
                        {metric.value}
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full"
                        style={{
                          backgroundColor: metric.color,
                          width: `${metric.value}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-start gap-3 rounded-lg border border-white/10 bg-neutral-950/60 p-4">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10">
                  <CommunityIcon className="h-4.5 w-4.5 text-white" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-text-primary">
                    Let's Build a Faster Web Together
                  </p>
                  <p className="mt-1 text-xs text-text-secondary">
                    Open for collaborations, partnerships, and speaking
                    opportunities.
                  </p>
                  <button
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-warning-500 hover:text-warning-700"
                    onClick={() => navigate("/signup")}
                    type="button"
                  >
                    Work With Me
                    <ArrowRightIcon className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 rounded-2xl border border-white/10 bg-white/[0.04] p-6 md:grid-cols-[1.2fr_1fr] md:p-10">
          <div>
            <h2 className="inline-block bg-black px-3 py-1 text-3xl font-bold">
              Build Anything. <br /> Make It Fast.
            </h2>
            <p className="mt-5 max-w-xl text-text-secondary">
              Whether you're a vibe coder or an experienced developer, build
              your idea,
              <span className="font-semibold text-warning-500">
                {" "}
                then optimize it for the real web.
              </span>
            </p>
            <Button
              className="mt-6"
              onClick={() => navigate("/signup")}
              size="md"
              type="button"
              variant="primary"
            >
              Learn More
            </Button>
            <p className="mt-6 max-w-xl text-sm text-text-tertiary">
              You can also check out our tips to help you decide how to improve,
              or let us make it for you.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-gradient-to-br from-pink-500/20 via-indigo-500/10 to-transparent p-4">
            <img
              alt="Course bundle"
              className="h-full w-full rounded-lg object-cover"
              src="./images/together.avif"
            />
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center">
          <h3 className="inline-block bg-black px-3 py-1 text-3xl font-bold">
            Built Around What Actually Moves the Needle
          </h3>
          <p className="mx-auto mt-4 max-w-xl text-text-secondary">
            Every tool, tutorial, and checklist we ship is grounded in the
            metrics that shape real-world web performance.
          </p>
          <div className="mt-8 flex flex-wrap items-start justify-center gap-3 md:gap-4">
            {TECH_STACK_TOOLS.map((tool) => (
              <div
                className="tech-logo-hover flex w-20 flex-col items-center gap-2 md:w-24"
                key={tool.label}
                title={tool.label}
              >
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl border-2 border-white/50 bg-white/[0.04] text-text-secondary md:h-16 md:w-16">
                  <tool.Icon className="h-6 w-6 text-warning-500" />
                </div>
                <span className="text-xs text-text-tertiary">{tool.label}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
