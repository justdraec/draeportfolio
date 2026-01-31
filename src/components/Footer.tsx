const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-lg font-bold">Drae.C</div>
          <p className="text-sm text-muted-foreground">
            © {currentYear} Drae.C. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
