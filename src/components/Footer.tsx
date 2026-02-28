const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[hsl(var(--foreground)/0.06)] py-10 px-6 md:px-12">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-[13px] text-muted-foreground">
        <span>© {currentYear} Drae</span>
        <div className="flex items-center gap-6">
          <a
            href="https://www.linkedin.com/in/audrey-james-cabatit-252453240/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold uppercase tracking-[1px] hover:text-primary transition-colors"
          >
            LI
          </a>
          <a
            href="mailto:draecabatit@gmail.com"
            className="font-semibold uppercase tracking-[1px] hover:text-primary transition-colors"
          >
            EM
          </a>
          <a
            href="#"
            className="font-semibold uppercase tracking-[1px] hover:text-primary transition-colors"
          >
            GH
          </a>
        </div>
        <span>Cagayan de Oro, Philippines</span>
      </div>
    </footer>
  );
};

export default Footer;
