export const textVariant = (delay = 0) => ({
  hidden: {
    y: 16,
    opacity: 0,
  },
  show: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.55,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  },
});

export const fadeIn = (direction = "up", type = "tween", delay = 0, duration = 0.5) => ({
  hidden: {
    x: direction === "left" ? 24 : direction === "right" ? -24 : 0,
    y: direction === "up" ? 20 : direction === "down" ? -20 : 0,
    opacity: 0,
  },
  show: {
    x: 0,
    y: 0,
    opacity: 1,
    transition: {
      type,
      delay,
      duration,
      ease: [0.22, 1, 0.36, 1],
    },
  },
});

export const staggerContainer = (staggerChildren = 0.08, delayChildren = 0) => ({
  hidden: {},
  show: {
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
});
