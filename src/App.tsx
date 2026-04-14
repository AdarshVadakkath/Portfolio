import {
  motion,
  useScroll,
  useTransform,
  useInView,
  AnimatePresence,
  useMotionTemplate,
  useMotionValue,
} from "motion/react";
import React, { useRef, useState, useEffect, useCallback } from "react";
import {
  ArrowRight,
  Github,
  Coffee,
  Calendar,
  Mail,
  ExternalLink,
  Sparkles,
  Code2,
  Zap,
  X,
  Volume2,
  FileText,
} from "lucide-react";
import { WordsPullUp, WordsPullUpMultiStyle } from "./components/Animations";
import AboutScene from "./components/AboutScene";
import GalleryScene from "./components/GalleryScene";
import RotatingText from "./components/RotatingText";
import CircularGallery from "./components/CircularGallery";
import background_video from "./assets/bg1_video.mp4";
import animationResume from "./Resumes/AdarshVResumeAnimation.pdf";
import techResume from "./Resumes/AdarshVResumeDeveloper.pdf";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PRIMARY_TEXT_COLOR = "#E1E0CC";

// ─── Navbar ──────────────────────────────────────────────────────────────────
function Navbar() {
  const navItems = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Portfolio", href: "#portfolio" },

    { label: "Start", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-1/2 -translate-x-1/2 z-50">
      <div className="bg-black rounded-b-2xl md:rounded-b-3xl px-4 py-5 md:px-8 flex items-center gap-3 sm:gap-6 md:gap-12 lg:gap-14 ">
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="text-[10px] sm:text-xs md:text-sm font-medium transition-colors"
            style={{ color: "rgba(225, 224, 204, 0.8)" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#E1E0CC")}
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "rgba(225, 224, 204, 0.8)")
            }
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}

// ─── Animated Letter ──────────────────────────────────────────────────────────

function AnimatedLetter({ char, progress, range }: any) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return <motion.span style={{ opacity }}>{char}</motion.span>;
}

// ─── Story Modal ──────────────────────────────────────────────────────────────

const storyChapters = [
  {
    year: "2017",
    label: "Origins",
    heading: "A camera, a city, a hunger",
    body: "Marcus arrived in Berlin with a second-hand camera and a notebook full of ideas. Sleeping on floors, shooting dawn light through industrial windows — he traded comfort for vision.",
    accent: "from-[#b8c6a0] to-[#8fa67a]",
  },
  {
    year: "2018",
    label: "Parallax",
    heading: "First contact with Parallax",
    body: "A chance meeting at a Kreuzberg screening led to a seven-year collaboration with Berlin's most daring production house. They didn't hire him — they recognized him.",
    accent: "from-[#a8b8d0] to-[#7a8faa]",
  },
  {
    year: "2020",
    label: "Noir Studio",
    heading: "Paris, and the language of shadows",
    body: "Noir Studio invited Marcus to co-direct a series that screened at Rotterdam, Locarno, and Sundance. Cinema as poetry — sparse, precise, unforgettable.",
    accent: "from-[#c4a1d4] to-[#9b72b0]",
  },
  {
    year: "2023",
    label: "Prisma",
    heading: "Building a worldwide collective",
    body: "Not an agency, not a studio — a living network. Born from the belief that the most powerful work happens when artists are free of borders, labels, and hierarchy.",
    accent: "from-[#e8c4b8] to-[#d4a090]",
  },
  {
    year: "Now",
    label: "The Lab",
    heading: "The next chapter is yours",
    body: "Prisma is open to collaborators who don't fit the mold. If you've got a perspective that doesn't belong anywhere else — it belongs here.",
    accent: "from-[#a0c4b8] to-[#6d9e8d]",
  },
];

function StoryModal() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[200] flex items-center justify-center p-4"
            initial={{ backgroundColor: "rgba(0,0,0,0)" }}
            animate={{ backgroundColor: "rgba(0,0,0,0.88)" }}
            exit={{ backgroundColor: "rgba(0,0,0,0)" }}
            transition={{ duration: 0.5 }}
            onClick={(e) => e.target === e.currentTarget && setOpen(false)}
          >
            <motion.div
              data-lenis-prevent="true"
              className="w-full max-w-[800px] max-h-[90vh] overflow-y-auto rounded-3xl border border-white/[0.07] bg-[#0c0c0c]"
              style={{ scrollbarWidth: "none" }}
              initial={{ opacity: 0, y: 50, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.97 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Modal Header */}
              <div className="sticky top-0 z-10 bg-[#0c0c0c] px-8 md:px-12 pt-8 pb-6 border-b border-white/[0.06] flex justify-between items-start">
                <motion.div
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15, duration: 0.55 }}
                >
                  <p
                    className="text-[10px] uppercase tracking-[0.22em] mb-3"
                    style={{ color: "rgba(225,224,204,0.35)" }}
                  >
                    Prisma — Founded 2017
                  </p>
                  <h2
                    className="text-3xl md:text-[2.6rem] font-medium leading-[1.05] tracking-[-0.03em]"
                    style={{ color: PRIMARY_TEXT_COLOR }}
                  >
                    The story of{" "}
                    <em className="font-serif font-normal italic">
                      Marcus Chen
                    </em>
                  </h2>
                </motion.div>

                <motion.button
                  onClick={() => setOpen(false)}
                  className="ml-4 mt-1 w-9 h-9 flex-shrink-0 rounded-full border border-white/10 flex items-center justify-center transition-colors hover:border-white/20 hover:bg-white/5 text-base"
                  style={{ color: "rgba(225,224,204,0.5)" }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                >
                  ✕
                </motion.button>
              </div>

              {/* Chapters / Timeline */}
              <div className="px-8 md:px-12 py-10 relative">
                <div
                  className="absolute top-0 bottom-0 w-px"
                  style={{
                    left: "calc(2rem + 56px)",
                    background: "rgba(225,224,204,0.06)",
                  }}
                />
                <motion.div
                  className="absolute top-10 w-px origin-top"
                  style={{
                    left: "calc(2rem + 56px)",
                    background: "rgba(225,224,204,0.3)",
                  }}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{
                    duration: 1.4,
                    ease: [0.22, 1, 0.36, 1],
                    delay: 0.35,
                  }}
                >
                  <div style={{ height: "calc(100vh)" }} />
                </motion.div>

                {storyChapters.map((ch, i) => (
                  <motion.div
                    key={ch.year}
                    className="flex gap-6 mb-12 last:mb-0 relative"
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.2 + i * 0.12,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <div className="w-12 flex-shrink-0 text-right pt-0.5">
                      <span
                        className="text-[11px] tracking-wide leading-none"
                        style={{ color: "rgba(225,224,204,0.3)" }}
                      >
                        {ch.year}
                      </span>
                    </div>

                    <div
                      className="flex flex-col items-center flex-shrink-0 mt-0.5"
                      style={{ width: "20px" }}
                    >
                      <motion.div
                        className="w-2.5 h-2.5 rounded-full border"
                        style={{
                          background: "#0c0c0c",
                          borderColor: "rgba(225,224,204,0.2)",
                        }}
                        animate={{
                          borderColor: "rgba(225,224,204,0.65)",
                          background: "rgba(225,224,204,0.08)",
                        }}
                        transition={{ delay: 0.4 + i * 0.12, duration: 0.4 }}
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <p
                        className="text-[10px] uppercase tracking-[0.18em] mb-1.5"
                        style={{ color: "rgba(225,224,204,0.35)" }}
                      >
                        {ch.label}
                      </p>
                      <h3
                        className="text-base md:text-lg font-medium mb-2.5 leading-snug"
                        style={{ color: PRIMARY_TEXT_COLOR }}
                      >
                        {ch.heading}
                      </h3>
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: "rgba(225,224,204,0.5)" }}
                      >
                        {ch.body}
                      </p>

                      <motion.div
                        className={`mt-4 h-px w-0 bg-gradient-to-r ${ch.accent} opacity-40 rounded-full`}
                        animate={{ width: "60%" }}
                        transition={{
                          delay: 0.5 + i * 0.12,
                          duration: 0.8,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Modal Footer */}
              <motion.div
                className="px-8 md:px-12 py-7 border-t border-white/[0.06] flex items-center justify-between gap-4 flex-wrap"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9, duration: 0.5 }}
              >
                <p
                  className="text-sm font-serif italic leading-relaxed max-w-xs"
                  style={{ color: "rgba(225,224,204,0.35)" }}
                >
                  "The frame is not a limit. It is a beginning."
                </p>
                <motion.button
                  className="group flex items-center gap-2 bg-primary text-black rounded-full pl-6 pr-2 py-2 font-medium text-sm transition-all hover:gap-3"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  Book a Coffee
                  <div className="bg-black rounded-full w-9 h-9 flex items-center justify-center transition-transform group-hover:scale-110">
                    <ArrowRight className="w-4 h-4 text-primary" />
                  </div>
                </motion.button>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

const galleryModules = import.meta.glob("./gallery/*", { eager: true });
const galleryImages = Object.values(galleryModules).map(
  (mod: any) => mod.default as string,
);

const carouselItems = galleryImages.slice(0, 5).map((img, i) => ({
  category: `Project ${i + 1}`,
  image: img,
}));

function TestimonialCarousel() {
  const [isHovered, setIsHovered] = useState(false);

  const getSlideWidth = () => {
    if (typeof window === "undefined") return 400;
    return window.innerWidth < 768 ? window.innerWidth * 0.8 : 400;
  };

  const slideWidth = getSlideWidth();
  const slideGap = 32;

  // Duplicate items for seamless loop
  const marqueeItems = [
    ...carouselItems,
    ...carouselItems,
    ...carouselItems,
    ...carouselItems,
  ];

  return (
    <div className="w-full relative flex flex-col pt-12 pb-24 overflow-hidden select-none">
      <div className="text-center mb-16 md:mb-24">
        <h3
          className="text-xs md:text-sm uppercase tracking-[0.25em] font-mono"
          style={{ color: "rgba(225,224,204,0.6)" }}
        >
          Member Testimonials
        </h3>
      </div>

      <div className="relative w-full h-[300px] md:h-[400px] flex items-center overflow-hidden">
        {/* Left fade */}
        <div
          className="absolute left-0 top-0 bottom-0 w-24 md:w-48 z-10 pointer-events-none"
          style={{
            background: "linear-gradient(to right, #000 0%, transparent 100%)",
          }}
        />
        {/* Right fade */}
        <div
          className="absolute right-0 top-0 bottom-0 w-24 md:w-48 z-10 pointer-events-none"
          style={{
            background: "linear-gradient(to left, #000 0%, transparent 100%)",
          }}
        />
        <motion.div
          className="flex items-center gap-8 absolute left-0"
          animate={{
            x: [0, `-${(slideWidth + slideGap) * carouselItems.length}px`],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{ paddingLeft: slideGap }}
        >
          {marqueeItems.map((item, idx) => {
            return (
              <motion.div
                key={idx}
                className="relative shrink-0 overflow-hidden group"
                style={{
                  width: slideWidth,
                  height: slideWidth * 0.5625, // 16:9 aspect ratio
                }}
                whileHover={{ scale: 0.98 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <img
                  src={item.image}
                  className="w-full h-full object-cover pointer-events-none brightness-75 group-hover:brightness-100 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-all duration-500 pointer-events-none" />

                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 pointer-events-none"
                >
                  <div className="absolute top-4 left-4 w-6 h-6 border-t border-l border-white/60" />
                  <div className="absolute top-4 right-4 w-6 h-6 border-t border-r border-white/60" />
                  <div className="absolute bottom-4 left-4 w-6 h-6 border-b border-l border-white/60" />
                  <div className="absolute bottom-4 right-4 w-6 h-6 border-b border-r border-white/60" />

                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center opacity-80">
                    <div className="w-8 h-[1px] bg-white absolute" />
                    <div className="h-8 w-[1px] bg-white absolute" />
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}

// ─── GitHub Section — Redesigned ─────────────────────────────────────────────
function GithubSection() {
  const [hovered, setHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setMousePos({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  };

  const stats = [
    { label: "Repositories", value: "48" },
    { label: "Stars earned", value: "2.3k" },
    { label: "Contributions", value: "1.8k" },
  ];

  return (
    <section id="opensource" className="bg-black py-24 px-4 md:px-6">
      <motion.div
        className="max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          ref={cardRef}
          className="relative overflow-hidden rounded-3xl"
          style={{
            background: "#080808",
            border: "1px solid rgba(225,224,204,0.06)",
          }}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {/* Dynamic cursor glow */}
          <motion.div
            className="absolute w-[500px] h-[500px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(225,224,204,0.04) 0%, transparent 70%)",
              left: `${mousePos.x * 100}%`,
              top: `${mousePos.y * 100}%`,
              transform: "translate(-50%, -50%)",
            }}
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          />

          {/* Grid lines decoration */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.03]">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="absolute w-full h-px bg-white"
                style={{ top: `${(i + 1) * 16}%` }}
              />
            ))}
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="absolute h-full w-px bg-white"
                style={{ left: `${(i + 1) * 12}%` }}
              />
            ))}
          </div>

          {/* Top accent line */}
          <div
            className="absolute top-0 left-0 right-0 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(225,224,204,0.15) 30%, rgba(225,224,204,0.3) 50%, rgba(225,224,204,0.15) 70%, transparent)",
            }}
          />

          <div className="relative z-10 p-10 md:p-14">
            <div className="flex flex-col md:flex-row gap-10 md:gap-16">
              {/* Left column */}
              <div className="flex-1">
                <motion.div
                  className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full"
                  style={{
                    background: "rgba(225,224,204,0.05)",
                    border: "1px solid rgba(225,224,204,0.08)",
                  }}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  <span
                    className="text-[10px] uppercase tracking-[0.2em]"
                    style={{ color: "rgba(225,224,204,0.4)" }}
                  >
                    Open Source
                  </span>
                </motion.div>

                <h3
                  className="text-3xl md:text-4xl font-medium tracking-[-0.03em] mb-4 leading-[1.05]"
                  style={{ color: PRIMARY_TEXT_COLOR }}
                >
                  Code built
                  <br />
                  <span
                    className="font-serif italic"
                    style={{ color: "rgba(225,224,204,0.5)" }}
                  >
                    in the open
                  </span>
                </h3>

                <p
                  className="text-sm leading-relaxed mb-8"
                  style={{ color: "rgba(225,224,204,0.35)" }}
                >
                  Every project, every experiment — visible and forkable. I
                  believe transparency is the foundation of creative trust.
                </p>

                <motion.a
                  href="https://github.com/Adarshvadakkath"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 rounded-full pl-6 pr-2 py-2.5 font-medium text-sm transition-all"
                  style={{ background: PRIMARY_TEXT_COLOR, color: "#080808" }}
                  whileHover={{ scale: 1.03, paddingRight: "0.625rem" }}
                  whileTap={{ scale: 0.97 }}
                >
                  View GitHub
                  <div
                    className="rounded-full w-9 h-9 flex items-center justify-center transition-transform group-hover:scale-110"
                    style={{ background: "#080808" }}
                  >
                    <ExternalLink
                      className="w-4 h-4"
                      style={{ color: PRIMARY_TEXT_COLOR }}
                    />
                  </div>
                </motion.a>
              </div>

              {/* Right column — stats + orbit */}
            </div>

            {/* Bottom — contribution graph (decorative) */}
            <motion.div
              className="mt-10 pt-8"
              style={{ borderTop: "1px solid rgba(225,224,204,0.05)" }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              <p
                className="text-[10px] uppercase tracking-[0.2em] mb-3"
                style={{ color: "rgba(225,224,204,0.2)" }}
              >
                Activity — last 12 months
              </p>
              <div className="flex gap-1 flex-wrap">
                {[...Array(52)].map((_, week) => (
                  <div key={week} className="flex flex-col gap-1">
                    {[...Array(7)].map((_, day) => {
                      const intensity = Math.random();
                      const alpha =
                        intensity > 0.7
                          ? 0.7
                          : intensity > 0.4
                            ? 0.35
                            : intensity > 0.1
                              ? 0.12
                              : 0.04;
                      return (
                        <div
                          key={day}
                          className="w-2.5 h-2.5 rounded-sm"
                          style={{ background: `rgba(225,224,204,${alpha})` }}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

// ─── Book a Call Section — Redesigned (Dark Model & Animated) ─────────────────
function BookSection() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: any) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormState({ name: "", email: "", message: "" });
      setTimeout(() => setIsSuccess(false), 3000);
    }, 1500);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id="contact"
      className="bg-[#020202] py-24 px-4 md:px-6 relative overflow-hidden"
      style={{ borderTop: "1px solid rgba(225,224,204,0.03)" }}
    >
      {/* Abstract dark mode ambient orbs */}
      <motion.div
        className="absolute top-[10%] left-[15%] w-[400px] h-[400px] rounded-full blur-[120px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(225,224,204,0.02) 0%, transparent 70%)",
        }}
        animate={{ x: [0, 40, 0], y: [0, -40, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] rounded-full blur-[140px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(225,224,204,0.015) 0%, transparent 60%)",
        }}
        animate={{ x: [0, -50, 0], y: [0, 30, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full mx-auto"
            style={{
              background: "rgba(225,224,204,0.03)",
              border: "1px solid rgba(225,224,204,0.06)",
            }}
          >
            <Sparkles
              className="w-3.5 h-3.5"
              style={{ color: "rgba(225,224,204,0.6)" }}
            />
            <span
              className="text-[10px] uppercase tracking-[0.25em]"
              style={{ color: "rgba(225,224,204,0.6)" }}
            >
              Let's Connect
            </span>
          </motion.div>

          <h3
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium tracking-[-0.04em] leading-[0.95] mb-6"
            style={{ color: "#ffffff" }}
          >
            Got a project
            <br />
            <span
              className="font-serif italic"
              style={{ color: "rgba(255,255,255,0.4)" }}
            >
              in mind?
            </span>
          </h3>
          <p className="text-sm md:text-base text-gray-500 max-w-lg mx-auto leading-relaxed">
            Whether it's a creative collaboration or a development challenge —
            let's brew something great deeply integrated with the best vision.
          </p>
        </motion.div>

        <motion.div
          className="relative group rounded-[2rem] overflow-hidden block mx-auto max-w-2xl bg-[#090909]"
          style={{
            border: "1px solid rgba(225,224,204,0.08)",
            boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5)",
          }}
          onMouseMove={handleMouseMove}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          {/* Spotlight Effect */}
          <motion.div
            className="pointer-events-none absolute -inset-px rounded-[2rem] opacity-0 transition duration-500 group-hover:opacity-100"
            style={{
              background: useMotionTemplate`
                radial-gradient(
                  450px circle at ${mouseX}px ${mouseY}px,
                  rgba(225,224,204,0.08),
                  transparent 80%
                )
              `,
            }}
          />

          <form
            onSubmit={handleSubmit}
            className="relative z-10 p-8 md:p-14 flex flex-col gap-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <motion.div
                variants={itemVariants}
                className="flex flex-col gap-3 relative group/input"
              >
                <label className="text-[9px] uppercase tracking-[0.25em] text-white/30 group-focus-within/input:text-white/70 transition-colors">
                  Your Name
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        name: e.target.value,
                      }))
                    }
                    className="w-full bg-transparent border-b border-white/[0.08] pb-3 text-base focus:outline-none transition-colors duration-300 peer"
                    style={{ color: "#ffffff" }}
                    placeholder="Marcus Chen"
                  />
                  <div className="absolute bottom-0 left-0 h-px w-0 bg-white/40 transition-all duration-500 peer-focus:w-full" />
                </div>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="flex flex-col gap-3 relative group/input"
              >
                <label className="text-[9px] uppercase tracking-[0.25em] text-white/30 group-focus-within/input:text-white/70 transition-colors">
                  Your Email
                </label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        email: e.target.value,
                      }))
                    }
                    className="w-full bg-transparent border-b border-white/[0.08] pb-3 text-base focus:outline-none transition-colors duration-300 peer"
                    style={{ color: "#ffffff" }}
                    placeholder="marcus@example.com"
                  />
                  <div className="absolute bottom-0 left-0 h-px w-0 bg-white/40 transition-all duration-500 peer-focus:w-full" />
                </div>
              </motion.div>
            </div>

            <motion.div
              variants={itemVariants}
              className="flex flex-col gap-3 relative group/input mt-4"
            >
              <label className="text-[9px] uppercase tracking-[0.25em] text-white/30 group-focus-within/input:text-white/70 transition-colors">
                Message
              </label>
              <div className="relative">
                <textarea
                  required
                  value={formState.message}
                  onChange={(e) =>
                    setFormState((prev) => ({
                      ...prev,
                      message: e.target.value,
                    }))
                  }
                  className="w-full bg-transparent border-b border-white/[0.08] pb-3 text-base focus:outline-none transition-colors duration-300 peer min-h-[140px] resize-none"
                  style={{ color: "#ffffff" }}
                  placeholder="Tell me about your vision..."
                />
                <div className="absolute bottom-0 left-0 h-px w-0 bg-white/40 transition-all duration-500 peer-focus:w-full" />
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="mt-6 flex justify-end"
            >
              <motion.button
                type="submit"
                disabled={isSubmitting || isSuccess}
                className="group/btn relative overflow-hidden rounded-full flex items-center justify-center gap-3 px-10 py-5 text-sm font-medium w-full md:w-auto"
                style={{
                  background: isSuccess ? "rgba(225,224,204,0.15)" : "#E1E0CC",
                  color: isSuccess ? "#E1E0CC" : "#080808",
                }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <motion.div
                  className="absolute inset-0 bg-white"
                  initial={{ y: "100%" }}
                  whileHover={{ y: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                />
                <span className="relative z-10 flex items-center gap-2">
                  {isSubmitting
                    ? "Sending..."
                    : isSuccess
                      ? "Message Sent!"
                      : "Send Message"}
                  {!isSubmitting && !isSuccess && (
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                  )}
                </span>
              </motion.button>
            </motion.div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Footer — Redesigned ──────────────────────────────────────────────────────
function Footer() {
  const [year] = useState(new Date().getFullYear());

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Contact", href: "#contact" },
  ];

  const contactLinks = [
    {
      label: "adarshcadakkath2005@gmail.com",
      href: "mailto:adarshcadakkath2005@gmail.com",
    },
    { label: "+91 8891440357", href: "tel:+918891440357" },
  ];

  const socials = [
    {
      label: "GitHub",
      href: "https://github.com/Adarshvadakkath",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
        </svg>
      ),
    },
    {
      label: "ArtStation",
      href: "https://www.artstation.com",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M0 17.723l2.027 3.505h.001a2.424 2.424 0 0 0 2.164 1.333h13.457l-2.792-4.838H0zm24 .025c0-.484-.143-.935-.388-1.314L15.728 2.728a2.424 2.424 0 0 0-2.164-1.333H9.419L21.598 22.54l1.92-3.325c.378-.637.482-.919.482-1.467zm-11.129-3.462L7.428 4.858l-5.444 9.428h10.887z" />
        </svg>
      ),
    },
    {
      label: "Behance",
      href: "https://www.behance.net",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029H23.7zM8 12c.893 0 1.723-.324 2.348-.857-1.108-.195-1.88-.86-1.88-2.065C8.468 7.678 9.607 7 11 7H7v5h1zm7.354 0c-.156-2.176-1.992-2.524-2.744-2.524-1.001 0-2.614.437-2.614 2.524h5.358zm-8.122 4H5V7h2.226c2.88 0 4.574 1.245 4.574 3.213 0 .995-.572 1.81-.572 1.81C13.089 12.64 13 13.558 13 14.45 13 16.8 11.227 18 9.02 18H5v-2h2.232z" />
        </svg>
      ),
    },
    {
      label: "Email",
      href: "mailto:adarshcadakkath2005@gmail.com",
      icon: <Mail className="w-4 h-4" />,
    },
  ];

  return (
    <footer
      className="bg-black px-4 md:px-6 pt-20 pb-8"
      style={{ borderTop: "1px solid rgba(225,224,204,0.05)" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Big CTA row */}
        <motion.div
          className="mb-20 flex flex-col md:flex-row items-start md:items-end justify-between gap-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <p
              className="text-[10px] uppercase tracking-[0.28em] mb-3"
              style={{ color: "rgba(225,224,204,0.25)" }}
            >
              Available for Freelance & Collaboration
            </p>
            <h2
              className="text-5xl md:text-7xl font-serif italic tracking-[-0.03em] leading-[0.9]"
              style={{ color: PRIMARY_TEXT_COLOR }}
            >
              Adarsh<span style={{ color: "rgba(225,224,204,0.2)" }}>.</span>
            </h2>
            <p
              className="text-sm leading-relaxed mt-4 max-w-sm"
              style={{ color: "rgba(225,224,204,0.3)" }}
            >
              A creative developer crafting cinematic digital experiences —
              blending high-performance code, immersive motion, and avant-garde
              visual design.
            </p>
          </div>

          <motion.a
            href="mailto:adarshcadakkath2005@gmail.com"
            className="group relative overflow-hidden rounded-full flex items-center gap-3 px-6 py-3 text-sm font-medium"
            style={{
              background: "rgba(225,224,204,0.06)",
              border: "1px solid rgba(225,224,204,0.1)",
              color: PRIMARY_TEXT_COLOR,
            }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{ background: PRIMARY_TEXT_COLOR }}
              initial={{ scale: 0, opacity: 0 }}
              whileHover={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            />
            <span className="relative z-10 transition-colors duration-300 ">
              Start a conversation
            </span>
            <div
              className="relative z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300"
              style={{ background: "rgba(225,224,204,0.1)" }}
            >
              <Mail className="w-3.5 h-3.5 transition-colors duration-300 " />
            </div>
          </motion.a>
        </motion.div>

        {/* Links row */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          {/* Socials */}
          <div className="md:col-span-5">
            <h5
              className="text-[10px] uppercase tracking-[0.25em] mb-5"
              style={{ color: "rgba(225,224,204,0.2)" }}
            >
              Find Me Online
            </h5>
            <div className="flex gap-3 flex-wrap">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  title={s.label}
                  className="group w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 hover:border-[#E1E0CC]/30 hover:text-[#E1E0CC]"
                  style={{
                    border: "1px solid rgba(225,224,204,0.08)",
                    color: "rgba(225,224,204,0.4)",
                  }}
                >
                  <motion.div whileHover={{ scale: 1.15, rotate: 5 }}>
                    {s.icon}
                  </motion.div>
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <h5
              className="text-[10px] uppercase tracking-[0.25em] mb-5"
              style={{ color: "rgba(225,224,204,0.2)" }}
            >
              Navigation
            </h5>
            <ul className="space-y-3">
              {navLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm transition-colors duration-300"
                    style={{ color: "rgba(225,224,204,0.35)" }}
                    onMouseEnter={(e: any) =>
                      (e.target.style.color = PRIMARY_TEXT_COLOR)
                    }
                    onMouseLeave={(e: any) =>
                      (e.target.style.color = "rgba(225,224,204,0.35)")
                    }
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h5
              className="text-[10px] uppercase tracking-[0.25em] mb-5"
              style={{ color: "rgba(225,224,204,0.2)" }}
            >
              Get in Touch
            </h5>
            <ul className="space-y-3">
              {contactLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm transition-colors duration-300 break-all"
                    style={{ color: "rgba(225,224,204,0.35)" }}
                    onMouseEnter={(e: any) =>
                      (e.target.style.color = PRIMARY_TEXT_COLOR)
                    }
                    onMouseLeave={(e: any) =>
                      (e.target.style.color = "rgba(225,224,204,0.35)")
                    }
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-6"
          style={{ borderTop: "1px solid rgba(225,224,204,0.05)" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <p className="text-xs" style={{ color: "rgba(225,224,204,0.18)" }}>
            © {year} Adarsh V. All rights reserved.
          </p>
          <p
            className="text-xs font-serif italic"
            style={{ color: "rgba(225,224,204,0.18)" }}
          >
            Crafted with vision & code
          </p>
        </motion.div>
      </div>
    </footer>
  );
}

// ─── Resume Modal ────────────────────────────────────────────────────────────
function ResumeModal({ pdf, title, onClose }: any) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[300] flex items-center justify-center p-4 sm:p-8"
      initial={{ backgroundColor: "rgba(0,0,0,0)" }}
      animate={{ backgroundColor: "rgba(0,0,0,0.9)" }}
      exit={{ backgroundColor: "rgba(0,0,0,0)" }}
      transition={{ duration: 0.5 }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        data-lenis-prevent="true"
        layoutId={`resume-card-${title}`}
        className="relative w-full max-w-5xl h-full max-h-[90vh] bg-[#0c0c0c] rounded-3xl overflow-hidden border border-white/[0.08] shadow-2xl overflow-y-auto"
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="absolute top-0 left-0 right-0 p-4 sm:p-6 flex justify-between items-center bg-[#0c0c0c] z-10 border-b border-white/[0.05]">
          <h3 className="text-xl font-medium text-[#E1E0CC]">{title}</h3>
          <motion.button
            onClick={onClose}
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-white/5 hover:bg-white/10 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <X className="w-5 h-5 text-white/70" />
          </motion.button>
        </div>
        <div className="w-full h-full pt-20">
          <iframe
            src={pdf}
            className="w-full h-full border-none rounded-b-3xl"
            title={title}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Preloader ────────────────────────────────────────────────────────────────

function Preloader() {
  return (
    <motion.div
      key="preloader"
      className="fixed inset-0 z-[500] flex flex-col items-center justify-center bg-[#050505]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex flex-col items-center gap-8">
        {/* Blinking recording dot & loading text */}
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-red-600 animate-[ping_1.5s_cubic-bezier(0,0,0.2,1)_infinite] opacity-80"></div>
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.4em] font-mono text-[#E1E0CC]/70">
            Connecting
          </span>
        </div>
        {/* Minimal progress line */}
        <div className="w-48 h-[1px] bg-white/10 relative overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 bottom-0 bg-[#E1E0CC]"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
        <div className="text-[#E1E0CC]/40 font-serif italic text-sm mt-4">
          Loading Cinematics...
        </div>
      </div>
    </motion.div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [showLoader, setShowLoader] = useState(true);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  const [showAbout, setShowAbout] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [selectedResume, setSelectedResume] = useState<{
    pdf: string;
    title: string;
  } | null>(null);
  const aboutRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: aboutRef,
    offset: ["start 0.8", "end 0.2"],
  });

  useEffect(() => {
    // Artificial minimum delay so the aesthetic loader can be appreciated,
    // plus waits for the video to be actually loaded.
    if (isVideoLoaded) {
      const timer = setTimeout(() => setShowLoader(false), 2600); 
      return () => clearTimeout(timer);
    }
  }, [isVideoLoaded]);

  const aboutText =
    "Over the last seven years, I have worked with Parallax, a Berlin-based production house that crafts cinema, series, and Noir Studio in Paris. Together, we have created work that has earned international acclaim at several major festivals.";
  const aboutChars = aboutText.split("");

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove((time) => {
        lenis.raf(time * 1000);
      });
      lenis.destroy();
    };
  }, []);

  return (
    <main className="bg-black selection:bg-primary selection:text-black shrink-0 relative">
      <AnimatePresence mode="wait">
        {showLoader && <Preloader />}
      </AnimatePresence>
      <AnimatePresence mode="wait">
        {showAbout && <AboutScene onClose={() => setShowAbout(false)} />}
        {showGallery && <GalleryScene onClose={() => setShowGallery(false)} />}
        {selectedResume && (
          <ResumeModal
            pdf={selectedResume.pdf}
            title={selectedResume.title}
            onClose={() => setSelectedResume(null)}
          />
        )}
      </AnimatePresence>
      <Navbar />

      {/* ── Hero Section ── */}
      <section
        id="home"
        className="h-[100lvh] p-4 md:p-6 relative flex items-center justify-center bg-black overflow-hidden"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-full relative rounded-2xl md:rounded-[2rem] overflow-hidden shadow-2xl"
          style={{ willChange: "transform, opacity" }}
        >
          <motion.video
            initial={{ scale: 1.15 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
            src={background_video}
            onLoadedData={() => setIsVideoLoaded(true)}
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
            style={{
              willChange: "transform",
              minWidth: "100%",
              minHeight: "100%",
              objectFit: "cover",
            }}
          />
          <div className="absolute inset-0 noise-overlay opacity-[0.7] mix-blend-overlay pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/50" />

          {/* Huge Background Watermark Typography */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
            <motion.span
              initial={{ y: "15%", opacity: 0 }}
              animate={{ y: "-10%", opacity: 0.08 }}
              transition={{
                duration: 2.5,
                ease: [0.16, 1, 0.3, 1],
                delay: 0.2,
              }}
              className="text-[28vw] font-serif italic text-white whitespace-nowrap tracking-tighter select-none font-bold"
            >
              VISIONARY
            </motion.span>
          </div>

          {/* Cinematic Corner Accents */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: 1 }}
            className="absolute top-6 left-6 md:top-10 md:left-10 flex flex-col gap-1 text-[#E1E0CC]/40 text-[9px] md:text-[10px] tracking-widest uppercase font-mono pointer-events-none"
          >
            <span>SYS.ONLINE — {new Date().getFullYear()}</span>
            <span>LAT: 48.8566° N</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: 1 }}
            className="absolute top-6 right-6 md:top-10 md:right-10 flex items-center gap-3"
          >
            <span className="text-[#E1E0CC]/60 text-[10px] tracking-widest uppercase animate-pulse">
              REC
            </span>
            <div className="w-2 h-2 rounded-full bg-red-500 animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite] opacity-75"></div>
          </motion.div>

          {/* Center Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
            <div className="flex flex-col items-center z-10 relative w-full px-2 sm:px-0 lg:max-w-5xl mx-auto">
              <div className="overflow-hidden pb-1 sm:pb-2 mb-1 justify-center flex w-full">
                <motion.span
                  initial={{ opacity: 0, y: "100%" }}
                  animate={{ opacity: 1, y: "0%" }}
                  transition={{
                    duration: 1.2,
                    delay: 1.2,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="block text-[11vw] sm:text-[10vw] lg:text-[8vw] font-serif  text-[#E1E0CC] leading-[1.1] sm:leading-[1] whitespace-nowrap drop-shadow-2xl text-center"
                >
                  Turning Ideas Into
                </motion.span>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  duration: 1.2,
                  delay: 1.2,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="mt-2 sm:mt-6 w-full flex justify-center"
                style={{ willChange: "transform, opacity" }}
              >
                <RotatingText
                  texts={[
                    "Digital Reality*",
                    "Interactive Art*",
                    "Creative Flow*",
                    "Visual Magic*",
                  ]}
                  mainClassName="px-5 sm:px-12 bg-[#0a0a0a]/40 backdrop-blur-2xl border border-primary/20 text-primary overflow-hidden py-2 sm:py-5 justify-center rounded-[2rem] lg:rounded-full text-[8vw] sm:text-[7.5vw] lg:text-[5.5vw] font-serif italic leading-[1] tracking-[-0.03em] shadow-[0_0_80px_-15px_rgba(225,224,204,0.15)]"
                  staggerFrom={"last"}
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "-120%" }}
                  staggerDuration={0.025}
                  splitLevelClassName="overflow-hidden pb-1 sm:pb-2"
                  transition={{ type: "spring", damping: 30, stiffness: 400 }}
                  rotationInterval={3000}
                />
              </motion.div>
            </div>
          </div>

          {/* Bottom Controls */}
          <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 z-20">
            <a href="#contact">
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 2.2,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex items-center gap-3 bg-[#0a0a0a]/60 backdrop-blur-md border border-[#E1E0CC]/10 text-[#E1E0CC] rounded-full pl-6 pr-2 py-2 font-medium text-xs sm:text-sm tracking-widest uppercase transition-all duration-500 hover:bg-[#E1E0CC] hover:text-black hover:border-transparent"
              >
                Book a Coffee
                <div className="bg-[#E1E0CC]/10 rounded-full w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center transition-all duration-500 group-hover:bg-black">
                  <ArrowRight className="w-4 h-4 text-[#E1E0CC] group-hover:text-primary" />
                </div>
              </motion.button>
            </a>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.4, duration: 1 }}
            className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 hidden sm:flex"
          >
            <span className="text-[9px] uppercase tracking-[0.3em] font-mono text-primary/60">
              Scroll
            </span>
            <div className="h-10 w-[1px] bg-[#E1E0CC]/20 relative overflow-hidden">
              <motion.div
                animate={{ y: ["-100%", "100%"] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                className="w-full h-1/2 bg-primary absolute top-0 left-0"
              ></motion.div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ── About Section ── */}
      <section
        id="about"
        className="bg-black py-32 md:py-48 px-4 md:px-6 relative overflow-hidden"
      >
        {/* Background ambient glow */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[800px] h-[800px] bg-primary opacity-[0.03] blur-[150px] rounded-full pointer-events-none"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 xl:grid-cols-12 gap-12 xl:gap-24 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="xl:col-span-4 flex flex-col justify-start"
          >
            <div className="uppercase tracking-[0.4em] font-mono text-[10px] text-primary/60 mb-8 flex items-center gap-4">
              <span className="w-12 h-[1px] bg-primary/30"></span>
              Identity
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl text-[#E1E0CC] leading-[1.1] mb-6">
              The{" "}
              <span className="font-serif italic font-light opacity-80">
                Architect
              </span>
              <br />
              of Digital Reality.
            </h2>
            <div className="hidden xl:block w-px h-32 bg-gradient-to-b from-primary/30 to-transparent mt-12"></div>
          </motion.div>

          <div className="xl:col-span-8 flex flex-col">
            <div className="mb-16">
              <WordsPullUpMultiStyle
                className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl max-w-4xl leading-[1.2] sm:leading-[1.1] lg:leading-[1] font-light"
                segments={[
                  {
                    text: "I am Adarsh V,",
                    className: "text-[#E1E0CC] font-medium block mb-2",
                  },
                  {
                    text: "a creative developer ",
                    className: "italic font-serif text-primary flex-inline",
                  },
                  {
                    text: "blending code, avant-garde design, and fluid motion to build cinematic and profoundly meaningful web experiences.",
                    className: "text-[#E1E0CC]/80",
                  },
                ]}
              />
            </div>

            <motion.div
              ref={aboutRef}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-8"
            >
              <button
                onClick={() => setShowAbout(true)}
                className="group relative flex items-center gap-3 bg-transparent border border-[#E1E0CC]/20 text-[#E1E0CC] rounded-full pl-8 pr-2 py-2 font-medium text-sm transition-all duration-500 overflow-hidden hover:border-[#E1E0CC]"
              >
                <div className="absolute inset-0 w-0 bg-[#E1E0CC] transition-all duration-500 ease-in-out group-hover:w-full z-0"></div>
                <span className="relative z-10 tracking-widest uppercase transition-colors duration-500 group-hover:text-black">
                  Enter The Story
                </span>
                <div className="relative z-10 bg-[#E1E0CC]/10 rounded-full w-10 h-10 flex items-center justify-center transition-all duration-500 group-hover:bg-black">
                  <ArrowRight className="w-4 h-4 text-[#E1E0CC] group-hover:text-primary" />
                </div>
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Features Section ── */}
      <section
        id="portfolio"
        className="min-h-screen bg-black pt-8 pb-24 px-4 md:px-0"
      >
        <div className="w-full">
          {/* Straight Image Marquee */}
          <div className="relative w-full overflow-hidden mb-12 py-4">
            {/* Left fade */}
            <div
              className="absolute left-0 top-0 bottom-0 w-24 md:w-48 z-10 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to right, #000 0%, transparent 100%)",
              }}
            />
            {/* Right fade */}
            <div
              className="absolute right-0 top-0 bottom-0 w-24 md:w-48 z-10 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to left, #000 0%, transparent 100%)",
              }}
            />
            <div
              className="flex gap-4"
              style={{
                width: "max-content",
                animation: "marquee-left 30s linear infinite",
                willChange: "transform",
              }}
            >
              {[
                ...galleryImages.slice(0, 10),
                ...galleryImages.slice(0, 10),
              ].map((img, i) => (
                <div
                  key={i}
                  className="relative shrink-0 overflow-hidden"
                  style={{
                    width: "500px",
                    height: "320px",
                    borderRadius: "1rem",
                  }}
                >
                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-cover brightness-75 hover:brightness-100 transition-all duration-500"
                    style={{ pointerEvents: "none" }}
                  />
                  <div className="absolute inset-0 bg-black/20 hover:bg-transparent transition-all duration-500" />
                </div>
              ))}
            </div>
          </div>

          {/* Gallery CTA */}
          <motion.div
            className="-mt-8 md:-mt-12 relative z-10 flex flex-col md:flex-row flex-wrap items-center justify-center gap-4 md:gap-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <a
              href="https://adarshvadakkath.artstation.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-3 rounded-full px-8 py-4 md:py-5 transition-all duration-500 text-left"
              style={{
                background: "#0e0e0e",
                border: "1px solid rgba(225,224,204,0.06)",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.borderColor = "rgba(225,224,204,0.12)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.borderColor = "rgba(225,224,204,0.06)")
              }
            >
              <div className="flex flex-col">
                <span
                  className="text-[10px] uppercase tracking-[0.2em] mb-1"
                  style={{ color: "rgba(225,224,204,0.25)" }}
                >
                  External
                </span>
                <span
                  className="text-lg sm:text-xl font-medium"
                  style={{ color: PRIMARY_TEXT_COLOR }}
                >
                  ArtStation
                </span>
              </div>
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                style={{ background: PRIMARY_TEXT_COLOR }}
              >
                <ExternalLink className="w-5 h-5 text-black" />
              </div>
            </a>

            <button
              onClick={() => setShowGallery(true)}
              className="group relative inline-flex items-center gap-3 rounded-full px-8 py-4 md:py-5 transition-all duration-500 text-left"
              style={{
                background: "#0e0e0e",
                border: "1px solid rgba(225,224,204,0.06)",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.borderColor = "rgba(225,224,204,0.12)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.borderColor = "rgba(225,224,204,0.06)")
              }
            >
              <div className="flex flex-col">
                <span
                  className="text-[10px] uppercase tracking-[0.2em] mb-1"
                  style={{ color: "rgba(225,224,204,0.25)" }}
                >
                  Portfolio
                </span>
                <span
                  className="text-lg sm:text-xl font-medium"
                  style={{ color: PRIMARY_TEXT_COLOR }}
                >
                  View Full Gallery
                </span>
              </div>
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                style={{ background: PRIMARY_TEXT_COLOR }}
              >
                <ArrowRight className="w-5 h-5 text-black" />
              </div>
            </button>

            <a
              href="https://www.behance.net/adarshVadakkath"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-3 rounded-full px-8 py-4 md:py-5 transition-all duration-500 text-left"
              style={{
                background: "#0e0e0e",
                border: "1px solid rgba(225,224,204,0.06)",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.borderColor = "rgba(225,224,204,0.12)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.borderColor = "rgba(225,224,204,0.06)")
              }
            >
              <div className="flex flex-col">
                <span
                  className="text-[10px] uppercase tracking-[0.2em] mb-1"
                  style={{ color: "rgba(225,224,204,0.25)" }}
                >
                  External
                </span>
                <span
                  className="text-lg sm:text-xl font-medium"
                  style={{ color: PRIMARY_TEXT_COLOR }}
                >
                  Behance
                </span>
              </div>
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                style={{ background: PRIMARY_TEXT_COLOR }}
              >
                <ExternalLink className="w-5 h-5 text-black" />
              </div>
            </a>
          </motion.div>

          {/* Resumes Section */}
          <motion.div
            className="mt-16 sm:mt-24 flex flex-col items-center justify-center pt-16 max-w-5xl mx-auto"
            style={{ borderTop: "1px solid rgba(225,224,204,0.04)" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h4
              className="text-xs uppercase tracking-[0.25em] font-mono mb-8"
              style={{ color: "rgba(225,224,204,0.4)" }}
            >
              Curriculum Vitae
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 w-full mt-4">
              {[
                {
                  title: "Creative & Animation Resume",
                  pdf: animationResume,
                  role: "Director & VFX Artist",
                },
                {
                  title: "Technical & Developer Resume",
                  pdf: techResume,
                  role: "Software Engineer",
                },
              ].map((res) => (
                <motion.div
                  key={res.title}
                  layoutId={`resume-card-${res.title}`}
                  onClick={() => setSelectedResume(res)}
                  className="group relative cursor-pointer w-full aspect-[4/3] rounded-3xl overflow-hidden bg-[#0a0a0a] border border-white/[0.04] p-8 flex flex-col justify-between transition-all duration-500 hover:border-white/[0.15] hover:bg-[#0c0c0c]"
                >
                  <div className="flex justify-between items-start">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/[0.04] group-hover:bg-white/10 transition-colors duration-500">
                      <FileText className="w-6 h-6 text-[#E1E0CC]" />
                    </div>
                    <ArrowRight className="w-6 h-6 text-[#E1E0CC] opacity-0 -translate-x-4 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500" />
                  </div>
                  <div className="relative z-10">
                    <p className="text-[10px] md:text-xs uppercase tracking-[0.2em] mb-3 text-white/40">
                      {res.role}
                    </p>
                    <h5
                      className="text-xl md:text-2xl font-medium tracking-tight"
                      style={{ color: PRIMARY_TEXT_COLOR }}
                    >
                      {res.title}
                    </h5>
                    <p className="text-sm mt-4 text-white/30 group-hover:text-white/60 transition-colors duration-500">
                      Click to view detailed PDF
                    </p>
                  </div>

                  {/* Subtle graphical background elements */}
                  <div className="absolute -bottom-24 -right-24 w-64 h-64 border border-white/5 rounded-full group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute -bottom-12 -right-12 w-32 h-32 border border-white/5 rounded-full group-hover:scale-125 transition-transform duration-700 delay-75" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <GithubSection />
      <BookSection />
      <Footer />

      {/* ── Story Modal ── */}
      <StoryModal />
    </main>
  );
}
