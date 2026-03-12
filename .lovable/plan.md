

## Plan: Revamp Contact Section with Cal.com Booking

### 1. Add Cal.com Embed Script to `index.html`
Insert the Cal.com embed script block inside `<head>` before the closing tag.

### 2. Rewrite `src/components/ContactSection.tsx`

**Left Column** (info + booking):
- Keep heading copy, location, email, LinkedIn from CMS
- Add "What's the purpose of your call?" label (uppercase, gray, small)
- Three purpose pills: "Project Inquiry", "Consultation", "Partnership" — single-select, rectangular/minimal radius, uppercase, tracking-widest. Default: transparent bg + border-border + text-foreground. Selected: bg-[#c6f135] + text-black
- Full-width "Book a Call" button matching SEND button style. If no purpose selected: opacity-60, clicking shows inline red message below. If selected: calls `Cal("modal", { calLink: "drae-cabatit/discovery-call", config: { notes: selectedPurpose } })`
- Helper text: "60-minute call · You pick the time" in muted gray

**Right Column** (form):
- Remove Subject field from state, validation, form markup, and submission body
- Keep all other fields as-is (Name, Email, Phone+country, Company, Services, Message, Send)

### 3. Add Cal type declaration
Add `src/types/cal.d.ts` declaring `window.Cal` for TypeScript.

### Files Changed
- `index.html` — add Cal.com script in head
- `src/components/ContactSection.tsx` — full rewrite of layout
- `src/types/cal.d.ts` — new file for Cal type

