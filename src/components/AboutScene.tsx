import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import toonChar from "../assets/toon_character.jpeg";

type Props = {
  onClose: () => void;
};
const timeline = [
  {
    year: "2019",
    role: "The Genesis",
    desc: "Began dissecting the web out of pure curiosity. Simple markup rapidly evolved into a fascination with structural architecture and systemic logic.",
  },
  {
    year: "2021",
    role: "Architectural Shift",
    desc: "Moved into complex full-stack engineering. Building robust APIs, handling asynchronous state flows, and mastering the science of scalable web applications.",
  },
  {
    year: "2023",
    role: "The Motion Era",
    desc: "Discovered the power of the GPU. Began utilizing Three.js and GSAP to transcend static grids, creating digital environments that breathe and react.",
  },
  {
    year: "Now",
    role: "Cinematic Engineering",
    desc: "Currently focused on the intersection between high-performance code and avant-garde motion. Treating the browser not as a document reader, but as a cinematic canvas.",
  },
];
const skills = [
  "Advanced React & Next.js Ecosystems",
  "Three.js / WebGL / Custom Shaders",

  // Motion / Animation (NEW)
  "Advanced Animation Systems (GSAP / Framer Motion / Motion Design)",
  "Cinematic Motion & Physics-based Transitions",
  "Kinetic Typography & Interactive Micro-Animations",

  // Environment / 3D World Building (NEW)
  "3D Environment Design & World Building (Blender / Three.js Scenes)",
  "Digital Scene Composition & Lighting Design",
  "Real-time Interactive Environments",

  // Core systems
  "High-Performance Math & Physics (GSAP, Lenis)",
  "Noir Aesthetic & Minimalist UI Systems",
  "System Architecture & API Integrations",
];

// Dark theme tokens
const BG = "#050505";
const PRIMARY_TEXT = "#E1E0CC";
const MUTED = "rgba(225,224,204,0.4)";
const BORDER = "rgba(225,224,204,0.08)";

export default function AboutScene({ onClose }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ container: containerRef });

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  // Parallax effects
  const yImage = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <motion.div
      ref={containerRef}
      data-lenis-prevent="true"
      className="fixed inset-0 z-[200] overflow-y-auto overflow-x-hidden"
      style={{
        fontFamily: "'DM Sans', sans-serif",
        color: PRIMARY_TEXT,
        background: BG,
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
      }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* ── CINEMATIC ENTRANCE OVERLAY ── */}
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
        initial={{ y: "0%" }}
        animate={{ y: "-100%" }}
        transition={{ delay: 1.2, duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
        style={{ background: "#0a0a0a" }}
      >
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: "0%" }}
            exit={{ y: "-100%" }}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
            className="text-[15vw] font-serif italic text-[#E1E0CC] tracking-tighter"
            style={{ fontFamily: "'Playfair Display', serif", lineHeight: 1 }}
          >
            The Architect.
          </motion.h1>
        </div>
      </motion.div>

      {/* ── NOISE OVERLAY ── */}
      <div
        className="fixed inset-0 pointer-events-none z-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")`,
        }}
      />

      {/* ── NAV OVERLAY ── */}
      <nav className="fixed top-0 left-0 right-0 z-40 flex justify-between items-center px-4 md:px-12 py-6 mix-blend-difference">
        <div className="flex flex-col">
          <span
            className="font-serif italic text-2xl tracking-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Adarsh V.
          </span>
          <span className="text-[10px] uppercase tracking-[0.3em] opacity-50 mt-1">
            Identity File
          </span>
        </div>
        <motion.button
          onClick={onClose}
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          className="w-12 h-12 flex items-center justify-center rounded-full border border-white/20 transition-colors hover:bg-white/10"
        >
          <X className="w-5 h-5 text-white" />
        </motion.button>
      </nav>

      {/* ── CONTENT ── */}
      <div className="relative z-10 w-full min-h-screen pt-32 pb-48">
        {/* Header Section */}
        <div className="max-w-7xl mx-auto px-4 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-end mb-32 md:mb-48">
          <div className="lg:col-span-8">
            <motion.div style={{ y: yText }} className="overflow-hidden">
              <h2
                className="text-4xl sm:text-6xl md:text-[5.5rem] leading-[1.05] tracking-[-0.02em] font-light"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                I build digital experiences that refuse to be{" "}
                <span className="italic opacity-60">ignored.</span>
              </h2>
            </motion.div>
          </div>
          <div className="lg:col-span-4 flex flex-col justify-end pb-4">
            <p
              className="text-sm md:text-base leading-relaxed"
              style={{ color: MUTED }}
            >
              My work exists in the space where heavy logic meets fragile
              aesthetics. I don't just write code; I engineer environments,
              choreograph motion, and build systems that feel deeply physical.
            </p>
          </div>
        </div>

        {/* Image Portrait */}
        <div className="w-full max-w-5xl mx-auto px-4 md:px-12 my-24 relative overflow-hidden flex items-center justify-center">
          <motion.div
            style={{ y: yImage }}
            className="w-full max-w-lg aspect-[3/4] md:aspect-square relative rounded-[2rem] overflow-hidden shadow-2xl"
          >
            <img
              src={toonChar}
              alt="Adarsh"
              className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-1000 scale-105"
            />
            {/* Cinematic grain overlay directly on image */}
            <div
              className="absolute inset-0 z-10 pointer-events-none opacity-20 mix-blend-overlay"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")`,
              }}
            />
          </motion.div>
        </div>

        {/* Timeline & Skills Section */}
        <div className="max-w-7xl mx-auto px-4 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-24 mt-32 md:mt-48">
          {/* Left: Timeline */}
          <div>
            <div className="flex items-center gap-4 mb-16">
              <span className="w-12 h-[1px] bg-[#E1E0CC]/40"></span>
              <span
                className="text-[10px] uppercase tracking-[0.3em]"
                style={{ color: MUTED }}
              >
                Chronology
              </span>
            </div>

            <div className="flex flex-col gap-12">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{
                    delay: i * 0.1,
                    duration: 0.8,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative pl-8 md:pl-12 border-l"
                  style={{ borderColor: BORDER }}
                >
                  <div className="absolute top-0 left-0 -translate-x-1/2 w-2 h-2 rounded-full bg-[#E1E0CC]" />
                  <span
                    className="text-[10px] uppercase font-mono tracking-widest mb-2 block"
                    style={{ color: MUTED }}
                  >
                    {item.year}
                  </span>
                  <h3
                    className="text-xl md:text-2xl font-serif italic mb-4"
                    style={{
                      color: PRIMARY_TEXT,
                      fontFamily: "'Playfair Display', serif",
                    }}
                  >
                    {item.role}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: MUTED }}
                  >
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Skills & Core Disciplines */}
          <div>
            <div className="flex items-center gap-4 mb-16">
              <span className="w-12 h-[1px] bg-[#E1E0CC]/40"></span>
              <span
                className="text-[10px] uppercase tracking-[0.3em]"
                style={{ color: MUTED }}
              >
                Disciplines
              </span>
            </div>

            <div
              className="flex flex-col gap-0 border-t"
              style={{ borderColor: BORDER }}
            >
              {skills.map((skill, i) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{
                    delay: i * 0.1,
                    duration: 0.8,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="py-6 border-b group hover:bg-[#E1E0CC]/5 transition-colors cursor-default px-4"
                  style={{ borderColor: BORDER }}
                >
                  <span className="text-lg md:text-xl font-light tracking-wide transition-all group-hover:pl-4 inline-block">
                    {skill}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── FOOTER CTA ── */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="relative z-10 w-full py-24 md:py-32 px-4 md:px-12 border-t flex flex-col md:flex-row items-center justify-between gap-12 bg-[#050505]"
        style={{ borderColor: BORDER }}
      >
        <div className="text-3xl md:text-5xl lg:text-6xl font-light tracking-tight">
          Ready to engineer
          <br />
          <span
            className="font-serif italic opacity-60"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            the impossible?
          </span>
        </div>

        <button
          onClick={onClose}
          className="group relative flex items-center gap-4 bg-transparent border border-[#E1E0CC]/20 text-[#E1E0CC] rounded-full pl-8 pr-3 py-3 font-medium text-sm transition-all duration-500 overflow-hidden hover:border-[#E1E0CC]"
        >
          <div className="absolute inset-0 w-0 bg-[#E1E0CC] transition-all duration-500 ease-in-out group-hover:w-full z-0"></div>
          <span className="relative z-10 tracking-widest uppercase transition-colors duration-500 group-hover:text-black">
            Return to Portfolio
          </span>
          <div className="relative z-10 bg-[#E1E0CC]/10 rounded-full w-12 h-12 flex items-center justify-center transition-all duration-500 group-hover:bg-black group-hover:rotate-180">
            <ArrowRight className="w-5 h-5 text-[#E1E0CC] group-hover:text-primary" />
          </div>
        </button>
      </motion.div>
    </motion.div>
  );
}
