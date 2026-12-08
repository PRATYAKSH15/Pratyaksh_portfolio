import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { navLinks, profile } from "../constants";
import { handleHireMeClick } from "../utils/email";
import { useTheme } from "../context/ThemeContext";
import AccentColorSwitcher from "./AccentColorSwitcher";
import { ArrowUpRight, Search, Menu, X } from "lucide-react";

const Navbar = ({ openCommandPalette }) => {
  const { theme } = useTheme();
  const [active, setActive] = useState("home");
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-25% 0px -60% 0px",
      threshold: 0,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    navLinks.forEach((nav) => {
      const element = document.getElementById(nav.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const handleScrollToSection = (id) => {
    setToggle(false);
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setActive("home");
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActive(id);
    }
  };

  return (
    <header
      className={`w-full fixed top-0 left-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#08090B]/85 backdrop-blur-xl border-b border-white/[0.08]"
          : "bg-[#08090B]/40 backdrop-blur-md border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-6xl mx-auto px-5 sm:px-10 h-16 flex items-center justify-between gap-4"
      >
        {/* Minimal Personal Brand Mark */}
        <Link
          to="/"
          className="flex items-center gap-2.5 group shrink-0"
          onClick={() => handleScrollToSection("home")}
        >
          <span className="w-7 h-7 rounded-lg bg-[#141820] border border-white/[0.12] flex items-center justify-center group-hover:border-white/[0.24] transition-colors">
            <span
              className="w-2 h-2 rounded-full transition-transform duration-300 group-hover:scale-125"
              style={{ backgroundColor: theme.color }}
            />
          </span>
          <span className="font-display text-[15px] font-semibold tracking-tight text-[#F5F7FA]">
            pratyaksh<span style={{ color: theme.color }}>.</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1 bg-[#12151B]/90 border border-white/[0.07] rounded-full p-1">
          {navLinks.map((nav) => {
            const isActive = active === nav.id;
            return (
              <button
                key={nav.id}
                type="button"
                onClick={() => handleScrollToSection(nav.id)}
                className={`relative px-3.5 py-1.5 text-[13px] font-medium rounded-full transition-colors duration-200 ${
                  isActive
                    ? "text-[#F5F7FA]"
                    : "text-[#9299A6] hover:text-[#F5F7FA]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-white/[0.09] border border-white/[0.08]"
                  />
                )}
                <span className="relative z-10">{nav.title}</span>
              </button>
            );
          })}
        </div>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={openCommandPalette}
            className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-[#12151B] hover:bg-[#141820] border border-white/[0.08] hover:border-white/[0.16] text-[#9299A6] hover:text-[#F5F7FA] text-xs transition-all"
            title="Command Palette (Ctrl + K)"
            aria-label="Open command palette"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden md:inline font-mono text-[11px] text-[#656D7A]">
              Ctrl K
            </span>
          </button>

          <AccentColorSwitcher />

          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-lg border border-white/[0.09] hover:border-white/[0.2] bg-[#12151B] hover:bg-[#141820] text-[#F5F7FA] text-xs font-medium transition-all flex items-center gap-1"
          >
            Resume <ArrowUpRight className="w-3.5 h-3.5 text-[#9299A6]" />
          </a>

          <a
            href={`mailto:${profile.email}`}
            onClick={handleHireMeClick}
            className="px-3.5 py-1.5 rounded-lg bg-[#F5F7FA] hover:bg-white text-[#08090B] text-xs font-semibold transition-all active:scale-[0.98]"
          >
            Let&apos;s Talk
          </a>
        </div>

        {/* Mobile & Tablet Controls */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Search and commands"
            className="p-2 rounded-lg bg-[#12151B] border border-white/[0.08] text-[#9299A6] hover:text-[#F5F7FA]"
          >
            <Search className="w-4 h-4" />
          </button>

          <AccentColorSwitcher />

          <button
            type="button"
            onClick={() => setToggle((prev) => !prev)}
            aria-label={toggle ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={toggle}
            className="p-2 rounded-lg bg-[#12151B] border border-white/[0.08] text-[#F5F7FA]"
          >
            {toggle ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {toggle && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-[#0D0F13]/95 backdrop-blur-2xl border-b border-white/[0.08] px-5 py-5"
          >
            <div className="max-w-6xl mx-auto flex flex-col gap-1.5">
              {navLinks.map((nav) => {
                const isActive = active === nav.id;
                return (
                  <button
                    key={nav.id}
                    type="button"
                    onClick={() => handleScrollToSection(nav.id)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors flex items-center justify-between ${
                      isActive
                        ? "bg-white/[0.08] text-[#F5F7FA]"
                        : "text-[#9299A6] hover:text-[#F5F7FA] hover:bg-white/[0.04]"
                    }`}
                  >
                    <span>{nav.title}</span>
                    {isActive && (
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: theme.color }}
                      />
                    )}
                  </button>
                );
              })}

              <div className="mt-3 pt-4 border-t border-white/[0.08] grid grid-cols-2 gap-2.5">
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setToggle(false)}
                  className="py-2.5 px-3 rounded-xl border border-white/[0.1] bg-[#141820] text-[#F5F7FA] text-xs font-medium flex items-center justify-center gap-1.5"
                >
                  Resume <ArrowUpRight className="w-3.5 h-3.5 text-[#9299A6]" />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  onClick={(e) => {
                    setToggle(false);
                    handleHireMeClick(e);
                  }}
                  className="py-2.5 px-3 rounded-xl bg-[#F5F7FA] text-[#08090B] text-xs font-semibold flex items-center justify-center"
                >
                  Let&apos;s Talk
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
