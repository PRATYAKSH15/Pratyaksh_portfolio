import { motion } from "framer-motion";
import { styles } from "../styles";
import { experiences } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import { useTheme } from "../context/ThemeContext";
import SpotlightCard from "./SpotlightCard";

const ExperienceRow = ({ experience, index, theme }) => {
  return (
    <motion.article
      variants={fadeIn("up", "tween", index * 0.08, 0.45)}
      className="group relative pl-7 sm:pl-10 pb-10 last:pb-0"
    >
      {/* Vertical Timeline Rail */}
      <div className="absolute left-[7px] top-3 bottom-0 w-px bg-white/[0.08] group-last:hidden" />

      {/* Node Dot */}
      <span
        className="absolute left-0 top-2.5 w-[15px] h-[15px] rounded-full bg-[#08090B] border-2 flex items-center justify-center transition-transform duration-200 group-hover:scale-110"
        style={{ borderColor: theme.color }}
      >
        <span
          className="w-1.5 h-1.5 rounded-full"
          style={{ backgroundColor: theme.color }}
        />
      </span>

      {/* Editorial Card */}
      <SpotlightCard className="p-6 sm:p-7">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Left Metadata Column */}
          <div className="md:col-span-4 flex flex-col justify-between gap-4 md:border-r md:border-white/[0.06] md:pr-6">
            <div className="flex items-start gap-3.5">
              <div
                className="w-11 h-11 rounded-xl border border-white/[0.1] p-1.5 flex items-center justify-center shrink-0 overflow-hidden"
                style={{ backgroundColor: experience.iconBg || "#0D0F13" }}
              >
                <img
                  src={experience.icon}
                  alt={experience.company_name}
                  className="w-full h-full object-contain rounded-md"
                />
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-base font-semibold text-[#F5F7FA] leading-snug">
                  {experience.company_name}
                </h3>
                <p className="text-xs text-[#9299A6] mt-0.5">
                  {experience.location}
                </p>
              </div>
            </div>

            <div>
              <span className="inline-block font-mono text-[11px] text-[#9299A6] px-2.5 py-1 rounded-md bg-[#0D0F13] border border-white/[0.07]">
                {experience.date}
              </span>
            </div>
          </div>

          {/* Right Impact & Stack Column */}
          <div className="md:col-span-8 flex flex-col justify-between gap-5">
            <div>
              <h4 className="font-display text-lg sm:text-xl font-semibold text-[#F5F7FA] tracking-tight mb-3.5">
                {experience.title}
              </h4>

              <ul className="space-y-2.5">
                {experience.points.map((point, idx) => (
                  <li
                    key={`${experience.company_name}-pt-${idx}`}
                    className="flex items-start gap-3 text-sm text-[#9299A6] leading-relaxed"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                      style={{ backgroundColor: theme.color }}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Tags */}
            {experience.tags?.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/[0.06]">
                {experience.tags.map((tag) => (
                  <span
                    key={`${experience.company_name}-${tag}`}
                    className="font-mono text-[11px] px-2.5 py-0.5 rounded-md bg-[#0D0F13] border border-white/[0.07] text-[#9299A6]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </SpotlightCard>
    </motion.article>
  );
};

const Experience = () => {
  const { theme } = useTheme();

  return (
    <div className="w-full">
      <motion.div variants={textVariant()} className="mb-12">
        <p className={styles.sectionEyebrow}>01 / EXPERIENCE</p>
        <h2 className={`${styles.sectionHeadText} mt-2.5`}>
          Work Experience
        </h2>
        <p className={`${styles.sectionDescText} mt-3`}>
          Shipping production AI systems, scalable full-stack architectures,
          and open-source engineering across industry and selective programs.
        </p>
      </motion.div>

      <div className="relative">
        {experiences.map((experience, index) => (
          <ExperienceRow
            key={`${experience.company_name}-${index}`}
            experience={experience}
            index={index}
            theme={theme}
          />
        ))}
      </div>
    </div>
  );
};

export default SectionWrapper(Experience, "experience");
