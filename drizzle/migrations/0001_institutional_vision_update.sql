ALTER TABLE public.membership_applications DROP CONSTRAINT membership_applications_category_check;
ALTER TABLE public.membership_applications ADD CONSTRAINT membership_applications_category_check CHECK (category IN ('Academic and Research','Professional and Technical','Institutional','Industry and Corporate','Innovation and Entrepreneurial','Early-Career Researchers','Individual Members','Research and Academic Members','Technical and Innovation Members','Institutional Members','Corporate and Industry Members','Strategic Partners','Honorary and Distinguished Members'));
ALTER TABLE public.enquiries DROP CONSTRAINT enquiries_kind_check;
ALTER TABLE public.enquiries ADD CONSTRAINT enquiries_kind_check CHECK (kind IN ('General','Membership','Research collaboration','Institutional partnership','Media','General Enquiries','Membership Enquiries','Institutional Partnerships','Research Collaboration','Technical and Innovation Collaboration','Media and Events','Programmes and Initiatives'));

CREATE TABLE public.partnership_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  organisation_name text NOT NULL CHECK (length(organisation_name) BETWEEN 1 AND 200),
  organisation_type text NOT NULL CHECK (length(organisation_type) BETWEEN 1 AND 100),
  country text NOT NULL CHECK (length(country) BETWEEN 1 AND 100),
  website text NOT NULL DEFAULT '' CHECK (length(website) <= 500),
  contact_name text NOT NULL CHECK (length(contact_name) BETWEEN 1 AND 100),
  email text NOT NULL CHECK (length(email) <= 255),
  collaboration_area text NOT NULL CHECK (length(collaboration_area) BETWEEN 1 AND 100),
  description text NOT NULL CHECK (length(description) BETWEEN 20 AND 3000),
  consent boolean NOT NULL CHECK (consent),
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new','in_progress','closed'))
);
GRANT INSERT (organisation_name, organisation_type, country, website, contact_name, email, collaboration_area, description, consent) ON public.partnership_enquiries TO anon;
GRANT SELECT, UPDATE ON public.partnership_enquiries TO authenticated;
GRANT ALL ON public.partnership_enquiries TO service_role;
ALTER TABLE public.partnership_enquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY partnership_submission ON public.partnership_enquiries FOR INSERT TO anon WITH CHECK (status = 'new' AND consent);
CREATE POLICY partnership_admin_read ON public.partnership_enquiries FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY partnership_admin_update ON public.partnership_enquiries FOR UPDATE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin'))) WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE INDEX partnership_created_idx ON public.partnership_enquiries (created_at DESC);

CREATE TABLE public.articles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  slug text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' AND length(slug) <= 120),
  title text NOT NULL CHECK (length(title) BETWEEN 1 AND 200),
  category text NOT NULL CHECK (category IN ('Research update','Announcement','Expert insight','Interview','Case study','Conference report','Project update','Publication')),
  author_name text NOT NULL CHECK (length(author_name) BETWEEN 1 AND 100),
  author_role text NOT NULL DEFAULT '' CHECK (length(author_role) <= 200),
  summary text NOT NULL CHECK (length(summary) BETWEEN 1 AND 500),
  body text NOT NULL CHECK (length(body) BETWEEN 1 AND 30000),
  published boolean NOT NULL DEFAULT false,
  published_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.articles TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.articles TO authenticated;
GRANT ALL ON public.articles TO service_role;
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;
CREATE POLICY articles_public ON public.articles FOR SELECT TO anon USING (published);
CREATE POLICY articles_read ON public.articles FOR SELECT TO authenticated USING (published OR (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY articles_insert ON public.articles FOR INSERT TO authenticated WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY articles_update ON public.articles FOR UPDATE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin'))) WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY articles_delete ON public.articles FOR DELETE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE INDEX articles_published_idx ON public.articles (published, published_at DESC);