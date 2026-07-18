import { motion } from "framer-motion";

export default function Eyebrow({ children }) {
  return (
    <div className="flex items-center gap-3 mb-4 select-none">
      <motion.span
        initial={{ opacity: 0, scale: 0.9, y: 5 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 100, damping: 10 }}
        className="font-display text-caption tracking-[0.2em] uppercase px-2.5 py-1 border rounded-sm font-semibold"
        style={{
          color: "var(--color-accent)",
          borderColor: "var(--color-accent-dim)",
          backgroundColor: "rgba(34,211,238,0.03)",
        }}
      >
        § {children}
      </motion.span>
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="h-px flex-1 max-w-[80px] origin-left"
        style={{ backgroundColor: "var(--color-border)" }}
      />
    </div>
  );
}
