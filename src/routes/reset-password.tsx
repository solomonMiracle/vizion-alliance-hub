import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";
import { pageHead } from "@/lib/content";
export const Route = createFileRoute("/reset-password")({
  head: () =>
    pageHead("Reset password", "Set a new password using your account recovery link.", true),
  component: Reset,
});
function Reset() {
  const [recovery, setRecovery] = useState(false);
  const [ready, setReady] = useState(false);
  const [success, setSuccess] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    const hash = new URLSearchParams(window.location.hash.slice(1));
    const isRecovery = hash.get("type") === "recovery";
    void supabase.auth.getUser().then(({ data }) => {
      setRecovery(isRecovery && !!data.user);
      setReady(true);
    });
  }, []);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const password = String(f.get("password") ?? "");
    if (password !== f.get("confirm")) {
      setError("The passwords do not match.");
      return;
    }
    setBusy(true);
    const result = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (result.error) setError(result.error.message);
    else {
      setError("");
      setSuccess(true);
    }
  }
  return (
    <section className="auth-section">
      <h1>Set a new password</h1>
      <div className="form-card">
        {!ready ? (
          <p>Checking your recovery link…</p>
        ) : !recovery ? (
          <>
            <p>
              This recovery link is missing or no longer valid. Request a fresh link from the
              sign-in page.
            </p>
            <Link to="/auth" className="button" style={{ marginTop: 20 }}>
              Return to sign-in
            </Link>
          </>
        ) : success ? (
          <div role="status">
            <h3>Password updated</h3>
            <Link to="/admin" className="button" style={{ marginTop: 20 }}>
              Continue to administration
            </Link>
          </div>
        ) : (
          <form onSubmit={submit}>
            <label className="field">
              New password *
              <input
                type="password"
                name="password"
                autoComplete="new-password"
                minLength={8}
                maxLength={128}
                required
              />
            </label>
            <label className="field">
              Confirm new password *
              <input
                type="password"
                name="confirm"
                autoComplete="new-password"
                minLength={8}
                maxLength={128}
                required
              />
            </label>
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            <button className="button" disabled={busy}>
              {busy ? "Updating…" : "Update password"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
