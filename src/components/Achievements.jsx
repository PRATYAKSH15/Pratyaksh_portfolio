import { motion } from "framer-motion";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { achievements } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";
import { useTheme } from "../context/ThemeContext";
import SpotlightCard from "./SpotlightCard";
import { CheckCircle2 } from "lucide-react";

const Achievements = () => {
  const { theme } = useTheme();

  return (
    <div className="w-full">
      <motion.div variants={textVariant()} className="mb-12">
        <p className={styles.sectionEyebrow}>04 / CREDENTIALS</p>
        <h2 className={`${styles.sectionHeadText} mt-2.5`}>
          Honors &amp; Achievements
        </h2>
        <p className={`${styles.sectionDescText} mt-3`}>
          Verified rankings and selective engineering credentials across machine
          learning, national hiring challenges, and competitive programming.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {achievements.map((ach, idx) => (
          <motion.article
            key={ach.title}
            variants={fadeIn("up", "tween", idx * 0.06, 0.45)}
          >
            <SpotlightCard className="h-full p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/[0.06]">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-[11px] text-[#9299A6] mb-2">
                      <span>{ach.organization}</span>
                      <span className="text-white/20">•</span>
                      <span>{ach.date}</span>
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-[#F5F7FA] tracking-tight">
                      {ach.title}
                    </h3>
                  </div>

                  <div className="text-right shrink-0">
                    <p
                      className="font-display text-2xl sm:text-3xl font-semibold tracking-tight"
                      style={{ color: theme.color }}
                    >
                      {ach.stat}
                    </p>
                    <p className="font-mono text-[10px] text-[#656D7A] mt-0.5">
                      {ach.statLabel}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-[#9299A6] leading-relaxed mt-4">
                  {ach.description}
                </p>
              </div>

              <div className="flex items-center justify-between text-xs pt-2">
                <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-md bg-[#0D0F13] border border-white/[0.07] text-[#9299A6]">
                  {ach.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#9299A6] font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  Verified
                </span>
              </div>
            </SpotlightCard>
          </motion.article>
        ))}
      </div>
    </div>
  );
};

export default SectionWrapper(Achievements, "achievements");
