import { Mail, Phone, ArrowRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons.jsx";
import { profile } from "../data/portfolio.js";
import Eyebrow from "./Eyebrow.jsx";
import Reveal from "./Reveal.jsx";
import { motion } from "framer-motion";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    description: "Best for project inquiries",
  },
  {
    icon: Phone,
    label: "Phone / WhatsApp",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s+/g, "")}`,
    description: "Available for calls",
  },
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    value: "linkedin.com/in/umardaraz",
    href: profile.linkedin,
    description: "Professional profile",
  },
  {
    icon: GithubIcon,
    label: "GitHub",
    value: "github.com/UmarDaraz-26660",
    href: profile.github,
    description: "Open source work",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="px-4 sm:px-6 py-20 sm:py-28 border-t" style={{ borderColor: "var(--color-border)" }}>
      <div className="max-w-4xl mx-auto">
        <Reveal direction="up" type="spring">
          <Eyebrow>06 — contact</Eyebrow>
        </Reveal>
        <Reveal direction="up" delay={50} type="spring">
          <h2 className="font-display font-semibold text-2xl sm:text-3xl md:text-5xl mb-4 sm:mb-6 tracking-tight">
            Let's build something.
          </h2>
        </Reveal>
        <Reveal direction="up" delay={100} type="spring">
          <p className="max-w-lg mb-10 sm:mb-14 text-base sm:text-lg leading-relaxed" style={{ color: "var(--color-muted)" }}>
            Open to full-time roles and freelance projects. If you've got something to ship, I'd
            like to hear about it.
          </p>
        </Reveal>

        {/* Primary CTA */}
        <Reveal direction="scale" delay={150} type="spring">
          <motion.a
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 350, damping: 12 }}
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 sm:gap-3 px-5 sm:px-8 py-3 sm:py-4 rounded font-semibold text-base sm:text-lg mb-10 sm:mb-14 transition-all hover:brightness-110"
            style={{ background: "var(--color-coral)", color: "#081018", boxShadow: "0 10px 30px rgba(255,107,74,0.15)" }}
          >
            <Mail size={18} />
            Send me an email
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
            >
              <ArrowRight size={18} />
            </motion.span>
          </motion.a>
        </Reveal>

        {/* Contact cards — 1 col on mobile, 2 col on sm+ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          {contactLinks.map(({ icon: Icon, label, value, href, description }, i) => (
            <Reveal key={label} direction="up" delay={180 + i * 60} type="spring">
              <motion.a
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group flex items-start gap-3 sm:gap-4 p-4 sm:p-5 rounded-sm border transition-all hover:border-[var(--color-accent-dim)] hover:bg-[var(--color-surface-hover)]"
                style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
              >
                <div
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-sm flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:bg-[var(--color-accent)] group-hover:text-[#0a1420]"
                  style={{ backgroundColor: "rgba(34,211,238,0.08)", color: "var(--color-accent)" }}
                >
                  <Icon size={16} />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] sm:text-xs mb-0.5" style={{ color: "var(--color-muted-2)" }}>
                    {label}
                  </div>
                  <div
                    className="text-xs sm:text-sm font-medium truncate group-hover:text-[var(--color-accent)] transition-colors duration-300"
                    style={{ color: "var(--color-text)" }}
                  >
                    {value}
                  </div>
                  <div className="font-mono text-[10px] sm:text-xs mt-0.5" style={{ color: "var(--color-muted-2)" }}>
                    {description}
                  </div>
                </div>
              </motion.a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
