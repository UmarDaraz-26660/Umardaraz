import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, FileText, ImageIcon, X } from "lucide-react";
import { GithubIcon } from "./BrandIcons.jsx";

export default function ProjectPreviewModal({ project, onClose }) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [project?.slug]);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-sm"
        >
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] flex flex-col border rounded-sm overflow-hidden shadow-2xl"
            style={{
              borderColor: "var(--color-border)",
              backgroundColor: "var(--color-surface)",
            }}
          >
            {/* Header */}
            <div
              className="flex items-start justify-between gap-4 px-4 sm:px-6 py-4 border-b shrink-0"
              style={{ borderColor: "var(--color-border)" }}
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5 mb-1">
                  <h3 id="project-modal-title" className="text-card-title">
                    {project.name}
                  </h3>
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
                <p className="text-caption font-semibold" style={{ color: "var(--color-accent)" }}>
                  {project.type}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close preview"
                className="p-1.5 rounded-sm border transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] cursor-pointer shrink-0"
                style={{ borderColor: "var(--color-border)", color: "var(--color-muted)" }}
              >
                <X size={16} />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto p-4 sm:p-6 space-y-5">
              {/* Screenshot */}
              <div
                className="rounded-sm border overflow-hidden relative corner-marks p-2 sm:p-3 flex items-center justify-center"
                style={{ borderColor: "var(--color-border)", backgroundColor: "rgba(0,0,0,0.2)" }}
              >
                {project.image && !imgFailed ? (
                  <img
                    src={project.image}
                    alt={`Screenshot of ${project.name} — ${project.type}`}
                    className="w-full h-auto max-h-[42vh] object-contain rounded-xs block"
                    onError={() => setImgFailed(true)}
                  />
                ) : (
                  <div className="aspect-video w-full flex items-center justify-center">
                    <div className="flex flex-col items-center gap-2" style={{ color: "var(--color-muted-2)" }}>
                      <ImageIcon size={28} strokeWidth={1.5} />
                      <span className="text-caption">screenshot — {project.name}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Stack tags */}
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {project.stack.map((s) => (
                  <span
                    key={s}
                    className="text-caption px-2 py-0.5 sm:py-1 rounded-sm border font-semibold"
                    style={{ borderColor: "var(--color-border)", color: "var(--color-muted)" }}
                  >
                    {s}
                  </span>
                ))}
              </div>

              {/* Summary */}
              <p className="text-small-text leading-relaxed" style={{ color: "var(--color-text)" }}>
                {project.summary}
              </p>

              {/* Key Highlights */}
              <div>
                <h4
                  className="text-caption font-semibold uppercase tracking-wider mb-3"
                  style={{ color: "var(--color-accent)" }}
                >
                  Key highlights
                </h4>
                <ul className="space-y-2">
                  {project.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex gap-2.5 text-small-text leading-relaxed"
                      style={{ color: "var(--color-muted)" }}
                    >
                      <span className="shrink-0 mt-0.5" style={{ color: "var(--color-accent)" }}>▸</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer Actions */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-t shrink-0"
              style={{ borderColor: "var(--color-border)" }}
            >
              <div className="flex flex-wrap items-center gap-3">
                {project.hasCaseStudy && (
                  <Link
                    to={`/projects/${project.slug}`}
                    onClick={onClose}
                    className="inline-flex items-center gap-1.5 text-button px-3 py-1.5 rounded-sm transition-all hover:brightness-110 active:scale-95"
                    style={{ backgroundColor: "var(--color-coral)", color: "#0a1420" }}
                  >
                    <FileText size={13} />
                    Read Case Study
                  </Link>
                )}

                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-button px-3 py-1.5 rounded-sm border transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                    style={{ borderColor: "var(--color-border)", color: "var(--color-text)" }}
                  >
                    <ExternalLink size={13} />
                    Visit live site
                  </a>
                )}

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-button px-3 py-1.5 rounded-sm border transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                    style={{ borderColor: "var(--color-border)", color: "var(--color-text)" }}
                  >
                    <GithubIcon size={13} />
                    View on GitHub
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="text-button transition-colors hover:text-[var(--color-accent)] cursor-pointer ml-auto"
                style={{ color: "var(--color-muted)" }}
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
