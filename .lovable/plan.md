

## Plan: Fix n8n Webhook Not Receiving Data

### Problem

The contact form sends data to n8n via a **direct browser-side `fetch()`** call to `https://justdraec5.app.n8n.cloud/webhook/portfolio-contact`. This is likely failing silently due to **CORS restrictions** — the n8n cloud webhook doesn't return the right CORS headers for browser requests, so the fetch is blocked. The error is caught and only logged as a `console.warn`, making it invisible.

### Solution

Move the n8n webhook call **server-side** into the `send-contact-notification` edge function, where CORS is not an issue. This is more reliable and keeps the n8n URL out of client-side code.

### Changes

| File | Action |
|------|--------|
| `supabase/functions/send-contact-notification/index.ts` | Add n8n webhook POST call after emails are sent (server-side, no CORS issues) |
| `src/components/ContactSection.tsx` | Remove the client-side n8n fetch block (lines 69-84) |

### Detail

In the edge function, after the email notifications, add:

```typescript
// Forward to n8n webhook (non-blocking)
const N8N_WEBHOOK_URL = "https://justdraec5.app.n8n.cloud/webhook/portfolio-contact";
try {
  const n8nRes = await fetch(N8N_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, phone, message, company, service: subject }),
  });
  if (!n8nRes.ok) console.error("n8n webhook error:", await n8nRes.text());
  else console.log("n8n webhook sent");
} catch (e) {
  console.error("n8n webhook failed:", e);
}
```

The `company` and `services` fields also need to be passed through from the client to the edge function (they're already being sent but not destructured).

