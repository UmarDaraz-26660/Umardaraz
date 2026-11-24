import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { ArrowLeft, ExternalLink, ImageIcon } from "lucide-react";
import Nav from "./Nav.jsx";
import Footer from "./Footer.jsx";
import Reveal from "./Reveal.jsx";
import { GithubIcon } from "./BrandIcons.jsx";
import { motion } from "framer-motion";

export default function CaseStudyLayout({ data }) {
  const { name, type, stack, live, github, heroTagline, sections } = data;
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const prev = document.title;
    document.title = `${name} — Umar Daraz`;
    window.scrollTo({ top: 0, behavior: "instant" });
    return () => { document.title = prev; };
  }, [name]);

  return (
    <>
      <Nav />
      <main className="px-4 sm:px-6 pt-24 sm:pt-32 pb-16 sm:pb-24">
        <div className="max-w-3xl mx-auto">

          {/* Back link */}
          <Reveal direction="left" type="spring">
            <Link
              to="/#projects"
              className="group inline-flex items-center gap-2 text-navigation mb-8 sm:mb-10 transition-colors hover:text-[var(--color-accent)]"
              style={{ color: "var(--color-muted)" }}
            >
              <ArrowLeft size={14} className="transition-transform duration-300 group-hover:-translate-x-1.5" />
              Back to projects
            </Link>
          </Reveal>

          {/* Hero image */}
          <Reveal direction="scale" delay={60} type="spring">
            <div className="mb-6 sm:mb-10">
              {data.image && !imgFailed ? (
                <div
                  className="rounded-sm border overflow-hidden relative corner-marks group/case-img p-2 sm:p-4 flex items-center justify-center"
                  style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
                >
                  <img
                    src={data.image}
                    alt={`Screenshot of ${name}`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto max-h-[75vh] object-contain rounded-xs block transition-transform duration-700 group-hover/case-img:scale-[1.01]"
                    onError={() => setImgFailed(true)}
                  />
                </div>
              ) : (
                <div
                  className="aspect-video rounded-sm border flex items-center justify-center"
                  style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
                >
                  <div className="flex flex-col items-center gap-2" style={{ color: "var(--color-muted-2)" }}>
                    <ImageIcon size={28} strokeWidth={1.5} />
                    <span className="font-mono text-xs">screenshot — {name}</span>
                  </div>
                </div>
              )}
            </div>

            <h1 className="text-section-title mb-2 sm:mb-3">{name}</h1>
            <p className="text-small-text mb-3 sm:mb-4 font-semibold" style={{ color: "var(--color-accent)" }}>{type}</p>
            <p className="text-body-text mb-6 sm:mb-8" style={{ color: "var(--color-muted)" }}>
              {heroTagline}
            </p>
          </Reveal>

          {/* Stack tags + links */}
          <Reveal direction="up" delay={110} type="spring">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-8 sm:mb-12">
              {stack.map((s, index) => (
                <motion.span
                  key={s}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 100, damping: 10, delay: 0.15 + index * 0.03 }}
                  className="text-caption font-semibold px-2 sm:px-3 py-1 sm:py-1.5 rounded-sm border"
                  style={{ borderColor: "var(--color-border)", color: "var(--color-muted)" }}
                >
                  {s}
                </motion.span>
              ))}

              {live && (
                <a
                  href={live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-button px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-sm ml-auto transition-all hover:brightness-110 active:scale-95"
                  style={{ backgroundColor: "var(--color-coral)", color: "#0a1420" }}
                >
                  Visit live site
                  <ExternalLink size={11} />
                </a>
              )}
              {!live && github && (
                <a
                  href={github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-button px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-sm ml-auto transition-all hover:brightness-110 active:scale-95"
                  style={{ backgroundColor: "var(--color-coral)", color: "#0a1420" }}
                >
                  <GithubIcon size={12} />
                  View Code
                </a>
              )}
            </div>
          </Reveal>

          {/* Sections */}
          <div className="space-y-10 sm:space-y-16">
            {sections.map((s, i) => (
              <Reveal key={s.heading} direction="up" delay={i * 60} type="spring">
                <h2 className="text-case-heading mb-3 sm:mb-4">{s.heading}</h2>
                {s.body && (
                  <p className="text-body-text mb-3 sm:mb-4" style={{ color: "var(--color-muted)" }}>
                    {s.body}
                  </p>
                )}
                {s.points && (
                  <ul className="space-y-2 sm:space-y-3">
                    {s.points.map((p, pIndex) => (
                      <motion.li
                        key={p}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: pIndex * 0.04 }}
                        className="flex gap-2 sm:gap-3 text-body-text"
                        style={{ color: "var(--color-muted)" }}
                      >
                        <span className="shrink-0 mt-0.5" style={{ color: "var(--color-accent)" }}>▸</span>
                        <span>{p}</span>
                      </motion.li>
                    ))}
                  </ul>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
