import { useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import SectionLabel from "./SectionLabel";
import { useSiteContent } from "@/hooks/useSiteContent";

const spring = { type: "spring" as const, stiffness: 70, damping: 20 };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };
const fadeUp = {
  hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { ...spring } },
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

const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const isDarkMode = () => document.documentElement.getAttribute("data-theme") === "dark";

const inputClass =
  "w-full border rounded-lg px-5 py-4 text-sm font-['Space_Grotesk'] focus:outline-none transition-colors duration-300";

const getInputColors = () => {
  const dark = isDarkMode();
  return dark
    ? "bg-[#121212] border-[#2a2a2a] text-[#f0f0f0] placeholder:text-[#878787] focus:border-[#D4F53C]"
    : "bg-[#F9F6EE] border-[#d0cdc5] text-[#121212] placeholder:text-[#878787] focus:border-[#121212]";
};

const ContactSection = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState("+1");
  const [company, setCompany] = useState("");
  const [services, setServices] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [selectedPurpose, setSelectedPurpose] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string; purpose?: string; submit?: string }>({});

  const { getContent } = useSiteContent();
  const intro = getContent("contact", "intro", "Looking to start a project or you need consultation? Feel free to contact me.");
  const location = getContent("contact", "location", "Cagayan de Oro, Philippines");
  const emailAddr = getContent("contact", "email", "draecabatit@gmail.com");
  const linkedinUrl = getContent("contact", "linkedin_url", "https://www.linkedin.com/in/audrey-james-cabatit-252453240/");
  const linkedinLabel = getContent("contact", "linkedin_label", "linkedin.com/in/drae");

  const dark = isDarkMode();

  const validate = () => {
    const newErrors: typeof errors = {};
    if (!name.trim()) newErrors.name = "Name is required.";
    if (!email.trim()) newErrors.email = "Email is required.";
    else if (!isValidEmail(email.trim())) newErrors.email = "Please enter a valid email.";
    if (!selectedPurpose) newErrors.purpose = "Please select a purpose before booking.";
    return newErrors;
  };

  const handleBookCall = async () => {
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    setErrors({});

    try {
      const { error } = await supabase.functions.invoke("send-contact-notification", {
        body: {
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim() ? `${countryCode}${phone.trim()}` : null,
          company: company.trim() || null,
          services: services.length > 0 ? services : null,
          message: message.trim() || null,
          subject: selectedPurpose,
        },
      });

      if (error) throw error;

      // Dynamic Cal.com UI config
      const currentTheme = document.documentElement.getAttribute("data-theme");
      window.Cal("ui", {
        theme: currentTheme === "dark" ? "dark" : "light",
        styles: { branding: { brandColor: "#D4F53C" } },
        hideEventTypeDetails: false,
        layout: "month_view",
      });

      window.Cal("modal", {
        calLink: "drae-cabatit/discovery-call",
        config: {
          name: name.trim(),
          email: email.trim(),
          notes: selectedPurpose,
        },
      });

      // Reset form
      setName("");
      setEmail("");
      setPhone("");
      setCompany("");
      setServices([]);
      setMessage("");
      setSelectedPurpose(null);
    } catch {
      setErrors({ submit: "Something went wrong. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  // Re-check theme for render (component re-renders won't auto-detect, but this is fine for initial + toggle)
  const isDark = isDarkMode();
  const linkColor = isDark ? "#D4F53C" : "#121212";
  const linkDecoration = isDark ? "none" : "underline";

  return (
    <section id="contact" className="contact-section py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={stagger} className="mb-12">
          <motion.div variants={fadeUp}>
            <SectionLabel label="Contact" />
          </motion.div>
        </motion.div>

        <div className="max-w-[640px] mx-auto">
          {/* Heading */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={stagger} className="mb-8">
            <motion.p variants={fadeUp} className="text-[17px] leading-relaxed font-['Space_Grotesk']" style={{ color: isDark ? "#f0f0f0" : "#121212" }}>
              {intro}
            </motion.p>
          </motion.div>

          {/* Contact Details */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={stagger} className="mb-10 space-y-2">
            <motion.p variants={fadeUp} className="text-sm font-['Space_Grotesk']" style={{ color: "#878787" }}>
              {location}
            </motion.p>
            <motion.div variants={fadeUp}>
              <a
                href={`mailto:${emailAddr}`}
                className="text-sm font-medium font-['Space_Grotesk'] inline-block hover:opacity-80 transition-opacity"
                style={{ color: linkColor, textDecoration: linkDecoration }}
              >
                {emailAddr}
              </a>
            </motion.div>
            <motion.div variants={fadeUp}>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium font-['Space_Grotesk'] inline-block hover:opacity-80 transition-opacity"
                style={{ color: linkColor, textDecoration: linkDecoration }}
              >
                {linkedinLabel}
              </a>
            </motion.div>
          </motion.div>

          {/* Form Fields */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={stagger} className="space-y-4 mb-8">
            {/* Name */}
            <motion.div variants={fadeUp}>
              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => { setName(e.target.value); if (errors.name) setErrors((p) => ({ ...p, name: undefined })); }}
                className={`${inputClass} ${isDark ? "bg-[#121212] border-[#2a2a2a] text-[#f0f0f0] placeholder:text-[#878787] focus:border-[#D4F53C]" : "bg-[#F9F6EE] border-[#d0cdc5] text-[#121212] placeholder:text-[#878787] focus:border-[#121212]"}`}
              />
              {errors.name && <p className="text-xs mt-1 font-['Inter']" style={{ color: "#ef4444" }}>{errors.name}</p>}
            </motion.div>

            {/* Email */}
            <motion.div variants={fadeUp}>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); if (errors.email) setErrors((p) => ({ ...p, email: undefined })); }}
                className={`${inputClass} ${isDark ? "bg-[#121212] border-[#2a2a2a] text-[#f0f0f0] placeholder:text-[#878787] focus:border-[#D4F53C]" : "bg-[#F9F6EE] border-[#d0cdc5] text-[#121212] placeholder:text-[#878787] focus:border-[#121212]"}`}
              />
              {errors.email && <p className="text-xs mt-1 font-['Inter']" style={{ color: "#ef4444" }}>{errors.email}</p>}
            </motion.div>

            {/* Phone (optional) */}
            <motion.div variants={fadeUp}>
              <div className="flex gap-2">
                <select
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className={`${isDark ? "bg-[#121212] border-[#2a2a2a] text-[#f0f0f0] focus:border-[#D4F53C]" : "bg-[#F9F6EE] border-[#d0cdc5] text-[#121212] focus:border-[#121212]"} border rounded-lg px-2 py-4 text-sm font-['Space_Grotesk'] focus:outline-none transition-colors duration-300 appearance-none cursor-pointer shrink-0 w-[100px] text-center`}
                >
                  {countryCodes.map((c) => (
                    <option key={c.code} value={c.code}>{c.label}</option>
                  ))}
                </select>
                <input
                  type="tel"
                  placeholder="Phone Number (optional)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={`${inputClass} ${isDark ? "bg-[#121212] border-[#2a2a2a] text-[#f0f0f0] placeholder:text-[#878787] focus:border-[#D4F53C]" : "bg-[#F9F6EE] border-[#d0cdc5] text-[#121212] placeholder:text-[#878787] focus:border-[#121212]"}`}
                />
              </div>
            </motion.div>

            {/* Company (optional) */}
            <motion.div variants={fadeUp}>
              <input
                type="text"
                placeholder="Company (optional)"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className={`${inputClass} ${isDark ? "bg-[#121212] border-[#2a2a2a] text-[#f0f0f0] placeholder:text-[#878787] focus:border-[#D4F53C]" : "bg-[#F9F6EE] border-[#d0cdc5] text-[#121212] placeholder:text-[#878787] focus:border-[#121212]"}`}
              />
            </motion.div>

            {/* Services (optional) */}
            <motion.div variants={fadeUp}>
              <select
                value=""
                onChange={(e) => {
                  const val = e.target.value;
                  if (val && !services.includes(val)) setServices([...services, val]);
                }}
                className={`${inputClass} appearance-none cursor-pointer ${isDark ? "bg-[#121212] border-[#2a2a2a] text-[#f0f0f0] focus:border-[#D4F53C]" : "bg-[#F9F6EE] border-[#d0cdc5] text-[#121212] focus:border-[#121212]"}`}
              >
                <option value="" disabled style={{ color: "#878787" }}>Services (optional)</option>
                {serviceOptions.map((s) => (
                  <option key={s} value={s} disabled={services.includes(s)}>{s}</option>
                ))}
              </select>
              {services.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {services.map((s) => (
                    <span
                      key={s}
                      className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-md font-['Inter']"
                      style={{
                        backgroundColor: isDark ? "rgba(212,245,60,0.1)" : "rgba(18,18,18,0.08)",
                        color: isDark ? "#D4F53C" : "#121212",
                      }}
                    >
                      {s}
                      <button
                        type="button"
                        onClick={() => setServices(services.filter((x) => x !== s))}
                        className="hover:opacity-60 transition-opacity"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Message (optional) */}
            <motion.div variants={fadeUp}>
              <textarea
                placeholder="Message (optional)"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className={`${inputClass} min-h-[140px] resize-y ${isDark ? "bg-[#121212] border-[#2a2a2a] text-[#f0f0f0] placeholder:text-[#878787] focus:border-[#D4F53C]" : "bg-[#F9F6EE] border-[#d0cdc5] text-[#121212] placeholder:text-[#878787] focus:border-[#121212]"}`}
              />
            </motion.div>
          </motion.div>

          {/* Purpose Selector */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={stagger} className="mb-6">
            <motion.span
              variants={fadeUp}
              className="text-xs uppercase tracking-[3px] font-medium block mb-4 font-['Inter']"
              style={{ color: "#878787" }}
            >
              What's the purpose of your call?
            </motion.span>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
              {purposeOptions.map((purpose) => {
                const isSelected = selectedPurpose === purpose;
                return (
                  <button
                    key={purpose}
                    type="button"
                    onClick={() => {
                      setSelectedPurpose(purpose);
                      if (errors.purpose) setErrors((p) => ({ ...p, purpose: undefined }));
                    }}
                    className="px-5 py-3 text-xs uppercase tracking-[2px] font-semibold transition-all duration-300 font-['Inter']"
                    style={
                      isSelected
                        ? { backgroundColor: "#D4F53C", color: "#121212", border: "1px solid #D4F53C" }
                        : {
                            backgroundColor: "transparent",
                            color: isDark ? "#878787" : "#121212",
                            border: `1px solid ${isDark ? "#878787" : "#121212"}`,
                          }
                    }
                  >
                    {purpose}
                  </button>
                );
              })}
            </motion.div>
            {errors.purpose && <p className="text-xs mt-2 font-['Inter']" style={{ color: "#ef4444" }}>{errors.purpose}</p>}
          </motion.div>

          {/* Book a Call Button */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={stagger}>
            <motion.div variants={fadeUp}>
              <motion.button
                type="button"
                onClick={handleBookCall}
                disabled={submitting}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="w-full py-4 rounded-lg text-sm font-semibold uppercase tracking-[2px] transition-all duration-300 disabled:opacity-50 font-['Space_Grotesk']"
                style={{ backgroundColor: "#D4F53C", color: "#121212" }}
              >
                {submitting ? "Submitting..." : "Book a Call"}
              </motion.button>
              {errors.submit && <p className="text-xs mt-2 text-center font-['Inter']" style={{ color: "#ef4444" }}>{errors.submit}</p>}
              <p className="text-xs mt-3 text-center font-['Inter']" style={{ color: "#878787" }}>
                60-minute call · You pick the time
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
