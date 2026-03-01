import { motion } from "framer-motion";

const Footer = () => (
  <motion.footer
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="border-t border-border py-8"
  >
    <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
      <p className="text-sm text-muted-foreground">
        © {new Date().getFullYear()} Drae Cabatit. All rights reserved.
      </p>
      <div className="flex items-center gap-6">
        <a
          href="https://www.linkedin.com/in/audrey-james-cabatit-252453240/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          LinkedIn
        </a>
        <a
          href="mailto:draecabatit@gmail.com"
          className="text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          Email
        </a>
      </div>
    </div>
  </motion.footer>
);

export default Footer;
