import { useSiteContent } from "@/hooks/useSiteContent";

const Footer = () => {
  const { getContent } = useSiteContent();
  const copyright = getContent("footer", "copyright", "© 2025 Drae Cabatit. All rights reserved.");

  return (
    <footer className="border-t border-border" style={{ padding: "24px 40px" }}>
      <div className="flex items-center justify-between">
        <p className="text-[12px] text-muted-foreground">
          {copyright}
        </p>
        <span className="font-brittany text-[24px] text-foreground leading-none select-none">
          D
        </span>
      </div>
    </footer>
  );
};

export default Footer;
