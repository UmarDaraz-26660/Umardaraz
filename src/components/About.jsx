import { about, education } from "../data/portfolio.js";
import umarImage from "../assets/umar2.png";
import Eyebrow from "./Eyebrow.jsx";
import Reveal from "./Reveal.jsx";
import { GraduationCap } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="px-4 sm:px-6 py-20 sm:py-28 border-t" style={{ borderColor: "var(--color-border)" }}>
      <div className="max-w-7xl mx-auto">
        <Reveal direction="up" type="spring">
          <Eyebrow>01 — about</Eyebrow>
        </Reveal>
        <Reveal direction="up" delay={50} type="spring">
          <h2 className="font-display font-semibold text-2xl sm:text-3xl md:text-4xl mb-8 tracking-tight">
            From intern to shipping production code.
          </h2>
        </Reveal>

        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-10 lg:gap-20 items-start">
          {/* LEFT: text + stats */}
          <div>
            <Reveal direction="up" delay={100}>
              <p className="text-base sm:text-lg md:text-xl leading-relaxed mb-8" style={{ color: "var(--color-muted)" }}>
                {about.summary}
              </p>
            </Reveal>

            {/* Highlight stats */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 mb-8">
              {about.highlights.map((h, index) => (
                <Reveal key={h.label} direction="scale" delay={120 + index * 60} type="spring">
                  <div
                    className="corner-marks corner-marks-hover p-3 sm:p-4 cursor-default transition-colors hover:bg-[var(--color-surface-hover)]"
                    style={{ backgroundColor: "var(--color-surface)" }}
                  >
                    <div className="font-display font-semibold text-xl sm:text-2xl" style={{ color: "var(--color-accent)" }}>
                      {h.value}
                    </div>
                    <div className="font-mono text-[10px] sm:text-xs mt-1" style={{ color: "var(--color-muted-2)" }}>
                      {h.label}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Education callout */}
            {education.map((edu) => (
              <Reveal key={edu.degree} direction="up" delay={250} type="spring">
                <div
                  className="flex items-start gap-3 p-3 sm:p-4 rounded-sm border transition-colors hover:bg-[var(--color-surface-hover)]"
                  style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
                >
                  <GraduationCap size={16} className="mt-0.5 shrink-0 animate-pulse" style={{ color: "var(--color-accent)" }} />
                  <div>
                    <div className="font-semibold text-sm" style={{ color: "var(--color-text)" }}>{edu.degree}</div>
                    <div className="font-mono text-xs mt-0.5" style={{ color: "var(--color-muted-2)" }}>
                      {edu.school} · {edu.period}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* RIGHT: portrait */}
          <div className="flex justify-center lg:justify-start lg:pl-10 mt-6 lg:mt-0">
            <Reveal direction="scale" delay={180} type="spring">
              <div className="corner-marks corner-marks-hover p-2 sm:p-3 w-fit mx-auto lg:mx-0 group cursor-grab">
                <div
                  className="w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-sm overflow-hidden border transition-transform duration-300 group-hover:scale-[1.02]"
                  style={{ borderColor: "var(--color-border)" }}
                >
                  <img
                    src={umarImage}
                    alt="Umar Daraz — Full Stack Web Developer"
                    loading="lazy"
                    width={320}
                    height={320}
                    className="w-full h-full object-cover object-[center_25%] transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
