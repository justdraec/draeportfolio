

## Plan: Create Admin Account for draecabatit@gmail.com

### Approach
Same method used previously — deploy a temporary edge function using the `service_role` key to create the user (since public signups are disabled), then delete it after.

### Steps

1. **Deploy temporary edge function** (`create-admin-user`) that uses `SUPABASE_SERVICE_ROLE_KEY` to call `supabase.auth.admin.createUser()` with:
   - Email: `draecabatit@gmail.com`
   - Password: `DraeTmp2025!`
   - `email_confirm: true` (skip verification)

2. **Invoke the function** to create the account

3. **Delete the edge function** immediately after — it's single-use

4. **Result**: You log in at `/admin/login` with `draecabatit@gmail.com` / `DraeTmp2025!`, then use "Forgot password?" to reset to your real password. No signup page needed.

