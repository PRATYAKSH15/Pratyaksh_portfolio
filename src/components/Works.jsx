import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { projects, profile } from "../constants";
import { textVariant } from "../utils/motion";
import { useTheme } from "../context/ThemeContext";
import SpotlightCard from "./SpotlightCard";
import ProjectDrawer from "./ProjectDrawer";
import { ArrowUpRight, ExternalLink, Github, Layers } from "lucide-react";

const categories = ["All", "Featured", "AI & LLMs", "Full Stack"];

const FeaturedProjectCard = ({ project, index, theme, onSelect }) => {
  const isReversed = index % 2 === 1;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      <SpotlightCard
        onClick={() => onSelect(project)}
        className="cursor-pointer"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Visual Preview Frame */}
          <div
            className={`lg:col-span-7 bg-[#0D0F13]/90 p-4 sm:p-6 flex items-center justify-center border-b lg:border-b-0 ${
              isReversed
                ? "lg:order-2 lg:border-l lg:border-white/[0.07]"
                : "lg:border-r lg:border-white/[0.07]"
            } border-white/[0.07]`}
          >
            <div className="w-full rounded-xl overflow-hidden border border-white/[0.09] bg-[#08090B] shadow-2xl">
              <div className="px-3.5 py-2 border-b border-white/[0.07] bg-[#12151B] flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-white/15" />
                  <span className="w-2 h-2 rounded-full bg-white/15" />
                  <span className="w-2 h-2 rounded-full bg-white/15" />
                </div>
                <span className="font-mono text-[10px] text-[#656D7A] truncate max-w-[180px]">
                  {project.name.toLowerCase().replace(/\s+/g, "-")}.app
                </span>
                <span className="w-8" />
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#08090B]">
                <img
                  src={project.image}
                  alt={`${project.name} preview`}
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover/spotlight:scale-[1.03] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08090B]/40 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Project Details */}
          <div
            className={`lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 ${
              isReversed ? "lg:order-1" : ""
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span
                  className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md border"
                  style={{
                    color: theme.color,
                    backgroundColor: `${theme.color}14`,
                    borderColor: `${theme.color}30`,
                  }}
                >
                  Featured · {project.categories[0]}
                </span>
                <span className="font-mono text-[11px] text-[#656D7A]">
                  0{index + 1}
                </span>
              </div>

              <h3 className="font-display text-2xl font-semibold text-[#F5F7FA] tracking-tight">
                {project.name}
              </h3>
              <p className="text-xs font-medium text-[#9299A6] mt-1">
                {project.subtitle}
              </p>

              <p className="text-sm text-[#9299A6] leading-relaxed mt-4">
                {project.description}
              </p>

              {/* Tech Tags */}
              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={`${project.name}-${tag.name}`}
                    className="font-mono text-[11px] px-2.5 py-0.5 rounded-md bg-[#0D0F13] border border-white/[0.07] text-[#9299A6]"
                  >
                    {tag.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-white/[0.07] flex items-center flex-wrap gap-2.5">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(project);
                }}
                className="px-3.5 py-2 rounded-lg bg-[#0D0F13] hover:bg-[#191E28] border border-white/[0.09] hover:border-white/[0.2] text-[#F5F7FA] text-xs font-medium transition-all flex items-center gap-1.5"
              >
                <Layers className="w-3.5 h-3.5" style={{ color: theme.color }} />
                Architecture
              </button>

              {project.source_code_link && (
                <a
                  href={project.source_code_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="px-3.5 py-2 rounded-lg bg-[#0D0F13] hover:bg-[#191E28] border border-white/[0.09] hover:border-white/[0.2] text-[#F5F7FA] text-xs font-medium transition-all flex items-center gap-1.5"
                >
                  <Github className="w-3.5 h-3.5 text-[#9299A6]" />
                  Source
                </a>
              )}

              {project.demo_link && (
                <a
                  href={project.demo_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="px-3.5 py-2 rounded-lg bg-[#F5F7FA] hover:bg-white text-[#08090B] text-xs font-semibold transition-all flex items-center gap-1.5"
                >
                  Live Demo
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </SpotlightCard>
    </motion.article>
  );
};

const CompactProjectCard = ({ project, theme, onSelect }) => {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <SpotlightCard
        onClick={() => onSelect(project)}
        className="h-full cursor-pointer"
      >
        <div className="h-full flex flex-col">
          {/* Preview Frame */}
          <div className="p-3.5 pb-0 bg-[#0D0F13]/90 border-b border-white/[0.06]">
            <div className="rounded-t-xl overflow-hidden border border-b-0 border-white/[0.08] bg-[#08090B]">
              <div className="aspect-[16/10] w-full overflow-hidden relative">
                <img
                  src={project.image}
                  alt={`${project.name} preview`}
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover/spotlight:scale-[1.04] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08090B]/50 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-5">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#9299A6]">
                  {project.categories.join(" · ")}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelect(project);
                  }}
                  className="font-mono text-[10px] opacity-80 hover:opacity-100 group-hover/spotlight:opacity-100 transition-opacity flex items-center gap-1"
                  style={{ color: theme.color }}
                >
                  <Layers className="w-3 h-3" />
                  Specs
                </button>
              </div>

              <h3 className="font-display text-lg font-semibold text-[#F5F7FA] tracking-tight">
                {project.name}
              </h3>
              <p className="text-xs text-[#656D7A] mt-0.5">{project.subtitle}</p>

              <p className="text-sm text-[#9299A6] leading-relaxed mt-3 line-clamp-3">
                {project.description}
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {project.tags.slice(0, 4).map((tag) => (
                  <span
                    key={`${project.name}-${tag.name}`}
                    className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#0D0F13] border border-white/[0.07] text-[#9299A6]"
                  >
                    {tag.name}
                  </span>
                ))}
                {project.tags.length > 4 && (
                  <span className="font-mono text-[10px] text-[#656D7A] self-center px-1">
                    +{project.tags.length - 4}
                  </span>
                )}
              </div>

              <div className="pt-3.5 border-t border-white/[0.07] flex items-center justify-between text-xs">
                {project.source_code_link ? (
                  <a
                    href={project.source_code_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="text-[#9299A6] hover:text-[#F5F7FA] font-medium flex items-center gap-1.5 transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    Source Code
                  </a>
                ) : (
                  <span className="font-mono text-[11px] text-[#656D7A]">
                    Private Codebase
                  </span>
                )}

                {project.demo_link ? (
                  <a
                    href={project.demo_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="font-semibold flex items-center gap-1 transition-colors hover:opacity-85"
                    style={{ color: theme.color }}
                  >
                    Live Demo
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span className="font-mono text-[11px] text-[#656D7A]">
                    Repository
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </SpotlightCard>
    </motion.article>
  );
};

const Works = () => {
  const { theme } = useTheme();
  const [activeTab, setActiveTab] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = projects.filter((project) => {
    if (activeTab === "All") return true;
    if (activeTab === "Featured") return project.featured;
    return project.categories.includes(activeTab);
  });

  const featuredList = filteredProjects.filter((p) => p.featured);
  const secondaryList = filteredProjects.filter((p) => !p.featured);

  return (
    <div className="w-full">
      {/* Slide-over Architecture & Case Study Drawer */}
      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Header & Filter Controls */}
      <motion.div
        variants={textVariant()}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
      >
        <div>
          <p className={styles.sectionEyebrow}>02 / SELECTED WORK</p>
          <h2 className={`${styles.sectionHeadText} mt-2.5`}>
            Engineering Projects
          </h2>
          <p className={`${styles.sectionDescText} mt-3`}>
            End-to-end AI systems, real-time collaborative workspaces, and
            full-stack products. Click any project to inspect its architecture.
          </p>
        </div>

        {/* Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#12151B] border border-white/[0.08] self-start md:self-auto"
        >
          {categories.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab)}
                className={`relative px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  isActive
                    ? "text-[#F5F7FA]"
                    : "text-[#9299A6] hover:text-[#F5F7FA]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="projectFilterPill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-white/[0.09] border border-white/[0.08]"
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Featured Editorial Showcase */}
      {featuredList.length > 0 && (
        <div className="space-y-6">
          <AnimatePresence mode="popLayout">
            {featuredList.map((project, idx) => (
              <FeaturedProjectCard
                key={project.name}
                project={project}
                index={idx}
                theme={theme}
                onSelect={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Secondary Bento Grid */}
      {secondaryList.length > 0 && (
        <motion.div
          layout
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ${
            featuredList.length > 0 ? "mt-6" : ""
          }`}
        >
          <AnimatePresence mode="popLayout">
            {secondaryList.map((project) => (
              <CompactProjectCard
                key={project.name}
                project={project}
                theme={theme}
                onSelect={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* GitHub Archive Callout */}
      <SpotlightCard className="mt-10 bg-[#12151B] p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#141820] border border-white/[0.1] flex items-center justify-center text-[#F5F7FA] shrink-0">
              <Github className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display text-base sm:text-lg font-semibold text-[#F5F7FA]">
                Explore more repositories &amp; experiments
              </h3>
              <p className="text-xs sm:text-sm text-[#9299A6] mt-0.5">
                30+ open-source repositories, pull requests, and algorithmic
                implementations on GitHub.
              </p>
            </div>
          </div>

          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-xl bg-[#141820] hover:bg-[#191E28] border border-white/[0.1] hover:border-white/[0.2] text-[#F5F7FA] text-xs font-semibold transition-all inline-flex items-center justify-center gap-1.5 shrink-0"
          >
            View GitHub
            <ArrowUpRight className="w-4 h-4 text-[#9299A6]" />
          </a>
        </div>
      </SpotlightCard>
    </div>
  );
};

export default SectionWrapper(Works, "work");
