import { profile } from "../constants";
import { useTheme } from "../context/ThemeContext";
import { ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter, FaCode } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";

const footerSocials = [
  { name: "GitHub", href: profile.socials.github, icon: <FaGithub className="w-4 h-4" /> },
  { name: "LinkedIn", href: profile.socials.linkedin, icon: <FaLinkedin className="w-4 h-4" /> },
  { name: "LeetCode", href: profile.socials.leetcode, icon: <SiLeetcode className="w-4 h-4" /> },
  { name: "Code360", href: profile.socials.code360, icon: <FaCode className="w-4 h-4" /> },
  { name: "X", href: profile.socials.twitter, icon: <FaXTwitter className="w-4 h-4" /> },
];

const Footer = () => {
  const { theme } = useTheme();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full border-t border-white/[0.07] bg-[#08090B] py-10 px-5 sm:px-10 mt-10">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 pb-8 border-b border-white/[0.06]">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-base font-semibold text-[#F5F7FA]">
                pratyaksh<span style={{ color: theme.color }}>.</span>
              </span>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#12151B] border border-white/[0.08] text-[#9299A6]">
                Portfolio
              </span>
            </div>
            <p className="text-xs text-[#656D7A] mt-1.5">
              {profile.role} · Amazon MLSS Alumni · {profile.education}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {footerSocials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
                title={s.name}
                className="p-2 rounded-lg bg-[#12151B] hover:bg-[#141820] border border-white/[0.07] hover:border-white/[0.16] text-[#9299A6] hover:text-[#F5F7FA] transition-colors"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs text-[#656D7A]">
          <p>
            © {new Date().getFullYear()} {profile.name}. Built with React,
            Tailwind CSS &amp; Framer Motion.
          </p>

          <div className="flex items-center gap-4">
            <span className="hidden sm:inline font-mono text-[11px]">
              Press Ctrl + K for commands
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 font-medium text-[#9299A6] hover:text-[#F5F7FA] transition-colors"
            >
              Back to top <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
