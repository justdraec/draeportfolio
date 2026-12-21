import React from "react";

interface LaundraeTicketBadgeProps {
  leftText?: string;
  ticketText?: string;
  notchBg?: string;
  size?: "sm" | "md";
  className?: string;
}

/**
 * Laundrae notched claim-ticket badge ("laun" navy + "drae" white on #00c5ad ticket).
 */
const LaundraeTicketBadge: React.FC<LaundraeTicketBadgeProps> = ({
  leftText = "laun",
  ticketText = "drae",
  notchBg = "#ffffff",
  size = "sm",
  className = "",
}) => {
  const isSm = size === "sm";

  return (
    <span
      className={`inline-flex items-center font-extrabold tracking-[-0.03em] select-none ${
        isSm ? "text-xs" : "text-sm sm:text-base"
      } ${className}`}
      style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      <span className="text-[#062b55] font-black">{leftText}</span>
      <span
        className={`relative ml-1.5 inline-flex items-center bg-[#00c5ad] text-white font-black ${
          isSm ? "px-2.5 py-0.5 rounded-md" : "px-3 py-0.5 rounded-lg"
        }`}
      >
        <span
          aria-hidden="true"
          className={`absolute -left-[3px] top-1/2 -translate-y-1/2 rounded-full ${
            isSm ? "h-1.5 w-1.5" : "h-2 w-2"
          }`}
          style={{ backgroundColor: notchBg }}
        />
        <span
          aria-hidden="true"
          className={`absolute -right-[3px] top-1/2 -translate-y-1/2 rounded-full ${
            isSm ? "h-1.5 w-1.5" : "h-2 w-2"
          }`}
          style={{ backgroundColor: notchBg }}
        />
        {ticketText}
      </span>
    </span>
  );
};

export default LaundraeTicketBadge;
