import { motion } from "framer-motion";
import { experience } from "../data/portfolio.js";
import Eyebrow from "./Eyebrow.jsx";
import Reveal from "./Reveal.jsx";
import { ExternalLink } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="px-4 sm:px-6 py-20 sm:py-28 border-t" style={{ borderColor: "var(--color-border)" }}>
      <div className="max-w-4xl mx-auto">
        <Reveal direction="up" type="spring">
          <Eyebrow>02 — experience</Eyebrow>
        </Reveal>
        <Reveal direction="up" delay={50} type="spring">
          <h2 className="text-section-title mb-10 sm:mb-14">
            Work history
          </h2>
        </Reveal>

        <div className="relative pl-6 sm:pl-8">
          {/* Animated vertical timeline line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-2 sm:left-2.5 top-2 bottom-2 w-px origin-top"
            style={{ backgroundColor: "var(--color-border)" }}
          />

          {experience.map((job, i) => (
            <div key={`${job.role}-${job.period}`} className="relative mb-10 sm:mb-14 last:mb-0 pl-4 sm:pl-6">
              {/* Timeline dot */}
              <motion.span
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 200, damping: 12, delay: i * 0.15 + 0.1 }}
                className="absolute left-2 sm:left-2.5 top-1.5 w-3.5 h-3.5 rounded-full border-2 z-10 -translate-x-1/2"
                style={{ backgroundColor: "var(--color-bg)", borderColor: "var(--color-accent)" }}
              />

              <Reveal direction="right" delay={i * 120} type="spring">
                <div className="flex flex-wrap items-center gap-2 mb-2 leading-none">
                  <span className="font-display text-caption font-semibold" style={{ color: "var(--color-accent)" }}>
                    {job.period}
                  </span>
                  {job.isCurrent && (
                    <span
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold"
                      style={{ backgroundColor: "rgba(74,222,128,0.12)", color: "var(--color-live)" }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full pulse-dot" style={{ backgroundColor: "var(--color-live)" }} />
                      Active Role
                    </span>
                  )}
                  {job.location && (
                    <span
                      className="px-2 py-0.5 rounded text-[10px] font-mono border"
                      style={{ borderColor: "var(--color-border)", color: "var(--color-muted-2)" }}
                    >
                      {job.location}
                    </span>
                  )}
                </div>

                <h3 className="text-case-heading mb-1.5 font-bold">{job.role}</h3>

                <p className="text-small-text mb-3 sm:mb-4 flex items-center gap-1.5 font-semibold" style={{ color: "var(--color-muted-2)" }}>
                  {job.companyUrl ? (
                    <a
                      href={job.companyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[var(--color-accent)] transition-colors"
                    >
                      {job.company}
                      <ExternalLink size={10} />
                    </a>
                  ) : (
                    job.company
                  )}
                </p>

                <ul className="space-y-1.5 sm:space-y-2">
                  {job.points.map((p, pIndex) => (
                    <motion.li
                      key={p}
                      initial={{ opacity: 0, x: 10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.12 + pIndex * 0.05 }}
                      className="flex gap-2 sm:gap-3 text-small-text"
                      style={{ color: "var(--color-muted)" }}
                    >
                      <span className="shrink-0 mt-0.5" style={{ color: "var(--color-accent)" }}>▸</span>
                      <span>{p}</span>
                    </motion.li>
                  ))}
                </ul>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
