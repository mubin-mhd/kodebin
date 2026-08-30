import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@hooks/useAuth";
import { useDocumentMeta } from "@shared/hooks";

export function SignUpPage() {
  const { loading, session, signUp } = useAuth();
  const navigate = useNavigate();

  useDocumentMeta({
    title: "Sign Up | Kodebin",
    description:
      "Create a free Kodebin account to start testing and optimizing your website.",
    noindex: true,
  });

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    if (!session) {
      return;
    }

    navigate("/", { replace: true });
  }, [navigate, session]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (password !== confirmPassword) {
      setErrorMessage("Password and confirmation password do not match.");
      return;
    }

    const { data, error } = await signUp(email, password);

    if (error) {
      setErrorMessage(error.message);
      return;
    }

    const hasSession = Boolean(data?.session);

    if (hasSession) {
      navigate("/", { replace: true });
      return;
    }

    setSuccessMessage(
      "Your account was created. Please check your email to confirm your account before logging in.",
    );
  };

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md items-center px-6">
      <section className="w-full rounded-2xl border border-border-default bg-bg-surface p-6 shadow-lg">
        <h1 className="text-2xl font-semibold text-text-primary">
          Create Account
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          Sign up to access your dashboard and courses.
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
              autoComplete="new-password"
              className="w-full rounded-lg border border-border-default bg-transparent px-3 py-2 text-text-primary outline-none transition focus:border-primary-500"
              id="password"
              minLength={6}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Create a password"
              required
              type="password"
              value={password}
            />
          </div>

          <div>
            <label
              className="mb-1 block text-sm font-medium text-text-secondary"
              htmlFor="confirmPassword"
            >
              Confirm Password
            </label>
            <input
              autoComplete="new-password"
              className="w-full rounded-lg border border-border-default bg-transparent px-3 py-2 text-text-primary outline-none transition focus:border-primary-500"
              id="confirmPassword"
              minLength={6}
              onChange={(event) => setConfirmPassword(event.target.value)}
              placeholder="Confirm your password"
              required
              type="password"
              value={confirmPassword}
            />
          </div>

          {errorMessage ? (
            <p className="rounded-md border border-danger/40 bg-danger/10 px-3 py-2 text-sm text-danger">
              {errorMessage}
            </p>
          ) : null}

          {successMessage ? (
            <p className="rounded-md border border-success/40 bg-success/10 px-3 py-2 text-sm text-success">
              {successMessage}
            </p>
          ) : null}

          <button
            className="inline-flex w-full items-center justify-center rounded-lg bg-primary-500 px-4 py-2 font-semibold text-white transition hover:bg-primary-600 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={loading}
            type="submit"
          >
            {loading ? "Creating account..." : "Sign Up"}
          </button>
        </form>

        <p className="mt-4 text-sm text-text-secondary">
          Already have an account?{" "}
          <Link
            className="font-semibold text-primary-400 hover:text-primary-300"
            to="/login"
          >
            Log in
          </Link>
        </p>
      </section>
    </main>
  );
}
