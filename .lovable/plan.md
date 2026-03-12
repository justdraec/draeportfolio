

## Plan: Rewrite Contact Section — Two-Column Layout with Reactive BOOK A CALL

### 1. Add `purpose` column to `contact_messages` table
Run migration: `ALTER TABLE public.contact_messages ADD COLUMN purpose text;`

### 2. Update Edge Function (`supabase/functions/send-contact-notification/index.ts`)
- Accept `purpose` from request body
- Change validation: only `name` and `email` required (remove `message` requirement)
- Include `purpose` in the Supabase insert
- Include `purpose` in n8n webhook payload

### 3. Rewrite `src/components/ContactSection.tsx` — Two-column layout

**Left column** (heading + contact details):
- Section label (unchanged)
- Heading copy from CMS
- Contact details: location (#878787), email (#D4F53C dark / #121212+underline light), LinkedIn (same)
- No stray elements — clean markup with no extra `<p>` or list-style leaks

**Right column** (form + purpose + CTA):
- Form fields: Name, Email, Phone+country, Company, Services, Message — no SEND button
- Light mode inputs: transparent/light bg, 1px solid #121212 border, #121212 text, #878787 placeholder
- Purpose selector: label in #878787 uppercase Inter, three pills with hardcoded dark/light styling
- BOOK A CALL button with **reactive opacity**:
  - Inactive: opacity-40, cursor-not-allowed (when name empty OR email invalid OR no purpose)
  - Active: opacity-100, cursor-pointer, transition-opacity duration-200
  - Computed in real-time via derived `isFormValid` boolean
- Helper text below button

**Submission logic** (unchanged from current):
1. Validate → inline errors if clicking while inactive
2. Submit to edge function with `purpose` field (not `subject`)
3. On success: detect theme via both `classList.contains("dark")` and `getAttribute("data-theme")`, call `Cal("ui")` then `Cal("modal")` with prefilled name/email/notes
4. Reset form

All colors hardcoded — no CSS variable aliases.

### Files Changed
- `supabase/functions/send-contact-notification/index.ts` — accept purpose, relax validation
- `src/components/ContactSection.tsx` — full rewrite to two-column
- Database migration — add `purpose` column

