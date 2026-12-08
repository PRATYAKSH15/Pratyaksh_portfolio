import { useEffect, useState } from "react";
import { navLinks } from "../constants";
import { useTheme } from "../context/ThemeContext";

const SectionRail = () => {
  const { theme } = useTheme();
  const [active, setActive] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { root: null, rootMargin: "-35% 0px -50% 0px", threshold: 0 }
    );

    navLinks.forEach((nav) => {
      const el = document.getElementById(nav.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleJump = (id) => {
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <aside
      aria-label="Section index"
      className="hidden 2xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2.5"
    >
      {navLinks.map((nav, idx) => {
        const isActive = active === nav.id;
        return (
          <button
            key={nav.id}
            type="button"
            onClick={() => handleJump(nav.id)}
            aria-label={`Jump to ${nav.title}`}
            className="group flex items-center gap-2.5 py-1 focus:outline-none"
          >
            <span
              className={`font-mono text-[10px] tracking-wider uppercase transition-all duration-200 ${
                isActive
                  ? "opacity-100 text-[#F5F7FA]"
                  : "opacity-0 group-hover:opacity-100 text-[#9299A6]"
              }`}
            >
              0{idx} {nav.title}
            </span>
            <span
              className="h-[2px] rounded-full transition-all duration-300"
              style={{
                width: isActive ? "22px" : "10px",
                backgroundColor: isActive ? theme.color : "rgba(255,255,255,0.2)",
              }}
            />
          </button>
        );
      })}
    </aside>
  );
};

export default SectionRail;
