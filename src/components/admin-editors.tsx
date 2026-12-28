import { useState, type FormEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  reviewApplication,
  reviewEnquiry,
  saveResearch,
  saveLeadership,
  saveSettings,
  reviewPartnership,
  saveArticle,
  saveAffiliatedMember,
} from "@/lib/alliance.functions";
import {
  researchSchema,
  leadershipSchema,
  settingsSchema,
  articleSchema,
  affiliatedMemberSchema,
} from "@/lib/validation";
import {
  articleCategories,
  type Application,
  type Enquiry,
  type Research,
  type Partnership,
  type Article,
  type AffiliatedMember,
} from "@/lib/content";
import type { Database } from "@/integrations/supabase/types";
function useSaved() {
  const client = useQueryClient();
  return () => {
    void client.invalidateQueries({ queryKey: ["administration"] });
    void client.invalidateQueries({ queryKey: ["research"] });
    void client.invalidateQueries({ queryKey: ["organisation"] });
    void client.invalidateQueries({ queryKey: ["articles"] });
    void client.invalidateQueries({ queryKey: ["publications"] });
    void client.invalidateQueries({ queryKey: ["affiliated-members"] });
  };
}
export function ApplicationReview({ item }: { item: Application }) {
  const save = useServerFn(reviewApplication);
  const onSuccess = useSaved();
  const mutation = useMutation({ mutationFn: save, onSuccess });
  return (
    <article className="admin-card">
      <h3>
        {item.full_name}
        <span className="status-badge">{item.status.replace("_", " ")}</span>
      </h3>
      <small>
        {new Date(item.created_at).toLocaleDateString("en-GB")} · {item.category}
      </small>
      <p>
        {item.email} · {item.organisation}
        <br />
        {item.professional_role} · {item.country}
        <br />
        Expertise: {item.expertise}
      </p>
      <p>{item.statement}</p>
      {item.profile_url && <p>{item.profile_url}</p>}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          const status = String(f.get("status")) as
            "pending" | "under_review" | "approved" | "declined";
          mutation.mutate({
            data: { id: item.id, status, internal_notes: String(f.get("notes") ?? "") },
          });
        }}
      >
        <label className="field">
          Review status
          <select name="status" defaultValue={item.status}>
            <option value="pending">Pending</option>
            <option value="under_review">Under review</option>
            <option value="approved">Approved</option>
            <option value="declined">Declined</option>
          </select>
        </label>
        <label className="field">
          Internal notes
          <textarea name="notes" defaultValue={item.internal_notes} maxLength={5000} />
        </label>
        <small>
          Approval records a decision only. It does not create an account or grant membership
          automatically.
        </small>
        <p>
          <button className="button" disabled={mutation.isPending}>
            Save review
          </button>
        </p>
        {mutation.isSuccess && <p role="status">Review saved.</p>}
        {mutation.isError && (
          <p className="form-error" role="alert">
            {mutation.error.message}
          </p>
        )}
      </form>
    </article>
  );
}
export function EnquiryReview({ item }: { item: Enquiry }) {
  const save = useServerFn(reviewEnquiry);
  const mutation = useMutation({ mutationFn: save, onSuccess: useSaved() });
  return (
    <article className="admin-card">
      <h3>
        {item.full_name}
        <span className="status-badge">{item.status.replace("_", " ")}</span>
      </h3>
      <small>
        {item.kind} · {new Date(item.created_at).toLocaleDateString("en-GB")}
      </small>
      <p>
        {item.email} · {item.organisation}
      </p>
      <p>{item.message}</p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          mutation.mutate({
            data: {
              id: item.id,
              status: String(f.get("status")) as "new" | "in_progress" | "closed",
            },
          });
        }}
      >
        <label className="field">
          Enquiry status
          <select name="status" defaultValue={item.status}>
            <option value="new">New</option>
            <option value="in_progress">In progress</option>
            <option value="closed">Closed</option>
          </select>
        </label>
        <button className="button" disabled={mutation.isPending}>
          Save enquiry status
        </button>
        {mutation.isSuccess && <p role="status">Enquiry updated.</p>}
        {mutation.isError && (
          <p className="form-error" role="alert">
            {mutation.error.message}
          </p>
        )}
      </form>
    </article>
  );
}
function TextInput({
  label,
  name,
  value = "",
  large = false,
  max = 5000,
}: {
  label: string;
  name: string;
  value?: string;
  large?: boolean;
  max?: number;
}) {
  return (
    <label className="field">
      {label}
      {large ? (
        <textarea name={name} defaultValue={value} maxLength={max} />
      ) : (
        <input name={name} defaultValue={value} maxLength={max} />
      )}
    </label>
  );
}
export function ResearchEditor({ item }: { item: Research }) {
  const [error, setError] = useState("");
  const save = useServerFn(saveResearch);
  const mutation = useMutation({ mutationFn: save, onSuccess: useSaved() });
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const parsed = researchSchema.safeParse({
      ...Object.fromEntries(f),
      slug: item.slug,
      sort_order: item.sort_order,
      themes: String(f.get("themes") ?? "")
        .split("\n")
        .map((t) => t.trim())
        .filter(Boolean),
      published: f.get("published") === "on",
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check content.");
      return;
    }
    setError("");
    mutation.mutate({ data: parsed.data });
  }
  return (
    <article className="admin-card">
      <h3>
        {item.title}
        <span className="status-badge">{item.published ? "Published" : "Draft"}</span>
      </h3>
      <form onSubmit={submit}>
        <TextInput label="Title" name="title" value={item.title} max={200} />
        <TextInput label="Short title" name="short_title" value={item.short_title} max={100} />
        <TextInput label="Summary" name="summary" value={item.summary} large max={2000} />
        <TextInput label="Overview" name="overview" value={item.overview} large max={10000} />
        <TextInput
          label="Research themes (one per line)"
          name="themes"
          value={item.themes.join("\n")}
          large
        />
        <TextInput label="Key challenges" name="challenges" value={item.challenges} large />
        <TextInput
          label="Potential applications"
          name="applications"
          value={item.applications}
          large
        />
        <TextInput
          label="Collaboration opportunities"
          name="collaboration"
          value={item.collaboration}
          large
        />
        <label className="checkbox">
          <input name="published" type="checkbox" defaultChecked={item.published} />
          Publish this research area
        </label>
        <button className="button" disabled={mutation.isPending}>
          Save research
        </button>
        {mutation.isSuccess && <p role="status">Research saved.</p>}
        {(error || mutation.isError) && (
          <p role="alert" className="form-error">
            {error || mutation.error?.message}
          </p>
        )}
      </form>
    </article>
  );
}
type Leadership = Database["public"]["Tables"]["leadership_entries"]["Row"];
export function LeadershipEditor({ item }: { item?: Leadership }) {
  const [error, setError] = useState("");
  const save = useServerFn(saveLeadership);
  const mutation = useMutation({ mutationFn: save, onSuccess: useSaved() });
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const parsed = leadershipSchema.safeParse({
      ...Object.fromEntries(f),
      ...(item ? { id: item.id } : {}),
      published: f.get("published") === "on",
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check details.");
      return;
    }
    setError("");
    mutation.mutate({ data: parsed.data });
  }
  return (
    <article className="admin-card">
      <h3>{item ? "Edit leadership entry" : "Add verified leadership information"}</h3>
      <p>
        Publish verified details only. Distinguish confirmed appointments from proposed and vacant
        roles.
      </p>
      <form onSubmit={submit}>
        <TextInput
          label="Name (use Vacant for an unfilled role)"
          name="name"
          value={item?.name ?? ""}
          max={100}
        />
        <TextInput label="Role title" name="role_title" value={item?.role_title ?? ""} max={200} />
        <TextInput
          label="Affiliation"
          name="affiliation"
          value={item?.affiliation ?? ""}
          max={300}
        />
        <TextInput label="Biography" name="biography" value={item?.biography ?? ""} large />
        <TextInput
          label="Areas of expertise"
          name="expertise"
          value={item?.expertise ?? ""}
          max={500}
        />
        <label className="field">
          Appointment status
          <select name="appointment_status" defaultValue={item?.appointment_status ?? "proposed"}>
            <option value="confirmed">Confirmed</option>
            <option value="proposed">Proposed</option>
            <option value="vacant">Vacant</option>
          </select>
        </label>
        <label className="checkbox">
          <input name="published" type="checkbox" defaultChecked={item?.published ?? false} />
          Publish this entry
        </label>
        <button className="button" disabled={mutation.isPending}>
          Save leadership entry
        </button>
        {mutation.isSuccess && <p role="status">Leadership saved.</p>}
        {(error || mutation.isError) && (
          <p className="form-error" role="alert">
            {error || mutation.error?.message}
          </p>
        )}
      </form>
    </article>
  );
}
export function SettingsEditor({
  item,
}: {
  item: Database["public"]["Tables"]["public_settings"]["Row"];
}) {
  const [error, setError] = useState("");
  const save = useServerFn(saveSettings);
  const mutation = useMutation({ mutationFn: save, onSuccess: useSaved() });
  return (
    <article className="admin-card">
      <h3>Verified public contact details</h3>
      <p>
        Leave unknown details blank. Publishing contact details does not enable email notifications.
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          const parsed = settingsSchema.safeParse({
            ...Object.fromEntries(f),
            published: f.get("published") === "on",
          });
          if (!parsed.success) {
            setError(parsed.error.issues[0]?.message ?? "Check contact details.");
            return;
          }
          setError("");
          mutation.mutate({ data: parsed.data });
        }}
      >
        <TextInput label="Public email address" name="email" value={item.email} max={255} />
        <TextInput label="Telephone" name="telephone" value={item.telephone} max={100} />
        <TextInput
          label="Postal address"
          name="postal_address"
          value={item.postal_address}
          large
          max={1000}
        />
        <label className="checkbox">
          <input type="checkbox" name="published" defaultChecked={item.published} />
          Publish contact details
        </label>
        <button className="button" disabled={mutation.isPending}>
          Save contact details
        </button>
        {mutation.isSuccess && <p role="status">Contact details saved.</p>}
        {(error || mutation.isError) && (
          <p className="form-error" role="alert">
            {error || mutation.error?.message}
          </p>
        )}
      </form>
    </article>
  );
}
export function PartnershipReview({ item }: { item: Partnership }) {
  const save = useServerFn(reviewPartnership);
  const mutation = useMutation({ mutationFn: save, onSuccess: useSaved() });
  return (
    <article className="admin-card">
      <h3>
        {item.organisation_name}
        <span className="status-badge">{item.status.replace("_", " ")}</span>
      </h3>
      <small>
        {item.collaboration_area} · {new Date(item.created_at).toLocaleDateString("en-GB")}
      </small>
      <p>
        {item.organisation_type} · {item.country}
        {item.website ? ` · ${item.website}` : ""}
        <br />
        {item.contact_name} · {item.email}
      </p>
      <p>{item.description}</p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          mutation.mutate({
            data: {
              id: item.id,
              status: String(f.get("status")) as "new" | "in_progress" | "closed",
            },
          });
        }}
      >
        <label className="field">
          Enquiry status
          <select name="status" defaultValue={item.status}>
            <option value="new">New</option>
            <option value="in_progress">In progress</option>
            <option value="closed">Closed</option>
          </select>
        </label>
        <small>
          Changing the status records progress only. It does not establish a formal partnership.
        </small>
        <p>
          <button className="button" disabled={mutation.isPending}>
            Save partnership status
          </button>
        </p>
        {mutation.isSuccess && <p role="status">Partnership enquiry updated.</p>}
        {mutation.isError && (
          <p className="form-error" role="alert">
            {mutation.error.message}
          </p>
        )}
      </form>
    </article>
  );
}
export function ArticleEditor({ item }: { item?: Article }) {
  const [error, setError] = useState("");
  const save = useServerFn(saveArticle);
  const mutation = useMutation({ mutationFn: save, onSuccess: useSaved() });
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const parsed = articleSchema.safeParse({
      ...Object.fromEntries(f),
      ...(item ? { id: item.id } : {}),
      published: f.get("published") === "on",
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check the article.");
      return;
    }
    setError("");
    mutation.mutate({ data: parsed.data }, { onSuccess: () => !item && form.reset() });
  }
  return (
    <article className="admin-card">
      <h3>
        {item ? item.title : "Add an article"}
        {item && <span className="status-badge">{item.published ? "Published" : "Draft"}</span>}
      </h3>
      <p>
        Publish real, approved material only. Drafts stay private until the publish box is ticked.
        For a research paper, select Publication, verify authors and publication status, and put
        Source: https://doi.org/… on a separate line in the article text. Do not upload or reproduce
        copyrighted full text.
      </p>
      <form onSubmit={submit}>
        <TextInput label="Title" name="title" value={item?.title ?? ""} max={200} />
        <TextInput
          label="Link name (lowercase words joined by hyphens, e.g. alliance-launch)"
          name="slug"
          value={item?.slug ?? ""}
          max={120}
        />
        <label className="field">
          Category
          <select name="category" defaultValue={item?.category ?? "Announcement"}>
            {articleCategories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <TextInput
          label="Author name"
          name="author_name"
          value={item?.author_name ?? ""}
          max={100}
        />
        <TextInput
          label="Author role or affiliation"
          name="author_role"
          value={item?.author_role ?? ""}
          max={200}
        />
        <label className="field">
          Publication date
          <input
            type="date"
            name="published_at"
            required
            defaultValue={(item?.published_at ?? new Date().toISOString()).slice(0, 10)}
          />
        </label>
        <TextInput label="Summary" name="summary" value={item?.summary ?? ""} large max={500} />
        <TextInput
          label="Article text (leave a blank line between paragraphs)"
          name="body"
          value={item?.body ?? ""}
          large
          max={30000}
        />
        <label className="checkbox">
          <input name="published" type="checkbox" defaultChecked={item?.published ?? false} />
          Publish this article
        </label>
        <button className="button" disabled={mutation.isPending}>
          Save article
        </button>
        {mutation.isSuccess && <p role="status">Article saved.</p>}
        {(error || mutation.isError) && (
          <p role="alert" className="form-error">
            {error || mutation.error?.message}
          </p>
        )}
      </form>
    </article>
  );
}

export function AffiliatedMemberEditor({ item }: { item?: AffiliatedMember }) {
  const [error, setError] = useState("");
  const save = useServerFn(saveAffiliatedMember);
  const mutation = useMutation({ mutationFn: save, onSuccess: useSaved() });
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const parsed = affiliatedMemberSchema.safeParse({
      ...Object.fromEntries(f),
      ...(item ? { id: item.id } : {}),
      published: f.get("published") === "on",
      sort_order: Number(f.get("sort_order") ?? 100),
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check the affiliated member details.");
      return;
    }
    setError("");
    mutation.mutate({ data: parsed.data }, { onSuccess: () => !item && form.reset() });
  }
  return (
    <article className="admin-card">
      <h3>
        {item ? item.full_name : "Add an affiliated member"}
        {item && <span className="status-badge">{item.published ? "Published" : "Draft"}</span>}
      </h3>
      <p>
        Publish confirmed roles only. A conference role does not establish Alliance membership. Add
        a photograph only when its reuse has been approved.
      </p>
      <form onSubmit={submit}>
        <TextInput label="Full name" name="full_name" value={item?.full_name ?? ""} max={100} />
        <TextInput label="Role title" name="role_title" value={item?.role_title ?? ""} max={200} />
        <TextInput
          label="Organisation"
          name="organisation"
          value={item?.organisation ?? ""}
          max={300}
        />
        <TextInput label="Country" name="country" value={item?.country ?? ""} max={100} />
        <TextInput
          label="Affiliation"
          name="affiliation"
          value={item?.affiliation ?? "ASSET International Conference 2026"}
          max={300}
        />
        <label className="field">
          Page section
          <select name="section" defaultValue={item?.section ?? "asset_conference"}>
            <option value="asset_conference">ASSET International Conference</option>
            <option value="alliance">ASSET VIZION ALLIANCE</option>
          </select>
        </label>
        <TextInput label="Biography" name="biography" value={item?.biography ?? ""} large />
        <TextInput
          label="Approved photograph URL (optional)"
          name="photo_url"
          value={item?.photo_url ?? ""}
          max={500}
        />
        <TextInput
          label="Professional profile URL (optional)"
          name="profile_url"
          value={item?.profile_url ?? ""}
          max={500}
        />
        <TextInput
          label="Source URL (optional)"
          name="source_url"
          value={item?.source_url ?? ""}
          max={500}
        />
        <label className="field">
          Display order
          <input
            type="number"
            name="sort_order"
            min={1}
            max={1000}
            defaultValue={item?.sort_order ?? 100}
          />
        </label>
        <label className="checkbox">
          <input name="published" type="checkbox" defaultChecked={item?.published ?? false} />
          Publish this profile
        </label>
        <button className="button" disabled={mutation.isPending}>
          Save affiliated member
        </button>
        {mutation.isSuccess && <p role="status">Affiliated member saved.</p>}
        {(error || mutation.isError) && (
          <p role="alert" className="form-error">
            {error || mutation.error?.message}
          </p>
        )}
      </form>
    </article>
  );
}
