

## Plan: Rewrite Contact Section — Single Column with Unified Booking CTA

### 1. Update `index.html` — Remove Cal("ui") from head
Remove the `Cal("ui", {...})` block (lines 25-30), keeping only the Cal.com loader and `Cal("init")`.

### 2. Rewrite `src/components/ContactSection.tsx` — Full replacement

Single centered column layout (max-w-[640px] mx-auto), with elements in order:
1. Section label (unchanged)
2. Heading copy from CMS
3. Contact details (location in #878787, email/LinkedIn in #D4F53C dark / #121212+underline light)
4. Form fields: Name, Email, Phone (optional), Company (optional), Services (optional), Message (optional) — no SEND button
5. Purpose selector: label in #878787 uppercase Inter, three pills with hardcoded colors
6. BOOK A CALL button — #D4F53C bg, #121212 text, hardcoded (no CSS variables)
7. Helper text

**Validation logic**: Name, Email, and Purpose are required. Inline error messages below each field/section. No toasts.

**On valid submit**:
1. Insert to `contact_messages` table via edge function (`send-contact-notification`) with purpose added
2. On success, dynamically call `Cal("ui", {...})` with theme detection using `document.documentElement.getAttribute("data-theme")` (not `classList.contains("dark")` since this project uses `data-theme` attribute)
3. Then call `Cal("modal", {...})` with prefilled name, email, notes
4. Reset form and deselect purpose

**All colors hardcoded** — no `text-primary`, `bg-primary`, etc. in this section.

### 3. Update `src/index.css` — Replace contact overrides
Remove old contact light-mode overrides (lines 427-448). The new component uses hardcoded colors with conditional classes based on `data-theme`, so CSS overrides won't be needed. If any light-mode edge cases remain, add minimal targeted rules.

### Files Changed
- `index.html` — remove Cal("ui") call
- `src/components/ContactSection.tsx` — full rewrite
- `src/index.css` — remove old contact overrides

