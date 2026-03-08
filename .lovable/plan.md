

## Plan: Build Admin CMS for Landing Page Content

### Overview
Add a full CMS to the admin dashboard that lets you edit every text/content block on your landing page. Content is stored in the database and fetched by landing page components at runtime, with hardcoded defaults as fallback.

### Database

**New table: `site_content`**
- `id` (uuid, PK)
- `section` (text) — e.g. "hero", "about", "projects", "process", "contact", "footer"
- `key` (text) — e.g. "tagline", "title", "bio"
- `value` (jsonb) — flexible: strings, arrays, objects
- `updated_at` (timestamptz)
- Unique constraint on `(section, key)`
- RLS: public SELECT (site is public), authenticated INSERT/UPDATE/DELETE

### Content Structure (what's editable per section)

| Section | Editable Fields |
|---------|----------------|
| **Hero** | Tagline, title line 1, title line 2, bio paragraph, CTA button labels |
| **Process** | Section heading, subtitle, 3 steps (title + description each), deliverables text |
| **Projects** | 4 projects: title, tag, impact, client, challenge, solution steps, result, tech pills |
| **About** | Short bio, 4 expandable sections (heading + text each), social links (instagram, linkedin, github, upwork) |
| **Contact** | Intro text, location, email, linkedin URL/label |
| **Footer** | Copyright text |

### Frontend Architecture

1. **`useSiteContent` hook** — fetches all rows from `site_content` on mount, provides a `getContent(section, key, defaultValue)` helper. Uses React Query for caching.

2. **Landing page components updated** — each component calls `useSiteContent()` and reads its fields, falling back to current hardcoded values if no DB entry exists. Zero visual change if DB is empty.

3. **Admin Dashboard** — add tab navigation ("Leads" / "Content"). The Content tab has collapsible sections (Hero, Process, Projects, About, Contact, Footer) with inline edit forms. Save button per section upserts to `site_content`.

### Files Changed/Created

- **New migration**: `site_content` table + RLS policies
- **New**: `src/hooks/useSiteContent.ts` — shared data hook
- **New**: `src/components/admin/CMSEditor.tsx` — main CMS UI with section editors
- **Modified**: `src/pages/AdminDashboard.tsx` — add tabs (Leads / Content)
- **Modified**: `src/components/HeroSection.tsx` — read from hook
- **Modified**: `src/components/HowWeWorkSection.tsx` + `ProcessNodesRow.tsx` — read from hook
- **Modified**: `src/components/ProjectsSection.tsx` — read from hook
- **Modified**: `src/components/AboutSection.tsx` — read from hook
- **Modified**: `src/components/ContactSection.tsx` — read from hook
- **Modified**: `src/components/Footer.tsx` — read from hook

### Implementation Order
1. Create DB table + RLS
2. Build `useSiteContent` hook
3. Build CMS editor UI in admin
4. Wire up each landing page component to use the hook

### Notes
- Image/media uploads (project screenshots, about photo) will use current static imports initially. Image management can be added as a follow-up with file storage.
- Projects section is the most complex (4 projects × ~8 fields each) — will use expandable card editors.
- All changes are backward-compatible: if the DB is empty, the site renders exactly as it does now.

