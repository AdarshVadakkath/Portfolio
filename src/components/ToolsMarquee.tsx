import { motion, useInView } from "motion/react";
import React, { useRef, useState } from "react";

// ─── Tool Icon SVGs ───────────────────────────────────────────────────────────

const toolIcons: Record<string, { icon: () => React.JSX.Element; color: string }> = {
  Blender: {
    color: "#EA7600",
    icon: () => (
      <svg viewBox="0 0 64 64" className="w-full h-full">
        <defs>
          <linearGradient id="blender-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EA7600" />
            <stop offset="100%" stopColor="#E04B1A" />
          </linearGradient>
        </defs>
        <rect rx="14" fill="url(#blender-grad)" width="64" height="64" />
        <path d="M32 18c-1.5 0-2.8.9-3.3 2.2L22 34.5c-.3.7-.5 1.5-.5 2.3 0 5 4.7 9 10.5 9s10.5-4 10.5-9c0-.8-.2-1.6-.5-2.3l-6.7-14.3A3.5 3.5 0 0032 18zm0 4.5l5.2 11.2c-1.5-.8-3.3-1.2-5.2-1.2s-3.7.4-5.2 1.2L32 22.5zM32 42c-3.3 0-6-2-6-4.5s2.7-4.5 6-4.5 6 2 6 4.5-2.7 4.5-6 4.5zm0-6.5c-1.7 0-3 .9-3 2s1.3 2 3 2 3-.9 3-2-1.3-2-3-2z" fill="white" />
      </svg>
    ),
  },
  "DaVinci Resolve": {
    color: "#E8524A",
    icon: () => (
      <svg viewBox="0 0 64 64" className="w-full h-full">
        <rect rx="14" fill="#1a1a2e" width="64" height="64" />
        <circle cx="32" cy="32" r="16" fill="none" stroke="#E8524A" strokeWidth="3" />
        <circle cx="32" cy="32" r="8" fill="none" stroke="#E8524A" strokeWidth="2" />
        <circle cx="32" cy="32" r="3" fill="#E8524A" />
        <line x1="32" y1="16" x2="32" y2="22" stroke="#E8524A" strokeWidth="2" />
        <line x1="32" y1="42" x2="32" y2="48" stroke="#E8524A" strokeWidth="2" />
        <line x1="16" y1="32" x2="22" y2="32" stroke="#E8524A" strokeWidth="2" />
        <line x1="42" y1="32" x2="48" y2="32" stroke="#E8524A" strokeWidth="2" />
      </svg>
    ),
  },
  Photoshop: {
    color: "#31A8FF",
    icon: () => (
      <svg viewBox="0 0 64 64" className="w-full h-full">
        <rect rx="14" fill="#001E36" width="64" height="64" />
        <text x="12" y="42" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="22" fill="#31A8FF">Ps</text>
      </svg>
    ),
  },
  "After Effects": {
    color: "#9999FF",
    icon: () => (
      <svg viewBox="0 0 64 64" className="w-full h-full">
        <rect rx="14" fill="#00005B" width="64" height="64" />
        <text x="12" y="42" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="22" fill="#9999FF">Ae</text>
      </svg>
    ),
  },
  Figma: {
    color: "#A259FF",
    icon: () => (
      <svg viewBox="0 0 64 64" className="w-full h-full">
        <rect rx="14" fill="#1e1e1e" width="64" height="64" />
        <circle cx="28" cy="22" r="6" fill="#F24E1E" />
        <circle cx="36" cy="22" r="6" fill="#FF7262" />
        <circle cx="28" cy="32" r="6" fill="#A259FF" />
        <circle cx="36" cy="32" r="6" fill="#1ABCFE" />
        <circle cx="28" cy="42" r="6" fill="#0ACF83" />
      </svg>
    ),
  },
  Premiere: {
    color: "#9999FF",
    icon: () => (
      <svg viewBox="0 0 64 64" className="w-full h-full">
        <rect rx="14" fill="#00005B" width="64" height="64" />
        <text x="12" y="42" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="22" fill="#9999FF">Pr</text>
      </svg>
    ),
  },
  "Node.js": {
    color: "#68A063",
    icon: () => (
      <svg viewBox="0 0 64 64" className="w-full h-full">
        <rect rx="14" fill="#1a1a1a" width="64" height="64" />
        <path d="M32 14l16 9.2v18.4L32 50 16 41.6V23.2L32 14z" fill="none" stroke="#68A063" strokeWidth="2.5" />
        <path d="M32 14v36M16 23.2l16 9.2 16-9.2" fill="none" stroke="#68A063" strokeWidth="2" opacity="0.5" />
        <text x="23" y="38" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="12" fill="#68A063">N</text>
      </svg>
    ),
  },
  Python: {
    color: "#FFD43B",
    icon: () => (
      <svg viewBox="0 0 64 64" className="w-full h-full">
        <rect rx="14" fill="#1a1a1a" width="64" height="64" />
        <path d="M31.5 16c-7 0-6.5 3-6.5 3v3.5h7v1H21.5s-5-.6-5 6.5 4.3 6.8 4.3 6.8H24v-3.3s-.2-4.3 4.3-4.3h7.4s4.1.1 4.1-4V20.5s.6-4.5-8.3-4.5zm-3.8 2.6a1.4 1.4 0 110 2.8 1.4 1.4 0 010-2.8z" fill="#3776AB" />
        <path d="M32.5 48c7 0 6.5-3 6.5-3v-3.5h-7v-1h10.5s5 .6 5-6.5-4.3-6.8-4.3-6.8H40v3.3s.2 4.3-4.3 4.3h-7.4s-4.1-.1-4.1 4v4.7s-.6 4.5 8.3 4.5zm3.8-2.6a1.4 1.4 0 110-2.8 1.4 1.4 0 010 2.8z" fill="#FFD43B" />
      </svg>
    ),
  },
  HTML: {
    color: "#E44D26",
    icon: () => (
      <svg viewBox="0 0 64 64" className="w-full h-full">
        <rect rx="14" fill="#1a1a1a" width="64" height="64" />
        <path d="M16 12l2.9 32L32 48l13.1-4L48 12H16z" fill="#E44D26" opacity="0.9" />
        <path d="M32 14.5v31l10.6-3L45 14.5H32z" fill="#F16529" opacity="0.9" />
        <text x="22" y="38" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="11" fill="white">{"<>"}</text>
      </svg>
    ),
  },
  CSS: {
    color: "#1572B6",
    icon: () => (
      <svg viewBox="0 0 64 64" className="w-full h-full">
        <rect rx="14" fill="#1a1a1a" width="64" height="64" />
        <path d="M16 12l2.9 32L32 48l13.1-4L48 12H16z" fill="#1572B6" opacity="0.9" />
        <path d="M32 14.5v31l10.6-3L45 14.5H32z" fill="#33A9DC" opacity="0.9" />
        <text x="22" y="38" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="10" fill="white">{"{}"}</text>
      </svg>
    ),
  },
  React: {
    color: "#61DAFB",
    icon: () => (
      <svg viewBox="0 0 64 64" className="w-full h-full">
        <rect rx="14" fill="#1a1a1a" width="64" height="64" />
        <circle cx="32" cy="32" r="4" fill="#61DAFB" />
        <ellipse cx="32" cy="32" rx="18" ry="7" fill="none" stroke="#61DAFB" strokeWidth="1.5" />
        <ellipse cx="32" cy="32" rx="18" ry="7" fill="none" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(60 32 32)" />
        <ellipse cx="32" cy="32" rx="18" ry="7" fill="none" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(120 32 32)" />
      </svg>
    ),
  },
  TypeScript: {
    color: "#3178C6",
    icon: () => (
      <svg viewBox="0 0 64 64" className="w-full h-full">
        <rect rx="14" fill="#3178C6" width="64" height="64" />
        <text x="14" y="43" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="24" fill="white">TS</text>
      </svg>
    ),
  },
};

// ─── Data Model ───────────────────────────────────────────────────────────────

export interface ToolItem {
  name: string;
  icon: string;
}

export interface ToolCategory {
  label: string;
  description: string;
  tools: ToolItem[];
  direction?: "left" | "right";
}

export const toolCategories: ToolCategory[] = [
  {
    label: "Design",
    description: "Crafting visuals, motion & experience",
    direction: "left",
    tools: [
      { name: "Blender", icon: "Blender" },
      { name: "DaVinci Resolve", icon: "DaVinci Resolve" },
      { name: "Photoshop", icon: "Photoshop" },
      { name: "After Effects", icon: "After Effects" },
      { name: "Figma", icon: "Figma" },
      { name: "Premiere Pro", icon: "Premiere" },
    ],
  },
  {
    label: "Development",
    description: "Engineering the digital backbone",
    direction: "right",
    tools: [
      { name: "Node.js", icon: "Node.js" },
      { name: "Python", icon: "Python" },
      { name: "HTML", icon: "HTML" },
      { name: "CSS", icon: "CSS" },
      { name: "React", icon: "React" },
      { name: "TypeScript", icon: "TypeScript" },
    ],
  },
];

// ─── Single Tool Card (hover-aware) ──────────────────────────────────────────

function ToolCard({ tool }: { tool: ToolItem; key?: React.Key }) {
  const [hovered, setHovered] = useState(false);
  const data = toolIcons[tool.icon];
  if (!data) return null;
  const IconComponent = data.icon;
  const accentColor = data.color;

  return (
    <motion.div
      className="tool-card-item"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderColor: hovered ? `${accentColor}30` : "rgba(255,255,255,0.05)",
        boxShadow: hovered
          ? `0 0 40px ${accentColor}12, 0 8px 32px rgba(0,0,0,0.4)`
          : "0 2px 8px rgba(0,0,0,0.2)",
      }}
    >
      {/* Glow orb behind icon */}
      <div
        className="tool-card-glow"
        style={{
          background: `radial-gradient(circle, ${accentColor}18 0%, transparent 70%)`,
          opacity: hovered ? 1 : 0,
        }}
      />

      {/* Icon */}
      <motion.div
        className="tool-card-icon"
        animate={{
          scale: hovered ? 1.12 : 1,
          y: hovered ? -4 : 0,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
      >
        <IconComponent />
      </motion.div>

      {/* Name */}
      <span
        className="tool-card-name"
        style={{ color: hovered ? accentColor : "rgba(222,219,200,0.55)" }}
      >
        {tool.name}
      </span>

      {/* Bottom accent bar */}
      <motion.div
        className="tool-card-accent"
        style={{ background: accentColor }}
        animate={{ scaleX: hovered ? 1 : 0, opacity: hovered ? 0.7 : 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      />
    </motion.div>
  );
}

// ─── Single Marquee Row ───────────────────────────────────────────────────────

function MarqueeRow({
  category,
  index,
}: {
  category: ToolCategory;
  index: number;
  key?: React.Key;
}) {
  const direction = category.direction || (index % 2 === 0 ? "left" : "right");
  const animClass =
    direction === "left" ? "marquee-scroll-left" : "marquee-scroll-right";

  const items = [
    ...category.tools,
    ...category.tools,
    ...category.tools,
    ...category.tools,
  ];

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="marquee-category-card"
    >
      {/* Category header */}
      <div className="marquee-category-header">
        <div>
          <h4 className="marquee-category-label">{category.label}</h4>
          <p className="marquee-category-desc">{category.description}</p>
        </div>
        <span className="marquee-category-count">
          {category.tools.length} tools
        </span>
      </div>

      {/* Scrolling strip */}
      <div className="marquee-container overflow-hidden relative">
        {/* Edge fades */}
        <div className="marquee-fade-left" />
        <div className="marquee-fade-right" />

        <div className={`marquee-track ${animClass}`}>
          {items.map((tool, i) => (
            <ToolCard key={`${tool.name}-${i}`} tool={tool} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// ─── Main Marquee Component ───────────────────────────────────────────────────

export function ToolsMarquee({
  categories = toolCategories,
  className = "",
}: {
  categories?: ToolCategory[];
  className?: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className={`flex flex-col gap-5 ${className}`}
    >
      {/* Section heading */}
      <div className="text-center mb-6">
        <motion.p
          className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-primary/40 mb-3"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.2 }}
        >
          Toolkit
        </motion.p>
        <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium tracking-[-0.03em]">
          <span className="text-primary">Studio-grade workflows</span>
          <br className="hidden sm:block" />
          <span className="text-gray-500 font-normal"> for visionary creators.</span>
        </h3>
      </div>

      {/* Category cards with marquee rows — wrapped with outer fades */}
      <div className="relative">
        {/* Left page-level fade */}
        <div
          className="absolute left-0 top-0 bottom-0 w-16 md:w-32 z-20 pointer-events-none"
          style={{ background: "linear-gradient(to right, #000 0%, transparent 100%)" }}
        />
        {/* Right page-level fade */}
        <div
          className="absolute right-0 top-0 bottom-0 w-16 md:w-32 z-20 pointer-events-none"
          style={{ background: "linear-gradient(to left, #000 0%, transparent 100%)" }}
        />
        <div className="flex flex-col gap-5">
          {categories.map((cat, i) => (
            <MarqueeRow key={cat.label} category={cat} index={i} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
