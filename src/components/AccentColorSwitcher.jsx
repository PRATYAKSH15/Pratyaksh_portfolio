import { useState, useRef, useEffect } from "react";
import { useTheme, themes } from "../context/ThemeContext";
import { Check, SlidersHorizontal } from "lucide-react";

const AccentColorSwitcher = () => {
  const { accent, setAccent, theme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleEscape);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Switch accent color"
        aria-expanded={isOpen}
        title={`Accent: ${theme.name}`}
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#12151B] hover:bg-[#141820] border border-white/[0.08] hover:border-white/[0.16] transition-all active:scale-95"
      >
        <span
          className="w-2.5 h-2.5 rounded-full shrink-0"
          style={{ backgroundColor: theme.color }}
        />
        <SlidersHorizontal className="w-3.5 h-3.5 text-[#9299A6]" />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-52 p-1.5 rounded-xl bg-[#12151B]/95 backdrop-blur-xl border border-white/[0.1] shadow-modal z-50">
          <div className="px-2.5 py-1.5 mb-1 border-b border-white/[0.06] flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#656D7A]">
              Accent Hue
            </span>
            <span className="font-mono text-[10px] text-[#656D7A]">Dark</span>
          </div>

          <div className="space-y-0.5">
            {themes.map((t) => {
              const isSelected = accent === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setAccent(t.id);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-left text-xs transition-colors ${
                    isSelected
                      ? "bg-white/[0.08] text-[#F5F7FA]"
                      : "text-[#9299A6] hover:bg-white/[0.04] hover:text-[#F5F7FA]"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: t.color }}
                    />
                    <div>
                      <p className="font-medium leading-tight">{t.name}</p>
                      <p className="text-[10px] text-[#656D7A]">{t.tag}</p>
                    </div>
                  </div>

                  {isSelected && (
                    <Check className="w-3.5 h-3.5 text-[#F5F7FA] shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default AccentColorSwitcher;
