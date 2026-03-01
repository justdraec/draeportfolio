

## Email Notifications via Resend

### Step 1: Store Resend API Key
Use the secrets tool to securely store `RESEND_API_KEY` in the project.

### Step 2: Update Edge Function (`supabase/functions/send-contact-notification/index.ts`)
- After inserting the message into `contact_messages`, call the Resend API to send an email to `draecabatit@gmail.com`
- Email contains the sender's name, email, and message
- Use Resend's REST API (`https://api.resend.com/emails`)
- Send from `onboarding@resend.dev` (Resend's default sandbox sender) unless a custom domain is configured

### Step 3: No frontend changes needed
The contact form already invokes this edge function — it will automatically start sending email notifications once the function is updated and deployed.

### Files to modify
| File | Change |
|------|--------|
| `supabase/functions/send-contact-notification/index.ts` | Add Resend email sending after DB insert |

