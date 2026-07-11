import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons.jsx";
import { profile } from "../data/portfolio.js";
import { useLocation } from "react-router-dom";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#achievements", label: "Achievements" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const { pathname } = useLocation();

  // Whether we're on the homepage or a sub-page
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section highlighting via IntersectionObserver
  useEffect(() => {
    if (!isHome) return;
    const sectionIds = links.map((l) => l.href.slice(1));
    const observers = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [isHome]);

  // Build href: on sub-pages, prefix with "/" so it navigates home then to section
  const buildHref = useCallback(
    (anchor) => (isHome ? anchor : `/${anchor}`),
    [isHome]
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "backdrop-blur border-b" : "border-b border-transparent"
      }`}
      style={{
        backgroundColor: scrolled ? "rgba(10,20,32,0.92)" : "transparent",
        borderColor: scrolled ? "var(--color-border)" : "transparent",
      }}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href={buildHref("#top")} className="font-display font-semibold text-lg tracking-tight">
          UD<span style={{ color: "var(--color-accent)" }}>.</span>
        </a>

        {/* Desktop nav links */}
        <ul className="hidden md:flex items-center gap-8 font-mono text-sm" style={{ color: "var(--color-muted)" }}>
          {links.map((l) => {
            const sectionId = l.href.slice(1);
            const isActive = isHome && activeSection === sectionId;
            return (
              <li key={l.href}>
                <a
                  href={buildHref(l.href)}
                  className="relative group py-1 transition-colors"
                  style={{ color: isActive ? "var(--color-text)" : "inherit" }}
                >
                  <span className="group-hover:text-[var(--color-text)] transition-colors">
                    {l.label}
                  </span>
                  <span
                    className="absolute left-0 -bottom-0.5 h-px transition-all duration-300"
                    style={{
                      backgroundColor: "var(--color-accent)",
                      width: isActive ? "100%" : "0",
                    }}
                  />
                  {/* hover underline (overrides active via group-hover) */}
                  <span
                    className="absolute left-0 -bottom-0.5 h-px w-0 group-hover:w-full transition-all duration-300"
                    style={{ backgroundColor: "var(--color-accent)" }}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop right icons */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            style={{ color: "var(--color-muted)" }}
            className="hover:text-[var(--color-text)] transition-colors"
          >
            <GithubIcon size={18} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            style={{ color: "var(--color-muted)" }}
            className="hover:text-[var(--color-text)] transition-colors"
          >
            <LinkedinIcon size={18} />
          </a>
          <a
            href={profile.resumeFile}
            download
            className="inline-flex items-center gap-1.5 font-mono text-xs px-3 py-1.5 rounded border transition hover:bg-[var(--color-surface-hover)]"
            style={{ borderColor: "var(--color-border)", color: "var(--color-muted)" }}
          >
            <Download size={13} />
            Resume
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          style={{ color: "var(--color-text)" }}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          transition={{ duration: 0.25 }}
          className="md:hidden px-6 pb-6 border-b overflow-hidden"
          style={{ backgroundColor: "var(--color-bg)", borderColor: "var(--color-border)" }}
        >
          <ul className="flex flex-col gap-4 font-mono text-sm pt-4" style={{ color: "var(--color-muted)" }}>
            {links.map((l) => (
              <li key={l.href}>
                <a href={buildHref(l.href)} onClick={() => setOpen(false)} className="hover:text-[var(--color-text)] transition-colors">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-4 mt-5 pt-4 border-t" style={{ borderColor: "var(--color-border)" }}>
            <a href={profile.github} target="_blank" rel="noreferrer" style={{ color: "var(--color-muted)" }} className="hover:text-[var(--color-text)] transition-colors">
              <GithubIcon size={18} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" style={{ color: "var(--color-muted)" }} className="hover:text-[var(--color-text)] transition-colors">
              <LinkedinIcon size={18} />
            </a>
            <a
              href={profile.resumeFile}
              download
              onClick={() => setOpen(false)}
              className="ml-auto inline-flex items-center gap-1.5 px-4 py-2 rounded font-medium text-sm transition hover:brightness-110"
              style={{ background: "var(--color-coral)", color: "#081018" }}
            >
              <Download size={14} />
              Download Resume
            </a>
          </div>
        </motion.div>
      )}
    </header>
  );
}
