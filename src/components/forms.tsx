import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import {
  categories,
  enquiryKinds,
  organisationTypes,
  collaborationAreas,
  type EnquiryKind,
} from "@/lib/content";
import { applicationSchema, enquirySchema, partnershipSchema } from "@/lib/validation";
import { submitApplication, submitEnquiry, submitPartnership } from "@/lib/alliance.functions";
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
            membership. Thank you for your interest in ASSET VIZION ALLIANCE.
          </p>
        </div>
      ) : (
        <>
          <h2>Join ASSET VIZION ALLIANCE</h2>
          <p>
            Tell us about your expertise and what brings you here. All applications are reviewed.
            Fields marked * are required.
          </p>
          <form onSubmit={submit}>
            <div className="fields-grid">
              <Field label="Full name" name="full_name" maxLength={100} />
              <Field label="Email address" name="email" type="email" maxLength={255} />
              <Field label="Country" name="country" maxLength={100} />
              <Field label="Organisation or institution" name="organisation" />
              <Field label="Professional background" name="professional_role" />
              <label className="field">
                Preferred membership category *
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
                  Short statement explaining your interest in the Alliance *
                  <textarea
                    name="statement"
                    minLength={20}
                    maxLength={2000}
                    required
                    placeholder="What would you like to contribute or explore?"
                  />
                </label>
                <Field
                  label="LinkedIn or professional profile (optional)"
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
export function EnquiryForm({ kind = "General Enquiries" }: { kind?: EnquiryKind }) {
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
                <select name="kind" defaultValue={kind} key={kind}>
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
                  placeholder="How would you like to connect with ASSET VIZION ALLIANCE?"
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
export function PartnershipForm() {
  const [error, setError] = useState("");
  const save = useServerFn(submitPartnership);
  const mutation = useMutation({ mutationFn: save });
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const parsed = partnershipSchema.safeParse({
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
    <div className="form-card" id="become-a-partner">
      {mutation.isSuccess ? (
        <div className="form-success" role="status">
          <CheckCircle2 size={30} />
          <h3>Partnership enquiry received</h3>
          <p>
            Your enquiry has been saved for review. This does not establish a formal partnership.
            Thank you for your interest in ASSET VIZION ALLIANCE.
          </p>
        </div>
      ) : (
        <>
          <h2>Partnership enquiry</h2>
          <p>
            Tell us about your organisation and the collaboration you have in mind. Submitting an
            enquiry does not automatically establish a formal partnership. Fields marked * are
            required.
          </p>
          <form onSubmit={submit}>
            <div className="fields-grid">
              <Field label="Organisation name" name="organisation_name" />
              <label className="field">
                Organisation type *
                <select name="organisation_type" required defaultValue="">
                  <option value="" disabled>
                    Select a type
                  </option>
                  {organisationTypes.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
              <Field label="Country" name="country" maxLength={100} />
              <label className="field">
                Website
                <input name="website" type="url" maxLength={500} placeholder="https://" />
              </label>
              <Field label="Contact person's name" name="contact_name" maxLength={100} />
              <Field label="Professional email" name="email" type="email" maxLength={255} />
              <div className="full-field">
                <label className="field">
                  Area of collaboration *
                  <select name="collaboration_area" required defaultValue="">
                    <option value="" disabled>
                      Select an area
                    </option>
                    {collaborationAreas.map((a) => (
                      <option key={a}>{a}</option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  Description of proposed collaboration *
                  <textarea
                    name="description"
                    required
                    minLength={20}
                    maxLength={3000}
                    placeholder="What would you like to explore with ASSET VIZION ALLIANCE?"
                  />
                </label>
              </div>
            </div>
            <div className="honey" aria-hidden="true">
              <label>
                Leave this field empty
                <input name="website_confirm" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <PrivacyConsent />
            {(error || mutation.isError) && (
              <p role="alert" className="form-error">
                {error || mutation.error?.message}
              </p>
            )}
            <button className="button orange" disabled={mutation.isPending}>
              {mutation.isPending ? "Sending enquiry…" : "Submit partnership enquiry"}
              <ArrowUpRight size={17} />
            </button>
          </form>
        </>
      )}
    </div>
  );
}
