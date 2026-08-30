import { Link } from "react-router-dom";
import { useDocumentMeta } from "@shared/hooks";

export function NotFoundPage() {
  useDocumentMeta({
    title: "Page Not Found | Kodebin",
    description: "The page you are looking for does not exist.",
    noindex: true,
  });

  return (
    <div className="flex min-h-screen items-center justify-center px-6 text-center">
      <div>
        <p className="text-sm font-semibold text-text-tertiary">404</p>
        <h1 className="mt-2 text-4xl font-bold text-text-primary">
          Page not found
        </h1>
        <p className="mt-2 text-text-secondary">
          The page you are looking for does not exist.
        </p>
        <Link
          className="mt-6 inline-flex rounded-md bg-action-primary px-4 py-2 font-semibold text-text-inverse hover:bg-action-primary-hover"
          to="/"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
