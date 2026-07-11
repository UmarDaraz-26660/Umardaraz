import { profile } from "../data/portfolio.js";
import { GithubIcon, LinkedinIcon } from "./BrandIcons.jsx";
import { Mail, ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="px-4 sm:px-6 py-8 sm:py-10 border-t" style={{ borderColor: "var(--color-border)" }}>
      <div className="max-w-6xl mx-auto">
        {/* Top row — stacks on very small screens */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap items-center sm:justify-between gap-4 sm:gap-6 mb-6">
          {/* Brand */}
          <a href="#top" className="font-display font-semibold text-lg tracking-tight">
            UD<span style={{ color: "var(--color-accent)" }}>.</span>
          </a>

          {/* Social links */}
          <div className="flex items-center gap-5 sm:gap-6">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="transition-colors hover:text-[var(--color-accent)]"
              style={{ color: "var(--color-muted-2)" }}
            >
              <GithubIcon size={18} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="transition-colors hover:text-[var(--color-accent)]"
              style={{ color: "var(--color-muted-2)" }}
            >
              <LinkedinIcon size={18} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="transition-colors hover:text-[var(--color-accent)]"
              style={{ color: "var(--color-muted-2)" }}
            >
              <Mail size={18} />
            </a>
          </div>

          {/* Back to top */}
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 font-mono text-xs transition-colors hover:text-[var(--color-accent)]"
            style={{ color: "var(--color-muted-2)" }}
          >
            Back to top
            <ArrowUp size={13} />
          </a>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row sm:flex-wrap items-center sm:justify-between gap-1 sm:gap-2 pt-5 sm:pt-6 border-t font-mono text-xs text-center"
          style={{ borderColor: "var(--color-border)", color: "var(--color-muted-2)" }}
        >
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>Built with React + Vite + Tailwind CSS</span>
        </div>
      </div>
    </footer>
  );
}
