CREATE TABLE public.affiliated_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  role_title text NOT NULL,
  organisation text NOT NULL DEFAULT '',
  country text NOT NULL DEFAULT '',
  affiliation text NOT NULL DEFAULT 'ASSET International Conference',
  section text NOT NULL DEFAULT 'asset_conference' CHECK (section IN ('asset_conference', 'alliance')),
  biography text NOT NULL DEFAULT '',
  photo_url text NOT NULL DEFAULT '',
  profile_url text NOT NULL DEFAULT '',
  source_url text NOT NULL DEFAULT '',
  published boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 100 CHECK (sort_order BETWEEN 1 AND 1000),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.affiliated_members TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.affiliated_members TO authenticated;
GRANT ALL ON public.affiliated_members TO service_role;

ALTER TABLE public.affiliated_members ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read published affiliated members"
ON public.affiliated_members FOR SELECT TO anon
USING (published = true);

CREATE POLICY "Administrators can read all affiliated members"
ON public.affiliated_members FOR SELECT TO authenticated
USING (
  published = true
  OR (select public.has_role((select auth.uid()), 'admin'))
);

CREATE POLICY "Administrators can create affiliated members"
ON public.affiliated_members FOR INSERT TO authenticated
WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));

CREATE POLICY "Administrators can update affiliated members"
ON public.affiliated_members FOR UPDATE TO authenticated
USING ((select public.has_role((select auth.uid()), 'admin')))
WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));

CREATE POLICY "Administrators can delete affiliated members"
ON public.affiliated_members FOR DELETE TO authenticated
USING ((select public.has_role((select auth.uid()), 'admin')));

CREATE INDEX affiliated_members_public_order_idx
ON public.affiliated_members (published, section, sort_order);

INSERT INTO public.affiliated_members
  (full_name, role_title, organisation, country, affiliation, section, source_url, published, sort_order)
VALUES
  ('Sunday Cookey Ekpo', 'General Chair', 'Manchester Metropolitan University', 'UK', 'ASSET International Conference 2026', 'asset_conference', 'https://assetgrp.org/wp-content/uploads/2026/07/AAGTUJ3eFFsq6wu5ii0YKpFfDGZ_2_Technical-Sessions-Programme-Hybrid-ASSET2026_29-31072026_v2_29072026.pdf', true, 1),
  ('Jamal Zaid', 'General Chair', 'Huawei', 'Canada', 'ASSET International Conference 2026', 'asset_conference', 'https://assetgrp.org/wp-content/uploads/2026/07/AAGTUJ3eFFsq6wu5ii0YKpFfDGZ_2_Technical-Sessions-Programme-Hybrid-ASSET2026_29-31072026_v2_29072026.pdf', true, 2),
  ('Prof Peter Aaen', 'Steering Committee member', 'Colorado School of Mines', 'USA', 'ASSET International Conference 2026', 'asset_conference', 'https://assetgrp.org/wp-content/uploads/2026/07/AAGTUJ3eFFsq6wu5ii0YKpFfDGZ_2_Technical-Sessions-Programme-Hybrid-ASSET2026_29-31072026_v2_29072026.pdf', true, 3),
  ('Prof Quan Liu', 'Steering Committee member', 'Wuhan University of Technology', 'China', 'ASSET International Conference 2026', 'asset_conference', 'https://assetgrp.org/wp-content/uploads/2026/07/AAGTUJ3eFFsq6wu5ii0YKpFfDGZ_2_Technical-Sessions-Programme-Hybrid-ASSET2026_29-31072026_v2_29072026.pdf', true, 4),
  ('Prof Zhipeng Wu', 'Steering Committee member', 'The University of Manchester', 'UK', 'ASSET International Conference 2026', 'asset_conference', 'https://assetgrp.org/wp-content/uploads/2026/07/AAGTUJ3eFFsq6wu5ii0YKpFfDGZ_2_Technical-Sessions-Programme-Hybrid-ASSET2026_29-31072026_v2_29072026.pdf', true, 5),
  ('Miracle Agholor', 'Steering Committee member', 'VizionMinds Technology Ltd', 'UK', 'ASSET International Conference 2026', 'asset_conference', 'https://assetgrp.org/wp-content/uploads/2026/07/AAGTUJ3eFFsq6wu5ii0YKpFfDGZ_2_Technical-Sessions-Programme-Hybrid-ASSET2026_29-31072026_v2_29072026.pdf', true, 6),
  ('Sunday Enahoro', 'Steering Committee member', 'SmOp CleanTech', 'UK', 'ASSET International Conference 2026', 'asset_conference', 'https://assetgrp.org/wp-content/uploads/2026/07/AAGTUJ3eFFsq6wu5ii0YKpFfDGZ_2_Technical-Sessions-Programme-Hybrid-ASSET2026_29-31072026_v2_29072026.pdf', true, 7),
  ('Daniel Nwandu', 'Steering Committee member', 'DCLM, Inc.', 'UK', 'ASSET International Conference 2026', 'asset_conference', 'https://assetgrp.org/wp-content/uploads/2026/07/AAGTUJ3eFFsq6wu5ii0YKpFfDGZ_2_Technical-Sessions-Programme-Hybrid-ASSET2026_29-31072026_v2_29072026.pdf', true, 8),
  ('Prof Isaac Oluwatayo', 'Steering Committee member', 'University of Venda', 'South Africa', 'ASSET International Conference 2026', 'asset_conference', 'https://assetgrp.org/wp-content/uploads/2026/07/AAGTUJ3eFFsq6wu5ii0YKpFfDGZ_2_Technical-Sessions-Programme-Hybrid-ASSET2026_29-31072026_v2_29072026.pdf', true, 9),
  ('Joseph Sanusi', 'Steering Committee member', 'Josh Metro Ltd', 'UK', 'ASSET International Conference 2026', 'asset_conference', 'https://assetgrp.org/wp-content/uploads/2026/07/AAGTUJ3eFFsq6wu5ii0YKpFfDGZ_2_Technical-Sessions-Programme-Hybrid-ASSET2026_29-31072026_v2_29072026.pdf', true, 10),
  ('Dr Itoro Esiet Udo', 'Steering Committee member', 'University of Uyo', 'Nigeria', 'ASSET International Conference 2026', 'asset_conference', 'https://assetgrp.org/wp-content/uploads/2026/07/AAGTUJ3eFFsq6wu5ii0YKpFfDGZ_2_Technical-Sessions-Programme-Hybrid-ASSET2026_29-31072026_v2_29072026.pdf', true, 11),
  ('Stanislus Tochukwu Ukwuani', 'Steering Committee member', 'Manchester Metropolitan University', 'UK', 'ASSET International Conference 2026', 'asset_conference', 'https://assetgrp.org/wp-content/uploads/2026/07/AAGTUJ3eFFsq6wu5ii0YKpFfDGZ_2_Technical-Sessions-Programme-Hybrid-ASSET2026_29-31072026_v2_29072026.pdf', true, 12),
  ('Dr Zeyad Elsaraf', 'Steering Committee member', 'Manchester Metropolitan University', 'UK', 'ASSET International Conference 2026', 'asset_conference', 'https://assetgrp.org/wp-content/uploads/2026/07/AAGTUJ3eFFsq6wu5ii0YKpFfDGZ_2_Technical-Sessions-Programme-Hybrid-ASSET2026_29-31072026_v2_29072026.pdf', true, 13),
  ('Dr Mehdi Zeinali', 'Steering Committee member', 'University of Hull', 'UK', 'ASSET International Conference 2026', 'asset_conference', 'https://assetgrp.org/wp-content/uploads/2026/07/AAGTUJ3eFFsq6wu5ii0YKpFfDGZ_2_Technical-Sessions-Programme-Hybrid-ASSET2026_29-31072026_v2_29072026.pdf', true, 14);