

## Plan: Replace Contact Form with Simple Contact Info

### What Changes

Three files need to be updated:

**1. `src/components/ContactSection.tsx`** — Complete rewrite
- Remove the entire contact form (name, email, company, message fields), the submit button, and the "Automation Hook" card
- Replace with a simple, centered section showing:
  - Heading: "Get in Touch"
  - Your name: **Drae Cabatit**
  - Phone: **+639455142681** (clickable `tel:` link)
  - Email: **draecabatit@gmail.com** (clickable `mailto:` link)
- Use `Phone` and `Mail` icons from lucide-react for visual clarity
- Remove all form-related imports (useState, Input, Textarea, Label, useToast, Send, Zap)

**2. `src/components/Navigation.tsx`** — Remove "Book a Call" button
- Remove the `<Button>` CTA from desktop nav (lines 63-68)
- Remove the `<Button>` CTA from mobile menu (lines 98-103)
- Remove the `Button` import since it's no longer used
- Add a "Contact" nav link to `navLinks` array pointing to `#contact`

**3. `src/components/Footer.tsx`** — Add contact details
- Add your email and phone number alongside the copyright line for easy access at the bottom of the page

### Technical Details
- No new dependencies needed
- All existing smooth-scroll behavior to `#contact` will continue working via the new "Contact" nav link

