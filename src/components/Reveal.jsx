import { motion } from "framer-motion";

export default function Reveal({
  children,
  delay = 0,
  className = "",
  direction = "up",
  duration = 0.8,
  type = "spring",
}) {
  const getVariants = () => {
    switch (direction) {
      case "up":
        return { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
      case "down":
        return { hidden: { opacity: 0, y: -30 }, visible: { opacity: 1, y: 0 } };
      case "left":
        return { hidden: { opacity: 0, x: 40 }, visible: { opacity: 1, x: 0 } };
      case "right":
        return { hidden: { opacity: 0, x: -40 }, visible: { opacity: 1, x: 0 } };
      case "scale":
        return { hidden: { opacity: 0, scale: 0.92 }, visible: { opacity: 1, scale: 1 } };
      case "fade":
        return { hidden: { opacity: 0 }, visible: { opacity: 1 } };
      default:
        return { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
    }
  };

  const springTransition = {
    type: "spring",
    stiffness: 70,
    damping: 15,
    mass: 0.8,
    delay: delay / 1000,
  };

  const tweenTransition = {
    type: "tween",
    ease: [0.22, 1, 0.36, 1],
    duration: duration,
    delay: delay / 1000,
  };

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={getVariants()}
      transition={type === "spring" ? springTransition : tweenTransition}
    >
      {children}
    </motion.div>
  );
}
