import { useState, type FormEvent } from "react";
import { Check, Copy } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

/**
 * Set siteConfig.contactFormEndpoint (a Formspree form URL) and the form sends
 * for real. Without it, the button honestly says it opens an email draft.
 */
const FORM_ENDPOINT = (
  (import.meta.env.VITE_CONTACT_FORM_ENDPOINT as string | undefined) || siteConfig.contactFormEndpoint || ""
).trim();

type SendStatus = "idle" | "sending" | "sent" | "error" | "drafted";

const ContactSection = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<SendStatus>("idle");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  const openEmailDraft = () => {
    const subject = encodeURIComponent(
      `Project Inquiry from ${name.trim() || "Portfolio Visitor"} — drae.pro`
    );
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    setStatus("drafted");
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!FORM_ENDPOINT) {
      openEmailDraft();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, message, _subject: `Project inquiry from ${name} — drae.pro` }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  };

  const buttonLabel = FORM_ENDPOINT
    ? status === "sending"
      ? "SENDING…"
      : "SEND MESSAGE"
    : "OPEN EMAIL DRAFT";

  return (
    <section
      id="contact"
      className="relative bg-black text-white rounded-t-[28px] md:rounded-t-[38px] py-24 md:py-32 px-6 sm:px-10 md:px-14 overflow-clip"
    >

      <div className="relative z-10 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-14 items-start">
        {/* Left: Stacked Display Heading + Underlined Email */}
        <div className="md:col-span-5">
          <h2
            className="reveal-heading origin-left font-display uppercase text-white leading-[0.94] tracking-[-0.03em]"
            style={{ fontSize: "clamp(40px, 5.4vw, 66px)" }}
          >
            LET&apos;S
            <br />
            GET IN
            <br />
            TOUCH
          </h2>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-lg sm:text-xl font-normal text-white underline underline-offset-4 decoration-1 hover:text-[#7eedc8] transition-colors"
            >
              {siteConfig.email}
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex items-center gap-1 rounded-full border border-[#00c5ad]/60 px-3 py-1 text-xs font-semibold text-[#7eedc8] hover:bg-[#00c5ad] hover:text-[#062b55] transition-colors"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          <p className="mt-3 text-xs font-medium text-zinc-400">{siteConfig.location}</p>
        </div>

        {/* Right: underline-only form; sends for real when VITE_CONTACT_FORM_ENDPOINT is set */}
        <form onSubmit={handleSubmit} className="reveal-row md:col-span-7 space-y-7 pt-1">
          <div>
            <label htmlFor="contact-name" className="sr-only">
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              required
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-transparent border-0 border-b border-white/30 py-3 text-sm sm:text-base text-white placeholder:text-zinc-500 focus:border-white focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label htmlFor="contact-email" className="sr-only">
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              required
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent border-0 border-b border-white/30 py-3 text-sm sm:text-base text-white placeholder:text-zinc-500 focus:border-white focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="sr-only">
              Message
            </label>
            <textarea
              id="contact-message"
              required
              rows={3}
              placeholder="Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full bg-transparent border-0 border-b border-white/30 py-3 text-sm sm:text-base text-white placeholder:text-zinc-500 focus:border-white focus:outline-none transition-colors resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full rounded-full border border-[#00c5ad] bg-transparent py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#7eedc8] hover:bg-[#00c5ad] hover:text-[#062b55] hover:border-[#00c5ad] active:scale-[0.99] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00c5ad]"
          >
            {buttonLabel}
          </button>

          <p role="status" aria-live="polite" className="min-h-[1.25rem] text-xs text-zinc-400">
            {status === "sent" && (
              <span className="text-[#7eedc8]">Thanks — your message is in my inbox. I&apos;ll get back to you soon.</span>
            )}
            {status === "error" && (
              <span className="text-[#ff8a7a]">
                That didn&apos;t go through. Email me directly at {siteConfig.email} — the Copy button is on the left.
              </span>
            )}
            {status === "drafted" && (
              <span>Your email app should open with the message ready. Nothing happened? Copy my address on the left instead.</span>
            )}
            {status === "idle" && !FORM_ENDPOINT && (
              <span>Opens your email app with this message filled in.</span>
            )}
          </p>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
