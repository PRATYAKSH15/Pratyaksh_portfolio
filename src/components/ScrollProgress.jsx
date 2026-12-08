import { useEffect, useState } from "react";
import { useTheme } from "../context/ThemeContext";

const ScrollProgress = () => {
  const { theme } = useTheme();
  const [scrollWidth, setScrollWidth] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
      const height =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
      setScrollWidth(scrolled);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-[2px] bg-transparent z-50 pointer-events-none">
      <div
        className="h-full transition-[width] duration-150 ease-out"
        style={{
          width: `${scrollWidth}%`,
          background: `linear-gradient(90deg, ${theme.color}, ${theme.secondary})`,
        }}
      />
    </div>
  );
};

export default ScrollProgress;
