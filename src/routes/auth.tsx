import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";
import { pageHead } from "@/lib/content";
import { Field } from "@/components/forms";
export const Route = createFileRoute("/auth")({
  head: () =>
    pageHead(
      "Administrator sign-in",
      "Secure access for authorised ASSET VIZION ALLIANCE administrators.",
      true,
    ),
  component: Auth,
});
function Auth() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "register" | "forgot">("login");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    void supabase.auth.getUser().then(({ data }) => {
      if (data.user) void navigate({ to: "/admin" });
    });
  }, [navigate]);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email") ?? "").trim();
    const password = String(f.get("password") ?? "");
    setBusy(true);
    setError("");
    setMessage("");
    try {
      if (mode === "forgot") {
        const result = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (result.error) throw result.error;
        setMessage("If an account exists for this email, a password-reset link will be sent.");
      } else if (mode === "register") {
        const result = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: window.location.origin },
        });
        if (result.error) throw result.error;
        setMessage(
          "Check your email to confirm your account. Creating an account does not grant administrator access.",
        );
      } else {
        const result = await supabase.auth.signInWithPassword({ email, password });
        if (result.error) throw result.error;
        await navigate({ to: "/admin" });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign-in could not be completed.");
    } finally {
      setBusy(false);
    }
  }
  async function social(provider: "google" | "lovable") {
    setBusy(true);
    setError("");
    try {
      const result = await lovable.auth.signInWithOAuth(provider, {
        redirect_uri: `${window.location.origin}/auth`,
      });
      if (result.error) throw result.error;
      if (!result.redirected) await navigate({ to: "/admin" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign-in could not be completed.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="auth-section">
      <h1>
        {mode === "forgot"
          ? "Reset your password"
          : mode === "register"
            ? "Create an account"
            : "Administrator sign-in"}
      </h1>
      <p style={{ marginTop: 15, color: "var(--muted-foreground)", fontSize: 13 }}>
        Private access for authorised administrators. Membership applicants do not need an account.
      </p>
      <div className="form-card">
        <form onSubmit={submit}>
          <Field label="Email address" name="email" type="email" maxLength={255} />
          {mode !== "forgot" && (
            <label className="field">
              Password *
              <input
                name="password"
                type="password"
                required
                minLength={8}
                maxLength={128}
                autoComplete={mode === "login" ? "current-password" : "new-password"}
              />
            </label>
          )}
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          {message && (
            <p className="form-success" role="status">
              {message}
            </p>
          )}
          <button className="button" style={{ width: "100%", marginTop: 15 }} disabled={busy}>
            {busy
              ? "Please wait…"
              : mode === "forgot"
                ? "Send reset link"
                : mode === "register"
                  ? "Create account"
                  : "Sign in"}
          </button>
        </form>
        {mode === "login" && (
          <button
            className="text-link"
            onClick={() => {
              setMode("forgot");
              setMessage("");
              setError("");
            }}
            style={{ border: 0, background: "transparent", marginTop: 15 }}
          >
            Forgot password?
          </button>
        )}
        {mode !== "forgot" && (
          <>
            <div className="auth-divider">or continue with</div>
            <button className="social-button" disabled={busy} onClick={() => social("google")}>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
                />
              </svg>
              Continue with Google
            </button>
            <button className="social-button" disabled={busy} onClick={() => social("lovable")}>
              <LovableMark className="size-[18px]" />
              Continue with Lovable
            </button>
          </>
        )}
        <button
          className="text-link"
          style={{ border: 0, background: "transparent", marginTop: 22 }}
          onClick={() => {
            setMode(mode === "login" ? "register" : "login");
            setMessage("");
            setError("");
          }}
        >
          {mode === "login" ? "Need an account? Create one" : "Back to sign-in"}
        </button>
      </div>
      <p style={{ fontSize: 11, marginTop: 18, color: "var(--muted-foreground)" }}>
        Account creation does not grant access. The owner must authorise each administrator
        separately.
      </p>
    </section>
  );
}
