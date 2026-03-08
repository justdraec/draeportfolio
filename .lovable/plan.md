

## Auto-Reply Email to Clients

Currently, the `send-contact-notification` edge function sends an email to **you** when someone submits the contact form. The user wants to also send a confirmation email to the **client** who submitted the message, so they know their inquiry was received.

### Implementation

**File:** `supabase/functions/send-contact-notification/index.ts`

Add a second email send (after the existing one) that goes to the client's email address:

1. After successfully sending the notification to you, send a confirmation email to the client using their submitted `email`
2. Use a professional, friendly confirmation message thanking them for reaching out
3. Include their name in the greeting for personalization
4. Keep the same Resend API integration already in place

### Email Content Structure
- **To:** Client's submitted email
- **Subject:** "Thanks for reaching out!"
- **Body:** Friendly acknowledgment that their message was received, you'll get back to them soon

### Technical Details
- Both emails use the same `RESEND_API_KEY` (already configured)
- The confirmation email is sent independently, so if it fails, it won't affect the main notification flow
- Error handling logs any issues without breaking the response

