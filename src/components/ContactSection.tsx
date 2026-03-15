import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import SectionLabel from "./SectionLabel";
import { useSiteContent } from "@/hooks/useSiteContent";

const spring = { type: "spring" as const, stiffness: 70, damping: 20 };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };
const fadeUp = {
  hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { ...spring } },
};

const purposeOptions = ["Project Inquiry", "Consultation", "Partnership"];

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [selectedPurpose, setSelectedPurpose] = useState<string | null>(null);
  const [bookingError, setBookingError] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [timeSelected, setTimeSelected] = useState(false);
  const calInitialized = useRef(false);
  const { toast } = useToast();
  const { getContent } = useSiteContent();

  const intro = getContent("contact", "intro", "Looking to start a project or you need consultation? Feel free to contact me.");
  const location = getContent("contact", "location", "Cagayan de Oro, Philippines");
  const email = getContent("contact", "email", "draecabatit@gmail.com");
  const linkedinUrl = getContent("contact", "linkedin_url", "https://www.linkedin.com/in/audrey-james-cabatit-252453240/");
  const linkedinLabel = getContent("contact", "linkedin_label", "linkedin.com/in/drae");

  const allFieldsFilled = !!(
    formData.name.trim() &&
    formData.email.trim() &&
    selectedPurpose &&
    formData.message.trim()
  );

  useEffect(() => {
    if (allFieldsFilled && !showCalendar) {
      setShowCalendar(true);
    }
  }, [allFieldsFilled, showCalendar]);

  useEffect(() => {
    if (!showCalendar || calInitialized.current) return;
    calInitialized.current = true;

    const isDark =
      document.documentElement.classList.contains("dark") ||
      document.documentElement.getAttribute("data-theme") === "dark";

    window.Cal("ui", {
      theme: isDark ? "dark" : "light",
      styles: { branding: { brandColor: "#D4F53C" } },
      hideEventTypeDetails: false,
      layout: "month_view",
    });

    requestAnimationFrame(() => {
      window.Cal("inline", {
        elementOrSelector: "#cal-inline-embed",
        calLink: "drae-cabatit/discovery-call",
        config: {
          name: formData.name.trim(),
          email: formData.email.trim(),
          notes: selectedPurpose || "",
          layout: "month_view",
        },
      });
    });

    window.Cal("on", {
      action: "__routeChanged",
      callback: () => setTimeSelected(true),
    });

    window.Cal("on", {
      action: "bookingSuccessful",
      callback: () => {
        toast({ title: "Booked!", description: "Your discovery call has been scheduled successfully." });
      },
    });
  }, [showCalendar]);

  const handleBookCall = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !selectedPurpose) {
      if (!selectedPurpose) setBookingError(true);
      if (!formData.name.trim() || !formData.email.trim()) {
        toast({ title: "Error", description: "Please fill in Name and Email.", variant: "destructive" });
      }
      return;
    }

    setBookingError(false);
    setSubmitting(true);

    try {
      const { error } = await supabase.functions.invoke("send-contact-notification", {
        body: {
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim() || null,
          purpose: selectedPurpose,
        },
      });

      if (error) throw error;

      toast({ title: "Sent!", description: "Your contact information has been submitted." });

      setFormData({ name: "", email: "", message: "" });
      setSelectedPurpose(null);
    } catch {
      toast({ title: "Error", description: "Failed to send message. Please try again.", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  const buttonReady = allFieldsFilled && timeSelected;

  return (
    <section id="contact" className="contact-section py-24 relative overflow-hidden">
      <div
        className="mx-auto px-6 relative z-10 contact-container"
        style={{ maxWidth: showCalendar ? 1800 : 1400 }}
      >
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={stagger} className="mb-12">
          <motion.div variants={fadeUp}>
            <SectionLabel label="Contact" />
          </motion.div>
        </motion.div>

        <div className={`grid grid-cols-1 gap-8 lg:gap-12 ${showCalendar ? "contact-grid-expanded" : "contact-grid-default"}`}>
          {/* Left Column — Info */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={stagger} className="flex flex-col">
            <motion.p variants={fadeUp} className="text-[17px] text-foreground leading-relaxed max-w-md mb-8">
              {intro}
            </motion.p>
            <motion.div variants={fadeUp} className="space-y-3 mb-10">
              <p className="text-muted-foreground text-sm">{location}</p>
              <a href={`mailto:${email}`} className="contact-email-link block text-primary text-sm font-medium hover:underline">
                {email}
              </a>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-linkedin-link block text-primary text-sm font-medium hover:underline"
              >
                {linkedinLabel}
              </a>
            </motion.div>
          </motion.div>

          {/* Middle Column — Form */}
          <motion.form
            onSubmit={handleBookCall}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="space-y-4"
          >
            {/* Name + Email row */}
            <motion.div variants={fadeUp} className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="Your Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full bg-background border border-border rounded-lg px-5 py-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors duration-300" required />
              <input type="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full bg-background border border-border rounded-lg px-5 py-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors duration-300" required />
            </motion.div>

            {/* Purpose of Call */}
            <motion.div variants={fadeUp} className="mb-2">
              <span className="text-xs uppercase tracking-[3px] text-muted-foreground font-medium block mb-4">
                What's the purpose of your call?
              </span>
              <div className="flex flex-wrap gap-3">
                {purposeOptions.map((purpose) => (
                  <button
                    key={purpose}
                    type="button"
                    onClick={() => {
                      setSelectedPurpose(purpose);
                      setBookingError(false);
                    }}
                    className={`px-5 py-3 text-xs uppercase tracking-[2px] font-semibold transition-all duration-300 rounded-sm ${
                      selectedPurpose === purpose
                        ? "bg-primary text-primary-foreground border border-primary"
                        : "bg-transparent border border-border text-foreground hover:border-primary/50"
                    }`}
                  >
                    {purpose}
                  </button>
                ))}
              </div>
              {bookingError && (
                <p className="text-destructive text-xs mt-2">Please select a purpose before booking.</p>
              )}
            </motion.div>

            {/* Message */}
            <motion.div variants={fadeUp}>
              <textarea placeholder="Message..." value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="w-full min-h-[140px] bg-background border border-border rounded-lg px-5 py-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors duration-300 resize-y" />
            </motion.div>

            {/* Book a Call button */}
            <motion.div variants={fadeUp}>
              <motion.button
                type="submit"
                disabled={submitting}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className={`contact-send-button w-full py-4 rounded-lg text-sm font-semibold uppercase tracking-[2px] transition-all duration-500 disabled:opacity-50 ${
                  buttonReady
                    ? "btn-glow"
                    : `bg-primary text-primary-foreground hover:bg-[hsl(var(--neon-hover))] hover:shadow-[0_12px_32px_hsl(var(--primary)/0.35)] ${!selectedPurpose ? "opacity-60" : ""}`
                }`}
              >
                {submitting ? "Sending..." : "Book a Call"}
              </motion.button>
            </motion.div>
          </motion.form>

          {/* Right Column — Cal.com Inline Calendar */}
          <div
            className={`overflow-hidden cal-column ${
              showCalendar
                ? "opacity-100"
                : "opacity-0 pointer-events-none max-h-0 lg:max-h-none"
            }`}
          >
            <div
              id="cal-inline-embed"
              className="cal-embed-container"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
