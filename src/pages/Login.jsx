import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@hooks/useAuth";
import { useDocumentMeta } from "@shared/hooks";

export function LoginPage() {
  const { loading, signIn, session } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useDocumentMeta({
    title: "Log In | Kodebin",
    description: "Log in to your Kodebin account to access your dashboard.",
    noindex: true,
  });

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const redirectTo = location.state?.from?.pathname || "/";

  useEffect(() => {
    if (!session) {
      return;
    }

    navigate(redirectTo, { replace: true });
  }, [navigate, redirectTo, session]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");

    const { error } = await signIn(email, password);

    if (error) {
      setErrorMessage(error.message);
      return;
    }

    navigate(redirectTo, { replace: true });
  };

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md items-center px-6">
      <section className="w-full rounded-2xl border border-border-default bg-bg-surface p-6 shadow-lg">
        <h1 className="text-2xl font-semibold text-text-primary">Login</h1>
        <p className="mt-1 text-sm text-text-secondary">
          Sign in to continue your learning progress.
        </p>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label
              className="mb-1 block text-sm font-medium text-text-secondary"
              htmlFor="email"
            >
              Email
            </label>
            <input
              autoComplete="email"
              className="w-full rounded-lg border border-border-default bg-transparent px-3 py-2 text-text-primary outline-none transition focus:border-primary-500"
              id="email"
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              required
              type="email"
              value={email}
            />
          </div>

          <div>
            <label
              className="mb-1 block text-sm font-medium text-text-secondary"
              htmlFor="password"
            >
              Password
            </label>
            <input
              autoComplete="current-password"
              className="w-full rounded-lg border border-border-default bg-transparent px-3 py-2 text-text-primary outline-none transition focus:border-primary-500"
              id="password"
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              required
              type="password"
              value={password}
            />
          </div>

          {errorMessage ? (
            <p className="rounded-md border border-danger/40 bg-danger/10 px-3 py-2 text-sm text-danger">
              {errorMessage}
            </p>
          ) : null}

          <button
            className="inline-flex w-full items-center justify-center rounded-lg bg-primary-500 px-4 py-2 font-semibold text-white transition hover:bg-primary-600 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={loading}
            type="submit"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </section>
    </main>
  );
}
