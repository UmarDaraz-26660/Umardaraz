import { about } from "../data/portfolio.js";
import umarImage from "../assets/umar2.webp";
import Eyebrow from "./Eyebrow.jsx";
import Reveal from "./Reveal.jsx";
import { Code2, Briefcase, Cpu } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="px-4 sm:px-6 py-20 sm:py-28 border-t" style={{ borderColor: "var(--color-border)" }}>
      <div className="max-w-7xl mx-auto">
        <Reveal direction="up" type="spring">
          <Eyebrow>01 — about</Eyebrow>
        </Reveal>
        <Reveal direction="up" delay={50} type="spring">
          <h2 className="text-section-title mb-8">
            Engineering scalable web applications.
          </h2>
        </Reveal>

        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-10 lg:gap-20 items-start">
          {/* LEFT: text + stats */}
          <div>
            <Reveal direction="up" delay={100}>
              <p className="text-body-text mb-8" style={{ color: "var(--color-muted)" }}>
                {about.summary}
              </p>
            </Reveal>

            {/* Highlight stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-8">
              {about.highlights.map((h, index) => (
                <Reveal key={h.label} className="h-full" direction="scale" delay={120 + index * 60} type="spring">
                  <div
                    className="corner-marks corner-marks-hover p-3 sm:p-4 cursor-default transition-colors hover:bg-[var(--color-surface-hover)] h-full flex flex-col justify-between min-h-[96px] sm:min-h-[104px]"
                    style={{ backgroundColor: "var(--color-surface)" }}
                  >
                    <div
                      className="text-base sm:text-lg md:text-xl font-bold font-display leading-tight"
                      style={{ color: "var(--color-accent)" }}
                    >
                      {h.value}
                    </div>
                    <div className="text-caption mt-2 leading-snug" style={{ color: "var(--color-muted-2)" }}>
                      {h.label}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Core engineering pillars */}
            <div className="space-y-3">
              <Reveal direction="up" delay={200} type="spring">
                <div
                  className="flex items-start gap-3.5 p-3.5 sm:p-4 rounded-sm border transition-all duration-300 hover:border-[var(--color-accent-dim)] hover:bg-[var(--color-surface-hover)]"
                  style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
                >
                  <div
                    className="p-2 rounded-sm shrink-0 mt-0.5"
                    style={{ backgroundColor: "rgba(34,211,238,0.1)", color: "var(--color-accent)" }}
                  >
                    <Code2 size={16} />
                  </div>
                  <div>
                    <h3 className="text-small-text font-semibold mb-0.5" style={{ color: "var(--color-text)" }}>
                      Full-Stack Architecture &amp; Clean Code
                    </h3>
                    <p className="text-caption" style={{ color: "var(--color-muted)" }}>
                      Designing normalized relational schemas (PostgreSQL / MySQL), secure authentication (JWT / Auth0), and RESTful APIs paired with responsive, modular React frontends.
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal direction="up" delay={260} type="spring">
                <div
                  className="flex items-start gap-3.5 p-3.5 sm:p-4 rounded-sm border transition-all duration-300 hover:border-[var(--color-accent-dim)] hover:bg-[var(--color-surface-hover)]"
                  style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
                >
                  <div
                    className="p-2 rounded-sm shrink-0 mt-0.5"
                    style={{ backgroundColor: "rgba(74,222,128,0.1)", color: "var(--color-live)" }}
                  >
                    <Briefcase size={16} />
                  </div>
                  <div>
                    <h3 className="text-small-text font-semibold mb-0.5" style={{ color: "var(--color-text)" }}>
                      Industry Experience &amp; Production Delivery
                    </h3>
                    <p className="text-caption" style={{ color: "var(--color-muted)" }}>
                      Currently Full Stack Web Developer at <span style={{ color: "var(--color-text)" }} className="font-semibold">Ashtech Digital Solutions</span>. Previously shipped production code at <span style={{ color: "var(--color-text)" }} className="font-semibold">Soriic Pvt Ltd</span> (intern → employee) and completed the national <span style={{ color: "var(--color-text)" }} className="font-semibold">ISPR</span> program.
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal direction="up" delay={320} type="spring">
                <div
                  className="flex items-start gap-3.5 p-3.5 sm:p-4 rounded-sm border transition-all duration-300 hover:border-[var(--color-accent-dim)] hover:bg-[var(--color-surface-hover)]"
                  style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
                >
                  <div
                    className="p-2 rounded-sm shrink-0 mt-0.5"
                    style={{ backgroundColor: "rgba(244,114,182,0.1)", color: "#f472b6" }}
                  >
                    <Cpu size={16} />
                  </div>
                  <div>
                    <h3 className="text-small-text font-semibold mb-0.5" style={{ color: "var(--color-text)" }}>
                      AI Automation &amp; Intelligent Workflows
                    </h3>
                    <p className="text-caption" style={{ color: "var(--color-muted)" }}>
                      Enhancing applications with OpenAI API integrations, N8N autonomous pipelines, automated lead scraping, and intelligent chatbot systems.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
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
                    decoding="async"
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
