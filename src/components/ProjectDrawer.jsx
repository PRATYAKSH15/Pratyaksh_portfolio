import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { X, Github, ExternalLink, Layers, CheckCircle2 } from "lucide-react";

const ProjectDrawer = ({ project, onClose }) => {
  const { theme } = useTheme();

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} architecture and details`}
          className="fixed inset-0 z-50 flex justify-end"
        >
          {/* Scrim */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 340, damping: 34 }}
            className="relative z-10 w-full max-w-2xl h-full bg-[#0D0F13] border-l border-white/[0.1] shadow-modal flex flex-col overflow-hidden"
          >
            {/* Top Sticky Header */}
            <div className="px-6 py-4 border-b border-white/[0.08] bg-[#08090B]/90 backdrop-blur-md flex items-center justify-between gap-4 shrink-0">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: theme.color }}
                  />
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#9299A6] truncate">
                    {project.categories.join(" · ")}
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold text-[#F5F7FA] tracking-tight truncate mt-0.5">
                  {project.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#141820] hover:bg-[#191E28] border border-white/[0.1] text-[#9299A6] hover:text-[#F5F7FA] text-xs transition-colors shrink-0"
              >
                <span className="font-mono text-[10px] hidden sm:inline">ESC</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-7">
              {/* Preview Frame */}
              <div className="rounded-xl overflow-hidden border border-white/[0.09] bg-[#08090B]">
                <div className="px-3.5 py-2 border-b border-white/[0.07] bg-[#12151B] flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-white/15" />
                    <span className="w-2 h-2 rounded-full bg-white/15" />
                    <span className="w-2 h-2 rounded-full bg-white/15" />
                  </div>
                  <span className="font-mono text-[10px] text-[#656D7A]">
                    {project.name.toLowerCase().replace(/\s+/g, "-")}.app
                  </span>
                  <span className="w-8" />
                </div>
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#08090B]">
                  <img
                    src={project.image}
                    alt={`${project.name} full preview`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Overview */}
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#656D7A] mb-2">
                  Overview
                </p>
                <p className="text-sm text-[#9299A6] leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Key Highlights */}
              {project.highlights?.length > 0 && (
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-[#656D7A] mb-3">
                    Key Capabilities
                  </p>
                  <ul className="space-y-2.5">
                    {project.highlights.map((item, idx) => (
                      <li
                        key={`${project.name}-hl-${idx}`}
                        className="flex items-start gap-2.5 text-sm text-[#9299A6] leading-relaxed"
                      >
                        <CheckCircle2
                          className="w-4 h-4 mt-0.5 shrink-0"
                          style={{ color: theme.color }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* System Architecture Flow */}
              {project.architecture?.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-3.5">
                    <Layers className="w-3.5 h-3.5" style={{ color: theme.color }} />
                    <p className="text-xs font-mono uppercase tracking-wider text-[#656D7A]">
                      System Architecture
                    </p>
                  </div>

                  <div className="space-y-3">
                    {project.architecture.map((node, idx) => (
                      <div key={`${project.name}-arch-${node.layer}`} className="relative">
                        {idx < project.architecture.length - 1 && (
                          <div
                            aria-hidden="true"
                            className="absolute left-5 top-11 -bottom-3 w-px bg-white/[0.1]"
                          />
                        )}
                        <div className="flex items-start gap-3.5 p-4 rounded-xl bg-[#141820] border border-white/[0.08]">
                          <span
                            className="w-6 h-6 rounded-md bg-[#0D0F13] border border-white/[0.1] font-mono text-[10px] flex items-center justify-center shrink-0 mt-0.5"
                            style={{ color: theme.color }}
                          >
                            0{idx + 1}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <h4 className="font-display text-sm font-semibold text-[#F5F7FA]">
                                {node.layer}
                              </h4>
                              <span className="font-mono text-[11px] text-[#9299A6] bg-[#0D0F13] border border-white/[0.07] px-2 py-0.5 rounded">
                                {node.tech}
                              </span>
                            </div>
                            <p className="text-xs text-[#9299A6] mt-1.5 leading-relaxed">
                              {node.detail}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Full Tech Stack */}
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#656D7A] mb-2.5">
                  Technologies
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={`${project.name}-drawer-${tag.name}`}
                      className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-[#141820] border border-white/[0.08] text-[#9299A6]"
                    >
                      {tag.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Sticky Action Footer */}
            <div className="px-6 py-4 border-t border-white/[0.08] bg-[#08090B]/90 backdrop-blur-md flex items-center justify-between gap-3 shrink-0">
              <span className="font-mono text-[11px] text-[#656D7A] truncate">
                {project.subtitle}
              </span>

              <div className="flex items-center gap-2.5 shrink-0">
                {project.source_code_link && (
                  <a
                    href={project.source_code_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-lg bg-[#141820] hover:bg-[#191E28] border border-white/[0.1] text-[#F5F7FA] text-xs font-medium flex items-center gap-1.5 transition-colors"
                  >
                    <Github className="w-3.5 h-3.5 text-[#9299A6]" />
                    Source Code
                  </a>
                )}
                {project.demo_link && (
                  <a
                    href={project.demo_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg bg-[#F5F7FA] hover:bg-white text-[#08090B] text-xs font-semibold flex items-center gap-1.5 transition-colors"
                  >
                    Live Demo
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProjectDrawer;
