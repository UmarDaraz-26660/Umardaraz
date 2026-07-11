import { motion } from "framer-motion";
import { skills } from "../data/portfolio.js";
import Eyebrow from "./Eyebrow.jsx";
import Reveal from "./Reveal.jsx";

const categoryColors = {
  Languages:          { text: "#22d3ee" },
  Frontend:           { text: "#a78bfa" },
  Backend:            { text: "#34d399" },
  Databases:          { text: "#fb923c" },
  Deployment:         { text: "#38bdf8" },
  "AI & Automation":  { text: "#f472b6" },
  Tools:              { text: "#facc15" },
};

export default function Skills() {
  return (
    <section id="skills" className="px-4 sm:px-6 py-20 sm:py-28 border-t" style={{ borderColor: "var(--color-border)" }}>
      <div className="max-w-5xl mx-auto">
        <Reveal direction="up" type="spring">
          <Eyebrow>04 — skills</Eyebrow>
        </Reveal>
        <Reveal direction="up" delay={50} type="spring">
          <h2 className="font-display font-semibold text-2xl sm:text-3xl md:text-4xl mb-4 tracking-tight">
            Toolbox
          </h2>
        </Reveal>
        <Reveal direction="up" delay={100}>
          <p className="mb-10 sm:mb-14 max-w-lg text-sm sm:text-base" style={{ color: "var(--color-muted)" }}>
            Technologies and tools I use to design, build, and ship production applications.
          </p>
        </Reveal>

        {/* 1 col mobile → 2 col sm → 3 col lg */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {skills.map((group, i) => {
            const colors = categoryColors[group.category] || { text: "var(--color-accent)" };
            return (
              <Reveal key={group.category} direction="scale" delay={i * 80} type="spring">
                <div
                  className="p-4 sm:p-5 rounded-sm border h-full transition-all duration-300 hover:border-[var(--color-accent-dim)] hover:shadow-[0_8px_30px_rgba(34,211,238,0.04)]"
                  style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
                >
                  <div className="flex items-center gap-2 mb-3 sm:mb-4">
                    <span className="w-2 h-2 rounded-full shrink-0 pulse-dot" style={{ backgroundColor: colors.text }} />
                    <h3 className="font-mono text-[10px] sm:text-xs uppercase tracking-wider" style={{ color: colors.text }}>
                      {group.category}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {group.items.map((item, tagIdx) => (
                      <motion.span
                        key={item}
                        initial={{ opacity: 0, scale: 0.7 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          type: "spring",
                          stiffness: 140,
                          damping: 10,
                          delay: i * 0.05 + tagIdx * 0.03,
                        }}
                        className="skill-tag text-xs sm:text-sm px-2 sm:px-3 py-1 sm:py-1.5 rounded-sm border cursor-default"
                        style={{ borderColor: "var(--color-border)", color: "var(--color-text)", backgroundColor: "transparent" }}
                      >
                        {item}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
