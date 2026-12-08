import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { profile } from "../constants";
import { handleHireMeClick } from "../utils/email";
import { textVariant } from "../utils/motion";
import { useTheme } from "../context/ThemeContext";
import SpotlightCard from "./SpotlightCard";
import {
  Mail,
  Copy,
  Check,
  MapPin,
  Clock,
  ArrowUpRight,
  Send,
} from "lucide-react";
import { FaLinkedin, FaGithub, FaXTwitter, FaCode } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";

const channels = [
  {
    href: profile.socials.linkedin,
    icon: <FaLinkedin className="w-4 h-4" />,
    title: "LinkedIn",
    handle: "in/pratyaksh-989922256",
    desc: "Connect professionally and discuss SDE & AI opportunities",
  },
  {
    href: profile.socials.github,
    icon: <FaGithub className="w-4 h-4" />,
    title: "GitHub",
    handle: "github.com/PRATYAKSH15",
    desc: "Explore 30+ repositories, AI pipelines, and open-source work",
  },
  {
    href: profile.socials.leetcode,
    icon: <SiLeetcode className="w-4 h-4" />,
    title: "LeetCode",
    handle: "leetcode.com/PRATYAKSH1594",
    desc: "700+ Data Structures & Algorithms problems solved",
  },
  {
    href: profile.resumeUrl,
    icon: <ArrowUpRight className="w-4 h-4" />,
    title: "Resume / CV",
    handle: "PDF · Google Drive",
    desc: "Overview of engineering experience, education, and credentials",
  },
  {
    href: profile.socials.twitter,
    icon: <FaXTwitter className="w-4 h-4" />,
    title: "X (Twitter)",
    handle: "@Pratyaksh_1509",
    desc: "Notes on AI systems, full-stack architecture, and building",
  },
  {
    href: profile.socials.code360,
    icon: <FaCode className="w-4 h-4" />,
    title: "Code360",
    handle: "Coding Ninjas Profile",
    desc: "DSA Certificate of Excellence and competitive challenges",
  },
];

const Contact = () => {
  const { theme } = useTheme();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="w-full">
      {/* Copy Notification Toast */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#141820] text-[#F5F7FA] px-4 py-2.5 rounded-xl shadow-modal flex items-center gap-2 text-xs font-medium border border-white/[0.12]"
          >
            <Check className="w-4 h-4 text-emerald-400" />
            <span>Copied {profile.email}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Editorial Contact Heading */}
      <motion.div variants={textVariant()} className="mb-12 max-w-3xl">
        <p className={styles.sectionEyebrow}>05 / CONTACT</p>
        <h2 className="font-display text-[#F5F7FA] font-semibold tracking-[-0.03em] text-3xl sm:text-5xl leading-[1.1] mt-3">
          Have an interesting idea?{" "}
          <span className="text-accent-gradient">
            Let&apos;s build something meaningful.
          </span>
        </h2>
        <p className="mt-4 text-[#9299A6] text-sm sm:text-base leading-relaxed max-w-2xl">
          Open to full-time Software Engineering, AI Engineering roles, and
          impactful product collaborations. Reach out directly via email or any
          channel below.
        </p>
      </motion.div>

      {/* Direct Email Spotlight Card */}
      <div className="rounded-2xl bg-[#141820] border border-white/[0.09] p-6 sm:p-8 shadow-surface mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <div
              className="w-12 h-12 rounded-xl bg-[#0D0F13] border border-white/[0.1] flex items-center justify-center shrink-0"
              style={{ color: theme.color }}
            >
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#656D7A] mb-1">
                Direct Email
              </p>
              <p className="font-display text-lg sm:text-2xl font-semibold text-[#F5F7FA] tracking-tight break-all">
                {profile.email}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="px-4 py-2.5 rounded-xl bg-[#0D0F13] hover:bg-[#191E28] border border-white/[0.1] hover:border-white/[0.2] text-[#F5F7FA] text-xs font-medium transition-all flex items-center gap-1.5"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#9299A6]" />
                  <span>Copy Email</span>
                </>
              )}
            </button>

            <a
              href={`mailto:${profile.email}`}
              onClick={handleHireMeClick}
              className="px-5 py-2.5 rounded-xl bg-[#F5F7FA] hover:bg-white text-[#08090B] text-xs font-semibold transition-all flex items-center gap-1.5 active:scale-[0.98]"
            >
              <Send className="w-3.5 h-3.5" />
              Send Email
            </a>
          </div>
        </div>

        {/* Status Metadata Bar */}
        <div className="mt-6 pt-5 border-t border-white/[0.06] grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#9299A6]">
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-[#656D7A]" />
            <span>
              Response time:{" "}
              <strong className="text-[#F5F7FA] font-medium">&lt; 24 hours</strong>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-[#656D7A]" />
            <span>
              Location:{" "}
              <strong className="text-[#F5F7FA] font-medium">
                {profile.location}
              </strong>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
            <span>
              Status:{" "}
              <strong className="text-emerald-400 font-medium">
                Open for hiring
              </strong>
            </span>
          </div>
        </div>
      </div>

      {/* Social & Profile Channels Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {channels.map((ch) => (
          <SpotlightCard key={ch.title} className="p-5">
            <a
              href={ch.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group h-full flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3.5">
                  <span className="w-9 h-9 rounded-lg bg-[#0D0F13] border border-white/[0.08] flex items-center justify-center text-[#9299A6] group-hover:text-[#F5F7FA] transition-colors">
                    {ch.icon}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#656D7A] group-hover:text-[#F5F7FA] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>

                <h3 className="font-display text-base font-semibold text-[#F5F7FA]">
                  {ch.title}
                </h3>
                <p className="font-mono text-[11px] text-[#656D7A] mt-0.5 truncate">
                  {ch.handle}
                </p>
                <p className="text-xs text-[#9299A6] leading-relaxed mt-2.5">
                  {ch.desc}
                </p>
              </div>
            </a>
          </SpotlightCard>
        ))}
      </div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
