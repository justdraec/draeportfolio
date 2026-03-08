

## Plan: Fix Password Reset Flow + Add Link in Admin Dashboard

### Problem
1. The admin dashboard has no "Reset Password" or account settings link
2. The reset email uses `window.location.origin` as redirect, which in the preview resolves to the Lovable preview URL — but the published site is `draeportfolio.lovable.app`. The redirect URL in the reset email must match the published URL for it to work reliably.
3. Previous reset emails may not have been delivered due to default email sender deliverability issues.

### Changes

**1. Add "Reset Password" button to AdminDashboard header**
- Add a `KeyRound` icon button next to the Logout button in the top bar
- Clicking it triggers `supabase.auth.resetPasswordForEmail()` with the logged-in user's email
- Shows a toast confirmation when the email is sent
- Uses the published URL (`https://draeportfolio.lovable.app/reset-password`) as the redirect to ensure the link works correctly

**2. Harden the ResetPassword page**
- The current implementation checks `window.location.hash` for `type=recovery` and listens for `PASSWORD_RECOVERY` event — this is correct
- Add a fallback: also check URL search params (`?type=recovery`) since some auth flows use query params instead of hash
- Add a small loading state while waiting for the auth event to fire, so users don't immediately see "Invalid link"

**3. Email deliverability**
- The reset emails are sent via the default system sender. If emails still aren't arriving (check spam), we can set up a custom email domain afterward. For now, the flow will be functional.

### Files Modified
- `src/pages/AdminDashboard.tsx` — add reset password trigger in header
- `src/pages/ResetPassword.tsx` — improve recovery detection with brief loading delay

