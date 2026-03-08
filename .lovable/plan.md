

## Plan: Bidirectional n8n Webhook Integration

### Current State
- **Outbound** (site → n8n) already works: the contact form POSTs to `https://justdraec5.app.n8n.cloud/webhook/portfolio-contact` after each submission.
- **Inbound** (n8n → site) does not exist yet.

### What We'll Build

A new backend function called `n8n-webhook` that n8n can call to push leads into your `contact_messages` table. You'll plug its URL into your n8n Webhook node.

**Endpoint URL** (what you paste into n8n):
```
https://bnrloedlcdqwygxkdcxs.supabase.co/functions/v1/n8n-webhook
```

### How It Works

1. **n8n sends a POST** with a JSON body containing lead fields (`name`, `email`, `phone`, `subject`, `message`, etc.)
2. The function validates required fields, inserts into `contact_messages`, and returns success/error
3. Secured with a shared secret header (`x-n8n-secret`) so only your n8n instance can call it — you'll set this secret in your n8n HTTP node headers

### Security
- We'll use an `N8N_WEBHOOK_SECRET` stored as a backend secret
- The function checks for `x-n8n-secret` header matching the secret; rejects if missing/wrong
- JWT verification disabled (external webhook, not a browser call)

### Implementation

| Action | File |
|--------|------|
| New | `supabase/functions/n8n-webhook/index.ts` — receives leads from n8n, validates, inserts to DB |
| Edit | `supabase/config.toml` — add `[functions.n8n-webhook]` with `verify_jwt = false` |
| Secret | `N8N_WEBHOOK_SECRET` — shared secret you set in both Lovable and your n8n Webhook node |

### Edge Function Logic
- Accept POST with JSON: `{ name, email, phone?, subject?, message, company?, services? }`
- Validate `name`, `email`, `message` are present
- Check `x-n8n-secret` header matches `N8N_WEBHOOK_SECRET`
- Insert into `contact_messages`
- Return `{ success: true, id }` or error

### n8n Setup (your side)
1. In your n8n Webhook Response node or HTTP Request node, set the URL to the function URL above
2. Add header `x-n8n-secret` with the secret value you choose
3. Send JSON body with the lead fields

