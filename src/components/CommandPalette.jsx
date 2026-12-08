import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme, themes } from "../context/ThemeContext";
import { profile, projects } from "../constants";
import { handleHireMeClick } from "../utils/email";
import {
  Search,
  Briefcase,
  Code2,
  FolderGit2,
  Trophy,
  Mail,
  Copy,
  Check,
  FileText,
  Sparkles,
  Home,
  CornerDownLeft,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";

const CommandPalette = ({ isOpen, setIsOpen }) => {
  const { setAccent } = useTheme();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, setIsOpen]);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => {
        if (inputRef.current) inputRef.current.focus();
      }, 40);
    }
  }, [isOpen]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
      setIsOpen(false);
    }, 1000);
  };

  const scrollToSection = (id) => {
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setIsOpen(false);
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  const allCommands = [
    {
      id: "nav-home",
      category: "Navigation",
      title: "Home",
      subtitle: "Back to top introduction",
      icon: <Home className="w-4 h-4 text-[#9299A6]" />,
      action: () => scrollToSection("home"),
      keywords: ["home", "top", "hero", "start"],
    },
    {
      id: "nav-experience",
      category: "Navigation",
      title: "Experience",
      subtitle: "Architech Labs, WiseNest Wealth, Samaveda Capital, Amazon MLSS",
      icon: <Briefcase className="w-4 h-4 text-[#8B7CFF]" />,
      action: () => scrollToSection("experience"),
      keywords: ["experience", "jobs", "work", "internship", "architech", "wisenest", "samaveda", "amazon"],
    },
    {
      id: "nav-projects",
      category: "Navigation",
      title: "Projects",
      subtitle: "CitizenCare, DevCollab, Auditor Agent & more",
      icon: <FolderGit2 className="w-4 h-4 text-[#55D6E8]" />,
      action: () => scrollToSection("work"),
      keywords: ["projects", "work", "apps", "code", "citizencare", "devcollab"],
    },
    {
      id: "nav-skills",
      category: "Navigation",
      title: "Technical Skills",
      subtitle: "Generative AI, Full Stack, Backend, ML",
      icon: <Code2 className="w-4 h-4 text-[#34D399]" />,
      action: () => scrollToSection("tech"),
      keywords: ["skills", "tech", "python", "react", "nextjs", "stack"],
    },
    {
      id: "nav-achievements",
      category: "Navigation",
      title: "Achievements",
      subtitle: "Amazon MLSS top 5%, Juspay top 5%, DSA",
      icon: <Trophy className="w-4 h-4 text-[#F59E0B]" />,
      action: () => scrollToSection("achievements"),
      keywords: ["achievements", "awards", "amazon", "juspay", "dsa"],
    },
    {
      id: "nav-contact",
      category: "Navigation",
      title: "Contact & Socials",
      subtitle: "Email, LinkedIn, GitHub & profiles",
      icon: <Mail className="w-4 h-4 text-[#9299A6]" />,
      action: () => scrollToSection("contact"),
      keywords: ["contact", "email", "reach", "hire"],
    },
    {
      id: "act-resume",
      category: "Actions",
      title: "Open Resume (PDF)",
      subtitle: "View latest resume in Google Drive",
      icon: <FileText className="w-4 h-4 text-[#34D399]" />,
      action: () => {
        window.open(profile.resumeUrl, "_blank", "noopener,noreferrer");
        setIsOpen(false);
      },
      keywords: ["resume", "cv", "pdf", "download"],
    },
    {
      id: "act-copy-email",
      category: "Actions",
      title: copied ? "Copied to Clipboard" : "Copy Email Address",
      subtitle: profile.email,
      icon: copied ? (
        <Check className="w-4 h-4 text-[#34D399]" />
      ) : (
        <Copy className="w-4 h-4 text-[#9299A6]" />
      ),
      action: handleCopyEmail,
      keywords: ["copy", "email", "mail", "gmail"],
    },
    {
      id: "act-hire",
      category: "Actions",
      title: "Send Email Inquiry",
      subtitle: "Open pre-filled compose window",
      icon: <Sparkles className="w-4 h-4 text-[#8B7CFF]" />,
      action: (e) => {
        setIsOpen(false);
        handleHireMeClick(e);
      },
      keywords: ["hire", "inquiry", "job", "talk"],
    },
    {
      id: "act-github",
      category: "Socials",
      title: "GitHub Profile",
      subtitle: "github.com/PRATYAKSH15",
      icon: <FaGithub className="w-4 h-4 text-[#F5F7FA]" />,
      action: () => {
        window.open(profile.socials.github, "_blank", "noopener,noreferrer");
        setIsOpen(false);
      },
      keywords: ["github", "code", "repos"],
    },
    {
      id: "act-linkedin",
      category: "Socials",
      title: "LinkedIn Profile",
      subtitle: "Connect professionally",
      icon: <FaLinkedin className="w-4 h-4 text-[#55D6E8]" />,
      action: () => {
        window.open(profile.socials.linkedin, "_blank", "noopener,noreferrer");
        setIsOpen(false);
      },
      keywords: ["linkedin", "network", "connect"],
    },
    {
      id: "act-leetcode",
      category: "Socials",
      title: "LeetCode Profile",
      subtitle: "700+ solved DSA problems",
      icon: <SiLeetcode className="w-4 h-4 text-[#F59E0B]" />,
      action: () => {
        window.open(profile.socials.leetcode, "_blank", "noopener,noreferrer");
        setIsOpen(false);
      },
      keywords: ["leetcode", "dsa", "algorithms"],
    },
    ...projects.map((p) => ({
      id: `proj-${p.name}`,
      category: "Projects",
      title: p.name,
      subtitle: p.tags.map((t) => t.name).slice(0, 3).join(" · "),
      icon: <FolderGit2 className="w-4 h-4 text-[#8B7CFF]" />,
      action: () => scrollToSection("work"),
      keywords: [p.name.toLowerCase(), ...p.tags.map((t) => t.name.toLowerCase())],
    })),
    ...themes.map((t) => ({
      id: `theme-${t.id}`,
      category: "Accent Hue",
      title: `Switch Accent to ${t.name}`,
      subtitle: t.tag,
      icon: (
        <span
          className="w-3 h-3 rounded-full shrink-0"
          style={{ backgroundColor: t.color }}
        />
      ),
      action: () => {
        setAccent(t.id);
        setIsOpen(false);
      },
      keywords: ["theme", "color", "accent", t.id, t.name.toLowerCase()],
    })),
  ];

  const filtered = allCommands.filter((cmd) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      cmd.title.toLowerCase().includes(q) ||
      cmd.subtitle.toLowerCase().includes(q) ||
      cmd.category.toLowerCase().includes(q) ||
      cmd.keywords.some((k) => k.includes(q))
    );
  });

  const handleKeyNavigation = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (filtered.length || 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filtered.length) % (filtered.length || 1));
    } else if (e.key === "Enter" && filtered[selectedIndex]) {
      e.preventDefault();
      filtered[selectedIndex].action(e);
    }
  };

  useEffect(() => {
    if (listRef.current) {
      const activeEl = listRef.current.querySelector('[data-active="true"]');
      if (activeEl) {
        activeEl.scrollIntoView({ block: "nearest" });
      }
    }
  }, [selectedIndex]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
          className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 overflow-hidden"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-xl rounded-2xl bg-[#12151B]/95 backdrop-blur-2xl border border-white/[0.1] shadow-modal overflow-hidden flex flex-col z-10 max-h-[78vh]"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/[0.08]">
              <Search className="w-4 h-4 text-[#656D7A] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Search sections, projects, resume, or accent..."
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleKeyNavigation}
                className="w-full bg-transparent text-[#F5F7FA] placeholder:text-[#656D7A] text-sm focus:outline-none"
              />
              <kbd className="hidden sm:inline-block font-mono text-[10px] text-[#656D7A] bg-white/[0.05] border border-white/[0.08] px-1.5 py-0.5 rounded">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div ref={listRef} className="overflow-y-auto p-2 space-y-0.5 flex-1">
              {filtered.length === 0 ? (
                <div className="py-12 text-center text-[#656D7A] text-sm">
                  No results for &ldquo;<span className="text-[#F5F7FA]">{query}</span>&rdquo;
                </div>
              ) : (
                filtered.map((cmd, idx) => {
                  const isSelected = idx === selectedIndex;
                  return (
                    <button
                      key={cmd.id}
                      type="button"
                      data-active={isSelected}
                      onClick={(e) => cmd.action(e)}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left transition-colors ${
                        isSelected
                          ? "bg-white/[0.08] text-[#F5F7FA]"
                          : "text-[#9299A6] hover:bg-white/[0.04]"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-[#141820] border border-white/[0.08] flex items-center justify-center shrink-0">
                          {cmd.icon}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="text-[13px] font-medium text-[#F5F7FA] truncate">
                              {cmd.title}
                            </p>
                            <span className="font-mono text-[10px] text-[#656D7A] uppercase tracking-wider shrink-0">
                              {cmd.category}
                            </span>
                          </div>
                          <p className="text-xs text-[#9299A6] truncate">
                            {cmd.subtitle}
                          </p>
                        </div>
                      </div>

                      {isSelected && (
                        <CornerDownLeft className="w-3.5 h-3.5 text-[#656D7A] shrink-0 ml-2" />
                      )}
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="px-4 py-2.5 border-t border-white/[0.06] bg-[#0D0F13] flex items-center justify-between text-[11px] text-[#656D7A] font-mono">
              <span>↑↓ navigate · ↵ select</span>
              <span>ESC close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
