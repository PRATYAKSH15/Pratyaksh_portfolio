import { useState } from "react";
import { motion } from "framer-motion";
import { profile, heroStats } from "../constants";
import { mypic } from "../assets";
import { useTheme } from "../context/ThemeContext";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  MapPin,
  Terminal,
} from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter, FaCode } from "react-icons/fa6";
import {
  SiLeetcode,
  SiNextdotjs,
  SiTypescript,
  SiReact,
  SiFastapi,
  SiPython,
  SiLangchain,
  SiPostgresql,
  SiMongodb,
  SiDocker,
  SiPytorch,
} from "react-icons/si";

const coreStackStrip = [
  { name: "Next.js", icon: <SiNextdotjs className="w-4 h-4" /> },
  { name: "TypeScript", icon: <SiTypescript className="w-4 h-4" /> },
  { name: "React", icon: <SiReact className="w-4 h-4" /> },
  { name: "FastAPI", icon: <SiFastapi className="w-4 h-4" /> },
  { name: "Python", icon: <SiPython className="w-4 h-4" /> },
  { name: "LangChain", icon: <SiLangchain className="w-4 h-4" /> },
  { name: "PostgreSQL", icon: <SiPostgresql className="w-4 h-4" /> },
  { name: "MongoDB", icon: <SiMongodb className="w-4 h-4" /> },
  { name: "Docker", icon: <SiDocker className="w-4 h-4" /> },
  { name: "PyTorch", icon: <SiPytorch className="w-4 h-4" /> },
];

const socialLinks = [
  { name: "GitHub", href: profile.socials.github, icon: <FaGithub className="w-4 h-4" /> },
  { name: "LinkedIn", href: profile.socials.linkedin, icon: <FaLinkedin className="w-4 h-4" /> },
  { name: "LeetCode", href: profile.socials.leetcode, icon: <SiLeetcode className="w-4 h-4" /> },
  { name: "Code360", href: profile.socials.code360, icon: <FaCode className="w-4 h-4" /> },
  { name: "X", href: profile.socials.twitter, icon: <FaXTwitter className="w-4 h-4" /> },
];

const Hero = () => {
  const { theme } = useTheme();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollToProjects = () => {
    const el = document.getElementById("work");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative w-full pt-28 sm:pt-32 pb-12 sm:pb-16 px-5 sm:px-10"
    >
      <div className="max-w-6xl mx-auto">
        {/* Asymmetric 12-Column Hero Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Headline & Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Status & Location Metadata Pill */}
            <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1.5 px-3 py-1.5 rounded-full bg-[#12151B] border border-white/[0.08] text-xs text-[#9299A6] mb-7">
              <span className="inline-flex items-center gap-2 text-[#F5F7FA] font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                {profile.availability}
              </span>
              <span className="text-white/15 hidden xs:inline">•</span>
              <span className="inline-flex items-center gap-1 text-[#9299A6]">
                <MapPin className="w-3 h-3 text-[#656D7A]" />
                {profile.location}
              </span>
            </div>

            {/* Mono Introduction Eyebrow */}
            <p
              className="font-mono text-xs sm:text-[13px] uppercase tracking-[0.22em] mb-3.5"
              style={{ color: theme.color }}
            >
              HELLO, I&apos;M PRATYAKSH
            </p>

            {/* Primary Display Headline */}
            <h1 className="font-display text-[#F5F7FA] font-semibold tracking-[-0.035em] text-4xl sm:text-5xl lg:text-[56px] leading-[1.06]">
              Building{" "}
              <span className="text-accent-gradient">intelligent products</span>{" "}
              through code, creativity &amp; engineering.
            </h1>

            {/* Supporting Engineering Bio */}
            <p className="mt-5 text-[#9299A6] text-base sm:text-[17px] leading-[1.65] max-w-2xl">
              Software Engineer &amp; AI Builder ({profile.education}).{" "}
              <span className="text-[#F5F7FA] font-medium">
                {profile.currentStatus}
              </span>{" "}
              shipping production RAG workflows, agentic AI pipelines, and
              scalable full-stack applications with Next.js, FastAPI, and
              LangChain. Selected for{" "}
              <span className="text-[#F5F7FA] font-medium">
                Amazon ML Summer School
              </span>{" "}
              (top 5% of 65,000+ applicants).
            </p>

            {/* Primary CTA Row */}
            <div className="mt-8 flex flex-wrap items-center gap-3 w-full">
              <button
                type="button"
                onClick={scrollToProjects}
                className="px-5 py-2.5 rounded-xl bg-[#F5F7FA] hover:bg-white text-[#08090B] text-sm font-semibold transition-all duration-200 flex items-center gap-2 active:scale-[0.98]"
              >
                Explore Projects
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-[#141820] hover:bg-[#191E28] border border-white/[0.1] hover:border-white/[0.2] text-[#F5F7FA] text-sm font-medium transition-all duration-200 flex items-center gap-1.5"
              >
                Resume
                <ArrowUpRight className="w-4 h-4 text-[#9299A6]" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="px-3.5 py-2.5 rounded-xl bg-[#12151B] hover:bg-[#141820] border border-white/[0.08] hover:border-white/[0.16] text-[#9299A6] hover:text-[#F5F7FA] font-mono text-xs transition-all flex items-center gap-2"
                title="Copy email address"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#656D7A]" />
                    <span className="hidden sm:inline">{profile.email}</span>
                    <span className="sm:hidden">Email</span>
                  </>
                )}
              </button>
            </div>

            {/* Social Row */}
            <div className="mt-7 flex items-center gap-2">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.name}
                  title={link.name}
                  className="p-2.5 rounded-lg bg-[#12151B] hover:bg-[#141820] border border-white/[0.08] hover:border-white/[0.18] text-[#9299A6] hover:text-[#F5F7FA] transition-all duration-200"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Engineering Profile & Telemetry Surface */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 w-full"
          >
            <div className="rounded-2xl bg-[#12151B] border border-white/[0.09] shadow-surface overflow-hidden">
              {/* Top Window Strip */}
              <div className="px-4 py-3 border-b border-white/[0.07] bg-[#0D0F13] flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-[11px] text-[#9299A6]">
                  <Terminal className="w-3.5 h-3.5" style={{ color: theme.color }} />
                  <span>engineer.profile</span>
                </div>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/[0.05] border border-white/[0.08] text-[#9299A6]">
                  v2026
                </span>
              </div>

              {/* Profile Header */}
              <div className="p-5 sm:p-6">
                <div className="flex items-center gap-4 pb-5 border-b border-white/[0.07]">
                  <div className="relative w-16 h-16 rounded-xl overflow-hidden border border-white/[0.12] bg-[#141820] shrink-0">
                    <img
                      src={mypic}
                      alt="Pratyaksh"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-display text-lg font-semibold text-[#F5F7FA] tracking-tight">
                      {profile.name}
                    </h2>
                    <p className="text-xs text-[#9299A6] mt-0.5 truncate">
                      {profile.role}
                    </p>
                    <p className="font-mono text-[11px] text-[#656D7A] mt-1 truncate">
                      {profile.education}
                    </p>
                  </div>
                </div>

                {/* 2x2 Key Engineering Metrics */}
                <div className="grid grid-cols-2 gap-3 mt-5">
                  {heroStats.map((item) => (
                    <div
                      key={item.label}
                      className="p-3.5 rounded-xl bg-[#141820] border border-white/[0.07] hover:border-white/[0.14] transition-colors"
                    >
                      <p
                        className="font-display text-2xl font-semibold tracking-tight"
                        style={{ color: theme.color }}
                      >
                        {item.value}
                      </p>
                      <p className="text-[11px] text-[#9299A6] mt-1 leading-snug">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Core Focus Strip */}
                <div className="mt-5 pt-4 border-t border-white/[0.07] flex items-center justify-between gap-2 text-[11px] font-mono text-[#656D7A]">
                  <span>Focus</span>
                  <span className="text-[#9299A6] text-right truncate">
                    RAG · Agentic AI · Full-Stack Systems
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Compact Technology & Expertise Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="mt-14 sm:mt-16 pt-8 border-t border-white/[0.07]"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#656D7A] shrink-0">
              Core Stack
            </span>
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              {coreStackStrip.map((tech) => (
                <div
                  key={tech.name}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#12151B] border border-white/[0.07] text-[#9299A6] hover:text-[#F5F7FA] hover:border-white/[0.15] transition-colors text-xs font-medium"
                >
                  <span className="text-[#9299A6]">{tech.icon}</span>
                  <span>{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
