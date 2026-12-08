import { motion } from "framer-motion";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { fadeIn, textVariant } from "../utils/motion";
import { useTheme } from "../context/ThemeContext";
import SpotlightCard from "./SpotlightCard";
import {
  FaPython,
  FaJsSquare,
  FaReact,
  FaNodeJs,
  FaBrain,
  FaRobot,
  FaDatabase,
  FaComments,
  FaCode,
  FaServer,
  FaLayerGroup,
} from "react-icons/fa";
import {
  SiC,
  SiCplusplus,
  SiNextdotjs,
  SiExpress,
  SiFirebase,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiTensorflow,
  SiScikitlearn,
  SiNumpy,
  SiPytorch,
  SiLangchain,
  SiHuggingface,
  SiTypescript,
  SiFastapi,
  SiSupabase,
  SiDocker,
  SiTailwindcss,
  SiOpenai,
  SiRedux,
} from "react-icons/si";

const skillCategories = [
  {
    index: "01",
    category: "Generative AI & LLMs",
    icon: <FaBrain className="w-4 h-4" />,
    span: "lg:col-span-2",
    items: [
      { name: "RAG Pipelines", icon: <FaDatabase className="w-4 h-4 text-[#8B7CFF]" /> },
      { name: "Agentic AI", icon: <FaBrain className="w-4 h-4 text-[#55D6E8]" /> },
      { name: "LangChain", icon: <SiLangchain className="w-4 h-4 text-emerald-400" /> },
      { name: "OpenAI / LLMs", icon: <SiOpenai className="w-4 h-4 text-[#F5F7FA]" /> },
      { name: "Hugging Face", icon: <SiHuggingface className="w-4 h-4 text-amber-400" /> },
      { name: "NLP Systems", icon: <FaComments className="w-4 h-4 text-rose-400" /> },
    ],
  },
  {
    index: "02",
    category: "Frontend & Full Stack",
    icon: <FaLayerGroup className="w-4 h-4" />,
    span: "lg:col-span-2",
    items: [
      { name: "Next.js", icon: <SiNextdotjs className="w-4 h-4 text-[#F5F7FA]" /> },
      { name: "React.js", icon: <FaReact className="w-4 h-4 text-[#55D6E8]" /> },
      { name: "TypeScript", icon: <SiTypescript className="w-4 h-4 text-sky-400" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="w-4 h-4 text-cyan-400" /> },
      { name: "JavaScript", icon: <FaJsSquare className="w-4 h-4 text-amber-400" /> },
      { name: "Redux Toolkit", icon: <SiRedux className="w-4 h-4 text-[#8B7CFF]" /> },
    ],
  },
  {
    index: "03",
    category: "Backend & Cloud",
    icon: <FaServer className="w-4 h-4" />,
    span: "lg:col-span-2",
    items: [
      { name: "FastAPI", icon: <SiFastapi className="w-4 h-4 text-emerald-400" /> },
      { name: "Node.js", icon: <FaNodeJs className="w-4 h-4 text-emerald-400" /> },
      { name: "Express.js", icon: <SiExpress className="w-4 h-4 text-[#F5F7FA]" /> },
      { name: "Docker", icon: <SiDocker className="w-4 h-4 text-sky-400" /> },
      { name: "Supabase", icon: <SiSupabase className="w-4 h-4 text-emerald-400" /> },
      { name: "Firebase", icon: <SiFirebase className="w-4 h-4 text-amber-400" /> },
    ],
  },
  {
    index: "04",
    category: "Databases",
    icon: <FaDatabase className="w-4 h-4" />,
    span: "lg:col-span-2",
    items: [
      { name: "PostgreSQL", icon: <SiPostgresql className="w-4 h-4 text-sky-400" /> },
      { name: "MongoDB", icon: <SiMongodb className="w-4 h-4 text-emerald-400" /> },
      { name: "MySQL", icon: <SiMysql className="w-4 h-4 text-cyan-400" /> },
    ],
  },
  {
    index: "05",
    category: "Machine Learning & Data",
    icon: <FaRobot className="w-4 h-4" />,
    span: "lg:col-span-2",
    items: [
      { name: "PyTorch", icon: <SiPytorch className="w-4 h-4 text-rose-400" /> },
      { name: "TensorFlow", icon: <SiTensorflow className="w-4 h-4 text-orange-400" /> },
      { name: "scikit-learn", icon: <SiScikitlearn className="w-4 h-4 text-amber-400" /> },
      { name: "NumPy", icon: <SiNumpy className="w-4 h-4 text-sky-400" /> },
    ],
  },
  {
    index: "06",
    category: "Programming Languages",
    icon: <FaCode className="w-4 h-4" />,
    span: "lg:col-span-2",
    items: [
      { name: "C++", icon: <SiCplusplus className="w-4 h-4 text-sky-400" /> },
      { name: "Python", icon: <FaPython className="w-4 h-4 text-amber-400" /> },
      { name: "TypeScript", icon: <SiTypescript className="w-4 h-4 text-sky-400" /> },
      { name: "C", icon: <SiC className="w-4 h-4 text-[#9299A6]" /> },
    ],
  },
];

const Tech = () => {
  const { theme } = useTheme();

  return (
    <div className="w-full">
      <motion.div variants={textVariant()} className="mb-12">
        <p className={styles.sectionEyebrow}>03 / TECHNICAL STACK</p>
        <h2 className={`${styles.sectionHeadText} mt-2.5`}>
          Skills &amp; Technologies
        </h2>
        <p className={`${styles.sectionDescText} mt-3`}>
          Core languages, AI frameworks, and infrastructure tools used across
          production applications and ML workflows.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
        {skillCategories.map((cat, idx) => (
          <motion.div
            key={cat.category}
            variants={fadeIn("up", "tween", idx * 0.05, 0.45)}
            className={cat.span}
          >
            <SpotlightCard className="h-full p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-white/[0.06]">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-8 h-8 rounded-lg bg-[#0D0F13] border border-white/[0.08] flex items-center justify-center"
                      style={{ color: theme.color }}
                    >
                      {cat.icon}
                    </span>
                    <h3 className="font-display text-base font-semibold text-[#F5F7FA] tracking-tight">
                      {cat.category}
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] text-[#656D7A]">
                    {cat.index}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {cat.items.map((item) => (
                    <div
                      key={`${cat.category}-${item.name}`}
                      className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-[#0D0F13] border border-white/[0.06] hover:border-white/[0.15] text-[#F5F7FA] transition-colors"
                    >
                      <span className="shrink-0 flex items-center justify-center">
                        {item.icon}
                      </span>
                      <span className="text-xs font-medium text-[#9299A6] truncate">
                        {item.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default SectionWrapper(Tech, "tech");
