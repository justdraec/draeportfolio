import { motion } from "framer-motion";
import SectionLabel from "./SectionLabel";
import { useSiteContent } from "@/hooks/useSiteContent";

const spring = { type: "spring" as const, stiffness: 70, damping: 20 };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };
const fadeUp = {
  hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { ...spring } },
};

const ContactSection = () => {
  const { getContent } = useSiteContent();

  const intro = getContent("contact", "intro", "Looking to start a project or you need consultation? Feel free to contact me.");
  const location = getContent("contact", "location", "Cagayan de Oro, Philippines");
  const email = getContent("contact", "email", "draecabatit@gmail.com");
  const linkedinUrl = getContent("contact", "linkedin_url", "https://www.linkedin.com/in/audrey-james-cabatit-252453240/");
  const linkedinLabel = getContent("contact", "linkedin_label", "linkedin.com/in/drae");

  return (
    <section id="contact" className="contact-section py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={stagger} className="mb-12">
          <motion.div variants={fadeUp}>
            <SectionLabel label="Contact" />
          </motion.div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="max-w-xl"
        >
          <motion.p variants={fadeUp} className="text-[17px] text-foreground leading-relaxed mb-8">
            {intro}
          </motion.p>

          <motion.div variants={fadeUp} className="space-y-3">
            <p className="text-muted-foreground text-sm">{location}</p>
            <a
              href={`mailto:${email}`}
              className="contact-email-link block text-primary text-base font-medium hover:underline"
            >
              {email}
            </a>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-linkedin-link block text-primary text-base font-medium hover:underline"
            >
              {linkedinLabel}
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
