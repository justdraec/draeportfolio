import { useState } from "react";
import { motion } from "framer-motion";
import SectionLabel from "./SectionLabel";
import { Textarea } from "@/components/ui/textarea";

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:draecabatit@gmail.com?subject=${encodeURIComponent(formData.subject || "Project Inquiry")}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`)}`;
    window.location.href = mailtoLink;
  };

  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden">
      <div className="container mx-auto relative z-10">
        <div className="relative bg-[hsl(0,0%,10%)] rounded-3xl p-10 md:p-16 overflow-hidden">
          {/* Decorative letter */}
          <div className="absolute top-8 right-8 font-display text-[400px] leading-none text-white/[0.02] select-none pointer-events-none">
            D
          </div>

          <div className="grid lg:grid-cols-2 gap-12 relative z-10">
            {/* Left */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={stagger}
            >
              <motion.div variants={fadeUp}>
                <div className="section-label">
                  <span className="!text-primary">Say Hello</span>
                </div>
              </motion.div>
              <motion.h2 variants={fadeUp} className="font-heading font-bold uppercase text-3xl md:text-4xl leading-[1.1] tracking-[-0.5px] text-white mb-4">
                Got a project?<br /><span className="text-primary">Let's talk.</span>
              </motion.h2>
              <motion.p variants={fadeUp} className="text-[15px] text-white/50 leading-relaxed max-w-md mb-8">
                I'm always open to interesting automation challenges. Drop me a message and I'll get back to you within 24 hours.
              </motion.p>
              <motion.div variants={fadeUp} className="space-y-3">
                <a
                  href="mailto:draecabatit@gmail.com"
                  className="flex items-center gap-2 text-primary text-sm font-semibold hover:underline"
                >
                  ✉️ draecabatit@gmail.com
                </a>
                <a
                  href="https://www.linkedin.com/in/audrey-james-cabatit-252453240/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-primary text-sm font-semibold hover:underline"
                >
                  🔗 LinkedIn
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
                  className="w-full bg-white/[0.06] border border-white/10 rounded-[10px] px-5 py-4 text-sm text-white placeholder:text-white/30 focus:border-primary focus:bg-[hsl(var(--primary)/0.05)] focus:outline-none transition-all"
                  required
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-white/[0.06] border border-white/10 rounded-[10px] px-5 py-4 text-sm text-white placeholder:text-white/30 focus:border-primary focus:bg-[hsl(var(--primary)/0.05)] focus:outline-none transition-all"
                  required
                />
              </motion.div>
              <motion.div variants={fadeUp}>
                <input
                  type="text"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full bg-white/[0.06] border border-white/10 rounded-[10px] px-5 py-4 text-sm text-white placeholder:text-white/30 focus:border-primary focus:bg-[hsl(var(--primary)/0.05)] focus:outline-none transition-all"
                />
              </motion.div>
              <motion.div variants={fadeUp}>
                <textarea
                  placeholder="Tell me about your project..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full min-h-[120px] bg-white/[0.06] border border-white/10 rounded-[10px] px-5 py-4 text-sm text-white placeholder:text-white/30 focus:border-primary focus:bg-[hsl(var(--primary)/0.05)] focus:outline-none transition-all resize-y"
                  required
                />
              </motion.div>
              <motion.div variants={fadeUp}>
                <button
                  type="submit"
                  className="bg-primary text-primary-foreground px-9 py-3.5 rounded-lg text-sm font-semibold uppercase tracking-[1px] border-2 border-primary hover:bg-[hsl(var(--orange-hover))] hover:border-[hsl(var(--orange-hover))] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_hsl(var(--primary)/0.3)] transition-all duration-300"
                >
                  Send Message →
                </button>
              </motion.div>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
