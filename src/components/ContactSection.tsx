import { motion } from "framer-motion";
import { Phone, Mail, Linkedin } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 relative overflow-hidden -mt-1">
      <div className="absolute inset-0 bg-[hsl(270,20%,8%)]" />
      <div className="absolute bottom-1/3 left-1/3 w-[400px] h-[400px] rounded-full bg-[hsl(270,60%,20%,0.1)] blur-[100px]" />
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="max-w-2xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Let's Map Your First Automation</h2>
          <p className="text-lg text-muted-foreground mb-4">Drae Cabatit · AI Automation Specialist</p>
          <p className="text-base text-muted-foreground mb-4 max-w-lg mx-auto">
            If you're a small–medium business spending 10+ hours a week on repetitive manual tasks. Email me a short
            description of your current process and I'll reply with 1–2 concrete n8n or Make.com automation ideas
            tailored to your stack.
          </p>
          <p className="text-sm text-[hsl(270,30%,60%)] mb-10">I typically reply within 24–48 hours on weekdays.</p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.4, ease: "easeOut", delay: 0.15 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <a
              href="tel:+639455142681"
              className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
            >
              <Phone className="w-5 h-5" />
              <span>+639455142681</span>
            </a>
            <a
              href="mailto:draecabatit@gmail.com"
              className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
            >
              <Mail className="w-5 h-5" />
              <span>draecabatit@gmail.com</span>
            </a>
            <a
              href="https://www.linkedin.com/in/audrey-james-cabatit-252453240/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
            >
              <Linkedin className="w-5 h-5" />
              <span>LinkedIn</span>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
