# VIZION Alliance founding-stage website

## Goal
Launch a credible institutional website for VIZION Alliance, coordinated by VizionMinds Ltd, with five research areas, membership applications requiring review, secure enquiries, and private administration. Present a founding-stage network and its ambitions without implying established partnerships or achievements.

## Starting point
The home page currently contains the template placeholder. The routes folder contains the home page and root layout, with no institutional content pages yet. The project uses TanStack Start. Lovable Cloud is available and will be enabled during implementation for persistent submissions, content, and administrator accounts.

## Account decision
Use administrator accounts and a separate access-role table, without extra personal profile records. Applicants do not need accounts. Signing in alone never grants administrative access. The owner must identify the first administrator; grant that access only through an authorised setup action, never by making the first registrant an administrator.

## 1. Design and public pages
Create a distinctive research-institution design: deep navy, restrained orange accents, white and light-grey surfaces, generous whitespace, refined typography, and subtle geometric network imagery. Use research imagery only as illustrative material, never as evidence of alliance facilities or partnerships. Use a typographic VIZION Alliance identity until an approved logo is provided.

Build separate pages with shared navigation and a prominent Join the Alliance invitation:
- Home: supplied headline, mission, five research priorities, collaboration opportunities, and membership invitation.
- About & Governance: identity, mission, vision, values, approach, and coordination by VizionMinds Ltd. Publish leadership details only when supplied and verified; clearly label proposed or vacant roles.
- Research & Innovation: overview and five detailed research pages covering trustworthy AI; 6G and next-generation networks; digital twins and intelligent infrastructure; robotics and autonomous systems; advanced computing and emerging technologies.
- Collaboration: opportunities for academia, industry, research laboratories, and public-sector organisations, with a partnership enquiry form.
- Membership: six proposed categories, indicative benefits, participation expectations, eligibility subject to review, and application process. Do not invent fees or final membership terms.
- Contact: general, membership, research, institutional partnership, and media enquiries.
- Privacy and Terms: drafts covering actual launch functions, clearly requiring owner review and verified organisational details before publication.

Each research page includes an overview, challenges, themes, potential applications, and opportunities to collaborate. Do not fabricate related publications or initiatives.

Do not publish empty Insights, News & Events, or Initiatives pages. Add these later when genuine editorial material is available.

## 2. Membership and enquiries
Create a membership application collecting the fields in the brief: full name, professional email, organisation, role, country, expertise, category, statement of interest, and optional professional profile URL.

Store every accepted submission securely in Lovable Cloud with a pending-review status. Display success only after storage succeeds. Applications never create member accounts or automatically confer membership.

Provide contact and collaboration forms with clear errors, bounded inputs, appropriate consent, and accessible success states. Validate inputs in the page and on the server. Add spam deterrence, including a honeypot and verified anti-bot protection where available, without obstructing legitimate submissions.

The private inbox is the primary delivery destination. Owner email notifications are an additional step only after a recipient and supported sending service are configured and verified. Never claim that an email was sent without delivery confirmation.

## 3. Private administration
Provide administrator sign-in, sign-out, account recovery, and an access-denied state for signed-in users without the required role.

Authorised administrators can:
- Review membership applications and update review status, with internal notes. Approval records a review decision; it does not silently provision a member account.
- Read and manage contact and partnership enquiries.
- Edit the five research pages and publish or unpublish content.
- Manage verified leadership information and configurable public contact details.

Validate content edits and prevent submission data or internal notes from appearing publicly. Public research pages show only published content. Administrator pages must not be indexed.

## 4. Content and factual safeguards
Use the brief's mission, vision, positioning, and research themes as initial editorial material. Describe activities as ambitions or opportunities unless verified as operational. Do not invent membership counts, member locations, endorsements, partnerships, biographies, credentials, events, fees, addresses, or phone numbers.

Missing leadership details and contact details remain unpublished, with clear prompts inside administration for the owner to supply them. The public contact form remains usable without a published telephone number or postal address.

## 5. Launch quality
Add page-specific titles, descriptions, social sharing metadata, sitemap, and robots rules. Include mobile navigation, visible keyboard focus, reduced-motion support, labelled forms, appropriate contrast, and optimised images.

Do not introduce advertising or optional tracking at launch. Add consent controls only if the chosen analytics or other optional services require them. Analytics integration can follow once its purpose and provider are confirmed.

Test desktop and mobile presentation, all navigation, research detail pages, successful and invalid submissions, review behaviour, account recovery, and protection against unauthorised access. Verify stored submissions and published-content visibility using real checks and remove any test submissions created for verification.

## Technical details
- Keep the existing TanStack Start file-based routing and root layout; create a real route for every public page and research detail.
- Use Lovable Cloud for persistent content, applications, enquiries, and accounts. Enable Cloud during implementation, not planning.
- Proposed data model: research content, membership applications, enquiries, verified leadership entries, public contact settings, and user_roles. No profiles table by default.
- Store the membership category on each application; a separate category-management table is unnecessary for launch.
- Use explicit table grants and row-level security. No public reads of application or enquiry data. Permit only narrowly validated public submissions; never accept caller-supplied review status or roles.
- Enforce administrator identity and role checks in every protected server operation, not just page navigation. Keep roles separate from account profile data.
- Read published content through route loaders and shared query definitions. Save through validated server functions; invalidate affected views after edits.
- Use structured fields or safe plain text for editorial content rather than rendering untrusted HTML.
- Add small tests for pending-review defaults, no automatic membership, validation, and access decisions. Exercise administrator access controls and published/unpublished content end to end where authenticated testing is available.

## Inputs needed before publication
The website can be implemented without these, but publication of the affected information waits for the owner:
- The approved logo, or approval to retain the typographic identity.
- The first administrator's account identity and explicit authorisation to grant access.
- Verified leadership information, if leadership profiles are to appear.
- Legal identity, privacy contact, retention period, and reviewed legal wording.
- Confirmed membership eligibility and terms; fees remain absent unless supplied.
- Notification recipient and sending-service configuration, if email alerts are wanted.
- Domain selection and registration are separate; do not buy or configure a domain without approval.

## Deferred scope
Insights and publications, news and events, operational initiatives, researcher directories, member dashboards, collaboration workspaces, international chapters, matching, and event registration are not part of this launch. Prepare the structure for later additions without presenting them as current capabilities.

## Completion criteria
The founding-stage pages are complete and usable on desktop and mobile. Applications and enquiries persist securely. Applications enter review without granting membership. Authorised administrators can review submissions and edit public content; unauthorised callers cannot. No unsupported factual claims are published. Checks pass, and any owner-dependent launch items are clearly identified rather than replaced with invented information.
