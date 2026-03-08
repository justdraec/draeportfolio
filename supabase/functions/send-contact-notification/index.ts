import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { name, email, phone, subject, message } = await req.json();

    if (!name || !email || !message) {
      return new Response(JSON.stringify({ error: "Missing required fields" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, serviceRoleKey);

    // Insert into contact_messages
    const { error: insertError } = await supabase
      .from("contact_messages")
      .insert({ name, email, phone: phone || null, subject: subject || null, message });

    if (insertError) {
      console.error("Insert error:", insertError);
      return new Response(JSON.stringify({ error: "Failed to save message" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Send email notification via Resend
    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
    if (RESEND_API_KEY) {
      try {
        const emailRes = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${RESEND_API_KEY}`,
          },
          body: JSON.stringify({
            from: "Contact Form <onboarding@resend.dev>",
            to: ["draecabatit@gmail.com"],
            subject: `New Contact: ${subject || "No subject"} — from ${name}`,
            html: `
              <h2>New Contact Form Submission</h2>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Phone:</strong> ${phone || "N/A"}</p>
              <p><strong>Subject:</strong> ${subject || "N/A"}</p>
              <p><strong>Message:</strong></p>
              <p>${message}</p>
            `,
          }),
        });
        if (!emailRes.ok) {
          const errBody = await emailRes.text();
          console.error("Resend error:", errBody);
        } else {
          console.log("Email notification sent successfully");
        }

        // Send auto-reply confirmation to the client
        try {
          const autoReplyRes = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${RESEND_API_KEY}`,
            },
            body: JSON.stringify({
              from: "Drae <onboarding@resend.dev>",
              to: [email],
              subject: "Thanks for reaching out!",
              html: `
                <h2>Hey ${name}!</h2>
                <p>Thanks for getting in touch. I've received your message and will get back to you as soon as I can, usually within 24-48 hours.</p>
                <p>In the meantime, feel free to check out my work at <a href="https://drae.pro">drae.pro</a>.</p>
                <p>Talk soon,<br/>Drae</p>
              `,
            }),
          });
          if (!autoReplyRes.ok) {
            const errBody = await autoReplyRes.text();
            console.error("Auto-reply error:", errBody);
          } else {
            console.log("Auto-reply sent successfully to:", email);
          }
        } catch (autoReplyErr) {
          console.error("Failed to send auto-reply:", autoReplyErr);
        }
      } catch (emailErr) {
        console.error("Failed to send email:", emailErr);
      }
    } else {
      console.warn("RESEND_API_KEY not set, skipping email notification");
    }

    return new Response(
      JSON.stringify({ success: true, message: "Message sent successfully" }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (err) {
    console.error("Edge function error:", err);
    return new Response(JSON.stringify({ error: "Internal server error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
