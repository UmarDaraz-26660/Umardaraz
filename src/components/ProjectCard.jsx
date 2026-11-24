import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronDown, ExternalLink, FileText, ImageIcon } from "lucide-react";
import { GithubIcon } from "./BrandIcons.jsx";

export default function ProjectCard({ project }) {
  const [open, setOpen] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="border rounded-sm overflow-hidden flex flex-col project-card-hover group h-full w-full"
      style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
    >
      {/* Screenshot */}
      <div
        className="aspect-video border-b overflow-hidden relative corner-marks shrink-0 p-2 sm:p-3 flex items-center justify-center"
        style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
      >
        {project.image && !imgFailed ? (
          <img
            src={project.image}
            alt={`Screenshot of ${project.name} — ${project.type}`}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-contain rounded-xs transition-transform duration-500 group-hover:scale-[1.02]"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center" style={{ backgroundColor: "var(--color-surface)" }}>
            <div className="flex flex-col items-center gap-2" style={{ color: "var(--color-muted-2)" }}>
              <ImageIcon size={28} strokeWidth={1.5} />
              <span className="text-caption text-center px-2">screenshot — {project.name}</span>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 sm:p-6 flex flex-col flex-1 justify-between">
        {/* Header: title + badge */}
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="text-card-title group-hover:text-[var(--color-accent)] transition-colors duration-300">
            {project.name}
          </h3>
          <div className="flex items-center gap-2 shrink-0">
            {project.live && (
              <span
                className="flex items-center gap-1 px-2 py-0.5 rounded-sm text-caption font-semibold"
                style={{ backgroundColor: "rgba(74,222,128,0.12)", color: "var(--color-live)" }}
              >
                <span className="w-1.5 h-1.5 rounded-full pulse-dot" style={{ backgroundColor: "var(--color-live)" }} />
                live
              </span>
            )}
            {!project.live && project.github && (
              <span
                className="flex items-center gap-1 px-2 py-0.5 rounded-sm text-caption font-semibold"
                style={{ backgroundColor: "rgba(34,211,238,0.10)", color: "var(--color-accent)" }}
              >
                open source
              </span>
            )}
          </div>
        </div>

        {/* Type */}
        <p className="text-caption mb-2 sm:mb-3 font-semibold" style={{ color: "var(--color-accent)" }}>
          {project.type}
        </p>

        {/* Tagline */}
        <p className="text-small-text mb-3 sm:mb-4" style={{ color: "var(--color-muted)" }}>
          {project.tagline}
        </p>

        {/* Stack tags */}
        <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-5">
          {project.stack.map((s) => (
            <span
              key={s}
              className="text-caption px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-sm border transition-colors duration-300 group-hover:border-[var(--color-accent-dim)] group-hover:text-[var(--color-text)] font-semibold"
              style={{ borderColor: "var(--color-border)", color: "var(--color-muted)" }}
            >
              {s}
            </span>
          ))}
        </div>

        {/* Expandable detail */}
        <div
          className="grid transition-all duration-300 ease-out"
          style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
        >
          <div className="overflow-hidden">
            <p className="text-small-text mb-3 sm:mb-4" style={{ color: "var(--color-muted)" }}>
              {project.summary}
            </p>
            <ul className="space-y-1.5 sm:space-y-2 mb-4 sm:mb-5">
              {project.points.map((p) => (
                <li key={p} className="flex gap-2 sm:gap-3 text-small-text" style={{ color: "var(--color-muted)" }}>
                  <span className="shrink-0 mt-0.5" style={{ color: "var(--color-accent)" }}>▸</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-auto pt-1">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2">
            <button
              onClick={() => setOpen((o) => !o)}
              className="inline-flex items-center gap-1.5 text-button transition-colors hover:text-[var(--color-accent)] cursor-pointer"
              style={{ color: "var(--color-muted)" }}
            >
              {open ? "Show less" : "Quick preview"}
              <ChevronDown
                size={14}
                className="transition-transform duration-300"
                style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
              />
            </button>

            {project.hasCaseStudy && (
              <Link
                to={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1.5 text-button px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-sm transition-all hover:brightness-110 active:scale-95"
                style={{ backgroundColor: "var(--color-coral)", color: "#0a1420" }}
              >
                <FileText size={12} />
                Case Study
              </Link>
            )}
          </div>

          {(project.live || project.github) && (
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2 border-t" style={{ borderColor: "var(--color-border)" }}>
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-button transition-colors hover:text-[var(--color-accent)]"
                  style={{ color: "var(--color-muted)" }}
                >
                  <ExternalLink size={12} />
                  Visit live site
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-button transition-colors hover:text-[var(--color-accent)]"
                  style={{ color: "var(--color-muted)" }}
                >
                  <GithubIcon size={12} />
                  View on GitHub
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
