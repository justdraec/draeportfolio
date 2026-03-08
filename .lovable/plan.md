

## Plan: Add Secrets and Update Edge Function

### Step 1: Add/Update Secrets
Use the `add_secret` tool to set:
- **`N8N_WEBHOOK_URL`** = `https://justdraec5.app.n8n.cloud/webhook/portfolio-contact` (new)
- **`N8N_WEBHOOK_SECRET`** = `drae-secret-2025` (update existing)

### Step 2: Update Edge Function

**File: `supabase/functions/send-contact-notification/index.ts`** (lines 214-227)

Replace the hardcoded URL with env var and add the secret header:

```typescript
// Forward to n8n webhook (server-side, no CORS issues)
const N8N_WEBHOOK_URL = Deno.env.get("N8N_WEBHOOK_URL");
const N8N_WEBHOOK_SECRET = Deno.env.get("N8N_WEBHOOK_SECRET");
if (N8N_WEBHOOK_URL) {
  try {
    const serviceValue = services && services.length > 0 ? services.join(", ") : (subject || "");
    const n8nRes = await fetch(N8N_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(N8N_WEBHOOK_SECRET ? { "x-n8n-secret": N8N_WEBHOOK_SECRET } : {}),
      },
      body: JSON.stringify({ name, email, phone, message, company: company || "", service: serviceValue }),
    });
    if (!n8nRes.ok) console.error("n8n webhook error:", await n8nRes.text());
    else console.log("n8n webhook sent");
  } catch (e) {
    console.error("n8n webhook failed:", e);
  }
} else {
  console.warn("N8N_WEBHOOK_URL not set, skipping webhook");
}
```

Key changes:
- URL read from `N8N_WEBHOOK_URL` env var instead of hardcoded
- Secret sent via `x-n8n-secret` header for webhook authentication
- Graceful skip if URL not configured

