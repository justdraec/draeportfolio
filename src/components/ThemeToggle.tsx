import { useState, useEffect } from "react";

const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const dark = saved ? saved === "dark" : true;
    setIsDark(dark);
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  }, []);

  const toggle = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.setAttribute("data-theme", next ? "dark" : "light");
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="relative w-[48px] h-[26px] rounded-full transition-colors duration-300 flex-shrink-0"
      style={{ background: isDark ? "hsl(var(--border))" : "hsl(var(--primary))" }}
    >
      <div
        className="absolute top-[3px] w-[20px] h-[20px] rounded-full transition-all duration-300"
        style={{
          background: isDark ? "hsl(var(--primary))" : "white",
          left: isDark ? "23px" : "3px",
        }}
      />
    </button>
  );
};

export default ThemeToggle;
