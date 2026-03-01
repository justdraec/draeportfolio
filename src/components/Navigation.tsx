import { useState, useEffect } from "react";
import ThemeToggle from "./ThemeToggle";
import iconLogo from "@/assets/iconnbg.png";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const scrollTo = (href: string) => {
    setIsOpen(false);
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }, 450);
  };

  return (
    <>
      {/* Nav Bar */}
      <header
        className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between"
        style={{ padding: "20px 32px", background: "transparent" }}
      >
        {/* Hamburger */}
        <button
          onClick={() => setIsOpen(true)}
          aria-label="Open menu"
          className="flex flex-col gap-[5px] cursor-hover"
        >
          <span className="block w-[24px] h-[2px] bg-foreground transition-colors" />
          <span className="block w-[24px] h-[2px] bg-foreground transition-colors" />
          <span className="block w-[18px] h-[2px] bg-foreground transition-colors" />
        </button>

        {/* Center Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="absolute left-1/2 -translate-x-1/2"
        >
          <img
            src={iconLogo}
            alt="Drae Logo"
            className="h-[36px] w-auto dark:invert-0 invert"
            style={{ filter: undefined }}
          />
        </button>

        {/* Theme Toggle */}
        <ThemeToggle />
      </header>

      {/* Fullscreen Overlay */}
      <div
        className="fixed inset-0 z-[200] flex items-center justify-center transition-transform duration-[400ms]"
        style={{
          transform: isOpen ? "translateY(0)" : "translateY(-100%)",
          transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1)",
          background: "hsl(var(--background) / 0.97)",
        }}
      >
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-6 right-8 text-foreground text-[32px] leading-none hover:text-primary transition-colors cursor-hover"
          aria-label="Close menu"
        >
          ×
        </button>

        <nav className="flex flex-col items-center gap-4">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollTo(link.href)}
              className="nav-overlay-link font-display text-foreground hover:text-primary transition-colors"
              style={{ fontSize: "clamp(56px, 10vw, 96px)" }}
            >
              {link.label}
            </button>
          ))}
        </nav>
      </div>
    </>
  );
};

export default Navigation;
