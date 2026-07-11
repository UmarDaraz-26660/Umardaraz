import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Home } from "lucide-react";
import Nav from "../components/Nav.jsx";
import Footer from "../components/Footer.jsx";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 py-28 blueprint-grid">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-sm sm:max-w-lg w-full relative z-10"
        >
          <p className="font-mono text-xs mb-4" style={{ color: "var(--color-accent)" }}>
            § 404 — not found
          </p>
          <h1
            className="font-display font-bold text-7xl sm:text-8xl mb-5 sm:mb-6"
            style={{ color: "var(--color-text)" }}
          >
            404
          </h1>
          <p
            className="text-sm sm:text-lg mb-8 sm:mb-10 leading-relaxed"
            style={{ color: "var(--color-muted)" }}
          >
            This page doesn't exist. Maybe it was deployed elsewhere, or the URL is wrong.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Link
              to="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded font-medium text-sm sm:text-base transition-all hover:scale-105 active:scale-95"
              style={{ background: "var(--color-coral)", color: "#081018" }}
            >
              <Home size={16} />
              Go Home
            </Link>
            <button
              onClick={() => window.history.back()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded border text-sm sm:text-base transition hover:bg-[var(--color-surface-hover)] active:scale-95"
              style={{ borderColor: "var(--color-border)", color: "var(--color-text)" }}
            >
              <ArrowLeft size={16} />
              Go Back
            </button>
          </div>
        </motion.div>
      </main>
      <Footer />
    </>
  );
}
