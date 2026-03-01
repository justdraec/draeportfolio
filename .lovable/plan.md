

# Admin CRM for Portfolio

## Prerequisites

1. **Connect Supabase** — The project has no Supabase integration. We need to enable Lovable Cloud (or connect an external Supabase project) before any database or auth work can happen.

2. **Create admin user manually** — After Supabase is connected, you'll create the admin account in the Supabase Dashboard (Authentication > Users) with `draecabatit@gmail.com`.

---

## Database Setup

### Migration 1: `contact_messages` table

```sql
CREATE TABLE public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text,
  message text NOT NULL,
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'read', 'replied')),
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Public can insert (contact form)
CREATE POLICY "Anyone can insert messages"
  ON public.contact_messages FOR INSERT
  WITH CHECK (true);

-- Only authenticated users can read
CREATE POLICY "Authenticated can read messages"
  ON public.contact_messages FOR SELECT
  TO authenticated USING (true);

-- Only authenticated users can update
CREATE POLICY "Authenticated can update messages"
  ON public.contact_messages FOR UPDATE
  TO authenticated USING (true);

-- Only authenticated users can delete
CREATE POLICY "Authenticated can delete messages"
  ON public.contact_messages FOR DELETE
  TO authenticated USING (true);
```

---

## Edge Function: `send-contact-notification`

An edge function that:
- Receives the contact form data
- Inserts it into `contact_messages`
- Sends an email notification to `draecabatit@gmail.com` using Supabase's built-in SMTP (via the Supabase admin client or Resend)
- Returns success/failure

**Note:** For email delivery, we'll need to decide on an email provider. Supabase doesn't include a general-purpose email sending API — we'd need a service like **Resend** (requires an API key). We can discuss this after the core CRM is built, or use a simpler approach initially (just save to DB, no email notification).

---

## Frontend Changes

### 1. Supabase Client Setup
- Create `src/integrations/supabase/client.ts` (auto-generated when connecting Supabase)

### 2. Update Contact Form (`ContactSection.tsx`)
- Replace the `mailto:` approach with a Supabase insert into `contact_messages`
- Keep the form fields (name, email, message) and styling unchanged
- Show success/error toast notifications
- Add Zod validation for inputs

### 3. New Pages

**`src/pages/AdminLogin.tsx`** — `/admin/login`
- Dark theme (#0a0a0a), centered card
- `iconnbg.png` logo at top
- Email + password inputs styled like the contact form
- Neon green LOGIN button (Bebas Neue font)
- `supabase.auth.signInWithPassword()` on submit
- Redirect to `/admin` on success
- "Invalid credentials. Access denied." error in red on failure
- Auto-redirect to `/admin` if already logged in

**`src/pages/AdminDashboard.tsx`** — `/admin`
- Protected route: redirect to `/admin/login` if not authenticated
- **Top bar:** iconnbg.png logo, "ADMIN CRM" title (neon green), Logout button
- **4 stat cards:** Total Messages, New, Read, Replied (counts from contact_messages)
- **Search bar:** filter by name or email
- **Status dropdown filter:** All / New / Read / Replied
- **Messages table:** Name, Email, Date, Status, Actions — ordered newest first
- **Status badges:** NEW (#d4f53c), READ (grey), REPLIED (mint green)
- **Actions per row:**
  - View → opens modal with full details, auto-marks as read
  - Reply → `mailto:` link to the sender's email
  - Mark as Replied → updates status in DB
  - Delete → confirmation dialog, then deletes row
- **View modal:** full message details + "Reply via Email" button

### 4. Auth Context
- Create `src/contexts/AuthContext.tsx` or use a simple hook to track Supabase auth state
- Wrap admin routes with auth guard

### 5. Routing (`App.tsx`)
- Add routes: `/admin/login` and `/admin`
- No links to `/admin` from the public site

---

## Files to Create/Modify

| File | Action |
|------|--------|
| `src/integrations/supabase/client.ts` | Auto-created by Supabase connection |
| `src/pages/AdminLogin.tsx` | Create |
| `src/pages/AdminDashboard.tsx` | Create |
| `src/hooks/useAuth.ts` | Create (auth state hook) |
| `src/components/ContactSection.tsx` | Modify (insert to DB + invoke edge function) |
| `src/App.tsx` | Add admin routes |
| Supabase migration | Create `contact_messages` table + RLS |
| `supabase/functions/send-contact-notification/index.ts` | Create edge function for email |

---

## Next Step

Before implementing, I need to **connect Supabase** to this project. Shall I proceed with Lovable Cloud (recommended, no external account needed) or do you have an existing Supabase project to connect?

