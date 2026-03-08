

## Plan: On-Brand Resend Email Templates

### Brand Colors (from site CSS)
- **Electric Lime (primary accent):** `#D4F53C` (hsl 72 89% 60%)
- **Deep Onyx (dark text):** `#121212`
- **Bone White (light bg):** `#F9F6EE` / `#FBFBF9`
- **Muted text:** `#878787`
- **Font stack:** Space Grotesk (body), Inter (labels/UI)

### Emails to Redesign
Two emails in `supabase/functions/send-contact-notification/index.ts`:

**1. Owner notification** (to draecabatit@gmail.com) — "New lead from [name]"
**2. Auto-reply** (to the client) — "Thanks for reaching out!"

### Design Approach
Both emails will use inline-styled HTML (email-safe) with:
- **White `#ffffff` body background** (email client compatibility)
- **Inner card** with `#FBFBF9` (Bone White) background and subtle border
- **Electric Lime `#D4F53C` accent** for header bar/stripe and CTA button
- **Deep Onyx `#121212`** for headings and body text
- **`#878787`** for secondary/muted text
- **Google Fonts link** for Space Grotesk (with fallback to system sans-serif)
- Clean, minimal layout matching the site's modern aesthetic
- Footer with "drae.pro" branding

### File Changed
`supabase/functions/send-contact-notification/index.ts` — replace the two raw HTML strings with styled, branded email templates.

### Template Structure (both emails)
```text
┌─────────────────────────────────┐  ← #ffffff body
│  ┌───────────────────────────┐  │
│  │  ████ Electric Lime bar █ │  │  ← 4px accent stripe
│  │                           │  │
│  │  Logo / "Drae"            │  │  ← #121212, Space Grotesk bold
│  │                           │  │
│  │  Heading                  │  │
│  │  Body text / lead fields  │  │  ← #121212 text on #FBFBF9 card
│  │                           │  │
│  │  [ CTA Button ]           │  │  ← #D4F53C bg, #121212 text
│  │                           │  │
│  │  Footer: drae.pro         │  │  ← #878787 muted
│  └───────────────────────────┘  │
└─────────────────────────────────┘
```

### Owner Notification Specifics
- Subject: `New Lead: {subject} — from {name}`
- Shows all submitted fields in a clean table-like layout
- "Reply" CTA button linking to `mailto:{client_email}`

### Auto-Reply Specifics
- Subject: `Thanks for reaching out!`
- Warm, conversational tone (matching site copy style)
- "Visit my site" CTA button linking to `https://drae.pro`
- Signature: "Drae"

