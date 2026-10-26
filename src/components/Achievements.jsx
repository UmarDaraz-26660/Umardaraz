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
          <h2 className="text-section-title mb-10 sm:mb-14">
            Highlights &amp; recognition
          </h2>
        </Reveal>

        <div className="space-y-3 sm:space-y-4">
          {achievements.map((item, i) => {
            const isObj = typeof item === "object";
            const title = isObj ? item.title : item;
            const description = isObj ? item.description : null;
            const badge = isObj ? item.badge : null;

            return (
              <Reveal key={title || i} direction="right" delay={i * 80} type="spring">
                <motion.div
                  whileHover={{ x: 8 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="group flex items-start gap-3 sm:gap-4 p-4 sm:p-5 rounded-sm border transition-all hover:border-[var(--color-accent-dim)] hover:shadow-[0_8px_30px_rgba(34,211,238,0.03)] cursor-default"
                  style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
                >
                  <div
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-sm flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-[rgba(255,107,74,0.18)] group-hover:scale-110"
                    style={{ backgroundColor: "rgba(255,107,74,0.10)", color: "var(--color-coral)" }}
                  >
                    <Trophy size={16} className="transition-transform duration-300 group-hover:rotate-12" />
                  </div>
                  <div className="w-full">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <div className="text-small-text font-semibold transition-colors duration-300 group-hover:text-[var(--color-text)]" style={{ color: "var(--color-text)" }}>
                        {title}
                      </div>
                      {badge && (
                        <span
                          className="text-caption font-semibold px-2 py-0.5 rounded-sm font-mono text-[10px]"
                          style={{ backgroundColor: "rgba(34,211,238,0.1)", color: "var(--color-accent)" }}
                        >
                          {badge}
                        </span>
                      )}
                    </div>
                    {description && (
                      <p className="text-small-text transition-colors duration-300 group-hover:text-[var(--color-muted)]" style={{ color: "var(--color-muted)" }}>
                        {description}
                      </p>
                    )}
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
