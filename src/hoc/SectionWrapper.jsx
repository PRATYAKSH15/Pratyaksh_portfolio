import { motion } from "framer-motion";
import { styles } from "../styles";
import { staggerContainer } from "../utils/motion";

const SectionWrapper = (Component, idName) =>
  function HOC() {
    return (
      <motion.section
        id={idName}
        variants={staggerContainer(0.08, 0.05)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.06 }}
        className={`${styles.padding} max-w-6xl mx-auto relative z-10 scroll-mt-20`}
      >
        <Component />
      </motion.section>
    );
  };

export default SectionWrapper;
