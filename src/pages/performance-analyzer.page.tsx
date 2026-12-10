import { type FormEvent, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@hooks/useAuth";
import { useAdminAccess } from "@features/elements/hooks/use-admin-access";
import { Button } from "@shared/ui/atoms/button";
import { DashboardLayout } from "@shared/ui/templates/dashboard-layout";
import { useDocumentMeta } from "@shared/hooks";
import { ArrowRightIcon, GaugeIcon } from "@shared/ui/icons";
import {
  normalizeWebsiteUrl,
  requestWebsiteAnalysis,
  type PerformanceAnalysis,
} from "@features/performance-analyzer/api";
import LoaderAnalyzer from "@shared/ui/molecules/loading-analyzer";
import { LinkIcon } from "@shared/ui/icons/link-icon";
import { AnalyzeIcon } from "@shared/ui/icons/analyze-icon";

type RequestState = "idle" | "loading" | "success" | "error";

const loadingMessages = [
  "Checking performance...",
  "Analyzing JavaScript...",
  "Checking images...",
  "Preparing recommendations...",
];

const metricLabels: Record<keyof PerformanceAnalysis["metrics"], string> = {
  lcp: "LCP",
  fcp: "FCP",
  cls: "CLS",
  tbt: "TBT",
};

type Rating = "good" | "warning" | "poor";

const ratingStyles: Record<
  Rating,
  { border: string; text: string; icon: string }
> = {
  good: {
    border: "border-success-500",
    text: "text-success-500",
    icon: "-rotate-45",
  },
  warning: {
    border: "border-warning-500",
    text: "text-warning-500",
    icon: "",
  },
  poor: {
    border: "border-danger-500",
    text: "text-danger-500",
    icon: "rotate-45",
  },
};

const getScoreRating = (score: number): Rating => {
  if (score >= 90) return "good";
  if (score >= 50) return "warning";
  return "poor";
};

const getMetricRating = (
  metric: keyof PerformanceAnalysis["metrics"],
  value: number,
): Rating => {
  const thresholds = {
    lcp: [2.5, 4],
    fcp: [1.8, 3],
    cls: [0.1, 0.25],
    tbt: [200, 600],
  } satisfies Record<keyof PerformanceAnalysis["metrics"], [number, number]>;
  const [goodLimit, warningLimit] = thresholds[metric];

  if (value <= goodLimit) return "good";
  if (value <= warningLimit) return "warning";
  return "poor";
};

export function PerformanceAnalyzerPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [urlInput, setUrlInput] = useState("");
  const [validatedUrl, setValidatedUrl] = useState("");
  const [urlError, setUrlError] = useState("");
  const [analysisState, setAnalysisState] = useState<RequestState>("idle");
  const [analysisError, setAnalysisError] = useState("");
  const [analysis, setAnalysis] = useState<PerformanceAnalysis | null>(null);
  const [loadingMessageIndex, setLoadingMessageIndex] = useState(0);

  const { user } = useAuth();
  const { data: isAdmin } = useAdminAccess(Boolean(user));

  useDocumentMeta({
    title: "Website Performance Analyzer | Kodebin",
    description:
      "Analyze a website and learn which performance improvements to prioritize.",
  });

  useEffect(() => {
    if (analysisState !== "loading") return;

    setLoadingMessageIndex(0);
    const interval = window.setInterval(() => {
      setLoadingMessageIndex((index) => (index + 1) % loadingMessages.length);
    }, 2200);
    return () => window.clearInterval(interval);
  }, [analysisState]);

  const resetForUrlChange = (value: string) => {
    setUrlInput(value);
    setUrlError("");
    setValidatedUrl("");
    setAnalysisState("idle");
    setAnalysisError("");
    setAnalysis(null);
  };

  const handleAnalyze = async (event: FormEvent) => {
    event.preventDefault();
    if (analysisState === "loading") return;

    const normalizedUrl = normalizeWebsiteUrl(urlInput);
    if (!normalizedUrl) {
      setUrlError("Please enter a valid HTTP or HTTPS URL.");
      return;
    }

    setUrlError("");
    setValidatedUrl(normalizedUrl);
    setAnalysis(null);
    setAnalysisError("");
    setAnalysisState("loading");

    try {
      const result = await requestWebsiteAnalysis(normalizedUrl);
      setAnalysis(result);
      setAnalysisState("success");
    } catch (error) {
      setAnalysisError(
        error instanceof Error
          ? error.message
          : "Unable to analyze this website.",
      );
      setAnalysisState("error");
    }
  };

  const hostname = validatedUrl ? new URL(validatedUrl).hostname : "";
  const faviconUrl = hostname
    ? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(hostname)}&sz=128`
    : "";

  const consultationUrl = `/consultation?website=${encodeURIComponent(validatedUrl)}`;

  return (
    <DashboardLayout
      isSoon={!isAdmin}
      onToggleSidebar={() => setSidebarCollapsed((value) => !value)}
      sidebarCollapsed={sidebarCollapsed}
      containerClassName="min-h-svh h-full"
    >
      <div className="mx-auto max-w-5xl min-h-[calc(100vh-20rem)] overflow-hidden flex justify-center flex-col py-4 sm:py-8">
        <header className="w-full text-center">
          <div className="flex justify-center items-center gap-2 text-action-primary">
            <p className="text-xs font-semibold uppercase tracking-[0.2em]">
              PERFORMANCE INSIGHTS & SPEED AUDIT
            </p>
          </div>
          <h1 className="mt-3 text-3xl font-bold text-text-primary sm:text-4xl">
            Audit your website’s performance
          </h1>
          <p className="mt-3 text-text-secondary px-0 sm:px-12">
            Run a comprehensive diagnostic to uncover the hidden bottlenecks
          </p>
        </header>

        <form
          className="mt-8 w-full flex flex-col gap-3 sm:flex-row justify-center"
          onSubmit={handleAnalyze}
        >
          <div className="min-w-0 max-w-xl flex-1 justify-center">
            <label className="sr-only" htmlFor="website-url">
              Website URL
            </label>
            <div className="relative">
              <LinkIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-text-tertiary" />
              <input
                aria-describedby={urlError ? "website-url-error" : undefined}
                aria-invalid={Boolean(urlError)}
                className="h-12 w-full rounded-lg bg-bg-muted border border-bg-muted pl-11 pr-4 text-text-primary outline-none transition placeholder:text-text-tertiary focus:border-white focus:ring-1 focus:ring-focus/40"
                id="website-url"
                inputMode="url"
                onChange={(event) => resetForUrlChange(event.target.value)}
                placeholder="https://yourwebsite.com"
                type="text"
                value={urlInput}
              />
            </div>
            {urlError ? (
              <p className="mt-2 text-sm text-danger" id="website-url-error">
                {urlError}
              </p>
            ) : null}
          </div>
          <Button
            className="shrink-0 border-none bg-warning-500 hover:bg-warning-500/90"
            loading={analysisState === "loading"}
            size="lg"
            type="submit"
          >
            {analysisState === "loading" ? (
              <div className="bg-inherit flex items-center justify-center gap-2">
                <img
                  alt={`${hostname} logo`}
                  className="h-6 w-6 object-contain sm:h-6 sm:w-6 animate-pulse"
                  height="20"
                  src={faviconUrl}
                  width="20"
                />
              </div>
            ) : (
              <AnalyzeIcon className="pointer-events-none top-1/2 font-bold h-6 w-6" />
            )}
            {analysisState === "loading" ? "Testing..." : "Start Test"}
          </Button>
        </form>

        {analysisState === "loading" ? (
          <div className="w-full mt-8">
            <LoaderAnalyzer />
          </div>
        ) : null}

        {analysisState === "success" ? (
          <section className="mt-8" aria-labelledby="preview-heading">
            <div className="relative min-h-72 overflow-hidden p-[2px]">
              <div className="relative flex min-h-72 max-h-[34rem] overflow-y-auto rounded-xl bg-bg-surface">
                {analysis?.imagePreview ? (
                  <img
                    alt={`Full-page preview of ${validatedUrl}`}
                    className="h-auto w-full self-start"
                    src={analysis.imagePreview}
                  />
                ) : faviconUrl ? (
                  <div className="flex min-h-72 w-full flex-col items-center justify-center gap-4 px-6 text-center">
                    <p className="text-sm font-medium text-text-secondary">
                      {hostname}
                    </p>
                    {analysisState === "success" ? (
                      <p className="text-xs text-text-tertiary">
                        PageSpeed did not return a final screenshot.
                      </p>
                    ) : null}
                  </div>
                ) : (
                  <div className="flex min-h-72 w-full items-center justify-center px-6 text-center text-sm text-text-tertiary">
                    ENTER A WEBSITE TO ANALYZE
                  </div>
                )}
              </div>
            </div>
          </section>
        ) : null}

        {analysisError ? (
          <p className="mt-6 text-sm text-danger pl-0 sm:pl-36" role="alert">
            {analysisError}
          </p>
        ) : null}

        {analysis ? (
          <div className="mt-10 space-y-10">
            <section className="grid gap-8 border-y border-border-subtle py-8 lg:grid-cols-[1.4fr_1fr]">
              <div>
                <h2 className="text-lg font-semibold text-text-primary">
                  Performance metrics
                </h2>
                <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {(
                    Object.keys(metricLabels) as Array<
                      keyof PerformanceAnalysis["metrics"]
                    >
                  ).map((key) => {
                    const rating = getMetricRating(
                      key,
                      analysis.metrics[key].value,
                    );
                    const styles = ratingStyles[rating];

                    return (
                      <div
                        className={`rounded-lg border bg-bg-surface p-4 ${styles.border}`}
                        key={key}
                      >
                        <dt className="text-xs font-semibold uppercase text-text-tertiary">
                          {metricLabels[key]}
                        </dt>
                        <dd
                          className={`mt-2 flex items-center gap-1.5 text-2xl font-bold ${styles.text}`}
                        >
                          {analysis.metrics[key].displayValue}
                          <ArrowRightIcon
                            aria-hidden="true"
                            className={`h-4 w-4 ${styles.icon}`}
                          />
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </div>
              <div className="flex flex-col items-start">
                <div className="flex justify-start items-center gap-2">
                  <h2 className="text-lg font-semibold text-text-primary">
                    Score :{" "}
                    <span
                      className={`text-xl font-bold ${ratingStyles[getScoreRating(analysis.score)].text}`}
                    >
                      {analysis.score}
                    </span>
                  </h2>
                </div>
                <p className="mt-4 text-base font-semibold leading-relaxed text-text-primary">
                  {analysis.conclusion}
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-text-primary">
                Why is the website slow?
              </h2>
              {analysis.problems.length ? (
                <ol className="mt-5 space-y-5">
                  {analysis.problems.slice(0, 3).map((problem, index) => (
                    <li className="flex gap-4" key={problem.type}>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-bg-muted text-sm font-bold text-action-primary">
                        {index + 1}
                      </span>
                      <div>
                        <h3 className="font-semibold text-text-primary">
                          {problem.title}
                        </h3>
                        <p className="mt-1 text-text-secondary">
                          {problem.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="mt-4 text-text-secondary">
                  No major bottlenecks were detected by these checks.
                </p>
              )}
            </section>

            <section className="border-t border-border-subtle pt-10">
              <h2 className="text-2xl font-bold text-text-primary">
                What should I fix?
              </h2>
              {analysis.recommendations.length ? (
                <ol className="mt-5 grid gap-5 md:grid-cols-2">
                  {analysis.recommendations
                    .slice(0, 2)
                    .map((recommendation, index) => (
                      <li
                        className="rounded-lg border border-border-subtle bg-bg-surface p-5"
                        key={recommendation.title}
                      >
                        <p className="text-xs font-semibold uppercase text-action-primary">
                          Priority {index + 1}
                        </p>
                        <h3 className="mt-2 text-lg font-semibold text-text-primary">
                          {recommendation.title}
                        </h3>
                        <p className="mt-2 text-text-secondary">
                          {recommendation.description}
                        </p>
                      </li>
                    ))}
                </ol>
              ) : (
                <p className="mt-4 text-text-secondary">
                  Keep monitoring these metrics as your website changes.
                </p>
              )}
            </section>

            <section className="flex flex-col gap-5 border-t border-border-subtle py-10 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-text-primary">
                  Want to make your website faster?
                </h2>
                <p className="mt-2 text-text-secondary">
                  I can help you identify and fix performance bottlenecks.
                </p>
              </div>
              <Link
                className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-action-primary px-5 font-medium text-text-inverse transition-colors hover:bg-action-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                to={consultationUrl}
              >
                Consult with me
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </section>
          </div>
        ) : null}
      </div>
    </DashboardLayout>
  );
}
