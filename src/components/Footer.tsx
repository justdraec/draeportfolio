import { Phone, Mail } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-[hsl(270,20%,20%)] bg-[hsl(270,20%,6%)]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-lg font-bold">Drae.C</div>
            <div className="text-xs text-muted-foreground">AI Automation · n8n & Make.com Workflows</div>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <a href="tel:+639455142681" className="flex items-center gap-1.5 hover:text-primary transition-colors">
              <Phone className="w-3.5 h-3.5" />
              +639455142681
            </a>
            <a href="mailto:draecabatit@gmail.com" className="flex items-center gap-1.5 hover:text-primary transition-colors">
              <Mail className="w-3.5 h-3.5" />
              draecabatit@gmail.com
            </a>
          </div>
          <p className="text-sm text-muted-foreground">
            © {currentYear} Drae.C. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
