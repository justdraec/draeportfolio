import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const fontStack = `'Space Grotesk', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`;

function ownerNotificationHTML(name: string, email: string, phone: string | null, subject: string | null, message: string) {
  const row = (label: string, value: string) => `
    <tr>
      <td style="padding:10px 12px;font-family:${fontStack};font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:#878787;vertical-align:top;width:100px;">${label}</td>
      <td style="padding:10px 12px;font-family:${fontStack};font-size:14px;color:#121212;">${value}</td>
    </tr>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1"/>
  <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700&display=swap" rel="stylesheet"/>
</head>
<body style="margin:0;padding:0;background-color:#ffffff;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#ffffff;">
    <tr><td align="center" style="padding:40px 16px;">
      <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;">
        <!-- Accent bar -->
        <tr><td style="height:4px;background-color:#D4F53C;border-radius:4px 4px 0 0;"></td></tr>
        <!-- Card -->
        <tr><td style="background-color:#FBFBF9;border:1px solid #e8e8e4;border-top:none;border-radius:0 0 8px 8px;padding:36px 32px 28px;">
          <!-- Header -->
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
            <tr>
              <td style="font-family:${fontStack};font-size:22px;font-weight:700;color:#121212;letter-spacing:-0.02em;">drae</td>
              <td align="right" style="font-family:${fontStack};font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.1em;color:#878787;">New Lead</td>
            </tr>
          </table>
          <!-- Divider -->
          <div style="height:1px;background:#e8e8e4;margin:20px 0;"></div>
          <!-- Lead details -->
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e8e8e4;border-radius:6px;overflow:hidden;">
            ${row("Name", name)}
            <tr><td colspan="2" style="height:1px;background:#f0f0ec;"></td></tr>
            ${row("Email", `<a href="mailto:${email}" style="color:#121212;text-decoration:underline;">${email}</a>`)}
            <tr><td colspan="2" style="height:1px;background:#f0f0ec;"></td></tr>
            ${row("Phone", phone || "—")}
            <tr><td colspan="2" style="height:1px;background:#f0f0ec;"></td></tr>
            ${row("Subject", subject || "—")}
            <tr><td colspan="2" style="height:1px;background:#f0f0ec;"></td></tr>
            ${row("Message", message)}
          </table>
          <!-- CTA -->
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:28px;">
            <tr><td align="center">
              <a href="mailto:${email}" style="display:inline-block;background-color:#D4F53C;color:#121212;font-family:${fontStack};font-size:14px;font-weight:700;text-decoration:none;padding:14px 32px;border-radius:6px;letter-spacing:0.02em;">Reply to ${name.split(" ")[0]}</a>
            </td></tr>
          </table>
        </td></tr>
        <!-- Footer -->
        <tr><td align="center" style="padding:24px 0 0;">
          <span style="font-family:${fontStack};font-size:12px;color:#878787;">
            <a href="https://drae.pro" style="color:#878787;text-decoration:none;font-weight:600;">drae.pro</a> &nbsp;·&nbsp; AI & Automation
          </span>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

function autoReplyHTML(name: string) {
  const firstName = name.split(" ")[0];
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1"/>
  <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700&display=swap" rel="stylesheet"/>
</head>
<body style="margin:0;padding:0;background-color:#ffffff;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#ffffff;">
    <tr><td align="center" style="padding:40px 16px;">
      <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;">
        <!-- Accent bar -->
        <tr><td style="height:4px;background-color:#D4F53C;border-radius:4px 4px 0 0;"></td></tr>
        <!-- Card -->
        <tr><td style="background-color:#FBFBF9;border:1px solid #e8e8e4;border-top:none;border-radius:0 0 8px 8px;padding:36px 32px 28px;">
          <!-- Header -->
          <div style="font-family:${fontStack};font-size:22px;font-weight:700;color:#121212;letter-spacing:-0.02em;">drae</div>
          <!-- Divider -->
          <div style="height:1px;background:#e8e8e4;margin:20px 0;"></div>
          <!-- Body -->
          <p style="font-family:${fontStack};font-size:16px;color:#121212;line-height:1.7;margin:0 0 16px;">
            Hey ${firstName}! 👋
          </p>
          <p style="font-family:${fontStack};font-size:15px;color:#121212;line-height:1.7;margin:0 0 16px;">
            Thanks for reaching out — I've received your message and I'm excited to look into it. I'll get back to you within <strong>24–48 hours</strong>.
          </p>
          <p style="font-family:${fontStack};font-size:15px;color:#121212;line-height:1.7;margin:0 0 24px;">
            In the meantime, feel free to explore some of my recent work and see how I help businesses automate and scale with AI.
          </p>
          <!-- CTA -->
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
            <tr><td align="center">
              <a href="https://drae.pro" style="display:inline-block;background-color:#D4F53C;color:#121212;font-family:${fontStack};font-size:14px;font-weight:700;text-decoration:none;padding:14px 32px;border-radius:6px;letter-spacing:0.02em;">Visit drae.pro</a>
            </td></tr>
          </table>
          <!-- Sign-off -->
          <p style="font-family:${fontStack};font-size:15px;color:#121212;line-height:1.7;margin:28px 0 0;">
            Talk soon,<br/>
            <strong>Drae</strong>
          </p>
        </td></tr>
        <!-- Footer -->
        <tr><td align="center" style="padding:24px 0 0;">
          <span style="font-family:${fontStack};font-size:12px;color:#878787;">
            <a href="https://drae.pro" style="color:#878787;text-decoration:none;font-weight:600;">drae.pro</a> &nbsp;·&nbsp; AI & Automation
          </span>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { name, email, phone, subject, message, company, services, purpose } = await req.json();

    if (!name || !email) {
      return new Response(JSON.stringify({ error: "Missing required fields" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, serviceRoleKey);

    const { error: insertError } = await supabase
      .from("contact_messages")
      .insert({ name, email, phone: phone || null, subject: subject || null, message: message || "", purpose: purpose || null });

    if (insertError) {
      console.error("Insert error:", insertError);
      return new Response(JSON.stringify({ error: "Failed to save message" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
    if (RESEND_API_KEY) {
      // Owner notification
      try {
        const emailRes = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${RESEND_API_KEY}`,
          },
          body: JSON.stringify({
            from: "Drae <hello@drae.pro>",
            to: ["draecabatit@gmail.com"],
            subject: `New Lead: ${subject || "No subject"} — from ${name}`,
            html: ownerNotificationHTML(name, email, phone, subject, message),
          }),
        });
        if (!emailRes.ok) {
          console.error("Resend error:", await emailRes.text());
        } else {
          console.log("Owner notification sent");
        }
      } catch (e) {
        console.error("Failed to send owner notification:", e);
      }

      // Auto-reply to client
      try {
        const autoReplyRes = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${RESEND_API_KEY}`,
          },
          body: JSON.stringify({
            from: "Drae <hello@drae.pro>",
            to: [email],
            subject: "Thanks for reaching out!",
            html: autoReplyHTML(name),
          }),
        });
        if (!autoReplyRes.ok) {
          console.error("Auto-reply error:", await autoReplyRes.text());
        } else {
          console.log("Auto-reply sent to:", email);
        }
      } catch (e) {
        console.error("Failed to send auto-reply:", e);
      }
    } else {
      console.warn("RESEND_API_KEY not set, skipping email notification");
    }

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
          body: JSON.stringify({ name, email, phone, message, company: company || "", service: serviceValue, purpose: purpose || "" }),
        });
        if (!n8nRes.ok) console.error("n8n webhook error:", await n8nRes.text());
        else console.log("n8n webhook sent");
      } catch (e) {
        console.error("n8n webhook failed:", e);
      }
    } else {
      console.warn("N8N_WEBHOOK_URL not set, skipping webhook");
    }

    return new Response(
      JSON.stringify({ success: true, message: "Message sent successfully" }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    console.error("Edge function error:", err);
    return new Response(JSON.stringify({ error: "Internal server error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
