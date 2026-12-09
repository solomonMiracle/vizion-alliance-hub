import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { categories, enquiryKinds } from "@/lib/content";
import { applicationSchema, enquirySchema } from "@/lib/validation";
import { submitApplication, submitEnquiry } from "@/lib/alliance.functions";
export function Field({
  label,
  name,
  type = "text",
  required = true,
  maxLength = 200,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  maxLength?: number;
}) {
  return (
    <label className="field">
      {label}
      {required ? " *" : ""}
      <input name={name} type={type} required={required} maxLength={maxLength} />
    </label>
  );
}
function PrivacyConsent() {
  return (
    <label className="checkbox">
      <input type="checkbox" name="consent" required />
      <span>
        I acknowledge the <Link to="/privacy">privacy information</Link> and agree that my details
        may be used to respond to this submission. *
      </span>
    </label>
  );
}
function Honeypot() {
  return (
    <div className="honey" aria-hidden="true">
      <label>
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}
export function MembershipForm() {
  const [error, setError] = useState("");
  const save = useServerFn(submitApplication);
  const mutation = useMutation({ mutationFn: save });
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const input = Object.fromEntries(f);
    const parsed = applicationSchema.safeParse({ ...input, consent: f.get("consent") === "on" });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check your details.");
      return;
    }
    setError("");
    mutation.mutate({ data: parsed.data });
  }
  return (
    <div className="form-card">
      {mutation.isSuccess ? (
        <div className="form-success" role="status">
          <CheckCircle2 size={30} />
          <h3>Application received</h3>
          <p>
            Your application has been saved for administrative review. This is not a confirmation of
            membership. Thank you for your interest in VIZION Alliance.
          </p>
        </div>
      ) : (
        <>
          <h2>Apply to join the alliance</h2>
          <p>
            Tell us about your expertise and what brings you here. All applications are reviewed.
            Fields marked * are required.
          </p>
          <form onSubmit={submit}>
            <div className="fields-grid">
              <Field label="Full name" name="full_name" maxLength={100} />
              <Field label="Professional email" name="email" type="email" maxLength={255} />
              <Field label="Organisation" name="organisation" />
              <Field label="Professional role" name="professional_role" />
              <Field label="Country" name="country" maxLength={100} />
              <label className="field">
                Membership category *
                <select name="category" required defaultValue="">
                  <option value="" disabled>
                    Select a category
                  </option>
                  {categories.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>
              <div className="full-field">
                <Field label="Area of expertise" name="expertise" maxLength={500} />
                <label className="field">
                  Statement of interest *
                  <textarea
                    name="statement"
                    minLength={20}
                    maxLength={2000}
                    required
                    placeholder="What would you like to contribute or explore?"
                  />
                </label>
                <Field
                  label="LinkedIn or professional profile URL"
                  name="profile_url"
                  type="url"
                  required={false}
                  maxLength={500}
                />
              </div>
            </div>
            <Honeypot />
            <PrivacyConsent />
            {(error || mutation.isError) && (
              <p role="alert" className="form-error">
                {error || mutation.error?.message}
              </p>
            )}
            <button className="button orange" disabled={mutation.isPending}>
              {mutation.isPending ? "Submitting application…" : "Submit application"}
              <ArrowUpRight size={17} />
            </button>
          </form>
        </>
      )}
    </div>
  );
}
export function EnquiryForm({ kind = "General" }: { kind?: (typeof enquiryKinds)[number] }) {
  const [error, setError] = useState("");
  const save = useServerFn(submitEnquiry);
  const mutation = useMutation({ mutationFn: save });
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const parsed = enquirySchema.safeParse({
      ...Object.fromEntries(f),
      consent: f.get("consent") === "on",
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check your details.");
      return;
    }
    setError("");
    mutation.mutate({ data: parsed.data });
  }
  return (
    <div className="form-card">
      {mutation.isSuccess ? (
        <div className="form-success" role="status">
          <CheckCircle2 size={30} />
          <h3>Enquiry received</h3>
          <p>
            Your message has been saved securely in the alliance’s private enquiry inbox. Thank you
            for getting in touch.
          </p>
        </div>
      ) : (
        <>
          <h2>Start a conversation</h2>
          <p>Share your questions, interests or ideas. Fields marked * are required.</p>
          <form onSubmit={submit}>
            <div className="fields-grid">
              <Field label="Full name" name="full_name" maxLength={100} />
              <Field label="Email address" name="email" type="email" maxLength={255} />
            </div>
            <div style={{ marginTop: 18 }}>
              <Field label="Organisation" name="organisation" required={false} />
              <label className="field">
                Enquiry type *
                <select name="kind" defaultValue={kind}>
                  {enquiryKinds.map((k) => (
                    <option key={k}>{k}</option>
                  ))}
                </select>
              </label>
              <label className="field">
                Your message *
                <textarea
                  name="message"
                  required
                  minLength={20}
                  maxLength={3000}
                  placeholder="How would you like to connect with VIZION Alliance?"
                />
              </label>
            </div>
            <Honeypot />
            <PrivacyConsent />
            {(error || mutation.isError) && (
              <p role="alert" className="form-error">
                {error || mutation.error?.message}
              </p>
            )}
            <button className="button orange" disabled={mutation.isPending}>
              {mutation.isPending ? "Sending enquiry…" : "Send enquiry"}
              <ArrowUpRight size={17} />
            </button>
          </form>
        </>
      )}
    </div>
  );
}
