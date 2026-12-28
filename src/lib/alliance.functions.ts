import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import {
  applicationSchema,
  applicationInsert,
  enquirySchema,
  reviewSchema,
  enquiryReviewSchema,
  researchSchema,
  leadershipSchema,
  settingsSchema,
  partnershipSchema,
  partnershipInsert,
  articleSchema,
  affiliatedMemberSchema,
} from "./validation";
import { z } from "zod";
export const getResearch = createServerFn({ method: "GET" }).handler(async () => {
  const { publicClient } = await import("./cloud.server");
  const { data, error } = await publicClient()
    .from("research_content")
    .select("*")
    .eq("published", true)
    .order("sort_order");
  if (error) throw new Error("Research information could not be loaded.");
  return data;
});
export const getPublicOrganisation = createServerFn({ method: "GET" }).handler(async () => {
  const { publicClient } = await import("./cloud.server");
  const db = publicClient();
  const [leadership, settings] = await Promise.all([
    db.from("leadership_entries").select("*").eq("published", true),
    db
      .from("public_settings")
      .select("email,telephone,postal_address")
      .eq("published", true)
      .maybeSingle(),
  ]);
  if (leadership.error || settings.error)
    throw new Error("Organisation information could not be loaded.");
  return { leadership: leadership.data, settings: settings.data };
});
export const submitApplication = createServerFn({ method: "POST" })
  .inputValidator(applicationSchema)
  .handler(async ({ data }) => {
    const { publicClient } = await import("./cloud.server");
    const { error } = await publicClient()
      .from("membership_applications")
      .insert(applicationInsert(data));
    if (error) throw new Error("Your application could not be saved. Please try again.");
    return { saved: true };
  });
export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator(enquirySchema)
  .handler(async ({ data }) => {
    const { website, ...record } = data;
    const { publicClient } = await import("./cloud.server");
    const { error } = await publicClient().from("enquiries").insert(record);
    if (error) throw new Error("Your enquiry could not be saved. Please try again.");
    return { saved: true };
  });
export const submitPartnership = createServerFn({ method: "POST" })
  .inputValidator(partnershipSchema)
  .handler(async ({ data }) => {
    const { publicClient } = await import("./cloud.server");
    const { error } = await publicClient()
      .from("partnership_enquiries")
      .insert(partnershipInsert(data));
    if (error) throw new Error("Your enquiry could not be saved. Please try again.");
    return { saved: true };
  });
export const getArticles = createServerFn({ method: "GET" }).handler(async () => {
  const { publicClient } = await import("./cloud.server");
  const { data, error } = await publicClient()
    .from("articles")
    .select("slug,title,category,author_name,author_role,summary,published_at")
    .eq("published", true)
    .order("published_at", { ascending: false })
    .limit(50);
  if (error) throw new Error("News could not be loaded.");
  return data;
});
export const getPublications = createServerFn({ method: "GET" }).handler(async () => {
  const { publicClient } = await import("./cloud.server");
  const { data, error } = await publicClient()
    .from("articles")
    .select("slug,title,category,author_name,author_role,summary,published_at")
    .eq("published", true)
    .eq("category", "Publication")
    .order("published_at", { ascending: false })
    .limit(200);
  if (error) throw new Error("Publications could not be loaded.");
  return data;
});
export const getAffiliatedMembers = createServerFn({ method: "GET" }).handler(async () => {
  const { publicClient } = await import("./cloud.server");
  const { data, error } = await publicClient()
    .from("affiliated_members")
    .select("*")
    .eq("published", true)
    .order("section")
    .order("sort_order")
    .limit(200);
  if (error) throw new Error("Affiliated member information could not be loaded.");
  return data;
});
export const getArticle = createServerFn({ method: "GET" })
  .inputValidator(z.object({ slug: z.string().min(1).max(120) }))
  .handler(async ({ data }) => {
    const { publicClient } = await import("./cloud.server");
    const { data: article, error } = await publicClient()
      .from("articles")
      .select("slug,title,category,author_name,author_role,summary,body,published_at")
      .eq("published", true)
      .eq("slug", data.slug)
      .maybeSingle();
    if (error) throw new Error("The article could not be loaded.");
    return article;
  });
export const getAdminData = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: admin, error } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (error || !admin) throw new Error("Access denied. Administrator authorisation is required.");
    const db = context.supabase;
    const [
      applications,
      enquiries,
      research,
      leadership,
      settings,
      partnerships,
      articles,
      affiliations,
    ] = await Promise.all([
      db
        .from("membership_applications")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(100),
      db.from("enquiries").select("*").order("created_at", { ascending: false }).limit(100),
      db.from("research_content").select("*").order("sort_order"),
      db.from("leadership_entries").select("*").limit(100),
      db.from("public_settings").select("*").single(),
      db
        .from("partnership_enquiries")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(100),
      db.from("articles").select("*").order("published_at", { ascending: false }).limit(100),
      db.from("affiliated_members").select("*").order("sort_order").limit(200),
    ]);
    if (
      applications.error ||
      enquiries.error ||
      research.error ||
      leadership.error ||
      settings.error ||
      partnerships.error ||
      articles.error ||
      affiliations.error
    )
      throw new Error("Administration information could not be loaded.");
    return {
      applications: applications.data,
      enquiries: enquiries.data,
      research: research.data,
      leadership: leadership.data,
      settings: settings.data,
      partnerships: partnerships.data,
      articles: articles.data,
      affiliations: affiliations.data,
    };
  });
export const reviewApplication = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(reviewSchema)
  .handler(async ({ data, context }) => {
    const { data: admin } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (!admin) throw new Error("Access denied.");
    const { id, ...values } = data;
    const { error } = await context.supabase
      .from("membership_applications")
      .update(values)
      .eq("id", id);
    if (error) throw new Error("Review could not be saved.");
    return { saved: true };
  });
export const reviewEnquiry = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(enquiryReviewSchema)
  .handler(async ({ data, context }) => {
    const { data: admin } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (!admin) throw new Error("Access denied.");
    const { error } = await context.supabase
      .from("enquiries")
      .update({ status: data.status })
      .eq("id", data.id);
    if (error) throw new Error("Enquiry could not be updated.");
    return { saved: true };
  });
export const saveResearch = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(researchSchema)
  .handler(async ({ data, context }) => {
    const { data: admin } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (!admin) throw new Error("Access denied.");
    const { error } = await context.supabase
      .from("research_content")
      .update(data)
      .eq("slug", data.slug);
    if (error) throw new Error("Research content could not be saved.");
    return { saved: true };
  });
export const saveLeadership = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(leadershipSchema)
  .handler(async ({ data, context }) => {
    const { data: admin } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (!admin) throw new Error("Access denied.");
    const { error } = await context.supabase
      .from("leadership_entries")
      .upsert((({ id, ...values }) => (id ? { ...values, id } : values))(data));
    if (error) throw new Error("Leadership information could not be saved.");
    return { saved: true };
  });
export const saveSettings = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(settingsSchema)
  .handler(async ({ data, context }) => {
    const { data: admin } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (!admin) throw new Error("Access denied.");
    const { error } = await context.supabase
      .from("public_settings")
      .update(data)
      .eq("id", "contact");
    if (error) throw new Error("Contact information could not be saved.");
    return { saved: true };
  });
export const reviewPartnership = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(enquiryReviewSchema)
  .handler(async ({ data, context }) => {
    const { data: admin } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (!admin) throw new Error("Access denied.");
    const { error } = await context.supabase
      .from("partnership_enquiries")
      .update({ status: data.status })
      .eq("id", data.id);
    if (error) throw new Error("Partnership enquiry could not be updated.");
    return { saved: true };
  });
export const saveArticle = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(articleSchema)
  .handler(async ({ data, context }) => {
    const { data: admin } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (!admin) throw new Error("Access denied.");
    const { id, published_at, ...rest } = data;
    const values = { ...rest, published_at: `${published_at}T09:00:00Z` };
    const { error } = id
      ? await context.supabase.from("articles").update(values).eq("id", id)
      : await context.supabase.from("articles").insert(values);
    if (error)
      throw new Error(
        error.code === "23505"
          ? "Another article already uses this link name."
          : "The article could not be saved.",
      );
    return { saved: true };
  });

export const saveAffiliatedMember = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(affiliatedMemberSchema)
  .handler(async ({ data, context }) => {
    const { data: admin } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (!admin) throw new Error("Access denied.");
    const { id, ...values } = data;
    const record = { ...values, updated_at: new Date().toISOString() };
    const { error } = id
      ? await context.supabase.from("affiliated_members").update(record).eq("id", id)
      : await context.supabase.from("affiliated_members").insert(record);
    if (error) throw new Error("The affiliated member could not be saved.");
    return { saved: true };
  });
