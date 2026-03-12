import { useState } from "react";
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

const isValidPhone = (phone: string): boolean => {
  if (!phone.trim()) return false;
  const digitsOnly = phone.replace(/\D/g, "");
  if (digitsOnly.length < 7 || digitsOnly.length > 15) return false;
  return /^[+\d\s\-()]+$/.test(phone);
};

const serviceOptions = ["AI Automation", "Lead Automation", "Email Automation"];
const purposeOptions = ["Project Inquiry", "Consultation", "Partnership"];

const countryCodes = [
  { code: "+63", label: "PH +63" },
  { code: "+1", label: "US +1" },
  { code: "+44", label: "UK +44" },
  { code: "+61", label: "AU +61" },
  { code: "+65", label: "SG +65" },
  { code: "+81", label: "JP +81" },
  { code: "+82", label: "KR +82" },
  { code: "+91", label: "IN +91" },
  { code: "+971", label: "AE +971" },
  { code: "+49", label: "DE +49" },
];

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", company: "", services: [] as string[], message: "" });
  const [countryCode, setCountryCode] = useState("+1");
  const [phoneTouched, setPhoneTouched] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [selectedPurpose, setSelectedPurpose] = useState<string | null>(null);
  const [bookingError, setBookingError] = useState(false);
  const { toast } = useToast();
  const { getContent } = useSiteContent();

  const intro = getContent("contact", "intro", "Looking to start a project or you need consultation? Feel free to contact me.");
  const location = getContent("contact", "location", "Cagayan de Oro, Philippines");
  const email = getContent("contact", "email", "draecabatit@gmail.com");
  const linkedinUrl = getContent("contact", "linkedin_url", "https://www.linkedin.com/in/audrey-james-cabatit-252453240/");
  const linkedinLabel = getContent("contact", "linkedin_label", "linkedin.com/in/drae");

  const phoneError = phoneTouched && !isValidPhone(formData.phone);

  const handleBookCall = () => {
    if (!selectedPurpose) {
      setBookingError(true);
      return;
    }
    setBookingError(false);
    window.Cal("modal", {
      calLink: "drae-cabatit/discovery-call",
      config: { notes: selectedPurpose },
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim() || !formData.phone.trim() || !formData.company.trim()) {
      toast({ title: "Error", description: "Please fill in all required fields.", variant: "destructive" });
      return;
    }

    if (!isValidPhone(formData.phone)) {
      toast({ title: "Invalid phone number", description: "Please enter a valid phone number (7-15 digits).", variant: "destructive" });
      return;
    }

    setSubmitting(true);

    try {
      const { error } = await supabase.functions.invoke("send-contact-notification", {
        body: {
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: `${countryCode}${formData.phone.trim()}`,
          company: formData.company.trim() || null,
          services: formData.services.length > 0 ? formData.services : null,
          message: formData.message.trim(),
        },
      });

      if (error) throw error;

      toast({ title: "Message sent!", description: "Thank you for reaching out. I'll get back to you soon." });
      setFormData({ name: "", email: "", phone: "", company: "", services: [], message: "" });
    } catch {
      toast({ title: "Error", description: "Failed to send message. Please try again.", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact-section py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={stagger} className="mb-12">
          <motion.div variants={fadeUp}>
            <SectionLabel label="Contact" />
          </motion.div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Column — Info + Booking */}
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

            {/* Purpose of Call */}
            <motion.div variants={fadeUp} className="mb-6">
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
            </motion.div>

            {/* Book a Call Button */}
            <motion.div variants={fadeUp}>
              <motion.button
                type="button"
                onClick={handleBookCall}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className={`w-full bg-primary text-primary-foreground py-4 rounded-lg text-sm font-semibold uppercase tracking-[2px] hover:bg-[hsl(var(--neon-hover))] hover:shadow-[0_12px_32px_hsl(var(--primary)/0.35)] transition-all duration-300 ${
                  !selectedPurpose ? "opacity-60" : ""
                }`}
              >
                Book a Call
              </motion.button>
              {bookingError && (
                <p className="text-destructive text-xs mt-2">Please select a purpose before booking.</p>
              )}
              <p className="text-muted-foreground text-xs mt-3 text-center">60-minute call · You pick the time</p>
            </motion.div>
          </motion.div>

          {/* Right Column — Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="space-y-4"
          >
            <motion.div variants={fadeUp} className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="Your Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full bg-background border border-border rounded-lg px-5 py-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors duration-300" required />
              <input type="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full bg-background border border-border rounded-lg px-5 py-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors duration-300" required />
            </motion.div>
            <motion.div variants={fadeUp} className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <div className="flex gap-2">
                  <select value={countryCode} onChange={(e) => setCountryCode(e.target.value)} className="bg-background border border-border rounded-lg px-2 py-4 text-sm text-foreground focus:border-primary focus:outline-none transition-colors duration-300 appearance-none cursor-pointer shrink-0 w-[100px] text-center">
                    {countryCodes.map((c) => (<option key={c.code} value={c.code}>{c.label}</option>))}
                  </select>
                  <input type="tel" placeholder="Phone Number" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} onBlur={() => setPhoneTouched(true)} className={`w-full bg-background border rounded-lg px-5 py-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none transition-colors duration-300 ${phoneError ? "border-destructive focus:border-destructive" : "border-border focus:border-primary"}`} required />
                </div>
                {phoneError && <p className="text-destructive text-xs pl-1">Please enter a valid phone number (7-15 digits)</p>}
              </div>
              <input type="text" placeholder="Company" value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} className="w-full bg-background border border-border rounded-lg px-5 py-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors duration-300" required />
            </motion.div>
            <motion.div variants={fadeUp}>
              <div className="relative">
                <select value="" onChange={(e) => { const val = e.target.value; if (val && !formData.services.includes(val)) { setFormData({ ...formData, services: [...formData.services, val] }); } }} className="w-full bg-background border border-border rounded-lg px-5 py-4 text-sm text-foreground focus:border-primary focus:outline-none transition-colors duration-300 appearance-none cursor-pointer">
                  <option value="" disabled className="text-muted-foreground">Services (optional)</option>
                  {serviceOptions.map((s) => (<option key={s} value={s} disabled={formData.services.includes(s)}>{s}</option>))}
                </select>
                {formData.services.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {formData.services.map((s) => (
                      <span key={s} className="inline-flex items-center gap-1 bg-foreground/10 text-foreground dark:bg-primary/10 dark:text-primary text-xs px-2.5 py-1 rounded-md">
                        {s}
                        <button type="button" onClick={() => setFormData({ ...formData, services: formData.services.filter((x) => x !== s) })} className="hover:text-destructive transition-colors">×</button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
            <motion.div variants={fadeUp}>
              <textarea placeholder="Message..." value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="w-full min-h-[140px] bg-background border border-border rounded-lg px-5 py-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors duration-300 resize-y" required />
            </motion.div>
            <motion.div variants={fadeUp}>
              <motion.button type="submit" disabled={submitting} whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.97 }} className="contact-send-button w-full bg-primary text-primary-foreground py-4 rounded-lg text-sm font-semibold uppercase tracking-[2px] hover:bg-[hsl(var(--neon-hover))] hover:shadow-[0_12px_32px_hsl(var(--primary)/0.35)] transition-all duration-300 disabled:opacity-50">
                {submitting ? "Sending..." : "Send"}
              </motion.button>
            </motion.div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
