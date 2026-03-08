import { useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import SectionLabel from "./SectionLabel";

const spring = { type: "spring" as const, stiffness: 70, damping: 20 };

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };
const fadeUp = {
  hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { ...spring } },
};

// Validates phone: allows digits, spaces, dashes, parentheses, plus sign. Min 7 digits.
const isValidPhone = (phone: string): boolean => {
  if (!phone.trim()) return false;
  const digitsOnly = phone.replace(/\D/g, "");
  if (digitsOnly.length < 7 || digitsOnly.length > 15) return false;
  return /^[+\d\s\-()]+$/.test(phone);
};

const serviceOptions = ["AI Automation", "Lead Automation", "Email Automation"];

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", subject: "", company: "", services: [] as string[], message: "" });
  const [phoneTouched, setPhoneTouched] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { toast } = useToast();

  const phoneError = phoneTouched && !isValidPhone(formData.phone);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim() || !formData.phone.trim() || !formData.subject.trim() || !formData.company.trim()) {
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
          phone: formData.phone.trim(),
          subject: formData.subject.trim(),
          company: formData.company.trim() || null,
          services: formData.services.length > 0 ? formData.services : null,
          message: formData.message.trim(),
        },
      });

      if (error) throw error;

      toast({ title: "Message sent!", description: "Thank you for reaching out. I'll get back to you soon." });
      setFormData({ name: "", email: "", phone: "", subject: "", company: "", services: [], message: "" });
    } catch {
      toast({ title: "Error", description: "Failed to send message. Please try again.", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact-section py-24 px-6 relative overflow-hidden">
      <div className="container mx-auto relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="mb-12"
        >
          <motion.div variants={fadeUp}>
            <SectionLabel label="Contact" />
          </motion.div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={stagger}>
            <motion.p variants={fadeUp} className="text-[17px] text-foreground leading-relaxed max-w-md mb-8">
              Looking to start a project or you need consultation? Feel free to contact me.
            </motion.p>
            <motion.div variants={fadeUp} className="space-y-3">
              <p className="text-muted-foreground text-sm">Manila, Philippines</p>
              <a href="mailto:draecabatit@gmail.com" className="contact-email-link block text-primary text-sm font-medium hover:underline">
                draecabatit@gmail.com
              </a>
              <a
                href="https://www.linkedin.com/in/audrey-james-cabatit-252453240/"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-linkedin-link block text-primary text-sm font-medium hover:underline"
              >
                linkedin.com/in/drae
              </a>
            </motion.div>
          </motion.div>

          {/* Right — Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="space-y-4"
          >
            <motion.div variants={fadeUp} className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-background border border-border rounded-lg px-5 py-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors duration-300"
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-background border border-border rounded-lg px-5 py-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors duration-300"
                required
              />
            </motion.div>
            <motion.div variants={fadeUp} className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <input
                  type="tel"
                  placeholder="Contact Number"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  onBlur={() => setPhoneTouched(true)}
                  className={`w-full bg-background border rounded-lg px-5 py-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none transition-colors duration-300 ${
                    phoneError ? "border-destructive focus:border-destructive" : "border-border focus:border-primary"
                  }`}
                  required
                />
                {phoneError && (
                  <p className="text-destructive text-xs pl-1">Please enter a valid phone number (7-15 digits)</p>
                )}
              </div>
              <input
                type="text"
                placeholder="Subject"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full bg-background border border-border rounded-lg px-5 py-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors duration-300"
                required
              />
            </motion.div>
            <motion.div variants={fadeUp} className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Company"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="w-full bg-background border border-border rounded-lg px-5 py-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors duration-300"
                required
              />
              <div className="relative">
                <select
                  value=""
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val && !formData.services.includes(val)) {
                      setFormData({ ...formData, services: [...formData.services, val] });
                    }
                  }}
                  className="w-full bg-background border border-border rounded-lg px-5 py-4 text-sm text-foreground focus:border-primary focus:outline-none transition-colors duration-300 appearance-none cursor-pointer"
                >
                  <option value="" disabled className="text-muted-foreground">Services (optional)</option>
                  {serviceOptions.map((s) => (
                    <option key={s} value={s} disabled={formData.services.includes(s)}>{s}</option>
                  ))}
                </select>
                {formData.services.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {formData.services.map((s) => (
                      <span
                        key={s}
                        className="inline-flex items-center gap-1 bg-primary/10 text-primary text-xs px-2.5 py-1 rounded-md"
                      >
                        {s}
                        <button
                          type="button"
                          onClick={() => setFormData({ ...formData, services: formData.services.filter((x) => x !== s) })}
                          className="hover:text-destructive transition-colors"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
            <motion.div variants={fadeUp}>
              <textarea
                placeholder="Message..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full min-h-[140px] bg-background border border-border rounded-lg px-5 py-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors duration-300 resize-y"
                required
              />
            </motion.div>
            <motion.div variants={fadeUp}>
              <motion.button
                type="submit"
                disabled={submitting}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="contact-send-button w-full bg-primary text-primary-foreground py-4 rounded-lg text-sm font-semibold uppercase tracking-[2px] hover:bg-[hsl(var(--neon-hover))] hover:shadow-[0_12px_32px_hsl(var(--primary)/0.35)] transition-all duration-300 disabled:opacity-50"
              >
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
