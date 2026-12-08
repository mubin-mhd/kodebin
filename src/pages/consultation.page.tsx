import { type FormEvent, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  CONSULTATION_OBJECTIVES,
  submitConsultation,
  type ConsultationObjectiveKey,
} from "@features/consultation/api";
import { useDocumentMeta } from "@shared/hooks";
import { Button } from "@shared/ui/atoms/button";
import { Input } from "@shared/ui/atoms/input";
import { DashboardLayout } from "@shared/ui/templates/dashboard-layout";

type SubmitState = "idle" | "loading" | "success" | "error";

export function ConsultationPage() {
  const [searchParams] = useSearchParams();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useDocumentMeta({
    title: "Website Consultation | Kodebin",
    description: "Request a website optimization consultation with Kodebin.",
  });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitState("loading");
    setErrorMessage("");

    const formData = new FormData(event.currentTarget);

    try {
      await submitConsultation({
        fullName: String(formData.get("fullName") ?? ""),
        websiteUrl: String(formData.get("websiteUrl") ?? ""),
        objective: String(
          formData.get("objective") ?? "",
        ) as ConsultationObjectiveKey,
        whatsapp: String(formData.get("whatsapp") ?? ""),
        email: String(formData.get("email") ?? ""),
      });
      setSubmitState("success");
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to submit your request. Please try again.",
      );
      setSubmitState("error");
    }
  };

  return (
    <DashboardLayout
      isSoon={false}
      onToggleSidebar={() => setSidebarCollapsed((value) => !value)}
      sidebarCollapsed={sidebarCollapsed}
      containerClassName="bg-bg-muted h-screen min-h-screen h-full"
    >
      <div className="mx-auto max-w-3xl py-4 sm:py-8">
        <header className="max-w-2xl">
          <p className="text-sm font-semibold uppercase text-action-primary">
            Website consultation
          </p>
          <h1 className="mt-2 text-3xl font-bold text-text-primary sm:text-4xl">
            Let&apos;s improve your website
          </h1>
          <p className="mt-3 text-text-secondary">
            Tell me what you want to improve and I&apos;ll get in touch with a
            focused next step.
          </p>
        </header>

        {submitState === "success" ? (
          <section
            className="mt-8 border-l-4 border-success-500 bg-bg-surface px-6 py-8"
            role="status"
          >
            <h2 className="text-2xl font-bold text-text-primary">Thank you</h2>
            <p className="mt-2 text-text-secondary">
              Thanks for submitting. I will contact you soon.
            </p>
          </section>
        ) : (
          <form className="space-y-6 pt-8" onSubmit={handleSubmit}>
            <div>
              <label
                className="mb-2 block text-sm font-medium text-text-primary"
                htmlFor="fullName"
              >
                Full name
              </label>
              <Input
                size="lg"
                autoComplete="name"
                id="fullName"
                maxLength={120}
                name="fullName"
                required
              />
            </div>

            <div>
              <label
                className="mb-2 block text-sm font-medium text-text-primary"
                htmlFor="websiteUrl"
              >
                Website URL
              </label>
              <Input
                size="lg"
                defaultValue={searchParams.get("website") ?? ""}
                id="websiteUrl"
                name="websiteUrl"
                placeholder="https://example.com"
                required
                type="url"
              />
            </div>

            <div>
              <label
                className="mb-2 block text-sm font-medium text-text-primary"
                htmlFor="objective"
              >
                Objective of optimization
              </label>
              <div className="relative">
                <select
                  className="h-12 w-full appearance-none rounded-md bg-bg-surface pl-3 pr-11 text-text-primary outline-none transition-colors hover:border-border-strong focus:border-action-primary focus:ring-2 focus:ring-focus"
                  defaultValue=""
                  id="objective"
                  name="objective"
                  required
                >
                  <option disabled value="">
                    Select an objective
                  </option>
                  {CONSULTATION_OBJECTIVES.map((objective) => (
                    <option key={objective.key} value={objective.key}>
                      {objective.label}
                    </option>
                  ))}
                </select>
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  className="mb-2 block text-sm font-medium text-text-primary"
                  htmlFor="whatsapp"
                >
                  WhatsApp number
                </label>
                <Input
                  size="lg"
                  autoComplete="tel"
                  id="whatsapp"
                  name="whatsapp"
                  placeholder="+62 812 3456 7890"
                  required
                  type="tel"
                />
              </div>
              <div>
                <label
                  className="mb-2 block text-sm font-medium text-text-primary"
                  htmlFor="email"
                >
                  Email
                </label>
                <Input
                  size="lg"
                  autoComplete="email"
                  id="email"
                  name="email"
                  required
                  type="email"
                />
              </div>
            </div>

            {submitState === "error" ? (
              <p className="text-sm text-danger-500" role="alert">
                {errorMessage}
              </p>
            ) : null}

            <Button
              className="w-full rounded-md"
              loading={submitState === "loading"}
              size="lg"
              type="submit"
            >
              {submitState === "loading" ? "Submitting..." : "Submit"}
            </Button>
          </form>
        )}
      </div>
    </DashboardLayout>
  );
}
