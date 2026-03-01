import { motion } from "framer-motion";

const StarSVG = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-primary inline-block mx-4 sparkle-star">
    <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
  </svg>
);

const footerItems = ["LINKEDIN", "INSTAGRAM", "FRAMER"];

const Footer = () => {
  const links: Record<string, string> = {
    LINKEDIN: "https://www.linkedin.com/in/audrey-james-cabatit-252453240/",
    INSTAGRAM: "#",
    FRAMER: "mailto:draecabatit@gmail.com",
  };

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="border-t border-border py-6 overflow-hidden"
    >
      {/* Scrolling footer marquee */}
      <div className="footer-marquee">
        <div className="footer-marquee-track">
          {[...Array(4)].map((_, groupIdx) => (
            <div key={groupIdx} className="flex items-center">
              {footerItems.map((item) => (
                <a
                  key={`${groupIdx}-${item}`}
                  href={links[item]}
                  target={item !== "FRAMER" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="font-display text-[60px] md:text-[80px] lg:text-[100px] text-primary hover:text-foreground transition-colors duration-300 tracking-wider whitespace-nowrap hover:scale-105 inline-block transition-transform"
                >
                  {item}
                </a>
              ))}
              <StarSVG />
            </div>
          ))}
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
