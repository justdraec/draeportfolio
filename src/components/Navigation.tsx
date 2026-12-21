import { siteConfig } from "@/data/siteConfig";

const Navigation = () => {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="w-full bg-white text-black">
      <nav
        aria-label="Primary navigation"
        className="max-w-[1380px] mx-auto px-3 sm:px-8 md:px-12 pt-3 pb-0 flex items-center justify-between gap-1 sm:gap-4"
      >
        {siteConfig.navItems.map((item) => (
          <a
            key={item.id}
            href={item.href}
            onClick={(e) => {
              e.preventDefault();
              scrollTo(item.href);
            }}
            className="text-[11px] sm:text-[13px] font-semibold uppercase tracking-[0.12em] text-black/85 hover:text-[#062b55] decoration-[#00c5ad] decoration-2 underline-offset-8 hover:underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00c5ad] rounded-md inline-flex items-center min-h-[44px] px-2.5 sm:px-3"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
};

export default Navigation;
