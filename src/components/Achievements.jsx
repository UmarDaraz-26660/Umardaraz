import { motion } from "framer-motion";
import { achievements } from "../data/portfolio.js";
import Eyebrow from "./Eyebrow.jsx";
import Reveal from "./Reveal.jsx";
import { Trophy } from "lucide-react";

export default function Achievements() {
  return (
    <section id="achievements" className="px-4 sm:px-6 py-20 sm:py-28 border-t" style={{ borderColor: "var(--color-border)" }}>
      <div className="max-w-4xl mx-auto">
        <Reveal direction="up" type="spring">
          <Eyebrow>05 — achievements</Eyebrow>
        </Reveal>
        <Reveal direction="up" delay={50} type="spring">
          <h2 className="font-display font-semibold text-2xl sm:text-3xl md:text-4xl mb-10 sm:mb-14 tracking-tight">
            Highlights &amp; recognition
          </h2>
        </Reveal>

        <div className="space-y-3 sm:space-y-4">
          {achievements.map((achievement, i) => (
            <Reveal key={i} direction="right" delay={i * 80} type="spring">
              <motion.div
                whileHover={{ x: 8 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group flex items-start gap-3 sm:gap-4 p-4 sm:p-5 rounded-sm border transition-all hover:border-[var(--color-accent-dim)] hover:shadow-[0_8px_30px_rgba(34,211,238,0.03)] cursor-default"
                style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
              >
                <div
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-sm flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-[rgba(255,107,74,0.18)] group-hover:scale-110"
                  style={{ backgroundColor: "rgba(255,107,74,0.10)", color: "var(--color-coral)" }}
                >
                  <Trophy size={14} className="transition-transform duration-300 group-hover:rotate-12" />
                </div>
                <p className="text-xs sm:text-sm leading-relaxed mt-0.5 transition-colors duration-300 group-hover:text-[var(--color-text)]" style={{ color: "var(--color-muted)" }}>
                  {achievement}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
