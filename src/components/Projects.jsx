import { useState } from "react";
import { projects } from "../data/portfolio.js";
import Eyebrow from "./Eyebrow.jsx";
import Reveal from "./Reveal.jsx";
import ProjectCard from "./ProjectCard.jsx";
import ProjectPreviewModal from "./ProjectPreviewModal.jsx";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="px-4 sm:px-6 py-20 sm:py-28 border-t" style={{ borderColor: "var(--color-border)" }}>
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <Eyebrow>03 — projects</Eyebrow>
        </Reveal>
        <Reveal delay={60}>
          <h2 className="text-section-title mb-4">
            Things I've shipped
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="text-body-text max-w-xl mb-10 sm:mb-14" style={{ color: "var(--color-muted)" }}>
            {projects.length} production applications — click a card to preview, or read the full case
            study for the flagship builds.
          </p>
        </Reveal>

        {/* Single column on mobile, 2-col on md+ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 items-stretch">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 90} className="h-full flex flex-col">
              <ProjectCard project={p} onPreview={() => setSelectedProject(p)} />
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectPreviewModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
