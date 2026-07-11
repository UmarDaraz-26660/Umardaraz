import { useState } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { ArrowDown, Download, Mail, MapPin } from "lucide-react";
import { profile } from "../data/portfolio.js";
import DeployLog from "./DeployLog.jsx";
import heroImage from "../assets/umar.png";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 80, damping: 15 },
  },
};

export default function Hero() {
  const [scanKey, setScanKey] = useState(0);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-150, 150], [10, -10]), {
    stiffness: 120, damping: 18,
  });
  const rotateY = useSpring(useTransform(mouseX, [-150, 150], [-10, 10]), {
    stiffness: 120, damping: 18,
  });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseEnter = () => setScanKey((prev) => prev + 1);
  const handleMouseLeave = () => { mouseX.set(0); mouseY.set(0); };

  return (
    <section
      id="top"
      className="relative min-h-screen overflow-hidden blueprint-grid px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 md:pt-32 pb-20 sm:pb-24"
    >
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto flex min-h-[calc(100svh-7rem)] w-full max-w-7xl flex-col-reverse items-center justify-center gap-10 sm:gap-12 lg:flex-row lg:items-center lg:justify-between lg:gap-16"
      >
        {/* LEFT CONTENT */}
        <div className="w-full max-w-2xl text-center lg:w-[55%] lg:text-left">
          {/* Status badge */}
          <motion.div
            variants={item}
            className="inline-flex items-center gap-2 font-mono text-xs px-3 py-2 rounded border mb-6"
            style={{
              borderColor: "var(--color-accent-dim)",
              color: "var(--color-muted)",
              backgroundColor: "rgba(34,211,238,0.04)",
            }}
          >
            <span className="w-2 h-2 rounded-full pulse-dot" style={{ backgroundColor: "var(--color-live)" }} />
            Open to Full-time &amp; Freelance Work
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={item}
            className="font-display font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight mb-4"
          >
            {profile.name.split("").map((char, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.15 + index * 0.05, duration: 0.2 }}
              >
                {char}
              </motion.span>
            ))}
          </motion.h1>

          <motion.h2
            variants={item}
            className="text-base sm:text-xl md:text-2xl mb-3"
          >
            {profile.title}
            <span style={{ color: "var(--color-muted)" }}> · {profile.subtitle}</span>
          </motion.h2>

          {/* Location */}
          <motion.div
            variants={item}
            className="flex items-center justify-center lg:justify-start gap-1.5 font-mono text-xs mb-5"
            style={{ color: "var(--color-muted-2)" }}
          >
            <MapPin size={12} />
            <span>{profile.location}</span>
          </motion.div>

          <motion.p
            variants={item}
            className="text-sm sm:text-base md:text-lg max-w-xl mx-auto lg:mx-0 leading-7 sm:leading-8 mb-8"
            style={{ color: "var(--color-muted)" }}
          >
            {profile.tagline}
          </motion.p>

          <motion.div variants={item} className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3 mb-10">
            <a
              href={profile.resumeFile}
              download
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded font-medium text-sm sm:text-base transition-all hover:scale-105 hover:brightness-110 active:scale-95"
              style={{ background: "var(--color-coral)", color: "#081018" }}
            >
              <Download size={16} />
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded border text-sm sm:text-base transition hover:bg-[var(--color-surface-hover)] active:scale-95"
              style={{ borderColor: "var(--color-border)", color: "var(--color-text)" }}
            >
              <Mail size={16} />
              Get In Touch
            </a>
          </motion.div>

          <motion.div variants={item}>
            <DeployLog />
          </motion.div>
        </div>

        {/* RIGHT IMAGE */}
        <motion.div
          variants={item}
          className="w-full flex justify-center lg:w-[45%] lg:justify-end"
        >
          <motion.div
            className="relative cursor-grab active:cursor-grabbing group"
            style={{ perspective: 1000 }}
            onMouseEnter={handleMouseEnter}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            {/* Morphing Glow */}
            <div
              className="absolute -inset-8 rounded-full blur-3xl opacity-20 animate-blob transition-opacity duration-300 group-hover:opacity-30"
              style={{ background: "radial-gradient(circle, var(--color-accent) 0%, var(--color-accent-dim) 60%, transparent 80%)" }}
            />
            <div
              className="absolute -inset-4 rounded-full blur-2xl opacity-10 animate-blob transition-opacity duration-300 group-hover:opacity-20"
              style={{ background: "var(--color-coral)", animationDelay: "-4s", animationDuration: "12s" }}
            />

            {/* Tilting card */}
            <motion.div
              style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
                borderColor: "var(--color-accent)",
                boxShadow: "0 0 40px rgba(34,211,238,0.15), 0 20px 60px rgba(0,0,0,0.5)",
              }}
              className="relative aspect-square w-full max-w-[16rem] sm:max-w-[20rem] md:max-w-[24rem] lg:max-w-[28rem] rounded-full border-4 overflow-hidden"
            >
              {/* Laser Scanner */}
              <motion.div
                key={scanKey}
                initial={{ top: "-2%", opacity: 0 }}
                animate={{ top: ["-2%", "102%"], opacity: [0, 1, 1, 0] }}
                transition={{
                  duration: scanKey === 0 ? 1.0 : 1.6,
                  delay: scanKey === 0 ? 0.95 : 0,
                  ease: "easeInOut",
                  times: [0, 0.1, 0.9, 1],
                }}
                className="scanner-line"
              />
              <img
                src={heroImage}
                alt="Umar Daraz — Full Stack Web Developer"
                fetchPriority="high"
                width={384}
                height={384}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                style={{ transform: "translateZ(30px)" }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-10"
        style={{ color: "var(--color-muted-2)" }}
      >
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
          <ArrowDown size={22} />
        </motion.div>
      </motion.a>
    </section>
  );
}
