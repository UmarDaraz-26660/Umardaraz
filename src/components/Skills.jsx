import { motion } from "framer-motion";
import { skills } from "../data/portfolio.js";
import Eyebrow from "./Eyebrow.jsx";
import Reveal from "./Reveal.jsx";
import { Code2, Layout, Server, Database, Cloud, Bot, Wrench } from "lucide-react";

const categoryThemes = {
  Languages: {
    accent: "#22d3ee",
    border: "rgba(34, 211, 238, 0.45)",
    hoverBorder: "#22d3ee",
    bg: "rgba(34, 211, 238, 0.12)",
    glow: "rgba(34, 211, 238, 0.3)",
    icon: Code2,
  },
  Frontend: {
    accent: "#a78bfa",
    border: "rgba(167, 139, 250, 0.45)",
    hoverBorder: "#a78bfa",
    bg: "rgba(167, 139, 250, 0.12)",
    glow: "rgba(167, 139, 250, 0.3)",
    icon: Layout,
  },
  Backend: {
    accent: "#34d399",
    border: "rgba(52, 211, 153, 0.45)",
    hoverBorder: "#34d399",
    bg: "rgba(52, 211, 153, 0.12)",
    glow: "rgba(52, 211, 153, 0.3)",
    icon: Server,
  },
  Databases: {
    accent: "#fb923c",
    border: "rgba(251, 146, 60, 0.45)",
    hoverBorder: "#fb923c",
    bg: "rgba(251, 146, 60, 0.12)",
    glow: "rgba(251, 146, 60, 0.3)",
    icon: Database,
  },
  Deployment: {
    accent: "#38bdf8",
    border: "rgba(56, 189, 248, 0.45)",
    hoverBorder: "#38bdf8",
    bg: "rgba(56, 189, 248, 0.12)",
    glow: "rgba(56, 189, 248, 0.3)",
    icon: Cloud,
  },
  "AI & Automation": {
    accent: "#f472b6",
    border: "rgba(244, 114, 182, 0.45)",
    hoverBorder: "#f472b6",
    bg: "rgba(244, 114, 182, 0.12)",
    glow: "rgba(244, 114, 182, 0.3)",
    icon: Bot,
  },
  Tools: {
    accent: "#facc15",
    border: "rgba(250, 204, 21, 0.45)",
    hoverBorder: "#facc15",
    bg: "rgba(250, 204, 21, 0.12)",
    glow: "rgba(250, 204, 21, 0.3)",
    icon: Wrench,
  },
};

export default function Skills() {
  return (
    <section id="skills" className="px-4 sm:px-6 py-20 sm:py-28 border-t" style={{ borderColor: "var(--color-border)" }}>
      <div className="max-w-5xl mx-auto">
        <Reveal direction="up" type="spring">
          <Eyebrow>04 — skills</Eyebrow>
        </Reveal>
        <Reveal direction="up" delay={50} type="spring">
          <h2 className="text-section-title mb-4">
            Toolbox &amp; Technologies
          </h2>
        </Reveal>
        <Reveal direction="up" delay={100}>
          <p className="text-body-text max-w-lg mb-10 sm:mb-14" style={{ color: "var(--color-muted)" }}>
            Interactive stack of frameworks, languages, databases, and AI tooling I use to architect and ship production applications.
          </p>
        </Reveal>

        {/* 1 col mobile → 2 col sm → 3 col lg */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {skills.map((group, i) => {
            const isFeatured = group.category === "AI & Automation";
            const theme = categoryThemes[group.category] || {
              accent: "var(--color-accent)",
              border: "var(--color-border)",
              hoverBorder: "var(--color-accent)",
              bg: "rgba(34,211,238,0.1)",
              glow: "rgba(34,211,238,0.25)",
              icon: Code2,
            };
            const Icon = theme.icon;

            return (
              <Reveal
                key={group.category}
                className={isFeatured ? "sm:col-span-2 lg:col-span-3 h-full" : "h-full"}
                direction="scale"
                delay={i * 70}
                type="spring"
              >
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="group relative p-4 sm:p-5 rounded-sm border h-full transition-all duration-300 flex flex-col overflow-hidden"
                  style={{
                    borderColor: "var(--color-border)",
                    backgroundColor: "var(--color-surface)",
                  }}
                >
                  {/* Subtle top ambient glow line on card hover */}
                  <div
                    className="absolute top-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{
                      backgroundColor: theme.accent,
                      boxShadow: `0 0 14px ${theme.accent}`,
                    }}
                  />

                  {/* Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2 sm:mb-2.5">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-7 h-7 rounded-sm flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                        style={{ backgroundColor: theme.bg, color: theme.accent }}
                      >
                        <Icon size={14} />
                      </div>
                      <div>
                        <h3
                          className="font-display text-caption uppercase tracking-wider font-semibold"
                          style={{ color: theme.accent }}
                        >
                          {group.category}
                        </h3>
                        {isFeatured && (
                          <p className="text-[11px] mt-0.5" style={{ color: "var(--color-muted-2)" }}>
                            Autonomous pipelines, prompt engineering &amp; LLM system development
                          </p>
                        )}
                      </div>
                    </div>
                    <span
                      className="text-[11px] font-mono px-2 py-0.5 rounded-sm border transition-colors shrink-0"
                      style={{
                        borderColor: "var(--color-border)",
                        color: "var(--color-muted-2)",
                        backgroundColor: "rgba(10, 20, 32, 0.4)",
                      }}
                    >
                      {group.items.length} tools
                    </span>
                  </div>

                  {/* Skills tags with interactive spring hover (naturally positioned below header, no empty space) */}
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-2.5 sm:mt-3">
                    {group.items.map((item, tagIdx) => (
                      <motion.span
                        key={item}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          type: "spring",
                          stiffness: 160,
                          damping: 12,
                          delay: i * 0.04 + tagIdx * 0.02,
                        }}
                        whileHover={{
                          y: -3,
                          scale: 1.06,
                          backgroundColor: theme.bg,
                          borderColor: theme.hoverBorder,
                          color: theme.accent,
                          boxShadow: `0 4px 14px ${theme.glow}`,
                        }}
                        whileTap={{ scale: 0.95 }}
                        className="text-caption font-semibold px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-sm border cursor-pointer select-none transition-all duration-200"
                        style={{
                          borderColor: "var(--color-border)",
                          color: "var(--color-text)",
                          backgroundColor: "rgba(10, 20, 32, 0.5)",
                        }}
                      >
                        {item}
                      </motion.span>
                    ))}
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
