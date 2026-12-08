import { useRef } from "react";
import { useTheme } from "../context/ThemeContext";

const SpotlightCard = ({ children, className = "", onClick, as = "div", ...props }) => {
  const { theme } = useTheme();
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spotlight-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--spotlight-y", `${e.clientY - rect.top}px`);
  };

  const Component = as;

  return (
    <Component
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      className={`group/spotlight relative overflow-hidden rounded-2xl bg-[#141820] border border-white/[0.08] hover:border-white/[0.17] shadow-surface transition-colors duration-300 ${className}`}
      {...props}
    >
      {/* Subtle surface sheen tracking cursor inside card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover/spotlight:opacity-100 transition-opacity duration-300 z-0"
        style={{
          background: `radial-gradient(380px circle at var(--spotlight-x, 50%) var(--spotlight-y, 50%), ${theme.color}18, transparent 70%)`,
        }}
      />

      {/* Crisp inner top-edge highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.12] to-transparent opacity-60 z-0"
      />

      <div className="relative z-10 h-full">{children}</div>
    </Component>
  );
};

export default SpotlightCard;
