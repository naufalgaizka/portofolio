"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
  type Transition,
} from "framer-motion";
import {
  User,
  Sparkles,
  FolderGit2,
  Gift,
  Mail,
  Sun,
  Moon,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  X,
  GraduationCap,
  CheckCircle2,
  Wifi,
  ShieldCheck,
  Clock,
  Lock,
  Laptop,
  Smartphone,
  Fish,
  Anchor,
  Trophy,
  Waves,
  RotateCcw,
} from "lucide-react";

type Lang = "en" | "id";

// ============================================================================
// 1. MOTION TOKENS (GPU-ONLY COMPOSITING + CRISP EASE-OUT)
// ============================================================================
const TACTILE_SPRING: Transition = {
  type: "spring",
  stiffness: 420,
  damping: 30,
  mass: 0.8,
};

const GLASS_FLOAT_SPRING: Transition = {
  type: "spring",
  stiffness: 280,
  damping: 28,
  mass: 0.85,
};

const FLUID_EASE: [number, number, number, number] = [0.23, 1, 0.32, 1];

const SECTION_REVEAL = {
  hidden: { opacity: 0, y: 18, scale: 0.99 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.52,
      delay,
      ease: FLUID_EASE,
    },
  }),
};

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/80 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent";

// ============================================================================
// 2. MIKROTIK WORDMARK LOGO COMPONENT
// ============================================================================
function MikroTikWordmark({
  className = "h-5 w-auto",
  variant = "auto",
  isDark = true,
}: {
  className?: string;
  variant?: "auto" | "white";
  isDark?: boolean;
}) {
  const mainColor =
    variant === "white" ? "#FFFFFF" : isDark ? "#FFFFFF" : "#0F172A";
  const subColor =
    variant === "white"
      ? "rgba(255,255,255,0.88)"
      : isDark
      ? "#CBD5E1"
      : "#334155";
  const waveColor =
    variant === "white"
      ? "rgba(255,255,255,0.85)"
      : isDark
      ? "#94A3B8"
      : "#64748B";

  return (
    <svg
      viewBox="2 0 104 36"
      className={className}
      fill="none"
      aria-label="MikroTik"
    >
      <path
        d="M32.5 4.2C34.2 8.2 38.2 10.6 42.6 10.2"
        stroke={waveColor}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M36.2 2.4C37.4 5.2 40.3 6.9 43.4 6.6"
        stroke={waveColor}
        strokeWidth="2.0"
        strokeLinecap="round"
      />
      <text
        x="4"
        y="29"
        fill={subColor}
        fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
        fontSize="24"
        fontStyle="italic"
        fontWeight="500"
        letterSpacing="-0.5"
      >
        Mikro
        <tspan fontWeight="800" fill={mainColor}>
          Tik
        </tspan>
      </text>
    </svg>
  );
}

// ============================================================================
// 3. FROSTED GLASSMORPHISM SURFACE (MOUSE-ONLY SPOTLIGHT + REDUCED MOTION)
// ============================================================================
function GlassCard({
  children,
  className = "",
  isDark,
  delay = 0,
  hoverLift = true,
}: {
  children: React.ReactNode;
  className?: string;
  isDark: boolean;
  delay?: number;
  hoverLift?: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!cardRef.current || prefersReducedMotion) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      ref={cardRef}
      variants={prefersReducedMotion ? undefined : SECTION_REVEAL}
      initial={prefersReducedMotion ? false : "hidden"}
      whileInView={prefersReducedMotion ? undefined : "visible"}
      viewport={{ once: true, amount: 0.12 }}
      custom={delay}
      whileHover={hoverLift && !prefersReducedMotion ? { y: -3 } : undefined}
      transition={GLASS_FLOAT_SPRING}
      onPointerMove={(e) => {
        if (e.pointerType === "mouse") handleMouseMove(e);
      }}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setIsHovered(true);
      }}
      onPointerLeave={() => setIsHovered(false)}
      className={`group relative overflow-hidden rounded-[2rem] border transition-[border-color,background-color,box-shadow] duration-200 backdrop-blur-xl backdrop-saturate-150 ${
        isDark
          ? "border-white/[0.15] bg-[#071326]/52 shadow-[0_20px_52px_-16px_rgba(2,6,23,0.72),inset_0_1px_0_0_rgba(255,255,255,0.2)] [@media(hover:hover)_and_(pointer:fine)]:hover:border-cyan-300/35 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#091830]/60"
          : "border-white/85 bg-white/58 shadow-[0_20px_52px_-16px_rgba(3,105,161,0.18),inset_0_1px_0_0_rgba(255,255,255,0.96)] [@media(hover:hover)_and_(pointer:fine)]:hover:border-white [@media(hover:hover)_and_(pointer:fine)]:hover:bg-white/68"
      } ${className}`}
    >
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-[2rem] transition-opacity duration-300"
          style={{
            opacity: isHovered ? 1 : 0,
            background: isDark
              ? `radial-gradient(480px circle at ${mousePos.x}px ${mousePos.y}px, rgba(56, 189, 248, 0.16), rgba(52, 211, 153, 0.05) 42%, transparent 72%)`
              : `radial-gradient(480px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 255, 255, 0.72), rgba(56, 189, 248, 0.15) 45%, transparent 72%)`,
          }}
        />
      )}

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent ${
          isDark ? "via-white/40" : "via-white"
        } to-transparent`}
      />

      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

// ============================================================================
// 4. STICKY GLASS PROJECT CARD COMPONENT
// ============================================================================
interface ProjectSlide {
  src: string;
  device: "laptop" | "mobile";
}

interface ProjectShowcaseItem {
  id: string;
  indexLabel: string;
  badge: string;
  badgeType: "emerald" | "cyan" | "blue";
  title: string;
  desc: string;
  highlights: readonly string[];
  tags: readonly string[];
  slides: readonly ProjectSlide[];
  domainLabel: string;
  actionType: "live" | "internal" | "coming_soon";
  liveUrl?: string;
}

function StickyProjectCard({
  project,
  idx,
  isDark,
  lang,
}: {
  project: ProjectShowcaseItem;
  idx: number;
  isDark: boolean;
  lang: Lang;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [activeImgIdx, setActiveImgIdx] = useState(0);

  const isReversed = idx % 2 === 1;
  const stickyTopOffset = 84 + idx * 18;
  const currentSlide = project.slides[activeImgIdx] || project.slides[0];
  const isMobileSlide = currentSlide.device === "mobile";

  useEffect(() => {
    if (isPaused || project.slides.length <= 1) return;
    const timer = setInterval(() => {
      setActiveImgIdx((prev) => (prev + 1) % project.slides.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [isPaused, project.slides.length]);

  const handleMouseMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!cardRef.current || prefersReducedMotion) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const badgeStyle =
    project.badgeType === "emerald"
      ? isDark
        ? "bg-emerald-400/15 border-emerald-300/35 text-emerald-200"
        : "bg-emerald-500/15 border-emerald-600/35 text-emerald-900"
      : project.badgeType === "cyan"
      ? isDark
        ? "bg-cyan-400/15 border-cyan-300/35 text-cyan-200"
        : "bg-sky-500/15 border-sky-600/35 text-sky-900"
      : isDark
      ? "bg-blue-400/15 border-blue-300/35 text-blue-200"
      : "bg-blue-500/15 border-blue-600/35 text-blue-900";

  const accentGlow =
    project.badgeType === "emerald"
      ? "from-emerald-400/15 via-cyan-400/10 to-transparent"
      : project.badgeType === "cyan"
      ? "from-cyan-400/15 via-sky-400/10 to-transparent"
      : "from-blue-400/15 via-indigo-400/10 to-transparent";

  return (
    <div
      style={{ top: `${stickyTopOffset}px`, zIndex: 10 + idx }}
      className="lg:sticky"
    >
      <motion.article
        ref={cardRef}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, ease: FLUID_EASE }}
        onPointerMove={(e) => {
          if (e.pointerType === "mouse") handleMouseMove(e);
        }}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setIsHovered(true);
        }}
        onPointerLeave={() => setIsHovered(false)}
        className={`group relative overflow-hidden rounded-[2rem] border p-5 sm:p-7 lg:p-8 transition-[border-color,background-color] duration-200 backdrop-blur-2xl backdrop-saturate-150 ${
          isDark
            ? "border-white/[0.17] bg-[#071326]/78 shadow-[0_-10px_32px_rgba(0,0,0,0.5),0_24px_56px_-16px_rgba(0,0,0,0.82),inset_0_1px_0_0_rgba(255,255,255,0.2)] [@media(hover:hover)_and_(pointer:fine)]:hover:border-cyan-300/40"
            : "border-white/90 bg-white/80 shadow-[0_-8px_28px_rgba(3,105,161,0.10),0_24px_56px_-16px_rgba(3,105,161,0.2),inset_0_1px_0_0_rgba(255,255,255,1)] [@media(hover:hover)_and_(pointer:fine)]:hover:border-white"
        }`}
      >
        {!prefersReducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-px rounded-[2rem] transition-opacity duration-300"
            style={{
              opacity: isHovered ? 1 : 0,
              background: isDark
                ? `radial-gradient(540px circle at ${mousePos.x}px ${mousePos.y}px, rgba(56, 189, 248, 0.16), transparent 65%)`
                : `radial-gradient(540px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 255, 255, 0.7), rgba(14, 165, 233, 0.14) 50%, transparent 70%)`,
            }}
          />
        )}

        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent ${
            isDark ? "via-white/40" : "via-white"
          } to-transparent`}
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          <div
            className={`lg:col-span-5 space-y-4 ${
              isReversed ? "lg:order-2" : "lg:order-1"
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <span
                className={`px-3 py-0.5 rounded-full border backdrop-blur-md font-mono text-[11px] font-medium ${badgeStyle}`}
              >
                {project.badge}
              </span>
              <span
                className={`font-mono text-xs font-bold tracking-widest tabular-nums ${
                  isDark ? "text-slate-400" : "text-slate-500"
                }`}
              >
                {project.indexLabel}
              </span>
            </div>

            <div className="space-y-2">
              <h3
                style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
                className={`text-2xl sm:text-3xl leading-[1.12] ${
                  isDark ? "text-white" : "text-slate-900"
                }`}
              >
                {project.title}
              </h3>
              <p
                className={`text-xs leading-relaxed line-clamp-3 ${
                  isDark ? "text-slate-200/90" : "text-slate-700"
                }`}
              >
                {project.desc}
              </p>
            </div>

            <ul className="space-y-1.5">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className={`flex items-start gap-2 text-xs ${
                    isDark ? "text-slate-200/90" : "text-slate-700"
                  }`}
                >
                  <CheckCircle2
                    className={`h-3.5 w-3.5 shrink-0 mt-0.5 ${
                      project.badgeType === "emerald"
                        ? isDark
                          ? "text-emerald-400"
                          : "text-emerald-600"
                        : isDark
                        ? "text-cyan-400"
                        : "text-sky-600"
                    }`}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className={`px-2.5 py-0.5 rounded-lg border backdrop-blur-md font-mono text-[10px] ${
                    isDark
                      ? "border-white/[0.14] bg-white/[0.06] text-slate-200"
                      : "border-white/80 bg-white/60 text-slate-700"
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              {project.actionType === "live" && project.liveUrl && (
                <motion.a
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  transition={TACTILE_SPRING}
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-[background-color,transform] duration-150 shadow-md ${FOCUS_RING} ${
                    isDark
                      ? "bg-white text-slate-950 hover:bg-cyan-50 shadow-[0_0_24px_rgba(255,255,255,0.22)]"
                      : "bg-slate-900 text-white hover:bg-slate-800"
                  }`}
                >
                  <span>
                    {lang === "en" ? "View Live Site" : "Buka Website Live"}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </motion.a>
              )}

              {project.actionType === "internal" && (
                <div
                  className={`inline-flex items-center gap-2 rounded-full border backdrop-blur-md px-4 py-2 text-[11px] font-mono ${
                    isDark
                      ? "border-white/15 bg-white/[0.06] text-slate-200"
                      : "border-white/80 bg-white/70 text-slate-700"
                  }`}
                >
                  <Lock className="h-3.5 w-3.5 text-cyan-400" />
                  <span>
                    {lang === "en"
                      ? "Internal Corporate System"
                      : "Sistem Internal Perusahaan"}
                  </span>
                </div>
              )}

              {project.actionType === "coming_soon" && (
                <div
                  className={`inline-flex items-center gap-2 rounded-full border backdrop-blur-md px-4 py-2 text-[11px] font-mono font-semibold ${
                    isDark
                      ? "border-amber-400/35 bg-amber-500/15 text-amber-200"
                      : "border-amber-600/35 bg-amber-500/15 text-amber-900"
                  }`}
                >
                  <Clock className="h-3.5 w-3.5 animate-pulse" />
                  <span>Coming Soon</span>
                </div>
              )}
            </div>
          </div>

          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className={`lg:col-span-7 ${
              isReversed ? "lg:order-1" : "lg:order-2"
            }`}
          >
            <div
              className={`relative rounded-2xl border p-4 sm:p-5 h-[280px] sm:h-[360px] flex flex-col justify-between overflow-hidden backdrop-blur-xl ${
                isDark
                  ? "border-white/15 bg-[#040c1a]/65 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.85),inset_0_1px_0_0_rgba(255,255,255,0.12)]"
                  : "border-white/90 bg-white/55 shadow-[0_20px_50px_-15px_rgba(3,105,161,0.18),inset_0_1px_0_0_rgba(255,255,255,0.95)]"
              }`}
            >
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 bg-gradient-to-tr ${accentGlow}`}
              />

              <div className="relative z-10 flex items-center justify-between">
                <div
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border backdrop-blur-md text-[10px] font-mono ${
                    isDark
                      ? "border-white/15 bg-white/[0.06] text-slate-200"
                      : "border-white/90 bg-white/80 text-slate-700"
                  }`}
                >
                  {isMobileSlide ? (
                    <>
                      <Smartphone className="h-3 w-3 text-emerald-400" />
                      <span>Mobile Portal</span>
                    </>
                  ) : (
                    <>
                      <Laptop className="h-3 w-3 text-cyan-400" />
                      <span>{project.domainLabel}</span>
                    </>
                  )}
                </div>

                <span
                  className={`text-[10px] font-mono tabular-nums ${
                    isDark ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  {isMobileSlide ? "9 : 19" : "16 : 10"}
                </span>
              </div>

              <div className="relative z-10 flex-1 flex items-center justify-center my-2 overflow-hidden select-none">
                <AnimatePresence mode="wait">
                  {isMobileSlide ? (
                    <motion.div
                      key={currentSlide.src}
                      initial={{ opacity: 0, y: 14, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -14, scale: 0.96 }}
                      transition={TACTILE_SPRING}
                      className="relative h-[205px] sm:h-[268px] aspect-[9/19] rounded-[1.65rem] border-[4px] border-slate-700/90 bg-slate-950 shadow-[0_18px_40px_rgba(0,0,0,0.75)] overflow-hidden flex flex-col"
                    >
                      <div className="h-3.5 bg-slate-950 flex items-center justify-center shrink-0">
                        <span className="h-1 w-8 rounded-full bg-slate-800" />
                      </div>
                      <img
                        src={currentSlide.src}
                        alt={`${project.title} Mobile View ${activeImgIdx + 1}`}
                        className="w-full flex-1 object-cover object-top pointer-events-none"
                      />
                      <div className="h-2.5 bg-slate-950 flex items-center justify-center shrink-0">
                        <span className="h-0.5 w-8 rounded-full bg-slate-700" />
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={currentSlide.src}
                      initial={{ opacity: 0, x: 18, scale: 0.97 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: -18, scale: 0.97 }}
                      transition={TACTILE_SPRING}
                      className="w-full max-w-[430px] sm:max-w-[480px] flex flex-col items-center"
                    >
                      <div className="w-full aspect-[16/10] rounded-t-xl border-[3px] border-slate-700/90 bg-slate-950 overflow-hidden shadow-[0_16px_36px_rgba(0,0,0,0.65)]">
                        <img
                          src={currentSlide.src}
                          alt={`${project.title} Desktop View ${activeImgIdx + 1}`}
                          className="h-full w-full object-cover object-top pointer-events-none"
                        />
                      </div>
                      <div className="w-[106%] h-2.5 rounded-b-lg bg-gradient-to-b from-slate-500 to-slate-700 shadow-md flex items-center justify-center">
                        <span className="h-0.5 w-12 rounded-full bg-slate-800/70" />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  {project.slides.map((slide, dotIdx) => {
                    const isActive = dotIdx === activeImgIdx;
                    return (
                      <button
                        key={slide.src}
                        type="button"
                        onClick={() => setActiveImgIdx(dotIdx)}
                        aria-label={`Slide ${dotIdx + 1}`}
                        className={`h-1.5 rounded-full transition-[width,background-color] duration-200 cursor-pointer ${FOCUS_RING} ${
                          isActive
                            ? isDark
                              ? "w-6 bg-cyan-300 shadow-[0_0_8px_rgba(103,232,249,0.8)]"
                              : "w-6 bg-sky-600"
                            : isDark
                            ? "w-1.5 bg-white/30 hover:bg-white/60"
                            : "w-1.5 bg-slate-400/60 hover:bg-slate-600"
                        }`}
                      />
                    );
                  })}
                </div>

                <span
                  className={`text-[10px] font-mono tabular-nums ${
                    isDark ? "text-slate-300" : "text-slate-600"
                  }`}
                >
                  {activeImgIdx + 1} / {project.slides.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

// ============================================================================
// 5. ANIMATED SCROLL-DRIVEN WORK EXPERIENCE TIMELINE
// ============================================================================
interface ExperienceEntry {
  num: string;
  period: string;
  company: string;
  role: string;
  desc: string;
  tags: readonly string[];
  isCurrent: boolean;
}

function ExperienceTimelineSection({
  eyebrow,
  spanLabel,
  heading,
  subtitle,
  items,
  isDark,
}: {
  eyebrow: string;
  spanLabel: string;
  heading: string;
  subtitle: string;
  items: readonly ExperienceEntry[];
  isDark: boolean;
}) {
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 55%"],
  });

  const smoothLineScale = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  const secondNodeGlow = useTransform(smoothLineScale, [0.55, 0.85], [0.35, 1]);

  return (
    <GlassCard isDark={isDark} className="p-7 sm:p-10 lg:p-12 space-y-12">
      <motion.div
        variants={SECTION_REVEAL}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="space-y-4"
      >
        <div className="flex items-center justify-between text-[11px] font-mono tracking-[0.18em] uppercase">
          <span className={isDark ? "text-cyan-300/90" : "text-sky-700"}>
            {eyebrow}
          </span>
          <span className={isDark ? "text-slate-300" : "text-slate-600"}>
            {spanLabel}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-6">
            <h3
              className={`text-4xl sm:text-5xl font-extrabold tracking-tight ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              {heading}
              <span className="text-emerald-400">.</span>
            </h3>
          </div>
          <div className="lg:col-span-6 lg:flex lg:justify-end">
            <p
              className={`text-sm sm:text-base leading-relaxed max-w-md ${
                isDark ? "text-slate-200/90" : "text-slate-700"
              }`}
            >
              {subtitle}
            </p>
          </div>
        </div>
      </motion.div>

      <div ref={timelineRef} className="relative space-y-0">
        {items.map((exp, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <motion.div
              key={exp.num}
              variants={SECTION_REVEAL}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={idx * 0.08}
              className="grid grid-cols-12 gap-4 md:gap-8"
            >
              <div className="col-span-12 md:col-span-3 pt-0.5 space-y-1 pl-9 md:pl-0">
                <p
                  className={`text-xs font-mono font-semibold tabular-nums ${
                    isDark ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  {exp.num}
                </p>
                <p
                  className={`text-xs sm:text-sm font-medium ${
                    isDark ? "text-slate-200" : "text-slate-700"
                  }`}
                >
                  {exp.period}
                </p>
              </div>

              <div className="col-span-2 md:col-span-1 flex flex-col items-center relative -mt-10 md:mt-0">
                <motion.div
                  style={idx > 0 ? { opacity: secondNodeGlow } : undefined}
                  className={`relative z-10 h-6 w-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 backdrop-blur-md ${
                    exp.isCurrent
                      ? isDark
                        ? "bg-emerald-500/25 ring-1 ring-emerald-300/70 shadow-[0_0_16px_rgba(52,211,153,0.55)]"
                        : "bg-emerald-500/20 ring-1 ring-emerald-600/50 shadow-[0_0_14px_rgba(16,185,129,0.3)]"
                      : isDark
                      ? "bg-cyan-500/20 ring-1 ring-cyan-300/60"
                      : "bg-sky-500/20 ring-1 ring-sky-600/40"
                  }`}
                >
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      exp.isCurrent
                        ? isDark
                          ? "bg-emerald-300"
                          : "bg-emerald-600"
                        : isDark
                        ? "bg-cyan-300"
                        : "bg-sky-700"
                    }`}
                  />
                </motion.div>

                {!isLast && (
                  <div className="relative w-[2px] flex-1 min-h-[130px] my-1.5 overflow-hidden rounded-full">
                    <div
                      className={`absolute inset-0 ${
                        isDark ? "bg-white/15" : "bg-slate-900/15"
                      }`}
                    />
                    <motion.div
                      style={{ scaleY: smoothLineScale, transformOrigin: "top" }}
                      className={`absolute inset-0 ${
                        isDark
                          ? "bg-gradient-to-b from-cyan-300 via-emerald-300 to-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.75)]"
                          : "bg-gradient-to-b from-sky-600 via-teal-500 to-emerald-500"
                      }`}
                    />
                  </div>
                )}
              </div>

              <div
                className={`col-span-10 md:col-span-8 space-y-3 -mt-10 md:mt-0 ${
                  !isLast ? "pb-14" : "pb-2"
                }`}
              >
                <p
                  className={`text-[11px] font-mono font-semibold uppercase tracking-[0.14em] ${
                    isDark ? "text-cyan-300" : "text-sky-700"
                  }`}
                >
                  {exp.company}
                </p>
                <h4
                  className={`text-xl sm:text-2xl font-extrabold tracking-tight ${
                    isDark ? "text-white" : "text-slate-900"
                  }`}
                >
                  {exp.role}
                </h4>
                <p
                  className={`text-xs sm:text-sm leading-relaxed max-w-2xl ${
                    isDark ? "text-slate-200/90" : "text-slate-700"
                  }`}
                >
                  {exp.desc}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`px-3 py-1 rounded-lg border backdrop-blur-md text-[11px] font-medium ${
                        isDark
                          ? "border-white/15 bg-white/[0.06] text-slate-200"
                          : "border-white/85 bg-white/75 text-slate-700 shadow-xs"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </GlassCard>
  );
}

// ============================================================================
// 6. SINGLE CERTIFICATE CARD (MIKROTIK + MTCNA EMBLEM FRONT)
// ============================================================================
interface CertificateItem {
  id: string;
  num: string;
  category: "it";
  categoryLabel: string;
  year: string;
  issuer: string;
  issuerShort: string;
  title: string;
  credentialId: string;
  imageSrc: string;
}

function SingleCertificateCard({
  cert,
  isDark,
  lang,
  onInspect,
}: {
  cert: CertificateItem;
  isDark: boolean;
  lang: Lang;
  onInspect: (cert: CertificateItem) => void;
}) {
  return (
    <GlassCard
      isDark={isDark}
      className="p-6 sm:p-8 flex flex-col justify-between"
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className={`font-mono text-xs font-semibold tabular-nums ${
            isDark ? "text-slate-300" : "text-slate-500"
          }`}
        >
          {cert.num}
        </span>

        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.75)]" />
          <MikroTikWordmark className="h-5 w-auto" isDark={isDark} />
        </div>
      </div>

      <button
        type="button"
        onClick={() => onInspect(cert)}
        className={`my-6 w-full flex items-center justify-center cursor-zoom-in rounded-2xl ${FOCUS_RING}`}
      >
        <div
          className={`relative w-full rounded-2xl border p-6 sm:p-7 overflow-hidden transition-transform duration-200 group-hover:scale-[1.015] backdrop-blur-xl ${
            isDark
              ? "border-white/18 bg-gradient-to-br from-[#0a1426]/85 via-[#060d1a]/80 to-[#130910]/85 shadow-[0_18px_40px_rgba(0,0,0,0.75)]"
              : "border-white/90 bg-gradient-to-br from-white/85 via-slate-50/75 to-rose-50/65 shadow-[0_14px_34px_rgba(3,105,161,0.14)]"
          }`}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 400 180"
            className={`pointer-events-none absolute inset-0 h-full w-full ${
              isDark ? "opacity-[0.07]" : "opacity-[0.09]"
            }`}
            fill="none"
          >
            <path
              d="M-20 30 Q 80 0, 180 30 T 380 30 T 580 30"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path
              d="M-20 65 Q 80 35, 180 65 T 380 65 T 580 65"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path
              d="M-20 100 Q 80 70, 180 100 T 380 100 T 580 100"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path
              d="M-20 135 Q 80 105, 180 135 T 380 135 T 580 135"
              stroke="currentColor"
              strokeWidth="1.2"
            />
          </svg>

          <div className="relative z-10 flex flex-col items-center text-center space-y-4">
            <div className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#8f1d24] via-[#b9252e] to-[#9b1c24] px-5 py-2 shadow-[0_8px_22px_rgba(185,37,46,0.4)] border border-white/20">
              <MikroTikWordmark className="h-6 w-auto" variant="white" />
            </div>

            <div className="flex flex-col items-center space-y-1">
              <span
                className={`text-4xl sm:text-5xl font-black tracking-[0.08em] leading-none ${
                  isDark ? "text-white" : "text-slate-900"
                }`}
              >
                MTCNA
              </span>
              <p
                className={`text-[11px] font-mono uppercase tracking-[0.18em] ${
                  isDark ? "text-slate-300" : "text-slate-600"
                }`}
              >
                Certified Network Associate
              </p>
            </div>

            <div
              className={`w-full pt-3 border-t flex items-center justify-between text-[10px] font-mono ${
                isDark
                  ? "border-white/15 text-slate-300"
                  : "border-slate-900/10 text-slate-600"
              }`}
            >
              <span>CERT NO: {cert.credentialId}</span>
              <span
                className={`inline-flex items-center gap-1 font-semibold ${
                  isDark ? "text-emerald-300" : "text-emerald-700"
                }`}
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                MIKROTIK ACADEMY
              </span>
            </div>
          </div>
        </div>
      </button>

      <div className="space-y-4">
        <div className="space-y-1">
          <p
            className={`text-[10px] font-mono font-semibold uppercase tracking-wider ${
              isDark ? "text-cyan-300" : "text-sky-700"
            }`}
          >
            {cert.categoryLabel} • {cert.year}
          </p>
          <h4
            className={`text-lg sm:text-xl font-extrabold leading-snug tracking-tight ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            {cert.title}
          </h4>
          <p
            className={`text-xs ${
              isDark ? "text-slate-300" : "text-slate-600"
            }`}
          >
            {cert.issuer} • ID: {cert.credentialId}
          </p>
        </div>

        <div
          className={`pt-3.5 border-t flex items-center justify-between ${
            isDark ? "border-white/15" : "border-slate-900/10"
          }`}
        >
          <button
            type="button"
            onClick={() => onInspect(cert)}
            className={`text-xs font-bold transition-colors cursor-pointer rounded ${FOCUS_RING} ${
              isDark
                ? "text-emerald-300 hover:text-emerald-200"
                : "text-teal-800 hover:text-teal-950"
            }`}
          >
            {lang === "en" ? "Explore credential" : "Lihat sertifikat"}
          </button>

          <button
            type="button"
            onClick={() => onInspect(cert)}
            aria-label={`Inspect ${cert.title}`}
            className={`h-8 w-8 rounded-full border backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer ${FOCUS_RING} ${
              isDark
                ? "border-white/20 bg-white/[0.06] text-slate-200 hover:border-emerald-300/60 hover:text-emerald-300"
                : "border-white/90 bg-white/80 text-slate-800 hover:border-teal-600/50 hover:text-teal-800"
            }`}
          >
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </GlassCard>
  );
}

// ============================================================================
// 7. BONUS SECTION: OCEAN FISHING MINI-GAME
// ============================================================================
interface FishSpecies {
  id: string;
  nameEn: string;
  nameId: string;
  rarityEn: string;
  rarityId: string;
  points: number;
  color: string;
  accentColor: string;
  size: number;
  speed: number;
  minDepth: number;
  maxDepth: number;
}

const FISH_SPECIES: FishSpecies[] = [
  {
    id: "clownfish",
    nameEn: "Coral Clownfish",
    nameId: "Ikan Badut Karang",
    rarityEn: "Common",
    rarityId: "Umum",
    points: 15,
    color: "#fb923c",
    accentColor: "#ffffff",
    size: 16,
    speed: 1.35,
    minDepth: 0.42,
    maxDepth: 0.58,
  },
  {
    id: "snapper",
    nameEn: "Ruby Red Snapper",
    nameId: "Kakap Merah",
    rarityEn: "Uncommon",
    rarityId: "Menengah",
    points: 30,
    color: "#f43f5e",
    accentColor: "#fecdd3",
    size: 21,
    speed: 1.75,
    minDepth: 0.5,
    maxDepth: 0.68,
  },
  {
    id: "tuna",
    nameEn: "Bluefin Tuna",
    nameId: "Tuna Sirip Biru",
    rarityEn: "Rare",
    rarityId: "Langka",
    points: 55,
    color: "#38bdf8",
    accentColor: "#e0f2fe",
    size: 26,
    speed: 2.35,
    minDepth: 0.58,
    maxDepth: 0.78,
  },
  {
    id: "manta",
    nameEn: "Emerald Manta Ray",
    nameId: "Pari Manta Zamrud",
    rarityEn: "Epic",
    rarityId: "Epik",
    points: 90,
    color: "#34d399",
    accentColor: "#a7f3d0",
    size: 31,
    speed: 1.9,
    minDepth: 0.68,
    maxDepth: 0.86,
  },
  {
    id: "golden_dolphin",
    nameEn: "Golden Mahi-Mahi",
    nameId: "Lemadang Emas",
    rarityEn: "Legendary",
    rarityId: "Legendaris",
    points: 150,
    color: "#facc15",
    accentColor: "#fef08a",
    size: 34,
    speed: 2.85,
    minDepth: 0.75,
    maxDepth: 0.92,
  },
];

interface SwimmingFish {
  uid: number;
  species: FishSpecies;
  x: number;
  yRatio: number;
  dir: 1 | -1;
  wobble: number;
}

interface CatchRecord {
  uid: number;
  species: FishSpecies;
  points: number;
}

type FishingPhase = "idle" | "casting" | "waiting" | "bite" | "caught" | "escaped";

function OceanFishingGame({ isDark, lang }: { isDark: boolean; lang: Lang }) {
  const gameCanvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<FishingPhase>("idle");
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [catches, setCatches] = useState<CatchRecord[]>([]);
  const [lastCatch, setLastCatch] = useState<CatchRecord | null>(null);

  const phaseRef = useRef<FishingPhase>("idle");
  const isDarkRef = useRef(isDark);
  const hookDepthRef = useRef(0);
  const targetHookDepthRef = useRef(0.66);
  const hookedFishRef = useRef<SwimmingFish | null>(null);
  const biteTimerRef = useRef<number | null>(null);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  const clearTimers = () => {
    if (biteTimerRef.current) {
      window.clearTimeout(biteTimerRef.current);
      biteTimerRef.current = null;
    }
    if (resetTimerRef.current) {
      window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }
  };

  const handleAction = useCallback(() => {
    const current = phaseRef.current;

    if (current === "idle" || current === "caught" || current === "escaped") {
      clearTimers();
      hookedFishRef.current = null;
      setLastCatch(null);
      targetHookDepthRef.current = 0.48 + Math.random() * 0.36;
      setPhase("casting");

      biteTimerRef.current = window.setTimeout(() => {
        setPhase("waiting");
      }, 450);
      return;
    }

    if (current === "casting" || current === "waiting") {
      clearTimers();
      hookedFishRef.current = null;
      setCombo(0);
      setPhase("escaped");
      resetTimerRef.current = window.setTimeout(() => {
        setPhase("idle");
      }, 1300);
      return;
    }

    if (current === "bite") {
      clearTimers();
      const caughtFish = hookedFishRef.current;
      if (caughtFish) {
        const nextCombo = combo + 1;
        const bonusMultiplier = nextCombo >= 3 ? 1.25 : 1;
        const earned = Math.round(caughtFish.species.points * bonusMultiplier);
        const record: CatchRecord = {
          uid: Date.now(),
          species: caughtFish.species,
          points: earned,
        };
        setScore((s) => s + earned);
        setCombo(nextCombo);
        setLastCatch(record);
        setCatches((prev) => [record, ...prev].slice(0, 6));
      }
      hookedFishRef.current = null;
      setPhase("caught");
      resetTimerRef.current = window.setTimeout(() => {
        setPhase("idle");
      }, 2100);
    }
  }, [combo]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.code === "Space" &&
        document.activeElement?.tagName !== "BUTTON" &&
        document.activeElement?.tagName !== "A"
      ) {
        const bonusEl = document.getElementById("bonus");
        if (bonusEl) {
          const rect = bonusEl.getBoundingClientRect();
          if (rect.top < window.innerHeight && rect.bottom > 0) {
            e.preventDefault();
            handleAction();
          }
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      clearTimers();
    };
  }, [handleAction]);

  useEffect(() => {
    const canvas = gameCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let t = 0;

    const fishes: SwimmingFish[] = Array.from({ length: 8 }, (_, idx) => {
      const species = FISH_SPECIES[idx % FISH_SPECIES.length];
      return {
        uid: idx + 1,
        species,
        x: 60 + idx * 95,
        yRatio:
          species.minDepth +
          Math.random() * (species.maxDepth - species.minDepth),
        dir: idx % 2 === 0 ? 1 : -1,
        wobble: Math.random() * Math.PI * 2,
      };
    });

    const bubbles = Array.from({ length: 18 }, () => ({
      x: Math.random() * 800,
      y: 140 + Math.random() * 240,
      r: 1.5 + Math.random() * 2.5,
      spd: 0.45 + Math.random() * 0.65,
    }));

    const drawFish = (
      x: number,
      y: number,
      dir: 1 | -1,
      species: FishSpecies,
      wobble: number,
      isBiting: boolean
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(dir, 1);

      const tailSwing = Math.sin(wobble * 4) * (isBiting ? 6 : 3.5);
      const s = species.size;

      ctx.fillStyle = species.accentColor;
      ctx.beginPath();
      ctx.moveTo(-s * 0.75, 0);
      ctx.lineTo(-s * 1.35, -s * 0.45 + tailSwing);
      ctx.lineTo(-s * 1.15, 0);
      ctx.lineTo(-s * 1.35, s * 0.45 + tailSwing);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = species.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, s, s * 0.54, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = species.accentColor;
      ctx.beginPath();
      ctx.moveTo(-s * 0.2, -s * 0.48);
      ctx.lineTo(s * 0.15, -s * 0.85);
      ctx.lineTo(s * 0.35, -s * 0.42);
      ctx.closePath();
      ctx.fill();

      if (species.id === "clownfish") {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(-s * 0.25, -s * 0.45, s * 0.18, s * 0.9);
        ctx.fillRect(s * 0.22, -s * 0.4, s * 0.16, s * 0.8);
      }

      ctx.fillStyle = "#0f172a";
      ctx.beginPath();
      ctx.arc(s * 0.55, -s * 0.12, Math.max(2, s * 0.11), 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(s * 0.58, -s * 0.15, Math.max(1, s * 0.045), 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const render = () => {
      t += 0.02;
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      if (
        canvas.width !== Math.floor(rect.width * dpr) ||
        canvas.height !== Math.floor(rect.height * dpr)
      ) {
        canvas.width = Math.floor(rect.width * dpr);
        canvas.height = Math.floor(rect.height * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      const w = rect.width;
      const h = rect.height;
      const dark = isDarkRef.current;

      ctx.clearRect(0, 0, w, h);

      const waterTop = h * 0.32;

      const waterGrad = ctx.createLinearGradient(0, waterTop, 0, h);
      if (dark) {
        waterGrad.addColorStop(0, "rgba(14, 116, 144, 0.38)");
        waterGrad.addColorStop(0.5, "rgba(7, 45, 78, 0.62)");
        waterGrad.addColorStop(1, "rgba(3, 15, 32, 0.85)");
      } else {
        waterGrad.addColorStop(0, "rgba(56, 189, 248, 0.42)");
        waterGrad.addColorStop(0.5, "rgba(2, 132, 199, 0.58)");
        waterGrad.addColorStop(1, "rgba(3, 105, 161, 0.78)");
      }

      ctx.beginPath();
      ctx.moveTo(0, h);
      for (let x = 0; x <= w; x += 12) {
        const wy =
          waterTop +
          Math.sin(x * 0.015 + t * 1.8) * 4 +
          Math.cos(x * 0.028 - t * 1.2) * 2;
        ctx.lineTo(x, wy);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fillStyle = waterGrad;
      ctx.fill();

      ctx.beginPath();
      for (let x = 0; x <= w; x += 12) {
        const wy =
          waterTop +
          Math.sin(x * 0.015 + t * 1.8) * 4 +
          Math.cos(x * 0.028 - t * 1.2) * 2;
        if (x === 0) ctx.moveTo(x, wy);
        else ctx.lineTo(x, wy);
      }
      ctx.strokeStyle = dark
        ? "rgba(103, 232, 249, 0.55)"
        : "rgba(255, 255, 255, 0.85)";
      ctx.lineWidth = 2;
      ctx.stroke();

      bubbles.forEach((b) => {
        b.y -= b.spd;
        if (b.y < waterTop + 8) {
          b.y = h - 10;
          b.x = Math.random() * w;
        }
        ctx.strokeStyle = dark
          ? "rgba(186, 230, 253, 0.25)"
          : "rgba(255, 255, 255, 0.5)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(b.x % w, b.y, b.r, 0, Math.PI * 2);
        ctx.stroke();
      });

      const boatX = Math.min(115, w * 0.18);
      const boatY = waterTop + Math.sin(boatX * 0.015 + t * 1.8) * 4;
      ctx.save();
      ctx.translate(boatX, boatY);
      ctx.rotate(Math.cos(boatX * 0.015 + t * 1.8) * 0.04);

      ctx.fillStyle = dark ? "#1e293b" : "#0f172a";
      ctx.beginPath();
      ctx.moveTo(-42, -4);
      ctx.lineTo(46, -4);
      ctx.lineTo(32, 13);
      ctx.lineTo(-28, 13);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-39, 0);
      ctx.lineTo(43, 0);
      ctx.stroke();

      ctx.fillStyle = dark ? "#e2e8f0" : "#1e293b";
      ctx.beginPath();
      ctx.arc(6, -24, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(1, -18, 10, 14);

      const rodTipX = 56;
      const rodTipY =
        -44 + (phaseRef.current === "bite" ? Math.sin(t * 18) * 4 : 0);
      ctx.strokeStyle = dark ? "#94a3b8" : "#334155";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(10, -12);
      ctx.quadraticCurveTo(32, -32, rodTipX, rodTipY);
      ctx.stroke();
      ctx.restore();

      const currentPhase = phaseRef.current;
      const desiredDepth =
        currentPhase === "idle" ||
        currentPhase === "caught" ||
        currentPhase === "escaped"
          ? 0
          : targetHookDepthRef.current;

      hookDepthRef.current += (desiredDepth - hookDepthRef.current) * 0.1;

      const lineStartX = boatX + 54;
      const lineStartY = boatY - 43;
      const hookX = Math.min(w * 0.56, boatX + 165);
      const hookY =
        hookDepthRef.current > 0.02
          ? h * hookDepthRef.current +
            (currentPhase === "bite" ? Math.sin(t * 22) * 5 : Math.sin(t * 2) * 2)
          : lineStartY + 18;

      if (hookDepthRef.current > 0.02) {
        ctx.strokeStyle = dark
          ? "rgba(226, 232, 240, 0.7)"
          : "rgba(15, 23, 42, 0.65)";
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(lineStartX, lineStartY);
        ctx.quadraticCurveTo(
          (lineStartX + hookX) * 0.5,
          hookY * 0.72,
          hookX,
          hookY
        );
        ctx.stroke();

        const bobberX = lineStartX + (hookX - lineStartX) * 0.42;
        const bobberY =
          waterTop +
          Math.sin(bobberX * 0.015 + t * 1.8) * 4 +
          (currentPhase === "bite" ? 5 : 0);
        ctx.fillStyle = "#ef4444";
        ctx.beginPath();
        ctx.arc(bobberX, bobberY - 2, 4.5, Math.PI, 0);
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(bobberX, bobberY - 2, 4.5, 0, Math.PI);
        ctx.fill();

        ctx.strokeStyle = "#cbd5e1";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(hookX, hookY + 4, 4, 0, Math.PI);
        ctx.stroke();

        ctx.fillStyle = currentPhase === "bite" ? "#facc15" : "#34d399";
        ctx.beginPath();
        ctx.arc(hookX, hookY + 5, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      fishes.forEach((f) => {
        f.wobble += 0.05;
        const isThisHooked = hookedFishRef.current?.uid === f.uid;

        if (isThisHooked && currentPhase === "bite") {
          f.x = hookX - f.dir * (f.species.size * 0.85);
          f.yRatio = hookY / h;
        } else {
          f.x += f.species.speed * f.dir;
          if (f.dir === 1 && f.x > w + 45) {
            f.x = -45;
            f.yRatio =
              f.species.minDepth +
              Math.random() * (f.species.maxDepth - f.species.minDepth);
          } else if (f.dir === -1 && f.x < -45) {
            f.x = w + 45;
            f.yRatio =
              f.species.minDepth +
              Math.random() * (f.species.maxDepth - f.species.minDepth);
          }

          if (
            currentPhase === "waiting" &&
            !hookedFishRef.current &&
            hookDepthRef.current > 0.35
          ) {
            const fy = f.yRatio * h;
            const dist = Math.hypot(f.x - hookX, fy - hookY);
            if (dist < 34) {
              hookedFishRef.current = f;
              setPhase("bite");
              biteTimerRef.current = window.setTimeout(() => {
                if (phaseRef.current === "bite") {
                  hookedFishRef.current = null;
                  setCombo(0);
                  setPhase("escaped");
                  resetTimerRef.current = window.setTimeout(() => {
                    setPhase("idle");
                  }, 1300);
                }
              }, 1650);
            }
          }
        }

        drawFish(
          f.x,
          f.yRatio * h + Math.sin(f.wobble) * 3,
          f.dir,
          f.species,
          f.wobble,
          isThisHooked
        );
      });

      if (currentPhase === "bite") {
        const pulse = 1 + Math.sin(t * 20) * 0.14;
        ctx.save();
        ctx.translate(hookX, hookY - 28);
        ctx.scale(pulse, pulse);
        ctx.fillStyle = "#facc15";
        ctx.beginPath();
        ctx.arc(0, 0, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#0f172a";
        ctx.font = "900 18px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("!", 0, 1);
        ctx.restore();
      }

      ctx.restore();
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, []);

  const resetScore = () => {
    clearTimers();
    hookedFishRef.current = null;
    setScore(0);
    setCombo(0);
    setCatches([]);
    setLastCatch(null);
    setPhase("idle");
  };

  const statusText = {
    idle:
      lang === "en"
        ? "Cast your line into the ocean!"
        : "Lempar kailmu ke laut untuk mulai!",
    casting: lang === "en" ? "Dropping bait..." : "Menurunkan umpan...",
    waiting:
      lang === "en"
        ? "Waiting for a fish to bite..."
        : "Menunggu ikan menyambar umpan...",
    bite: lang === "en" ? "BITE! REEL IN NOW!" : "SAMBARAN! TARIK SEKARANG!",
    caught: lang === "en" ? "Awesome catch!" : "Berhasil tertangkap!",
    escaped:
      lang === "en" ? "Oops! The fish got away." : "Yah! Ikannya lepas.",
  }[phase];

  const buttonLabel = {
    idle: lang === "en" ? "Cast Line" : "Lempar Kail",
    casting: lang === "en" ? "Pull Up" : "Tarik Kail",
    waiting: lang === "en" ? "Pull Up" : "Tarik Kail",
    bite: lang === "en" ? "REEL IN NOW!" : "TARIK SEKARANG!",
    caught: lang === "en" ? "Cast Again" : "Lempar Lagi",
    escaped: lang === "en" ? "Try Again" : "Coba Lagi",
  }[phase];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <GlassCard
        isDark={isDark}
        className="lg:col-span-8 p-5 sm:p-7 flex flex-col justify-between"
        hoverLift={false}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <div
              className={`h-9 w-9 rounded-xl border flex items-center justify-center backdrop-blur-md ${
                isDark
                  ? "border-cyan-400/30 bg-cyan-500/15 text-cyan-300"
                  : "border-sky-500/30 bg-sky-500/15 text-sky-700"
              }`}
            >
              <Anchor className="h-4 w-4" />
            </div>
            <div>
              <h3
                className={`text-sm sm:text-base font-bold ${
                  isDark ? "text-white" : "text-slate-900"
                }`}
              >
                {lang === "en"
                  ? "Depok Bay — Ocean Fishing Mini-Game"
                  : "Teluk Samudra — Mini-Game Mancing"}
              </h3>
              <p
                className={`text-[11px] font-mono ${
                  isDark ? "text-slate-300" : "text-slate-600"
                }`}
              >
                {lang === "en"
                  ? "Click canvas, button, or press [Space] when '!' appears"
                  : "Klik kolam, tombol, atau tekan [Spasi] saat tanda '!' muncul"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {combo >= 2 && (
              <span className="px-2.5 py-1 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-300 font-mono text-[11px] font-bold tabular-nums">
                {combo}x COMBO
              </span>
            )}
            <div
              className={`px-3.5 py-1.5 rounded-full border backdrop-blur-md font-mono text-xs font-bold flex items-center gap-1.5 tabular-nums ${
                isDark
                  ? "border-emerald-400/35 bg-emerald-500/15 text-emerald-300"
                  : "border-emerald-600/30 bg-emerald-500/15 text-emerald-900"
              }`}
            >
              <Trophy className="h-3.5 w-3.5" />
              <span>{score} PTS</span>
            </div>
          </div>
        </div>

        <div
          onClick={handleAction}
          role="button"
          tabIndex={0}
          aria-label="Fishing Canvas Area"
          onKeyDown={(e) => {
            if (e.key === "Enter") handleAction();
          }}
          className={`relative w-full h-[250px] sm:h-[310px] rounded-2xl border overflow-hidden cursor-pointer select-none transition-[border-color,box-shadow] duration-200 ${FOCUS_RING} ${
            phase === "bite"
              ? "border-amber-400 ring-2 ring-amber-400/50"
              : isDark
              ? "border-white/15 bg-[#040d1d]/55"
              : "border-white/90 bg-sky-100/55"
          }`}
        >
          <canvas
            ref={gameCanvasRef}
            className="w-full h-full block pointer-events-none"
          />

          <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
            <span
              aria-live="polite"
              className={`px-3 py-1 rounded-full border backdrop-blur-xl text-[11px] font-mono font-semibold transition-colors ${
                phase === "bite"
                  ? "border-amber-300 bg-amber-400 text-slate-950 animate-bounce"
                  : phase === "caught"
                  ? "border-emerald-300/60 bg-emerald-500/80 text-white"
                  : phase === "escaped"
                  ? "border-rose-300/60 bg-rose-500/80 text-white"
                  : isDark
                  ? "border-white/15 bg-slate-950/65 text-slate-200"
                  : "border-white/90 bg-white/80 text-slate-800"
              }`}
            >
              {statusText}
            </span>

            <span
              className={`hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full border backdrop-blur-md text-[10px] font-mono tabular-nums ${
                isDark
                  ? "border-white/10 bg-slate-950/50 text-slate-300"
                  : "border-white/80 bg-white/70 text-slate-700"
              }`}
            >
              <Waves className="h-3 w-3 text-cyan-400" />
              {catches.length} {lang === "en" ? "Caught" : "Tertangkap"}
            </span>
          </div>

          <AnimatePresence>
            {lastCatch && phase === "caught" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -8 }}
                transition={TACTILE_SPRING}
                className="absolute inset-0 flex items-center justify-center pointer-events-none p-4"
              >
                <div
                  className={`px-5 py-3.5 rounded-2xl border backdrop-blur-2xl shadow-2xl text-center space-y-1 ${
                    isDark
                      ? "border-emerald-300/40 bg-slate-950/85 text-white"
                      : "border-white bg-white/90 text-slate-900"
                  }`}
                >
                  <p className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold tabular-nums">
                    +{lastCatch.points} PTS •{" "}
                    {lang === "en"
                      ? lastCatch.species.rarityEn
                      : lastCatch.species.rarityId}
                  </p>
                  <p className="text-base sm:text-lg font-extrabold">
                    {lang === "en"
                      ? lastCatch.species.nameEn
                      : lastCatch.species.nameId}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              transition={TACTILE_SPRING}
              onClick={handleAction}
              className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold transition-[background-color,transform] duration-150 shadow-lg cursor-pointer ${FOCUS_RING} ${
                phase === "bite"
                  ? "bg-amber-400 text-slate-950 shadow-[0_0_24px_rgba(250,204,21,0.6)]"
                  : isDark
                  ? "bg-white text-slate-950 hover:bg-cyan-50"
                  : "bg-slate-900 text-white hover:bg-slate-800"
              }`}
            >
              <Fish className="h-4 w-4" />
              <span>{buttonLabel}</span>
            </motion.button>

            {score > 0 && (
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={resetScore}
                title={lang === "en" ? "Reset Score" : "Reset Skor"}
                aria-label={lang === "en" ? "Reset Score" : "Reset Skor"}
                className={`p-2.5 rounded-full border backdrop-blur-md transition-colors cursor-pointer ${FOCUS_RING} ${
                  isDark
                    ? "border-white/15 bg-white/[0.06] text-slate-300 hover:text-white"
                    : "border-white/90 bg-white/80 text-slate-700 hover:text-slate-950"
                }`}
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </motion.button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {FISH_SPECIES.map((sp) => (
              <span
                key={sp.id}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border backdrop-blur-md text-[10px] font-mono tabular-nums ${
                  isDark
                    ? "border-white/12 bg-white/[0.04] text-slate-300"
                    : "border-white/80 bg-white/65 text-slate-700"
                }`}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: sp.color }}
                />
                <span>{sp.points}p</span>
              </span>
            ))}
          </div>
        </div>
      </GlassCard>

      <GlassCard
        isDark={isDark}
        className="lg:col-span-4 p-5 sm:p-7 flex flex-col justify-between"
        delay={0.08}
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span
              className={`text-sm font-bold flex items-center gap-2 ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              <Fish
                className={`h-4 w-4 ${
                  isDark ? "text-emerald-400" : "text-emerald-600"
                }`}
              />
              {lang === "en" ? "Recent Catch Log" : "Log Tangkapan Terbaru"}
            </span>
            <span
              className={`text-[11px] font-mono tabular-nums ${
                isDark ? "text-slate-400" : "text-slate-600"
              }`}
            >
              {catches.length} / 6
            </span>
          </div>

          {catches.length === 0 ? (
            <div
              className={`rounded-2xl border p-6 text-center space-y-2 backdrop-blur-md ${
                isDark
                  ? "border-white/10 bg-white/[0.03] text-slate-400"
                  : "border-white/80 bg-white/55 text-slate-600"
              }`}
            >
              <p className="text-xs font-medium">
                {lang === "en"
                  ? "Your fishing bucket is still empty."
                  : "Ember tangkapanmu masih kosong."}
              </p>
              <p className="text-[11px] font-mono opacity-80">
                {lang === "en"
                  ? "Cast your line to catch rare sea creatures!"
                  : "Lempar kail untuk menangkap ikan langka!"}
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              <AnimatePresence initial={false}>
                {catches.map((item) => (
                  <motion.div
                    key={item.uid}
                    initial={{ opacity: 0, x: 14, scale: 0.96 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={TACTILE_SPRING}
                    className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 backdrop-blur-md ${
                      isDark
                        ? "border-white/12 bg-white/[0.05]"
                        : "border-white/85 bg-white/70"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="h-3 w-3 rounded-full shrink-0 shadow-sm"
                        style={{ backgroundColor: item.species.color }}
                      />
                      <div className="truncate">
                        <p
                          className={`text-xs font-bold truncate ${
                            isDark ? "text-white" : "text-slate-900"
                          }`}
                        >
                          {lang === "en"
                            ? item.species.nameEn
                            : item.species.nameId}
                        </p>
                        <p
                          className={`text-[10px] font-mono ${
                            isDark ? "text-slate-400" : "text-slate-600"
                          }`}
                        >
                          {lang === "en"
                            ? item.species.rarityEn
                            : item.species.rarityId}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`font-mono text-xs font-bold shrink-0 tabular-nums ${
                        isDark ? "text-emerald-300" : "text-emerald-700"
                      }`}
                    >
                      +{item.points}p
                    </span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>

        <div
          className={`mt-5 pt-4 border-t text-[11px] font-mono flex items-center justify-between ${
            isDark
              ? "border-white/12 text-slate-300"
              : "border-slate-900/10 text-slate-600"
          }`}
        >
          <span>{lang === "en" ? "3x Streak Bonus" : "Bonus 3x Beruntun"}</span>
          <span
            className={isDark ? "text-amber-300" : "text-amber-700 font-bold"}
          >
            +25% PTS
          </span>
        </div>
      </GlassCard>
    </div>
  );
}

// ============================================================================
// 8. CUSTOM SOCIAL & BRAND ICONS
// ============================================================================
const GithubIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

const LinkedinIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

const InstagramIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const ThreadsIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M16.18 11.13c-.11-.06-.23-.11-.35-.16-.21-3.17-1.95-4.98-4.93-5-1.78-.01-3.28.76-4.18 2.13l1.52 1.04c.63-.96 1.63-1.36 2.65-1.35 1.03.01 1.81.31 2.32.9.37.43.62 1.02.75 1.77-.88-.15-1.83-.19-2.84-.13-2.85.16-4.68 1.83-4.56 4.14.06 1.17.65 2.18 1.65 2.84.84.56 1.93.83 3.06.77 1.49-.08 2.66-.65 3.48-1.69.62-.79 1.01-1.81 1.19-3.09.71.43 1.24.99 1.53 1.67.49 1.15.52 3.04-1.02 4.58-1.35 1.35-2.98 1.93-5.43 1.95-2.72-.02-4.78-.89-6.12-2.59-1.26-1.59-1.91-3.89-1.93-6.83.02-2.94.67-5.24 1.93-6.83 1.34-1.7 3.4-2.57 6.12-2.59 2.74.02 4.83.9 6.21 2.61.68.84 1.19 1.9 1.53 3.13l1.77-.47c-.41-1.51-1.05-2.81-1.92-3.89C17.87 2.09 15.32 1.02 12.1 1h-.02C8.87 1.02 6.35 2.09 4.6 4.3 3.04 6.27 2.24 9 2.22 12.41v.02c.02 3.41.82 6.14 2.38 8.11 1.75 2.21 4.27 3.28 7.48 3.3h.02c2.92-.02 4.98-.78 6.69-2.49 2.21-2.21 2.14-4.98 1.41-6.68-.52-1.21-1.52-2.2-2.92-2.88l-.1-.66zm-4.13 5.21c-1.25.07-2.55-.49-2.61-1.69-.05-.89.63-1.88 2.67-2 .31-.02.61-.03.9-.03.75 0 1.45.07 2.09.21-.24 2.97-1.63 3.43-3.05 3.51z" />
  </svg>
);

const OfficialBrandLogo = ({
  name,
  isDark,
}: {
  name: string;
  isDark: boolean;
}) => {
  switch (name) {
    case "Next.js":
      return (
        <i
          className={`devicon-nextjs-plain text-2xl shrink-0 ${
            isDark ? "text-white" : "text-slate-900"
          }`}
        />
      );
    case "React":
      return <i className="devicon-react-original colored text-2xl shrink-0" />;
    case "TypeScript":
      return (
        <i className="devicon-typescript-plain colored text-2xl shrink-0" />
      );
    case "JavaScript":
      return (
        <i className="devicon-javascript-plain colored text-2xl shrink-0" />
      );
    case "HTML5":
      return <i className="devicon-html5-plain colored text-2xl shrink-0" />;
    case "CSS3":
      return <i className="devicon-css3-plain colored text-2xl shrink-0" />;
    case "Tailwind CSS":
      return (
        <i className="devicon-tailwindcss-original colored text-2xl shrink-0" />
      );
    case "PostgreSQL":
      return (
        <i className="devicon-postgresql-plain colored text-2xl shrink-0" />
      );
    case "Supabase":
      return <i className="devicon-supabase-plain colored text-2xl shrink-0" />;
    case "Smartsheet":
      return (
        <svg viewBox="0 0 40 40" className="h-7 w-7 shrink-0" fill="none">
          <rect width="40" height="40" rx="8" fill="#003366" />
          <path
            d="M10.5 8.5H29.5L20.2 19.6L15.4 14.8L12.7 17.5L20.3 25.1L29.5 13.8V28.2C29.5 29.6 28.1 30.3 27.0 29.4L25.0 27.6L10.5 31.5V8.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "Google Sheets":
      return (
        <svg viewBox="0 0 32 32" className="h-6 w-6 shrink-0" fill="none">
          <path
            d="M7 3h12l7 7v19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"
            fill="#0F9D58"
          />
          <path d="M19 3l7 7h-7V3z" fill="#87CEAC" />
          <rect
            x="9"
            y="14"
            width="14"
            height="10"
            rx="1"
            stroke="#FFFFFF"
            strokeWidth="1.6"
          />
          <path d="M9 19h14M15 14v10" stroke="#FFFFFF" strokeWidth="1.6" />
        </svg>
      );
    case "Git":
      return <i className="devicon-git-plain colored text-2xl shrink-0" />;
    case "GitHub":
      return (
        <i
          className={`devicon-github-original text-2xl shrink-0 ${
            isDark ? "text-white" : "text-slate-900"
          }`}
        />
      );
    case "VS Code":
      return <i className="devicon-vscode-plain colored text-2xl shrink-0" />;
    case "Vercel":
      return (
        <i
          className={`devicon-vercel-original text-2xl shrink-0 ${
            isDark ? "text-white" : "text-slate-900"
          }`}
        />
      );
    case "Microsoft Excel":
      return (
        <svg viewBox="0 0 32 32" className="h-6 w-6 shrink-0" fill="none">
          <rect x="9" y="4" width="19" height="24" rx="2.5" fill="#107C41" />
          <path
            d="M19 4h9v8h-9V4zm0 8h9v8h-9v-8zm0 8h9v8h-9v-8z"
            fill="#21A366"
          />
          <rect x="3" y="8" width="14" height="16" rx="2" fill="#185C37" />
          <path
            d="M6.8 12l3.2 4-3.2 4h2.1l2.1-2.8 2.1 2.8h2.1l-3.2-4 3.2-4h-2.1L11 14.8 8.9 12H6.8z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "MikroTik RouterOS":
      return (
        <MikroTikWordmark className="h-6 w-auto shrink-0" isDark={isDark} />
      );
    case "Windows & Linux":
      return (
        <i className="devicon-windows11-original colored text-2xl shrink-0" />
      );
    case "LAN / WAN & WiFi":
      return (
        <Wifi
          className={`h-6 w-6 shrink-0 ${
            isDark ? "text-sky-400" : "text-sky-600"
          }`}
        />
      );
    default:
      return null;
  }
};

// ============================================================================
// 9. ANIMATED OCEAN BACKGROUND CANVAS (HIGH-DPI SUPPORT)
// ============================================================================
interface JumpingCreature {
  active: boolean;
  startX: number;
  endX: number;
  baseYRatio: number;
  peakHeight: number;
  progress: number;
  speed: number;
  scale: number;
  isDolphin: boolean;
  cooldown: number;
  splashDrops: Array<{
    x: number;
    y: number;
    vx: number;
    vy: number;
    alpha: number;
    size: number;
  }>;
}

interface Bird {
  x: number;
  yRatio: number;
  speed: number;
  wingPhase: number;
  wingSpeed: number;
  scale: number;
  dir: 1 | -1;
}

function OceanCanvas({ isDark }: { isDark: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDarkRef = useRef(isDark);

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const applyCanvasSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    applyCanvasSize();
    window.addEventListener("resize", applyCanvasSize);

    const stars = Array.from({ length: 140 }, () => ({
      x: Math.random() * width,
      y: Math.random() * (height * 0.55),
      r: Math.random() * 1.4 + 0.25,
      alpha: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.015 + 0.005,
    }));

    const clouds = Array.from({ length: 6 }, (_, idx) => ({
      x: (width / 5) * idx + Math.random() * 120,
      y: height * (0.09 + (idx % 3) * 0.085),
      scale: 0.72 + (idx % 3) * 0.24,
      speed: 0.12 + (idx % 2) * 0.07,
    }));

    const birds: Bird[] = Array.from({ length: 6 }, (_, idx) => ({
      x: Math.random() * width,
      yRatio: 0.14 + (idx % 4) * 0.075,
      speed: 0.55 + Math.random() * 0.45,
      wingPhase: Math.random() * Math.PI * 2,
      wingSpeed: 0.09 + Math.random() * 0.04,
      scale: 0.65 + (idx % 3) * 0.2,
      dir: idx % 2 === 0 ? 1 : -1,
    }));

    const jumpers: JumpingCreature[] = Array.from({ length: 4 }, (_, idx) => ({
      active: false,
      startX: 0,
      endX: 0,
      baseYRatio: 0.64 + (idx % 3) * 0.08,
      peakHeight: 65,
      progress: 0,
      speed: 0.016,
      scale: 1,
      isDolphin: idx === 0,
      cooldown: 60 + idx * 140,
      splashDrops: [],
    }));

    const glints = Array.from({ length: 42 }, () => ({
      rx: Math.random(),
      ry: 0.58 + Math.random() * 0.38,
      w: 14 + Math.random() * 28,
      phase: Math.random() * Math.PI * 2,
      speed: 0.025 + Math.random() * 0.02,
    }));

    const moonCraters = [
      { cx: -0.28, cy: -0.22, r: 0.26, alpha: 0.14 },
      { cx: 0.18, cy: -0.26, r: 0.19, alpha: 0.13 },
      { cx: 0.36, cy: -0.02, r: 0.22, alpha: 0.15 },
      { cx: -0.42, cy: 0.12, r: 0.24, alpha: 0.12 },
      { cx: 0.08, cy: 0.24, r: 0.16, alpha: 0.11 },
      { cx: -0.15, cy: 0.52, r: 0.09, alpha: 0.18 },
      { cx: -0.24, cy: 0.04, r: 0.07, alpha: 0.16 },
      { cx: 0.48, cy: -0.28, r: 0.11, alpha: 0.16 },
    ];

    let time = 0;

    const drawRealisticMoon = (mx: number, my: number, radius: number) => {
      const outerHalo = ctx.createRadialGradient(
        mx,
        my,
        radius * 0.85,
        mx,
        my,
        radius * 4.4
      );
      outerHalo.addColorStop(0, "rgba(254, 249, 195, 0.34)");
      outerHalo.addColorStop(0.35, "rgba(186, 230, 253, 0.12)");
      outerHalo.addColorStop(1, "rgba(15, 23, 42, 0)");
      ctx.fillStyle = outerHalo;
      ctx.beginPath();
      ctx.arc(mx, my, radius * 4.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.beginPath();
      ctx.arc(mx, my, radius, 0, Math.PI * 2);
      ctx.clip();

      const discGrad = ctx.createRadialGradient(
        mx - radius * 0.28,
        my - radius * 0.28,
        radius * 0.1,
        mx,
        my,
        radius
      );
      discGrad.addColorStop(0, "#fffbeb");
      discGrad.addColorStop(0.55, "#fef3c7");
      discGrad.addColorStop(0.88, "#e2e8f0");
      discGrad.addColorStop(1, "#94a3b8");
      ctx.fillStyle = discGrad;
      ctx.fillRect(mx - radius, my - radius, radius * 2, radius * 2);

      moonCraters.forEach((c) => {
        const craterX = mx + c.cx * radius;
        const craterY = my + c.cy * radius;
        const craterR = c.r * radius;

        const craterGrad = ctx.createRadialGradient(
          craterX - craterR * 0.2,
          craterY - craterR * 0.2,
          craterR * 0.1,
          craterX,
          craterY,
          craterR
        );
        craterGrad.addColorStop(0, `rgba(71, 85, 105, ${c.alpha})`);
        craterGrad.addColorStop(0.8, `rgba(51, 65, 85, ${c.alpha * 1.15})`);
        craterGrad.addColorStop(1, "rgba(255, 255, 255, 0.08)");
        ctx.fillStyle = craterGrad;
        ctx.beginPath();
        ctx.arc(craterX, craterY, craterR, 0, Math.PI * 2);
        ctx.fill();
      });

      const limbShadow = ctx.createRadialGradient(
        mx,
        my,
        radius * 0.72,
        mx,
        my,
        radius
      );
      limbShadow.addColorStop(0, "rgba(15, 23, 42, 0)");
      limbShadow.addColorStop(1, "rgba(15, 23, 42, 0.35)");
      ctx.fillStyle = limbShadow;
      ctx.fillRect(mx - radius, my - radius, radius * 2, radius * 2);

      ctx.restore();
    };

    const drawRealisticSun = (sx: number, sy: number, radius: number) => {
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(time * 0.035);
      const rayCount = 12;
      for (let i = 0; i < rayCount; i++) {
        ctx.rotate((Math.PI * 2) / rayCount);
        const rayGrad = ctx.createLinearGradient(0, 0, radius * 5.2, 0);
        rayGrad.addColorStop(0, "rgba(255, 251, 235, 0.24)");
        rayGrad.addColorStop(0.45, "rgba(253, 224, 71, 0.08)");
        rayGrad.addColorStop(1, "rgba(253, 224, 71, 0)");
        ctx.fillStyle = rayGrad;
        ctx.beginPath();
        ctx.moveTo(0, -radius * 0.14);
        ctx.lineTo(radius * 5.2, -radius * 0.65);
        ctx.lineTo(radius * 5.2, radius * 0.65);
        ctx.lineTo(0, radius * 0.14);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      const corona = ctx.createRadialGradient(
        sx,
        sy,
        radius * 0.7,
        sx,
        sy,
        radius * 4.5
      );
      corona.addColorStop(0, "rgba(255, 255, 255, 0.95)");
      corona.addColorStop(0.22, "rgba(254, 240, 138, 0.55)");
      corona.addColorStop(0.5, "rgba(251, 191, 36, 0.2)");
      corona.addColorStop(1, "rgba(251, 191, 36, 0)");
      ctx.fillStyle = corona;
      ctx.beginPath();
      ctx.arc(sx, sy, radius * 4.5, 0, Math.PI * 2);
      ctx.fill();

      const coreGrad = ctx.createRadialGradient(
        sx - radius * 0.15,
        sy - radius * 0.15,
        radius * 0.1,
        sx,
        sy,
        radius
      );
      coreGrad.addColorStop(0, "#ffffff");
      coreGrad.addColorStop(0.78, "#fef9c3");
      coreGrad.addColorStop(1, "#fde047");
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(sx, sy, radius, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawCloud = (cx: number, cy: number, scale: number) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      ctx.fillStyle = "rgba(186, 230, 253, 0.45)";
      ctx.beginPath();
      ctx.arc(2, 6, 26, 0, Math.PI * 2);
      ctx.arc(26, 0, 32, 0, Math.PI * 2);
      ctx.arc(56, 4, 26, 0, Math.PI * 2);
      ctx.arc(76, 10, 20, 0, Math.PI * 2);
      ctx.arc(-20, 10, 20, 0, Math.PI * 2);
      ctx.fill();

      const cloudGrad = ctx.createLinearGradient(0, -35, 0, 22);
      cloudGrad.addColorStop(0, "rgba(255, 255, 255, 0.88)");
      cloudGrad.addColorStop(1, "rgba(240, 249, 255, 0.52)");
      ctx.fillStyle = cloudGrad;
      ctx.beginPath();
      ctx.arc(0, 0, 26, 0, Math.PI * 2);
      ctx.arc(24, -8, 32, 0, Math.PI * 2);
      ctx.arc(54, -2, 26, 0, Math.PI * 2);
      ctx.arc(76, 6, 20, 0, Math.PI * 2);
      ctx.arc(-22, 6, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const drawBird = (bird: Bird, dark: boolean) => {
      const by = height * bird.yRatio + Math.sin(bird.wingPhase * 0.5) * 4;
      const flap = Math.sin(bird.wingPhase) * 6.5;

      ctx.save();
      ctx.translate(bird.x, by);
      ctx.scale(bird.scale * bird.dir, bird.scale);
      ctx.strokeStyle = dark
        ? "rgba(148, 163, 184, 0.35)"
        : "rgba(15, 23, 42, 0.52)";
      ctx.lineWidth = 1.7;
      ctx.lineCap = "round";

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(-7, -6 - flap, -15, -1 + flap * 0.65);
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(7, -6 - flap, 15, -1 + flap * 0.65);
      ctx.stroke();
      ctx.restore();
    };

    const spawnSplash = (
      creature: JumpingCreature,
      sx: number,
      sy: number,
      count: number
    ) => {
      for (let i = 0; i < count; i++) {
        const angle = -Math.PI * 0.15 - Math.random() * Math.PI * 0.7;
        const spd = 1.4 + Math.random() * 2.8;
        creature.splashDrops.push({
          x: sx + (Math.random() - 0.5) * 10,
          y: sy,
          vx: Math.cos(angle) * spd,
          vy: Math.sin(angle) * spd,
          alpha: 0.9,
          size: 1.4 + Math.random() * 1.8,
        });
      }
    };

    const drawJumpingCreature = (
      creature: JumpingCreature,
      x: number,
      y: number,
      angle: number,
      dark: boolean
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.scale(creature.scale, creature.scale);

      if (creature.isDolphin) {
        const bodyGrad = ctx.createLinearGradient(0, -10, 0, 10);
        if (dark) {
          bodyGrad.addColorStop(0, "#94a3b8");
          bodyGrad.addColorStop(0.55, "#334155");
          bodyGrad.addColorStop(1, "#0f172a");
        } else {
          bodyGrad.addColorStop(0, "#1e3a8a");
          bodyGrad.addColorStop(0.6, "#0284c7");
          bodyGrad.addColorStop(1, "#e0f2fe");
        }
        ctx.fillStyle = bodyGrad;

        ctx.beginPath();
        ctx.moveTo(24, 1);
        ctx.quadraticCurveTo(19, -2, 14, -4);
        ctx.quadraticCurveTo(4, -10, -12, -5);
        ctx.lineTo(-24, -2);
        ctx.lineTo(-31, -8);
        ctx.lineTo(-27, 0);
        ctx.lineTo(-31, 8);
        ctx.lineTo(-24, 2);
        ctx.quadraticCurveTo(-8, 7, 13, 4);
        ctx.quadraticCurveTo(19, 3, 24, 1);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(2, -7);
        ctx.quadraticCurveTo(-2, -16, -6, -15);
        ctx.quadraticCurveTo(-3, -10, -4, -6);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(5, 3);
        ctx.lineTo(-2, 10);
        ctx.lineTo(0, 3);
        ctx.closePath();
        ctx.fill();
      } else {
        const fishGrad = ctx.createLinearGradient(0, -6, 0, 6);
        if (dark) {
          fishGrad.addColorStop(0, "#cbd5e1");
          fishGrad.addColorStop(1, "#475569");
        } else {
          fishGrad.addColorStop(0, "#0369a1");
          fishGrad.addColorStop(0.5, "#bae6fd");
          fishGrad.addColorStop(1, "#ffffff");
        }
        ctx.fillStyle = fishGrad;

        ctx.beginPath();
        ctx.moveTo(14, 0);
        ctx.quadraticCurveTo(4, -7, -10, -2.5);
        ctx.lineTo(-17, -6.5);
        ctx.lineTo(-14.5, 0);
        ctx.lineTo(-17, 6.5);
        ctx.lineTo(-10, 2.5);
        ctx.quadraticCurveTo(4, 7, 14, 0);
        ctx.closePath();
        ctx.fill();
      }

      ctx.restore();
    };

    const render = () => {
      time += 0.016;
      const dark = isDarkRef.current;
      ctx.clearRect(0, 0, width, height);

      const horizonY = height * 0.56;

      const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
      if (dark) {
        skyGrad.addColorStop(0, "#030712");
        skyGrad.addColorStop(0.55, "#09152b");
        skyGrad.addColorStop(1, "#0f2544");
      } else {
        skyGrad.addColorStop(0, "#38bdf8");
        skyGrad.addColorStop(0.55, "#bae6fd");
        skyGrad.addColorStop(1, "#e0f2fe");
      }
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, horizonY + 8);

      const orbX = dark ? width * 0.2 : width * 0.78;
      const orbY = height * 0.22;

      if (dark) {
        stars.forEach((star) => {
          star.alpha += star.speed;
          const opacity = 0.22 + Math.abs(Math.sin(star.alpha)) * 0.78;
          ctx.fillStyle = `rgba(241, 245, 249, ${opacity})`;
          ctx.beginPath();
          ctx.arc(star.x % width, star.y, star.r, 0, Math.PI * 2);
          ctx.fill();
        });

        drawRealisticMoon(
          orbX,
          orbY,
          Math.min(34, Math.max(24, width * 0.024))
        );
      } else {
        drawRealisticSun(
          orbX,
          orbY,
          Math.min(34, Math.max(24, width * 0.024))
        );

        clouds.forEach((cloud) => {
          cloud.x += cloud.speed;
          if (cloud.x - 100 > width) cloud.x = -120;
          drawCloud(cloud.x, cloud.y, cloud.scale);
        });
      }

      birds.forEach((bird) => {
        bird.x += bird.speed * bird.dir;
        bird.wingPhase += bird.wingSpeed;
        if (bird.dir === 1 && bird.x > width + 30) bird.x = -30;
        if (bird.dir === -1 && bird.x < -30) bird.x = width + 30;
        drawBird(bird, dark);
      });

      const seaGrad = ctx.createLinearGradient(0, horizonY, 0, height);
      if (dark) {
        seaGrad.addColorStop(0, "#0b223d");
        seaGrad.addColorStop(0.45, "#07172b");
        seaGrad.addColorStop(1, "#040b16");
      } else {
        seaGrad.addColorStop(0, "#38bdf8");
        seaGrad.addColorStop(0.45, "#0284c7");
        seaGrad.addColorStop(1, "#0369a1");
      }
      ctx.fillStyle = seaGrad;
      ctx.fillRect(0, horizonY, width, height - horizonY);

      const reflGrad = ctx.createLinearGradient(0, horizonY, 0, height);
      if (dark) {
        reflGrad.addColorStop(0, "rgba(254, 243, 199, 0.24)");
        reflGrad.addColorStop(0.55, "rgba(125, 211, 252, 0.07)");
        reflGrad.addColorStop(1, "rgba(56, 189, 248, 0)");
      } else {
        reflGrad.addColorStop(0, "rgba(255, 255, 255, 0.52)");
        reflGrad.addColorStop(0.6, "rgba(254, 249, 195, 0.16)");
        reflGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
      }
      ctx.fillStyle = reflGrad;
      ctx.beginPath();
      ctx.moveTo(orbX - 32, horizonY);
      ctx.lineTo(orbX + 32, horizonY);
      ctx.lineTo(orbX + 190, height);
      ctx.lineTo(orbX - 190, height);
      ctx.closePath();
      ctx.fill();

      const waveLayers = dark
        ? [
            {
              yRatio: 0.56,
              amp: 5,
              freq: 0.008,
              speed: 0.75,
              fill: "rgba(14, 41, 72, 0.85)",
              crest: "rgba(125, 211, 252, 0.22)",
            },
            {
              yRatio: 0.63,
              amp: 8,
              freq: 0.0065,
              speed: -0.95,
              fill: "rgba(10, 32, 58, 0.88)",
              crest: "rgba(56, 189, 248, 0.25)",
            },
            {
              yRatio: 0.71,
              amp: 11,
              freq: 0.0052,
              speed: 1.15,
              fill: "rgba(8, 24, 45, 0.92)",
              crest: "rgba(52, 211, 153, 0.2)",
            },
            {
              yRatio: 0.8,
              amp: 14,
              freq: 0.0042,
              speed: -1.35,
              fill: "rgba(6, 17, 33, 0.95)",
              crest: "rgba(125, 211, 252, 0.18)",
            },
            {
              yRatio: 0.9,
              amp: 16,
              freq: 0.0034,
              speed: 1.55,
              fill: "rgba(4, 11, 22, 0.98)",
              crest: "rgba(56, 189, 248, 0.15)",
            },
          ]
        : [
            {
              yRatio: 0.56,
              amp: 5,
              freq: 0.008,
              speed: 0.75,
              fill: "rgba(56, 189, 248, 0.75)",
              crest: "rgba(255, 255, 255, 0.55)",
            },
            {
              yRatio: 0.63,
              amp: 8,
              freq: 0.0065,
              speed: -0.95,
              fill: "rgba(14, 165, 233, 0.80)",
              crest: "rgba(255, 255, 255, 0.60)",
            },
            {
              yRatio: 0.71,
              amp: 11,
              freq: 0.0052,
              speed: 1.15,
              fill: "rgba(2, 132, 199, 0.86)",
              crest: "rgba(240, 249, 255, 0.55)",
            },
            {
              yRatio: 0.8,
              amp: 14,
              freq: 0.0042,
              speed: -1.35,
              fill: "rgba(3, 105, 161, 0.90)",
              crest: "rgba(224, 242, 254, 0.45)",
            },
            {
              yRatio: 0.9,
              amp: 16,
              freq: 0.0034,
              speed: 1.55,
              fill: "rgba(7, 89, 133, 0.94)",
              crest: "rgba(186, 230, 253, 0.35)",
            },
          ];

      jumpers.forEach((j, jIdx) => {
        if (!j.active) {
          j.cooldown -= 1;
          if (j.cooldown <= 0) {
            const goingRight = Math.random() > 0.5;
            const span = (j.isDolphin ? 150 : 95) + Math.random() * 60;
            const sx = width * (0.12 + Math.random() * 0.76);
            j.active = true;
            j.startX = sx;
            j.endX = goingRight ? sx + span : sx - span;
            j.baseYRatio = 0.63 + (jIdx % 3) * 0.08;
            j.peakHeight = (j.isDolphin ? 72 : 44) + Math.random() * 20;
            j.progress = 0;
            j.speed = j.isDolphin ? 0.013 : 0.017 + Math.random() * 0.005;
            j.scale = j.isDolphin ? 1.05 : 0.78 + Math.random() * 0.32;
            spawnSplash(j, sx, height * j.baseYRatio, j.isDolphin ? 12 : 7);
          }
        } else {
          const prevP = j.progress;
          j.progress += j.speed;

          const p = Math.min(1, j.progress);
          const baseY = height * j.baseYRatio;
          const x = j.startX + (j.endX - j.startX) * p;
          const y = baseY - Math.sin(p * Math.PI) * j.peakHeight;

          const prevX = j.startX + (j.endX - j.startX) * prevP;
          const prevY = baseY - Math.sin(prevP * Math.PI) * j.peakHeight;
          const angle = Math.atan2(y - prevY, x - prevX);

          ctx.save();
          ctx.beginPath();
          ctx.rect(0, 0, width, baseY + 6);
          ctx.clip();
          drawJumpingCreature(j, x, y, angle, dark);
          ctx.restore();

          if (j.progress >= 1) {
            j.active = false;
            j.cooldown = 160 + Math.floor(Math.random() * 280);
            spawnSplash(j, j.endX, baseY, j.isDolphin ? 14 : 8);
          }
        }

        for (let d = j.splashDrops.length - 1; d >= 0; d--) {
          const drop = j.splashDrops[d];
          drop.x += drop.vx;
          drop.y += drop.vy;
          drop.vy += 0.14;
          drop.alpha -= 0.025;
          if (drop.alpha <= 0) {
            j.splashDrops.splice(d, 1);
          } else {
            ctx.fillStyle = dark
              ? `rgba(186, 230, 253, ${drop.alpha * 0.75})`
              : `rgba(255, 255, 255, ${drop.alpha * 0.9})`;
            ctx.beginPath();
            ctx.arc(drop.x, drop.y, drop.size, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      });

      waveLayers.forEach((wave, idx) => {
        const baseY = height * wave.yRatio;
        ctx.beginPath();
        ctx.moveTo(0, height);

        for (let x = 0; x <= width; x += 10) {
          const y =
            baseY +
            Math.sin(x * wave.freq + time * wave.speed + idx * 1.4) * wave.amp +
            Math.cos(x * wave.freq * 1.8 - time * (wave.speed * 0.6)) *
              (wave.amp * 0.4);
          ctx.lineTo(x, y);
        }

        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = wave.fill;
        ctx.fill();

        ctx.beginPath();
        for (let x = 0; x <= width; x += 10) {
          const y =
            baseY +
            Math.sin(x * wave.freq + time * wave.speed + idx * 1.4) * wave.amp +
            Math.cos(x * wave.freq * 1.8 - time * (wave.speed * 0.6)) *
              (wave.amp * 0.4);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = wave.crest;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      });

      glints.forEach((g) => {
        g.phase += g.speed;
        const alpha = Math.max(0, Math.sin(g.phase)) * (dark ? 0.35 : 0.65);
        const gx = g.rx * width + Math.sin(time * 0.8 + g.phase) * 14;
        const gy = g.ry * height;
        ctx.fillStyle = dark
          ? `rgba(186, 230, 253, ${alpha})`
          : `rgba(255, 255, 255, ${alpha})`;
        ctx.fillRect(gx, gy, g.w, 1.8);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", applyCanvasSize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 h-full w-full pointer-events-none z-0"
    />
  );
}

// ============================================================================
// 10. BILINGUAL CONTENT DICTIONARY (EN & ID)
// ============================================================================
const CONTENT = {
  en: {
    nav: {
      about: "About",
      skills: "Skills",
      projects: "Projects",
      bonus: "Bonus",
      contact: "Contact",
    },
    theme: {
      night: "Night",
      day: "Day",
      toDay: "Switch to Day Light Mode",
      toNight: "Switch to Night Dark Mode",
    },
    intro: {
      line1Prefix: "Every workflow starts with a",
      line1Italic: "small problem.",
      line2Prefix: "I turn them into something",
      line2Italic: "practical and reliable.",
      skip: "Skip intro",
      replay: "Replay intro",
    },
    hero: {
      line1: "Welcome to",
      line2Prefix: "my",
      line2Italic: "portfolio.",
      subtitle:
        "IT Support, Data Operations & Full-Stack Web Developer building practical systems that simplify real workflows.",
      cta: "Get in touch",
      secondaryCta: "Explore works",
    },
    about: {
      greetingLine1: "I'm",
      greetingLine2: "Naufal",
      cvButton: "See my CV",
      bioPart1:
        "B.Sc. in Informatics Engineering graduate (Universitas Indraprasta PGRI) specializing in ",
      bioHighlight1: "IT Support, Data Operations, and Web Development",
      bioPart2:
        ". At PT Surya Arsa Anggabaya, I manage IT infrastructure, consumer aging analysis & Smartsheet dashboards, and build ",
      bioHighlight2: "Web Estate Management",
      bioPart3: " systems for unit records and resident billing portals.",
      cards: [
        {
          id: 0,
          gradient: "from-slate-800 via-cyan-950 to-slate-900",
          photoKey: "tertiary" as const,
        },
        {
          id: 1,
          gradient: "from-emerald-950 via-slate-900 to-cyan-950",
          photoKey: "primary" as const,
        },
        {
          id: 2,
          gradient: "from-blue-950 via-slate-900 to-indigo-950",
          photoKey: "secondary" as const,
        },
      ],
      contributions: "347 contributions in the last year",
      less: "Less",
      more: "More",
      roleSubtitle: "IT Support & Data Ops | Estate Web Builder",
      stats: [
        { value: "3+", label: "Years in IT & Data Ops" },
        { value: "MTCNA", label: "MikroTik Certified Network" },
        { value: "B.Sc.", label: "Informatics Engineering (2025)" },
      ],
    },
    skills: {
      eyebrow: "CAPABILITIES & STACK",
      titlePrefix: "What I can do",
      titleItalic: "for you",
      card1Title: "Websites & apps that are fast and safe",
      card1Desc:
        "Developing estate management platforms and resident portals with Next.js, TypeScript, and Supabase—complete with unit databases, IPL/PAM billing breakdowns, and role-based access control.",
      card2Title: "Operational monitoring & aging analysis",
      card2Desc:
        "Experienced in mapping business workflows, analyzing consumer payment aging, and building automated monitoring dashboards in Smartsheet & Google Sheets prior to full web integration.",
      card2Flow: ["Data Audit", "Aging Track", "Dashboard"],
      card2Tags: ["Smartsheet Automation", "Aging Analysis", "KPI Dashboard"],
      card3Title: "Tidy, reliable data",
      card3Desc:
        "Consumer data validation, residential unit status synchronization, and PostgreSQL relational schema design so management reports and resident billing stay consistent.",
      card4Title: "Executive reports & sheet summaries",
      card4Desc:
        "Compiling periodic summary reports covering consumer counts, unit progress, and operational metrics to support executive decision-making.",
      card4Tags: ["Sheet Summary", "Management Report", "Microsoft Office"],
      card5Title: "IT Support, LAN/WAN & MikroTik administration",
      card5Desc:
        "MikroTik Certified (MTCNA). Hands-on experience handling PC, printer, and LAN/WiFi installation & troubleshooting alongside direct technical support for office and field teams.",
      card5Badge: "MTCNA Certified • Ready to assist.",
      card5Tags: [
        "MikroTik (MTCNA)",
        "LAN/WAN & WiFi",
        "Hardware & OS",
        "User Support",
      ],
      row1Title: "Web Development & Data",
      row1Dir: "← SCROLLING LEFT",
      row2Title: "IT Infrastructure & Tools",
      row2Dir: "→ SCROLLING RIGHT",
      marqueeHint: "Hover or focus a row to pause the movement.",
    },
    projects: {
      eyebrow: "PROJECTS & EXPERIENCE",
      titlePrefix: "Selected",
      titleItalic: "works & career.",
      subtitle: "Auto-scrolling desktop & mobile previews—hover to pause.",
      items: [
        {
          id: "estate",
          indexLabel: "01 / 03",
          badge: "2026 • Flagship Web",
          badgeType: "emerald" as const,
          title: "Estate Management & Resident Portal",
          desc: "Integrated residential estate platform for unit & consumer database management, interactive siteplan mapping, and a mobile resident portal for IPL/PAM billing breakdowns and payment proof uploads.",
          highlights: [
            "Admin desktop dashboard for unit records & interactive siteplan",
            "Mobile resident self-service portal for IPL/PAM billing & transfer proof",
          ],
          tags: ["Next.js 16", "TypeScript", "Supabase", "Tailwind CSS"],
          slides: [
            {
              src: "/projects/Estate Management/foto1.png",
              device: "laptop" as const,
            },
            {
              src: "/projects/Estate Management/foto2.png",
              device: "laptop" as const,
            },
            {
              src: "/projects/Estate Management/foto3.png",
              device: "mobile" as const,
            },
            {
              src: "/projects/Estate Management/foto4.png",
              device: "mobile" as const,
            },
          ],
          domainLabel: "estate.saraya.co.id",
          actionType: "live" as const,
          liveUrl: "https://estate.saraya.co.id/",
        },
        {
          id: "operational",
          indexLabel: "02 / 03",
          badge: "PT Surya Arsa Anggabaya",
          badgeType: "cyan" as const,
          title: "Operational Monitoring & Aging Dashboard",
          desc: "Processed consumer records, workflow statuses, and delinquency aging analysis using Smartsheet. Built automated cross-sheet formulas, filtered reports, and executive summaries to guide management decisions.",
          highlights: [
            "Automated consumer aging buckets & payment delinquency alerts",
            "Cross-sheet KPI summaries for management reporting",
          ],
          tags: ["Smartsheet", "Aging Analysis", "Sheet Summary", "Automation"],
          slides: [
            {
              src: "/projects/Operational Monitoring/foto1.png",
              device: "laptop" as const,
            },
            {
              src: "/projects/Operational Monitoring/foto2.png",
              device: "laptop" as const,
            },
            {
              src: "/projects/Operational Monitoring/foto3.png",
              device: "laptop" as const,
            },
          ],
          domainLabel: "internal • smartsheet-ops",
          actionType: "internal" as const,
        },
        {
          id: "it-fleet",
          indexLabel: "03 / 03",
          badge: "IT Operations & Telemetry",
          badgeType: "blue" as const,
          title: "IT Fleet & Device Telemetry Monitor",
          desc: "Multi-branch device health monitoring dashboard (Online, Attention, Offline), IT support ticket tracking, and lightweight desktop telemetry agent integration built with Tauri & Rust.",
          highlights: [
            "Real-time branch device status filtering & health telemetry",
            "Integrated IT support ticketing & lightweight Tauri/Rust agent",
          ],
          tags: ["Next.js", "TypeScript", "Tauri / Rust", "Telemetry API"],
          slides: [
            {
              src: "/projects/IT Fleet & Device Telemetry Monitor/foto1.png",
              device: "laptop" as const,
            },
            {
              src: "/projects/IT Fleet & Device Telemetry Monitor/foto2.png",
              device: "laptop" as const,
            },
            {
              src: "/projects/IT Fleet & Device Telemetry Monitor/foto3.png",
              device: "laptop" as const,
            },
            {
              src: "/projects/IT Fleet & Device Telemetry Monitor/foto4.png",
              device: "laptop" as const,
            },
          ],
          domainLabel: "ITSaraya",
          actionType: "coming_soon" as const,
        },
      ],
      experienceTimeline: {
        eyebrow: "02 / EXPERIENCE",
        spanLabel: "2019 — PRESENT",
        heading: "Experience",
        subtitle:
          "Web development for internal operations, hands-on IT support, and structured data workflows supporting business execution.",
        items: [
          {
            num: "01",
            period: "Feb — Mar 2019",
            company: "BNI SYARIAH (INTERNSHIP) • DEPOK",
            role: "IT & Data Administration Intern",
            desc: "Supported local network & server operations, customer database entry, and verification of financing application archives.",
            tags: ["Network & Server", "Data Administration"],
            isCurrent: false,
          },
          {
            num: "02",
            period: "Sep 2023 — Present",
            company: "PT SURYA ARSA ANGGABAYA • CILEUNGSI",
            role: "IT Support, Data Ops & Web Developer",
            desc: "Developing the Web Estate Management platform (Next.js, TypeScript, Supabase) for unit records and resident billing portals, alongside Smartsheet aging dashboards and office/field IT infrastructure troubleshooting.",
            tags: ["Web Development", "Data Operations", "IT Support"],
            isCurrent: true,
          },
        ],
      },
      educationShowcase: {
        heading: "Education",
        subtitle:
          "An academic foundation in informatics engineering, structured thinking, and building practical digital & network systems.",
        badge: "BACHELOR'S DEGREE",
        period: "2021 — 2025",
        degree: "B.Sc. Informatics Engineering",
        university: "Universitas Indraprasta PGRI",
        faculty: "Faculty of Engineering and Computer Science • East Jakarta",
        leftMetaLabel: "VOCATIONAL FOUNDATION",
        leftMetaPrimary: "SMK Harapan Bangsa",
        leftMetaSecondary: "Computer & Network (2017–2020)",
        rightMetaLabel: "FOCUS AREA",
        rightMetaValue: "Full-Stack Web & IT Systems",
      },
      certificationsShowcase: {
        eyebrow: "CREDENTIALS & LEARNING",
        heading: "Certifications",
        subtitle:
          "Verified professional network engineering credential from MikroTik Academy covering routing, firewall, wireless, and bandwidth management.",
        totalCountLabel: "01",
        totalLabel: "CREDENTIAL",
        platformCountLabel: "01",
        platformsLabel: "PLATFORM",
        items: [
          {
            id: "mtcna",
            num: "01",
            category: "it" as const,
            categoryLabel: "IT & NETWORK",
            year: "2019",
            issuer: "MikroTik Training Center",
            issuerShort: "MIKROTIK",
            title: "MikroTik Certified Network Associate (MTCNA)",
            credentialId: "1912NA4990",
            imageSrc: "/certificates/mtcna.png",
          },
        ],
      },
    },
    bonus: {
      eyebrow: "INTERACTIVE BONUS",
      titlePrefix: "Take a break &",
      titleItalic: "go fishing.",
    },
    contact: {
      eyebrow: "CONTACT",
      titleLine1: "Think we'd work well",
      titleLine2: "together?",
      titleItalic: "Let's talk.",
      subtitle:
        "Have a problem to solve, a project to build together, or an idea that needs the right tech? Hiring for a job or internship? I'm always open to a message.",
      tags: [
        "Solve a problem",
        "Build a project",
        "Share an idea",
        "Job or internship",
      ],
      copyLabel: "Copy",
      copiedLabel: "Copied!",
    },
    cv: {
      openTabLabel: "Open in new tab",
      mobileHint: "PDF preview not visible on mobile?",
      closeBtn: "Close",
    },
  },
  id: {
    nav: {
      about: "Tentang",
      skills: "Keahlian",
      projects: "Proyek",
      bonus: "Bonus",
      contact: "Kontak",
    },
    theme: {
      night: "Malam",
      day: "Siang",
      toDay: "Ubah ke Mode Siang (Terang)",
      toNight: "Ubah ke Mode Malam (Gelap)",
    },
    intro: {
      line1Prefix: "Setiap alur kerja berawal dari",
      line1Italic: "masalah kecil.",
      line2Prefix: "Saya mengubahnya menjadi sistem",
      line2Italic: "praktis dan andal.",
      skip: "Lewati intro",
      replay: "Putar ulang intro",
    },
    hero: {
      line1: "Selamat datang di",
      line2Prefix: "",
      line2Italic: "portofolio saya.",
      subtitle:
        "IT Support, Data Operations & Full-Stack Web Developer yang membangun sistem praktis untuk menyederhanakan alur kerja nyata.",
      cta: "Hubungi saya",
      secondaryCta: "Lihat karya",
    },
    about: {
      greetingLine1: "Saya",
      greetingLine2: "Naufal",
      cvButton: "Lihat CV saya",
      bioPart1:
        "Lulusan S1 Teknik Informatika (Universitas Indraprasta PGRI) yang berfokus pada ",
      bioHighlight1: "IT Support, Data Operations, dan Web Development",
      bioPart2:
        ". Di PT Surya Arsa Anggabaya, saya menangani infrastruktur IT, analisis data konsumen & dashboard Smartsheet, serta membangun sistem ",
      bioHighlight2: "Web Estate Management",
      bioPart3: " untuk pengelolaan data unit dan portal pembayaran warga.",
      cards: [
        {
          id: 0,
          gradient: "from-slate-800 via-cyan-950 to-slate-900",
          photoKey: "tertiary" as const,
        },
        {
          id: 1,
          gradient: "from-emerald-950 via-slate-900 to-cyan-950",
          photoKey: "primary" as const,
        },
        {
          id: 2,
          gradient: "from-blue-950 via-slate-900 to-indigo-950",
          photoKey: "secondary" as const,
        },
      ],
      contributions: "347 kontribusi dalam setahun terakhir",
      less: "Sedikit",
      more: "Banyak",
      roleSubtitle: "IT Support & Data Ops | Pengembang Web Estate",
      stats: [
        { value: "3+", label: "Tahun di IT & Data Ops" },
        { value: "MTCNA", label: "Sertifikasi Jaringan MikroTik" },
        { value: "S1 TI", label: "Teknik Informatika (2025)" },
      ],
    },
    skills: {
      eyebrow: "KAPABILITAS & TEKNOLOGI",
      titlePrefix: "Yang dapat saya lakukan",
      titleItalic: "untuk Anda",
      card1Title: "Website & aplikasi yang cepat dan aman",
      card1Desc:
        "Mengembangkan sistem estate management dan portal warga dengan Next.js, TypeScript, dan Supabase—lengkap dengan manajemen unit, rincian tagihan IPL/PAM, serta kontrol hak akses berbasis peran.",
      card2Title: "Pemantauan operasional & analisis aging",
      card2Desc:
        "Berpengalaman memetakan alur proses bisnis, analisis aging keterlambatan konsumen, dan membangun dashboard monitoring menggunakan Smartsheet & Google Sheets sebelum mengotomatisasinya ke web.",
      card2Flow: ["Audit Data", "Lacak Aging", "Dashboard"],
      card2Tags: ["Otomasi Smartsheet", "Analisis Aging", "Dashboard KPI"],
      card3Title: "Data yang rapi dan andal",
      card3Desc:
        "Validasi data konsumen, sinkronisasi status unit hunian, dan perancangan tabel relasional PostgreSQL agar informasi manajemen dan tagihan warga selalu konsisten.",
      card4Title: "Laporan eksekutif & ringkasan sheet",
      card4Desc:
        "Menyusun laporan summary berkala terkait jumlah konsumen, progres unit, dan status operasional untuk membantu pengambilan keputusan manajemen.",
      card4Tags: ["Sheet Summary", "Laporan Manajemen", "Microsoft Office"],
      card5Title: "IT Support, LAN/WAN & administrasi MikroTik",
      card5Desc:
        "Tersertifikasi MikroTik (MTCNA). Berpengalaman menangani instalasi dan troubleshooting PC, printer, jaringan LAN/WiFi, serta dukungan teknis langsung kepada pengguna di lingkungan kantor maupun lapangan.",
      card5Badge: "Tersertifikasi MTCNA • Siap membantu.",
      card5Tags: [
        "MikroTik (MTCNA)",
        "LAN/WAN & WiFi",
        "Hardware & OS",
        "Dukungan Pengguna",
      ],
      row1Title: "Pengembangan Web & Data",
      row1Dir: "← BERGESER KE KIRI",
      row2Title: "Infrastruktur IT & Perangkat",
      row2Dir: "→ BERGESER KE KANAN",
      marqueeHint:
        "Arahkan kursor atau fokus pada baris untuk menjeda pergerakan.",
    },
    projects: {
      eyebrow: "PROYEK & PENGALAMAN",
      titlePrefix: "Karya pilihan",
      titleItalic: "& perjalanan karier.",
      subtitle:
        "Pratinjau bergulir otomatis untuk tampilan laptop & HP—arahkan kursor untuk jeda.",
      items: [
        {
          id: "estate",
          indexLabel: "01 / 03",
          badge: "2026 • Proyek Utama",
          badgeType: "emerald" as const,
          title: "Estate Management & Portal Warga",
          desc: "Sistem manajemen perumahan terpadu untuk pengelolaan database unit & konsumen (tampilan desktop) serta portal mandiri warga berbasis mobile untuk tagihan IPL/PAM dan unggah bukti transfer.",
          highlights: [
            "Dasbor admin desktop untuk database unit & pemetaan siteplan",
            "Portal warga mobile untuk rincian tagihan IPL/PAM & bukti transfer",
          ],
          tags: ["Next.js 16", "TypeScript", "Supabase", "Tailwind CSS"],
          slides: [
            {
              src: "/projects/Estate Management/foto1.png",
              device: "laptop" as const,
            },
            {
              src: "/projects/Estate Management/foto2.png",
              device: "laptop" as const,
            },
            {
              src: "/projects/Estate Management/foto3.png",
              device: "mobile" as const,
            },
            {
              src: "/projects/Estate Management/foto4.png",
              device: "mobile" as const,
            },
          ],
          domainLabel: "estate.saraya.co.id",
          actionType: "live" as const,
          liveUrl: "https://estate.saraya.co.id/",
        },
        {
          id: "operational",
          indexLabel: "02 / 03",
          badge: "PT Surya Arsa Anggabaya",
          badgeType: "cyan" as const,
          title: "Dashboard Monitoring Operasional & Aging",
          desc: "Mengolah data konsumen, status proses, dan analisis aging keterlambatan pembayaran menggunakan Smartsheet. Membangun formula lintas-sheet, report otomatis, dan sheet summary untuk mendukung keputusan manajemen.",
          highlights: [
            "Kategori aging konsumen otomatis & pengingat keterlambatan pembayaran",
            "Ringkasan KPI lintas-sheet untuk laporan manajemen berkala",
          ],
          tags: ["Smartsheet", "Analisis Aging", "Sheet Summary", "Otomasi"],
          slides: [
            {
              src: "/projects/Operational Monitoring/foto1.png",
              device: "laptop" as const,
            },
            {
              src: "/projects/Operational Monitoring/foto2.png",
              device: "laptop" as const,
            },
            {
              src: "/projects/Operational Monitoring/foto3.png",
              device: "laptop" as const,
            },
          ],
          domainLabel: "internal • smartsheet-ops",
          actionType: "internal" as const,
        },
        {
          id: "it-fleet",
          indexLabel: "03 / 03",
          badge: "Operasional IT & Telemetri",
          badgeType: "blue" as const,
          title: "Monitor Armada IT & Telemetri Perangkat",
          desc: "Dasbor pemantauan status kesehatan perangkat lintas cabang (Online, Attention, Offline), manajemen tiket kendala IT, serta integrasi agen telemetri desktop ringan berbasis Tauri & Rust.",
          highlights: [
            "Filter status perangkat lintas cabang & telemetri kesehatan real-time",
            "Manajemen tiket kendala IT & agen desktop ringan berbasis Tauri/Rust",
          ],
          tags: ["Next.js", "TypeScript", "Tauri / Rust", "Telemetry API"],
          slides: [
            {
              src: "/projects/IT Fleet & Device Telemetry Monitor/foto1.png",
              device: "laptop" as const,
            },
            {
              src: "/projects/IT Fleet & Device Telemetry Monitor/foto2.png",
              device: "laptop" as const,
            },
            {
              src: "/projects/IT Fleet & Device Telemetry Monitor/foto3.png",
              device: "laptop" as const,
            },
            {
              src: "/projects/IT Fleet & Device Telemetry Monitor/foto4.png",
              device: "laptop" as const,
            },
          ],
          domainLabel: "mydevice-admin • telemetry",
          actionType: "coming_soon" as const,
        },
      ],
      experienceTimeline: {
        eyebrow: "02 / EXPERIENCE",
        spanLabel: "2019 — SEKARANG",
        heading: "Experience",
        subtitle:
          "Pengembangan sistem web internal, dukungan infrastruktur IT lapangan & kantor, serta pengolahan data terstruktur untuk operasional bisnis.",
        items: [
          {
            num: "01",
            period: "Feb — Mar 2019",
            company: "BNI SYARIAH (MAGANG) • DEPOK",
            role: "IT & Data Administration Intern",
            desc: "Mendukung operasional jaringan lokal & server, penginputan basis data nasabah, serta verifikasi arsip dokumen pengajuan pembiayaan.",
            tags: ["Network & Server", "Data Administration"],
            isCurrent: false,
          },
          {
            num: "02",
            period: "Sept 2023 — Sekarang",
            company: "PT SURYA ARSA ANGGABAYA • CILEUNGSI",
            role: "IT Support, Data Ops & Web Developer",
            desc: "Mengembangkan platform Web Estate Management (Next.js, TypeScript, Supabase) untuk database unit & portal tagihan warga, membangun dashboard aging Smartsheet, serta menangani troubleshooting infrastruktur IT & jaringan.",
            tags: ["Web Development", "Data Operations", "IT Support"],
            isCurrent: true,
          },
        ],
      },
      educationShowcase: {
        heading: "Education",
        subtitle:
          "Fondasi akademik di bidang teknik informatika, pola pikir terstruktur, serta pengembangan sistem web & jaringan yang praktis.",
        badge: "GELAR SARJANA (S1)",
        period: "2021 — 2025",
        degree: "S1 Teknik Informatika",
        university: "Universitas Indraprasta PGRI",
        faculty: "Fakultas Teknik dan Ilmu Komputer • Jakarta Timur",
        leftMetaLabel: "PENDIDIKAN KEJURUAN",
        leftMetaPrimary: "SMK Harapan Bangsa",
        leftMetaSecondary: "Teknik Komputer & Jaringan (2017–2020)",
        rightMetaLabel: "FOKUS KEAHLIAN",
        rightMetaValue: "Full-Stack Web & Sistem IT",
      },
      certificationsShowcase: {
        eyebrow: "CREDENTIALS & LEARNING",
        heading: "Certifications",
        subtitle:
          "Sertifikasi resmi rekayasa jaringan profesional dari MikroTik Academy yang mencakup routing, firewall, wireless, dan manajemen bandwidth.",
        totalCountLabel: "01",
        totalLabel: "KREDENSIAL",
        platformCountLabel: "01",
        platformsLabel: "PLATFORM",
        items: [
          {
            id: "mtcna",
            num: "01",
            category: "it" as const,
            categoryLabel: "IT & NETWORK",
            year: "2019",
            issuer: "MikroTik Training Center",
            issuerShort: "MIKROTIK",
            title: "MikroTik Certified Network Associate (MTCNA)",
            credentialId: "1912NA4990",
            imageSrc: "/certificates/mtcna.png",
          },
        ],
      },
    },
    bonus: {
      eyebrow: "BONUS INTERAKTIF",
      titlePrefix: "Istirahat sejenak &",
      titleItalic: "mancing ikan.",
    },
    contact: {
      eyebrow: "KONTAK",
      titleLine1: "Merasa kita cocok",
      titleLine2: "bekerja sama?",
      titleItalic: "Mari ngobrol.",
      subtitle:
        "Punya masalah yang ingin diselesaikan, proyek untuk dibangun bersama, atau ide yang butuh solusi teknologi yang tepat? Sedang merekrut atau membuka magang? Saya selalu terbuka untuk berdiskusi.",
      tags: [
        "Selesaikan masalah",
        "Bangun proyek",
        "Diskusi ide",
        "Kerja atau magang",
      ],
      copyLabel: "Salin",
      copiedLabel: "Tersalin!",
    },
    cv: {
      openTabLabel: "Buka di tab baru",
      mobileHint: "Pratinjau PDF tidak tampil di HP?",
      closeBtn: "Tutup",
    },
  },
} as const;

const CONTRIBUTION_GRID = Array.from({ length: 7 }, (_, r) =>
  Array.from({ length: 24 }, (_, c) => {
    const val = (r * 7 + c * 13 + (r ^ c)) % 5;
    return val;
  })
);

const ROW_1_SKILLS = [
  "Next.js",
  "React",
  "TypeScript",
  "JavaScript",
  "HTML5",
  "CSS3",
  "Tailwind CSS",
  "PostgreSQL",
  "Supabase",
  "Smartsheet",
  "Google Sheets",
];

const ROW_2_TOOLS = [
  "Git",
  "GitHub",
  "VS Code",
  "Vercel",
  "Microsoft Excel",
  "MikroTik RouterOS",
  "Windows & Linux",
  "LAN / WAN & WiFi",
];

const LINKEDIN_URL = "https://www.linkedin.com/in/muhammadnaufalgaizkarajabi/";
const INSTAGRAM_URL = "https://instagram.com/gaizkarajabii";
const THREADS_URL = "https://www.threads.com/@gaizkarajabii";
const GITHUB_URL = "https://github.com/GaizkaRajabi";
const CV_PDF_PATH = "/cv-naufal.pdf";

const CONTAINER_WIDTH = "mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14";

// ============================================================================
// 11. INTRO OVERLAY (60FPS JUMPING FISH CANVAS + REDUCED MOTION)
// ============================================================================
function IntroOverlay({
  isDark,
  line1Prefix,
  line1Italic,
  line2Prefix,
  line2Italic,
  skipLabel,
  onComplete,
}: {
  isDark: boolean;
  line1Prefix: string;
  line1Italic: string;
  line2Prefix: string;
  line2Italic: string;
  skipLabel: string;
  onComplete: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [textStage, setTextStage] = useState<0 | 1 | 2>(0);
  const isDarkRef = useRef(isDark);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    const t1 = window.setTimeout(
      () => setTextStage(1),
      prefersReducedMotion ? 1100 : 2100
    );
    const t2 = window.setTimeout(
      () => setTextStage(2),
      prefersReducedMotion ? 2200 : 4200
    );
    const t3 = window.setTimeout(
      () => onComplete(),
      prefersReducedMotion ? 2650 : 4650
    );
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [onComplete, prefersReducedMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const drawWave = (w: number, h: number, time: number, dark: boolean) => {
      const waterY = h * 0.64;
      const waveGrad = ctx.createLinearGradient(0, waterY, 0, h);
      if (dark) {
        waveGrad.addColorStop(0, "rgba(14, 116, 144, 0.28)");
        waveGrad.addColorStop(1, "rgba(3, 7, 18, 0.92)");
      } else {
        waveGrad.addColorStop(0, "rgba(56, 189, 248, 0.34)");
        waveGrad.addColorStop(1, "rgba(6, 40, 68, 0.88)");
      }

      ctx.beginPath();
      ctx.moveTo(0, h);
      for (let x = 0; x <= w; x += 12) {
        const wy =
          waterY +
          Math.sin(x * 0.014 + time * 1.4) * 3.5 +
          Math.cos(x * 0.025 - time * 1.0) * 1.8;
        ctx.lineTo(x, wy);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fillStyle = waveGrad;
      ctx.fill();

      ctx.beginPath();
      for (let x = 0; x <= w; x += 12) {
        const wy =
          waterY +
          Math.sin(x * 0.014 + time * 1.4) * 3.5 +
          Math.cos(x * 0.025 - time * 1.0) * 1.8;
        if (x === 0) ctx.moveTo(x, wy);
        else ctx.lineTo(x, wy);
      }
      ctx.strokeStyle = dark
        ? "rgba(103, 232, 249, 0.45)"
        : "rgba(255, 255, 255, 0.72)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      return waterY;
    };

    if (prefersReducedMotion) {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      ctx.save();
      ctx.scale(dpr, dpr);
      drawWave(rect.width, rect.height, 0, isDarkRef.current);
      ctx.restore();
      return;
    }

    let animId: number;
    let time = 0;

    type Drop = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      alpha: number;
      size: number;
    };

    const droplets: Drop[] = [];

    const spawnSplash = (x: number, y: number, count: number) => {
      for (let i = 0; i < count; i++) {
        const angle = -Math.PI * 0.15 - Math.random() * Math.PI * 0.7;
        const speed = 1.4 + Math.random() * 2.5;
        droplets.push({
          x: x + (Math.random() - 0.5) * 10,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 0.9,
          size: 1.3 + Math.random() * 1.7,
        });
      }
    };

    const jumpers = [
      {
        startTime: 0.1,
        duration: 1.5,
        startRatio: 0.22,
        endRatio: 0.52,
        peakHeight: 82,
        scale: 1.05,
        isDolphin: true,
        launched: false,
        landed: false,
      },
      {
        startTime: 1.35,
        duration: 1.25,
        startRatio: 0.7,
        endRatio: 0.44,
        peakHeight: 54,
        scale: 0.84,
        isDolphin: false,
        launched: false,
        landed: false,
      },
      {
        startTime: 2.35,
        duration: 1.45,
        startRatio: 0.4,
        endRatio: 0.72,
        peakHeight: 74,
        scale: 1.0,
        isDolphin: true,
        launched: false,
        landed: false,
      },
      {
        startTime: 2.8,
        duration: 1.15,
        startRatio: 0.28,
        endRatio: 0.5,
        peakHeight: 46,
        scale: 0.78,
        isDolphin: false,
        launched: false,
        landed: false,
      },
    ];

    const drawCreature = (
      x: number,
      y: number,
      angle: number,
      scale: number,
      isDolphin: boolean,
      dark: boolean
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.scale(scale, scale);

      if (isDolphin) {
        const bodyGrad = ctx.createLinearGradient(0, -10, 0, 10);
        if (dark) {
          bodyGrad.addColorStop(0, "#cbd5e1");
          bodyGrad.addColorStop(0.55, "#38bdf8");
          bodyGrad.addColorStop(1, "#0f172a");
        } else {
          bodyGrad.addColorStop(0, "#e0f2fe");
          bodyGrad.addColorStop(0.6, "#38bdf8");
          bodyGrad.addColorStop(1, "#0369a1");
        }
        ctx.fillStyle = bodyGrad;

        ctx.beginPath();
        ctx.moveTo(24, 1);
        ctx.quadraticCurveTo(19, -2, 14, -4);
        ctx.quadraticCurveTo(4, -10, -12, -5);
        ctx.lineTo(-24, -2);
        ctx.lineTo(-31, -8);
        ctx.lineTo(-27, 0);
        ctx.lineTo(-31, 8);
        ctx.lineTo(-24, 2);
        ctx.quadraticCurveTo(-8, 7, 13, 4);
        ctx.quadraticCurveTo(19, 3, 24, 1);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(2, -7);
        ctx.quadraticCurveTo(-2, -16, -6, -15);
        ctx.quadraticCurveTo(-3, -10, -4, -6);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(5, 3);
        ctx.lineTo(-2, 10);
        ctx.lineTo(0, 3);
        ctx.closePath();
        ctx.fill();
      } else {
        const fishGrad = ctx.createLinearGradient(0, -6, 0, 6);
        fishGrad.addColorStop(0, "#a5f3fc");
        fishGrad.addColorStop(0.6, "#34d399");
        fishGrad.addColorStop(1, "#0e7490");
        ctx.fillStyle = fishGrad;

        ctx.beginPath();
        ctx.moveTo(14, 0);
        ctx.quadraticCurveTo(4, -7, -10, -2.5);
        ctx.lineTo(-17, -6.5);
        ctx.lineTo(-14.5, 0);
        ctx.lineTo(-17, 6.5);
        ctx.lineTo(-10, 2.5);
        ctx.quadraticCurveTo(4, 7, 14, 0);
        ctx.closePath();
        ctx.fill();
      }

      ctx.restore();
    };

    const startTimestamp = performance.now();

    const render = (now: number) => {
      const elapsed = (now - startTimestamp) / 1000;
      time += 0.016;

      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      if (
        canvas.width !== Math.floor(rect.width * dpr) ||
        canvas.height !== Math.floor(rect.height * dpr)
      ) {
        canvas.width = Math.floor(rect.width * dpr);
        canvas.height = Math.floor(rect.height * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      const w = rect.width;
      const h = rect.height;
      const dark = isDarkRef.current;

      ctx.clearRect(0, 0, w, h);

      const waterY = h * 0.64;

      jumpers.forEach((j) => {
        const rawP = (elapsed - j.startTime) / j.duration;
        if (rawP < 0 || rawP > 1) {
          if (rawP > 1 && !j.landed) {
            j.landed = true;
            spawnSplash(w * j.endRatio, waterY, j.isDolphin ? 14 : 9);
          }
          return;
        }

        if (!j.launched) {
          j.launched = true;
          spawnSplash(w * j.startRatio, waterY, j.isDolphin ? 12 : 8);
        }

        const p = Math.min(1, Math.max(0, rawP));
        const prevP = Math.max(0, p - 0.018);

        const x = w * (j.startRatio + (j.endRatio - j.startRatio) * p);
        const y = waterY - Math.sin(p * Math.PI) * j.peakHeight;

        const prevX = w * (j.startRatio + (j.endRatio - j.startRatio) * prevP);
        const prevY = waterY - Math.sin(prevP * Math.PI) * j.peakHeight;
        const angle = Math.atan2(y - prevY, x - prevX);

        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, w, waterY + 4);
        ctx.clip();
        drawCreature(x, y, angle, j.scale, j.isDolphin, dark);
        ctx.restore();
      });

      drawWave(w, h, time, dark);

      for (let i = droplets.length - 1; i >= 0; i--) {
        const d = droplets[i];
        d.x += d.vx;
        d.y += d.vy;
        d.vy += 0.14;
        d.alpha -= 0.025;
        if (d.alpha <= 0) {
          droplets.splice(i, 1);
        } else {
          ctx.fillStyle = dark
            ? `rgba(186, 230, 253, ${d.alpha * 0.8})`
            : `rgba(255, 255, 255, ${d.alpha * 0.9})`;
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [prefersReducedMotion]);

  const textInitial = prefersReducedMotion
    ? { opacity: 0 }
    : { opacity: 0, transform: "translateY(10px)" };
  const textAnimate = prefersReducedMotion
    ? { opacity: 1 }
    : { opacity: 1, transform: "translateY(0px)" };
  const textExit = prefersReducedMotion
    ? { opacity: 0 }
    : { opacity: 0, transform: "translateY(-8px)" };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: textStage === 2 ? 0 : 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.42, ease: FLUID_EASE }}
      style={{
        willChange: "opacity",
        background: isDark
          ? "linear-gradient(180deg, #030712 0%, #071930 65%, #040d1d 100%)"
          : "linear-gradient(180deg, #073052 0%, #0b4a75 65%, #062844 100%)",
      }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 text-center overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        className="w-full max-w-2xl h-44 sm:h-52 pointer-events-none"
      />

      <div className="relative -mt-4 min-h-[3.5rem] w-full max-w-2xl flex items-center justify-center">
        <AnimatePresence mode="wait">
          {textStage === 0 && (
            <motion.p
              key="intro-line-1"
              initial={textInitial}
              animate={textAnimate}
              exit={textExit}
              transition={{ duration: 0.28, ease: FLUID_EASE }}
              style={{
                fontFamily: "var(--font-serif), Georgia, serif",
                willChange: "transform, opacity",
              }}
              className="text-2xl sm:text-4xl text-white tracking-tight"
            >
              {line1Prefix}{" "}
              <span className="italic text-cyan-200">{line1Italic}</span>
            </motion.p>
          )}
          {textStage === 1 && (
            <motion.p
              key="intro-line-2"
              initial={textInitial}
              animate={textAnimate}
              exit={textExit}
              transition={{ duration: 0.28, ease: FLUID_EASE }}
              style={{
                fontFamily: "var(--font-serif), Georgia, serif",
                willChange: "transform, opacity",
              }}
              className="text-2xl sm:text-4xl text-white tracking-tight"
            >
              {line2Prefix}{" "}
              <span className="italic text-emerald-200">{line2Italic}</span>
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <button
        type="button"
        onClick={onComplete}
        className={`fixed bottom-6 right-6 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-medium text-white transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-white/20 active:scale-[0.97] cursor-pointer ${FOCUS_RING}`}
      >
        {skipLabel}
      </button>
    </motion.div>
  );
}

// ============================================================================
// 12. MAIN PORTFOLIO PAGE COMPONENT
// ============================================================================
export default function PortfolioPage() {
  const [activeSlide, setActiveSlide] = useState(1);
  const [activeSection, setActiveSection] = useState("#about");
  const [showCvModal, setShowCvModal] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [lang, setLang] = useState<Lang>("en");
  const [photoSrc, setPhotoSrc] = useState("/foto1.png");
  const [photo2Src, setPhoto2Src] = useState("/foto2.jpeg");
  const [photo3Src, setPhoto3Src] = useState("/foto3.jpeg");
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(
    null
  );
  const [emailCopied, setEmailCopied] = useState(false);

  const [showIntro, setShowIntro] = useState(true);
  const [introDone, setIntroDone] = useState(false);
  const [typedCount, setTypedCount] = useState(0);
  const prevLangRef = useRef<Lang>(lang);

  const handleFinishIntro = useCallback(() => {
    setShowIntro(false);
    setIntroDone(true);
    setTypedCount(0);
  }, []);

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setIntroDone(false);
    setTypedCount(0);
    setShowIntro(true);
  };

  const heroLine1 = CONTENT[lang].hero.line1;
  const heroLine2 = `${
    CONTENT[lang].hero.line2Prefix ? `${CONTENT[lang].hero.line2Prefix} ` : ""
  }${CONTENT[lang].hero.line2Italic}`;
  const fullHeroLength = heroLine1.length + heroLine2.length;

  useEffect(() => {
    if (!introDone) return;
    if (typedCount >= fullHeroLength) return;
    const timer = window.setTimeout(() => {
      setTypedCount((prev) => prev + 1);
    }, 55);
    return () => window.clearTimeout(timer);
  }, [introDone, typedCount, fullHeroLength]);

  useEffect(() => {
    if (prevLangRef.current !== lang) {
      prevLangRef.current = lang;
      if (introDone) {
        setTypedCount(fullHeroLength);
      }
    }
  }, [lang, introDone, fullHeroLength]);

  const typedLine1 = heroLine1.slice(0, Math.min(typedCount, heroLine1.length));
  const remainingCount = Math.max(0, typedCount - heroLine1.length);
  const prefixText = CONTENT[lang].hero.line2Prefix
    ? `${CONTENT[lang].hero.line2Prefix} `
    : "";
  const typedLine2Prefix = prefixText.slice(
    0,
    Math.min(remainingCount, prefixText.length)
  );
  const typedLine2Italic = CONTENT[lang].hero.line2Italic.slice(
    0,
    Math.max(0, remainingCount - prefixText.length)
  );
  const isTypingDone = typedCount >= fullHeroLength;

  // Lock body scroll while any modal is open
  useEffect(() => {
    const hasModal = showCvModal || Boolean(selectedCert);
    if (!hasModal) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [showCvModal, selectedCert]);

  // Robust clipboard copy with fallback
  const handleCopyEmail = async () => {
    const email = "gaizkarajabi18@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(textarea);
      if (ok) {
        setEmailCopied(true);
        window.setTimeout(() => setEmailCopied(false), 2000);
      }
    }
  };

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sectionIds = ["about", "skills", "projects", "bonus", "contact"];
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(`#${id}`);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowCvModal(false);
        setSelectedCert(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const t = CONTENT[lang];
  const profileCards = t.about.cards;
  const certificateList = t.projects.certificationsShowcase.items;

  const navItems = [
    { href: "#about", label: t.nav.about, icon: User },
    { href: "#skills", label: t.nav.skills, icon: Sparkles },
    { href: "#projects", label: t.nav.projects, icon: FolderGit2 },
    { href: "#bonus", label: t.nav.bonus, icon: Gift },
    { href: "#contact", label: t.nav.contact, icon: Mail },
  ];

  const handlePhotoError = () => {
    if (photoSrc === "/foto1.png") setPhotoSrc("/foto1.jpg");
    else if (photoSrc === "/foto1.jpg") setPhotoSrc("/foto1.webp");
    else if (photoSrc === "/foto1.webp") setPhotoSrc("/foto1.jpeg");
  };

  const handlePhoto2Error = () => {
    if (photo2Src === "/foto2.jpeg") setPhoto2Src("/foto2.jpg");
    else if (photo2Src === "/foto2.jpg") setPhoto2Src("/foto2.png");
    else if (photo2Src === "/foto2.png") setPhoto2Src("/foto2.webp");
  };

  const handlePhoto3Error = () => {
    if (photo3Src === "/foto3.jpeg") setPhoto3Src("/foto3.jpg");
    else if (photo3Src === "/foto3.jpg") setPhoto3Src("/foto3.png");
    else if (photo3Src === "/foto3.png") setPhoto3Src("/foto3.webp");
  };

  const nextSlide = () =>
    setActiveSlide((prev) => (prev + 1) % profileCards.length);
  const prevSlide = () =>
    setActiveSlide(
      (prev) => (prev - 1 + profileCards.length) % profileCards.length
    );

  const innerGlassPanel = isDark
    ? "border-white/[0.13] bg-[#040d1e]/45 backdrop-blur-xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)]"
    : "border-white/85 bg-white/55 backdrop-blur-xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.95)]";

  const chipBadge = isDark
    ? "border-white/[0.15] bg-white/[0.06] backdrop-blur-md text-slate-200 [@media(hover:hover)_and_(pointer:fine)]:hover:border-cyan-300/40 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-white/[0.12] [@media(hover:hover)_and_(pointer:fine)]:hover:text-white transition-colors"
    : "border-white/85 bg-white/65 backdrop-blur-md text-slate-700 [@media(hover:hover)_and_(pointer:fine)]:hover:border-sky-400/50 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-white/90 [@media(hover:hover)_and_(pointer:fine)]:hover:text-slate-950 transition-colors";

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${
        isDark
          ? "text-slate-200 selection:bg-cyan-400/30 selection:text-white"
          : "text-slate-800 selection:bg-sky-500/20 selection:text-slate-950"
      } font-sans relative overflow-x-clip`}
    >
      {/* FIXED ANIMATED OCEAN BACKGROUND */}
      <OceanCanvas isDark={isDark} />

      {/* INTRO OVERLAY */}
      <AnimatePresence>
        {showIntro && (
          <IntroOverlay
            isDark={isDark}
            line1Prefix={t.intro.line1Prefix}
            line1Italic={t.intro.line1Italic}
            line2Prefix={t.intro.line2Prefix}
            line2Italic={t.intro.line2Italic}
            skipLabel={t.intro.skip}
            onComplete={handleFinishIntro}
          />
        )}
      </AnimatePresence>

      {/* TOP READING PROGRESS BAR */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className={`fixed top-0 left-0 right-0 h-[3px] origin-left z-[60] ${
          isDark
            ? "bg-gradient-to-r from-emerald-400 via-cyan-300 to-sky-300 shadow-[0_0_12px_rgba(56,189,248,0.8)]"
            : "bg-gradient-to-r from-sky-600 via-cyan-500 to-emerald-500"
        }`}
      />

      {/* =========================================================
          TOP FLOATING GLASSMORPHISM HEADER
      ========================================================= */}
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: FLUID_EASE }}
        className="fixed top-4 sm:top-5 left-0 right-0 z-50"
      >
        <div className={`${CONTAINER_WIDTH} flex items-center justify-between gap-2`}>
          <a
            href="#top"
            className={`flex items-center gap-2.5 sm:gap-3 group rounded-full border pl-1.5 pr-3.5 sm:pr-4 py-1 backdrop-blur-2xl backdrop-saturate-150 transition-[border-color,background-color] duration-200 ${FOCUS_RING} ${
              isDark
                ? "border-white/[0.16] bg-[#071326]/55 hover:border-cyan-300/40 shadow-[0_10px_28px_rgba(0,0,0,0.45),inset_0_1px_0_0_rgba(255,255,255,0.2)]"
                : "border-white/85 bg-white/60 hover:bg-white/80 shadow-[0_10px_28px_rgba(3,105,161,0.12),inset_0_1px_0_0_rgba(255,255,255,0.95)]"
            }`}
          >
            <div className="relative h-8 w-8 rounded-full bg-gradient-to-tr from-emerald-400 to-cyan-400 p-[1.5px] shadow-md overflow-hidden transition-transform duration-200 group-hover:scale-105 shrink-0">
              <img
                src={photoSrc}
                alt="Naufal Gaizka"
                onError={handlePhotoError}
                className="h-full w-full rounded-full object-cover object-top bg-slate-900"
              />
            </div>
            <span
              className={`text-xs sm:text-sm font-semibold tracking-tight transition-colors whitespace-nowrap ${
                isDark
                  ? "text-slate-100 group-hover:text-white"
                  : "text-slate-900 group-hover:text-sky-950"
              }`}
            >
              Naufal Gaizka
            </span>
          </a>

          <nav
            aria-label="Primary Navigation"
            className={`hidden md:flex items-center gap-1 rounded-full border p-1.5 backdrop-blur-2xl backdrop-saturate-150 transition-colors ${
              isDark
                ? "border-white/[0.18] bg-[#071326]/55 shadow-[0_14px_36px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.2)]"
                : "border-white/90 bg-white/65 shadow-[0_14px_36px_rgba(3,105,161,0.14),inset_0_1px_0_0_rgba(255,255,255,0.98)]"
            }`}
          >
            {navItems.map((item) => {
              const IconComponent = item.icon;
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setActiveSection(item.href)}
                  className={`relative flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${FOCUS_RING} ${
                    isActive
                      ? isDark
                        ? "text-white"
                        : "text-slate-950"
                      : isDark
                      ? "text-slate-300/80 hover:text-white"
                      : "text-slate-600 hover:text-slate-950"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      transition={TACTILE_SPRING}
                      className={`absolute inset-0 rounded-full -z-10 backdrop-blur-md ${
                        isDark
                          ? "bg-white/[0.16] border border-white/25 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25)]"
                          : "bg-white/90 border border-sky-400/35 shadow-sm"
                      }`}
                    />
                  )}
                  <IconComponent
                    className={`h-3.5 w-3.5 transition-colors ${
                      isActive
                        ? isDark
                          ? "text-cyan-300"
                          : "text-sky-600"
                        : isDark
                        ? "text-slate-400"
                        : "text-slate-500"
                    }`}
                  />
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div
              role="group"
              aria-label="Language Switcher"
              className={`h-9 p-1 rounded-full border backdrop-blur-2xl backdrop-saturate-150 flex items-center text-[11px] font-mono font-semibold transition-colors shadow-md ${
                isDark
                  ? "border-white/[0.18] bg-[#071326]/55"
                  : "border-white/90 bg-white/65"
              }`}
            >
              {(["en", "id"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  aria-pressed={lang === code}
                  className={`relative px-2.5 h-full rounded-full uppercase transition-colors cursor-pointer ${FOCUS_RING} ${
                    lang === code
                      ? isDark
                        ? "text-slate-950"
                        : "text-white"
                      : isDark
                      ? "text-slate-300 hover:text-white"
                      : "text-slate-600 hover:text-slate-950"
                  }`}
                >
                  {lang === code && (
                    <motion.span
                      layoutId="langActivePill"
                      transition={TACTILE_SPRING}
                      className={`absolute inset-0 rounded-full -z-10 shadow-sm ${
                        isDark ? "bg-white" : "bg-slate-900"
                      }`}
                    />
                  )}
                  {code}
                </button>
              ))}
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={() => setIsDark(!isDark)}
              aria-label={isDark ? t.theme.toDay : t.theme.toNight}
              title={isDark ? t.theme.toDay : t.theme.toNight}
              className={`h-9 px-3 sm:px-3.5 rounded-full border backdrop-blur-2xl backdrop-saturate-150 flex items-center gap-2 text-xs font-medium transition-colors shadow-md cursor-pointer ${FOCUS_RING} ${
                isDark
                  ? "border-white/[0.18] bg-[#071326]/55 text-slate-200 hover:text-white hover:border-cyan-300/40"
                  : "border-white/90 bg-white/65 text-slate-800 hover:text-slate-950 hover:bg-white/90"
              }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isDark ? "moon" : "sun"}
                  initial={{ rotate: -35, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 35, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.22 }}
                  className="flex items-center gap-2"
                >
                  {isDark ? (
                    <>
                      <Moon className="h-3.5 w-3.5 text-amber-300" />
                      <span className="hidden sm:inline">{t.theme.night}</span>
                    </>
                  ) : (
                    <>
                      <Sun className="h-3.5 w-3.5 text-amber-500" />
                      <span className="hidden sm:inline">{t.theme.day}</span>
                    </>
                  )}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* =========================================================
1. HERO SECTION (TYPEWRITER + FROSTED GLASS STAGE)
      ========================================================= */}
      <section
        id="top"
        className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-5 sm:px-6"
      >
        <div className="relative z-10 max-w-4xl mx-auto space-y-6 sm:space-y-7 pt-10">
          <h1
            style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
            className={`min-h-[2.2em] text-4xl sm:text-7xl md:text-[84px] font-normal tracking-tight leading-[1.03] ${
              isDark
                ? "text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.75)]"
                : "text-slate-900 drop-shadow-[0_2px_20px_rgba(255,255,255,0.95)]"
            }`}
          >
            {typedLine1}
            {typedCount <= heroLine1.length && introDone && (
              <span className="inline-block w-[2px] h-[0.82em] align-middle ml-1 bg-cyan-300 animate-pulse" />
            )}
            <br />
            {typedLine2Prefix}
            <span className="italic font-normal">{typedLine2Italic}</span>
            {typedCount > heroLine1.length && !isTypingDone && (
              <span className="inline-block w-[2px] h-[0.82em] align-middle ml-1 bg-cyan-300" />
            )}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={
              isTypingDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }
            }
            transition={{ duration: 0.55, ease: FLUID_EASE }}
            className={`text-xs sm:text-sm md:text-base max-w-xl mx-auto font-medium leading-relaxed tracking-wide px-5 py-3 rounded-2xl border backdrop-blur-xl ${
              isDark
                ? "border-white/15 bg-[#071326]/40 text-slate-100 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.16)]"
                : "border-white/85 bg-white/45 text-slate-800 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.95)]"
            }`}
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={
              isTypingDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }
            }
            transition={{ duration: 0.55, delay: 0.08, ease: FLUID_EASE }}
            className="pt-1 flex flex-wrap items-center justify-center gap-3"
          >
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={TACTILE_SPRING}
              href="#contact"
              className={`group relative overflow-hidden inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs sm:text-sm font-semibold transition-shadow ${FOCUS_RING} ${
                isDark
                  ? "bg-white text-slate-950 shadow-[0_0_32px_rgba(255,255,255,0.3)] hover:shadow-[0_0_40px_rgba(56,189,248,0.5)]"
                  : "bg-slate-900 text-white shadow-[0_12px_28px_rgba(15,23,42,0.25)] hover:bg-slate-800"
              }`}
            >
              <span className="relative z-10">{t.hero.cta}</span>
              <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={TACTILE_SPRING}
              href="#projects"
              className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-xs sm:text-sm font-medium backdrop-blur-2xl transition-colors ${FOCUS_RING} ${
                isDark
                  ? "border-white/25 bg-[#071326]/50 text-slate-100 hover:bg-white/15 hover:border-white/40 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.2)]"
                  : "border-white/90 bg-white/60 text-slate-900 hover:bg-white/85 shadow-sm"
              }`}
            >
              {t.hero.secondaryCta}
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* =========================================================
2. ABOUT SECTION
      ========================================================= */}
      <section
        id="about"
        className={`relative z-10 ${CONTAINER_WIDTH} py-20 sm:py-24 space-y-16`}
      >
        <GlassCard isDark={isDark} className="p-6 sm:p-11 lg:p-12">
          <div className="grid lg:grid-cols-12 gap-10 xl:gap-12 items-center">
            <div className="lg:col-span-4 space-y-6">
              <h2
                style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
                className={`text-5xl sm:text-6xl font-normal leading-[1.03] ${
                  isDark ? "text-white" : "text-slate-900"
                }`}
              >
                {t.about.greetingLine1}
                <br />
                {t.about.greetingLine2}
              </h2>

              <div className="flex flex-wrap items-center gap-2.5">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  transition={TACTILE_SPRING}
                  onClick={() => setShowCvModal(true)}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-[background-color,transform] duration-150 shadow-md cursor-pointer ${FOCUS_RING} ${
                    isDark
                      ? "bg-white text-slate-950 hover:bg-cyan-50"
                      : "bg-slate-900 text-white hover:bg-slate-800"
                  }`}
                >
                  {t.about.cvButton}
                  <ArrowRight className="h-3.5 w-3.5" />
                </motion.button>
              </div>

              <p
                className={`text-xs sm:text-sm leading-relaxed ${
                  isDark ? "text-slate-200/90" : "text-slate-700"
                }`}
              >
                {t.about.bioPart1}
                <span
                  className={
                    isDark
                      ? "text-white font-semibold"
                      : "text-slate-950 font-semibold"
                  }
                >
                  {t.about.bioHighlight1}
                </span>
                {t.about.bioPart2}
                <span
                  className={
                    isDark
                      ? "text-white font-semibold"
                      : "text-slate-950 font-semibold"
                  }
                >
                  {t.about.bioHighlight2}
                </span>
                {t.about.bioPart3}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center">
              <div className="relative w-full max-w-[330px] h-[340px] sm:h-[355px] flex items-center justify-center">
                {profileCards.map((card, index) => {
                  const offset =
                    (index - activeSlide + profileCards.length) %
                    profileCards.length;
                  const isCenter = offset === 0;
                  const isRight = offset === 1;
                  const isSecondaryPhoto = card.photoKey === "secondary";
                  const isTertiaryPhoto = card.photoKey === "tertiary";

                  const activeCardImgSrc = isTertiaryPhoto
                    ? photo3Src
                    : isSecondaryPhoto
                    ? photo2Src
                    : photoSrc;

                  const activeCardImgError = isTertiaryPhoto
                    ? handlePhoto3Error
                    : isSecondaryPhoto
                    ? handlePhoto2Error
                    : handlePhotoError;

                  const activeCardImgAlt = isTertiaryPhoto
                    ? "Muhammad Naufal Gaizka — IT Support & MTCNA Network"
                    : isSecondaryPhoto
                    ? "Muhammad Naufal Gaizka — Data & Operations"
                    : "Muhammad Naufal Gaizka Rajabi";

                  return (
                    <motion.div
                      key={card.id}
                      onClick={() => setActiveSlide(index)}
                      whileHover={
                        isCenter ? { y: -4, scale: 1.02 } : { opacity: 0.65 }
                      }
                      animate={{
                        scale: isCenter ? 1 : 0.87,
                        x: isCenter ? 0 : isRight ? 48 : -48,
                        y: isCenter ? 0 : 8,
                        rotate: isCenter ? 0 : isRight ? 6.5 : -6.5,
                        zIndex: isCenter ? 30 : 10,
                        opacity: isCenter ? 1 : 0.48,
                      }}
                      transition={TACTILE_SPRING}
                      className={`cursor-pointer absolute w-[236px] sm:w-[256px] h-[300px] sm:h-[322px] rounded-2xl border border-white/30 bg-gradient-to-b ${card.gradient} shadow-[0_24px_48px_-12px_rgba(0,0,0,0.65),inset_0_1px_0_0_rgba(255,255,255,0.3)] overflow-hidden`}
                    >
                      <img
                        src={activeCardImgSrc}
                        alt={activeCardImgAlt}
                        onError={activeCardImgError}
                        className="w-full h-full object-cover object-top"
                      />
                    </motion.div>
                  );
                })}
              </div>

              <div className="flex items-center gap-3 mt-4">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.9 }}
                  onClick={prevSlide}
                  aria-label="Previous Slide"
                  className={`h-7 w-7 rounded-full border backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer ${FOCUS_RING} ${
                    isDark
                      ? "border-white/20 bg-white/10 text-slate-200 hover:bg-white/20 hover:text-white"
                      : "border-white/90 bg-white/75 text-slate-700 hover:bg-white hover:text-slate-950"
                  }`}
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </motion.button>
                <div className="flex items-center gap-1.5">
                  {profileCards.map((c, idx) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`Slide ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-[width,background-color] duration-200 cursor-pointer ${FOCUS_RING} ${
                        activeSlide === idx
                          ? isDark
                            ? "w-6 bg-white"
                            : "w-6 bg-slate-900"
                          : isDark
                          ? "w-1.5 bg-slate-500 hover:bg-slate-300"
                          : "w-1.5 bg-slate-400 hover:bg-slate-600"
                      }`}
                    />
                  ))}
                </div>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.9 }}
                  onClick={nextSlide}
                  aria-label="Next Slide"
                  className={`h-7 w-7 rounded-full border backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer ${FOCUS_RING} ${
                    isDark
                      ? "border-white/20 bg-white/10 text-slate-200 hover:bg-white/20 hover:text-white"
                      : "border-white/90 bg-white/75 text-slate-700 hover:bg-white hover:text-slate-950"
                  }`}
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </motion.button>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-start lg:items-end space-y-6">
              <div className="flex items-center gap-2.5">
                {[
                  {
                    icon: <LinkedinIcon className="h-4 w-4" />,
                    href: LINKEDIN_URL,
                    label: "LinkedIn — Muhammad Naufal Gaizka Rajabi",
                  },
                  {
                    icon: <InstagramIcon className="h-4 w-4" />,
                    href: INSTAGRAM_URL,
                    label: "Instagram @gaizkarajabii",
                  },
                  {
                    icon: <ThreadsIcon className="h-4 w-4" />,
                    href: THREADS_URL,
                    label: "Threads @gaizkarajabii",
                  },
                  {
                    icon: <GithubIcon className="h-4 w-4" />,
                    href: GITHUB_URL,
                    label: "GitHub — GaizkaRajabi",
                  },
                  {
                    icon: <Mail className="h-4 w-4" />,
                    href: "mailto:gaizkarajabi18@gmail.com",
                    label: "Email",
                  },
                ].map((soc, i) => (
                  <motion.a
                    key={i}
                    whileHover={{ y: -3, scale: 1.08 }}
                    whileTap={{ scale: 0.94 }}
                    transition={TACTILE_SPRING}
                    href={soc.href}
                    target={soc.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    aria-label={soc.label}
                    title={soc.label}
                    className={`h-9 w-9 rounded-full border backdrop-blur-md flex items-center justify-center transition-colors ${FOCUS_RING} ${
                      isDark
                        ? "border-white/20 bg-white/[0.07] text-slate-200 hover:border-cyan-300/60 hover:text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.16)]"
                        : "border-white/90 bg-white/75 text-slate-700 hover:border-sky-500/40 hover:text-slate-950 shadow-sm"
                    }`}
                  >
                    {soc.icon}
                  </motion.a>
                ))}
              </div>

              <div
                className={`w-full max-w-[360px] rounded-2xl border p-4 sm:p-5 space-y-3 overflow-x-auto ${innerGlassPanel}`}
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span
                    className={`font-medium ${
                      isDark ? "text-slate-100" : "text-slate-800"
                    }`}
                  >
                    {t.about.contributions}
                  </span>
                </div>

                <div className="grid grid-rows-7 gap-1.5">
                  {CONTRIBUTION_GRID.map((row, rIdx) => (
                    <div key={rIdx} className="grid grid-cols-24 gap-1">
                      {row.map((level, cIdx) => {
                        const colors = isDark
                          ? [
                              "bg-white/10",
                              "bg-emerald-950/90",
                              "bg-emerald-700",
                              "bg-emerald-500",
                              "bg-lime-400",
                            ]
                          : [
                              "bg-slate-200/80",
                              "bg-emerald-200",
                              "bg-emerald-400",
                              "bg-emerald-600",
                              "bg-emerald-700",
                            ];
                        return (
                          <span
                            key={cIdx}
                            className={`h-2 w-2 rounded-[2px] transition-transform duration-150 hover:scale-150 ${colors[level]}`}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>

                <div
                  className={`flex items-center justify-end gap-1 text-[10px] ${
                    isDark ? "text-slate-400" : "text-slate-600"
                  }`}
                >
                  <span>{t.about.less}</span>
                  <span
                    className={`h-2 w-2 rounded-[2px] ${
                      isDark ? "bg-white/10" : "bg-slate-200"
                    }`}
                  />
                  <span
                    className={`h-2 w-2 rounded-[2px] ${
                      isDark ? "bg-emerald-950" : "bg-emerald-200"
                    }`}
                  />
                  <span
                    className={`h-2 w-2 rounded-[2px] ${
                      isDark ? "bg-emerald-700" : "bg-emerald-400"
                    }`}
                  />
                  <span
                    className={`h-2 w-2 rounded-[2px] ${
                      isDark ? "bg-emerald-500" : "bg-emerald-600"
                    }`}
                  />
                  <span
                    className={`h-2 w-2 rounded-[2px] ${
                      isDark ? "bg-lime-400" : "bg-emerald-700"
                    }`}
                  />
                  <span>{t.about.more}</span>
                </div>
              </div>

              <div className="lg:text-right space-y-1 pt-2">
                <h3
                  className={`text-3xl sm:text-4xl xl:text-[42px] font-black tracking-tight uppercase leading-[0.98] ${
                    isDark ? "text-white" : "text-slate-900"
                  }`}
                >
                  IT &amp; WEB
                  <br />
                  DEVELOPER
                </h3>
                <p
                  className={`font-mono text-[11px] ${
                    isDark ? "text-slate-300" : "text-slate-600"
                  }`}
                >
                  {t.about.roleSubtitle}
                </p>
              </div>
            </div>
          </div>

          <div
            className={`grid grid-cols-3 gap-3 sm:gap-6 pt-8 mt-10 border-t text-center ${
              isDark ? "border-white/15" : "border-slate-900/10"
            }`}
          >
            {t.about.stats.map((stat) => (
              <div key={stat.label} className="group">
                <p
                  className={`text-2xl sm:text-5xl font-extrabold tracking-tight tabular-nums transition-transform duration-200 group-hover:scale-105 ${
                    isDark ? "text-white" : "text-slate-900"
                  }`}
                >
                  {stat.value}
                </p>
                <p
                  className={`text-[10px] sm:text-xs mt-1.5 leading-snug ${
                    isDark ? "text-slate-300" : "text-slate-600"
                  }`}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </GlassCard>
      </section>

      {/* =========================================================
3. SKILLS SECTION
      ========================================================= */}
      <section
        id="skills"
        className={`relative z-10 ${CONTAINER_WIDTH} py-20 sm:py-24 space-y-14`}
      >
        <motion.div
          variants={SECTION_REVEAL}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p
            className={`text-[11px] font-mono uppercase tracking-[0.2em] ${
              isDark ? "text-cyan-300" : "text-sky-700"
            }`}
          >
            {t.skills.eyebrow}
          </p>
          <h2
            style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
            className={`text-4xl sm:text-5xl mt-1 ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            {t.skills.titlePrefix}{" "}
            <span className="italic">{t.skills.titleItalic}</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <GlassCard
            isDark={isDark}
            className="lg:col-span-7 p-6 sm:p-9"
            delay={0.04}
          >
            <div className="flex flex-col justify-between h-full space-y-8">
              <div className="space-y-3 max-w-xl">
                <h3
                  className={`text-2xl sm:text-3xl font-bold leading-tight ${
                    isDark ? "text-white" : "text-slate-900"
                  }`}
                >
                  {t.skills.card1Title}
                </h3>
                <p
                  className={`text-xs sm:text-sm leading-relaxed ${
                    isDark ? "text-slate-200/90" : "text-slate-700"
                  }`}
                >
                  {t.skills.card1Desc}
                </p>
              </div>

              <div
                className={`relative rounded-2xl border p-5 overflow-hidden ${innerGlassPanel}`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <span
                    className={`font-mono text-[10px] ${
                      isDark ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    RBAC • TLS 1.3
                  </span>
                </div>
                <div className="grid grid-cols-12 gap-4 items-center">
                  <div className="col-span-8 space-y-2.5">
                    <div className="h-3 w-3/4 rounded-full bg-cyan-400/50" />
                    <div
                      className={`h-2.5 w-full rounded-full ${
                        isDark ? "bg-white/15" : "bg-slate-200/90"
                      }`}
                    />
                    <div
                      className={`h-2.5 w-5/6 rounded-full ${
                        isDark ? "bg-white/15" : "bg-slate-200/90"
                      }`}
                    />
                    <div className="grid grid-cols-2 gap-2 pt-2">
                      <div
                        className={`h-12 rounded-xl border backdrop-blur-md ${
                          isDark
                            ? "bg-white/[0.04] border-white/10"
                            : "bg-white/70 border-sky-200/80"
                        }`}
                      />
                      <div
                        className={`h-12 rounded-xl border backdrop-blur-md ${
                          isDark
                            ? "bg-white/[0.04] border-white/10"
                            : "bg-white/70 border-sky-200/80"
                        }`}
                      />
                    </div>
                  </div>
                  <div className="col-span-4 flex justify-center">
                    <div
                      className={`h-16 w-16 rounded-2xl border backdrop-blur-md flex items-center justify-center transition-transform duration-200 group-hover:scale-110 ${
                        isDark
                          ? "bg-lime-400/15 border-lime-300/45 shadow-[0_0_25px_rgba(163,230,53,0.25)]"
                          : "bg-emerald-500/15 border-emerald-500/40 shadow-[0_0_25px_rgba(16,185,129,0.2)]"
                      }`}
                    >
                      <ShieldCheck
                        className={`h-8 w-8 ${
                          isDark ? "text-lime-300" : "text-emerald-600"
                        }`}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {["Next.js", "Vercel", "Supabase", "Tailwind", "TypeScript"].map(
                  (tech) => (
                    <span
                      key={tech}
                      className={`px-3 py-1 rounded-lg border font-mono text-[11px] ${chipBadge}`}
                    >
                      {tech}
                    </span>
                  )
                )}
              </div>
            </div>
          </GlassCard>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <GlassCard isDark={isDark} className="p-6 sm:p-8 flex-1" delay={0.08}>
              <div className="flex flex-col justify-between h-full space-y-6">
                <div className="space-y-2.5">
                  <h3
                    className={`text-xl font-bold ${
                      isDark ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {t.skills.card2Title}
                  </h3>
                  <p
                    className={`text-xs leading-relaxed ${
                      isDark ? "text-slate-200/90" : "text-slate-700"
                    }`}
                  >
                    {t.skills.card2Desc}
                  </p>
                </div>

                <div
                  className={`rounded-xl border p-3.5 sm:p-4 flex items-center justify-between gap-1.5 sm:gap-2 font-mono text-[10px] overflow-x-auto ${innerGlassPanel}`}
                >
                  <span
                    className={`px-2.5 py-1.5 rounded-lg border backdrop-blur-md whitespace-nowrap ${
                      isDark
                        ? "border-white/15 bg-white/[0.06] text-slate-200"
                        : "border-white bg-white/80 text-slate-700"
                    }`}
                  >
                    {t.skills.card2Flow[0]}
                  </span>
                  <span
                    className={isDark ? "text-slate-400" : "text-slate-500"}
                  >
                    ──▶
                  </span>
                  <span
                    className={`px-2.5 py-1.5 rounded-lg border backdrop-blur-md whitespace-nowrap ${
                      isDark
                        ? "border-cyan-300/40 bg-cyan-400/15 text-cyan-200"
                        : "border-sky-500/30 bg-sky-500/15 text-sky-900"
                    }`}
                  >
                    {t.skills.card2Flow[1]}
                  </span>
                  <span
                    className={isDark ? "text-slate-400" : "text-slate-500"}
                  >
                    ──▶
                  </span>
                  <span
                    className={`px-2.5 py-1.5 rounded-lg border backdrop-blur-md whitespace-nowrap ${
                      isDark
                        ? "border-emerald-300/40 bg-emerald-400/15 text-emerald-200"
                        : "border-emerald-600/30 bg-emerald-500/15 text-emerald-900"
                    }`}
                  >
                    {t.skills.card2Flow[2]}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {t.skills.card2Tags.map((tag) => (
                    <span
                      key={tag}
                      className={`px-3 py-1 rounded-lg border font-mono text-[11px] ${chipBadge}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </GlassCard>

            <GlassCard isDark={isDark} className="p-6 sm:p-8 flex-1" delay={0.12}>
              <div className="flex flex-col justify-between h-full space-y-6">
                <div className="space-y-2.5">
                  <h3
                    className={`text-xl font-bold ${
                      isDark ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {t.skills.card3Title}
                  </h3>
                  <p
                    className={`text-xs leading-relaxed ${
                      isDark ? "text-slate-200/90" : "text-slate-700"
                    }`}
                  >
                    {t.skills.card3Desc}
                  </p>
                </div>

                <div
                  className={`rounded-xl border p-4 flex items-center justify-around ${innerGlassPanel}`}
                >
                  <div
                    className={`px-3 py-1.5 rounded-lg border backdrop-blur-md font-mono text-[10px] ${
                      isDark
                        ? "border-white/15 bg-white/[0.06] text-slate-200"
                        : "border-white bg-white/80 text-slate-700"
                    }`}
                  >
                    units_master
                  </div>
                  <span
                    className={`font-mono text-xs font-semibold ${
                      isDark ? "text-emerald-300" : "text-emerald-700"
                    }`}
                  >
                    1 : N
                  </span>
                  <div
                    className={`px-3 py-1.5 rounded-lg border backdrop-blur-md font-mono text-[10px] ${
                      isDark
                        ? "border-emerald-300/40 bg-emerald-400/15 text-emerald-200"
                        : "border-emerald-600/30 bg-emerald-500/15 text-emerald-900"
                    }`}
                  >
                    billing_logs
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {[
                    "PostgreSQL",
                    "Supabase",
                    "Google Sheets",
                    "Data Validation",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className={`px-3 py-1 rounded-lg border font-mono text-[11px] ${chipBadge}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </GlassCard>
          </div>

          <GlassCard
            isDark={isDark}
            className="lg:col-span-5 p-6 sm:p-8"
            delay={0.08}
          >
            <div className="flex flex-col justify-between h-full space-y-6">
              <div className="space-y-2.5">
                <h3
                  className={`text-xl font-bold ${
                    isDark ? "text-white" : "text-slate-900"
                  }`}
                >
                  {t.skills.card4Title}
                </h3>
                <p
                  className={`text-xs leading-relaxed ${
                    isDark ? "text-slate-200/90" : "text-slate-700"
                  }`}
                >
                  {t.skills.card4Desc}
                </p>
              </div>

              <div
                className={`rounded-xl border p-5 flex items-center justify-center ${innerGlassPanel}`}
              >
                <div
                  className={`w-44 rounded-xl border backdrop-blur-md p-3.5 space-y-2 transition-transform duration-200 group-hover:scale-105 ${
                    isDark
                      ? "border-white/15 bg-white/[0.06]"
                      : "border-white bg-white/80"
                  }`}
                >
                  <div className="h-2 w-12 rounded-full bg-emerald-400/90" />
                  <div
                    className={`h-2 w-full rounded-full ${
                      isDark ? "bg-white/25" : "bg-slate-300"
                    }`}
                  />
                  <div
                    className={`h-2 w-4/5 rounded-full ${
                      isDark ? "bg-white/25" : "bg-slate-300"
                    }`}
                  />
                  <div
                    className={`h-2 w-3/5 rounded-full ${
                      isDark ? "bg-white/15" : "bg-slate-200"
                    }`}
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {t.skills.card4Tags.map((tag) => (
                  <span
                    key={tag}
                    className={`px-3 py-1 rounded-lg border font-mono text-[11px] ${chipBadge}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </GlassCard>

          <GlassCard
            isDark={isDark}
            className="lg:col-span-7 p-6 sm:p-9"
            delay={0.12}
          >
            <div className="flex flex-col justify-between h-full space-y-6">
              <div className="space-y-2.5 max-w-2xl">
                <h3
                  className={`text-xl font-bold ${
                    isDark ? "text-white" : "text-slate-900"
                  }`}
                >
                  {t.skills.card5Title}
                </h3>
                <p
                  className={`text-xs leading-relaxed ${
                    isDark ? "text-slate-200/90" : "text-slate-700"
                  }`}
                >
                  {t.skills.card5Desc}
                </p>
              </div>

              <div
                className={`rounded-xl border p-6 flex items-center justify-center ${innerGlassPanel}`}
              >
                <div
                  className={`px-6 sm:px-8 py-3.5 rounded-2xl border backdrop-blur-md shadow-lg transition-transform duration-200 group-hover:scale-[1.03] text-center ${
                    isDark
                      ? "border-white/20 bg-white/[0.07]"
                      : "border-white bg-white/80"
                  }`}
                >
                  <span
                    style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
                    className={`italic text-xl sm:text-3xl ${
                      isDark ? "text-slate-100" : "text-slate-800"
                    }`}
                  >
                    {t.skills.card5Badge}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {t.skills.card5Tags.map((tag) => (
                  <span
                    key={tag}
                    className={`px-3 py-1 rounded-lg border font-mono text-[11px] ${chipBadge}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </GlassCard>
        </div>

        {/* DUAL-ROW INFINITE TECH MARQUEE */}
        <GlassCard isDark={isDark} className="p-6 sm:p-10" delay={0.1}>
          <div className="space-y-10">
            <div className="space-y-5">
              <div
                className={`flex items-center justify-between border-b pb-3 text-xs font-mono ${
                  isDark ? "border-white/15" : "border-slate-900/10"
                }`}
              >
                <span
                  className={`font-semibold tracking-wide ${
                    isDark ? "text-slate-100" : "text-slate-800"
                  }`}
                >
                  <span
                    className={
                      isDark
                        ? "text-emerald-300 mr-2"
                        : "text-emerald-600 mr-2"
                    }
                  >
                    01 /
                  </span>
                  {t.skills.row1Title}
                </span>
                <span
                  className={`text-[10px] tracking-[0.2em] uppercase hidden sm:inline ${
                    isDark ? "text-slate-300" : "text-slate-500"
                  }`}
                >
                  {t.skills.row1Dir}
                </span>
              </div>

              <div className="marquee-group relative overflow-hidden py-3 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
                <div className="animate-marquee-left gap-14 items-center">
                  {[...Array(2)].map((_, loopIdx) => (
                    <div
                      key={loopIdx}
                      className="flex items-center gap-14 pr-14"
                    >
                      {ROW_1_SKILLS.map((name) => (
                        <div
                          key={`${loopIdx}-${name}`}
                          tabIndex={0}
                          className={`flex items-center gap-3 opacity-85 hover:opacity-100 hover:scale-105 transition-[opacity,transform] duration-200 cursor-default rounded-lg ${FOCUS_RING}`}
                        >
                          <OfficialBrandLogo name={name} isDark={isDark} />
                          <span
                            className={`text-sm sm:text-base font-medium tracking-tight whitespace-nowrap ${
                              isDark ? "text-slate-100" : "text-slate-800"
                            }`}
                          >
                            {name}
                          </span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-5">
              <div
                className={`flex items-center justify-between border-b pb-3 text-xs font-mono ${
                  isDark ? "border-white/15" : "border-slate-900/10"
                }`}
              >
                <span
                  className={`font-semibold tracking-wide ${
                    isDark ? "text-slate-100" : "text-slate-800"
                  }`}
                >
                  <span
                    className={
                      isDark
                        ? "text-emerald-300 mr-2"
                        : "text-emerald-600 mr-2"
                    }
                  >
                    02 /
                  </span>
                  {t.skills.row2Title}
                </span>
                <span
                  className={`text-[10px] tracking-[0.2em] uppercase hidden sm:inline ${
                    isDark ? "text-slate-300" : "text-slate-500"
                  }`}
                >
                  {t.skills.row2Dir}
                </span>
              </div>

              <div className="marquee-group relative overflow-hidden py-3 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
                <div className="animate-marquee-right gap-14 items-center">
                  {[...Array(2)].map((_, loopIdx) => (
                    <div
                      key={loopIdx}
                      className="flex items-center gap-14 pr-14"
                    >
                      {ROW_2_TOOLS.map((name) => (
                        <div
                          key={`${loopIdx}-${name}`}
                          tabIndex={0}
                          className={`flex items-center gap-3 opacity-85 hover:opacity-100 hover:scale-105 transition-[opacity,transform] duration-200 cursor-default rounded-lg ${FOCUS_RING}`}
                        >
                          <OfficialBrandLogo name={name} isDark={isDark} />
                          <span
                            className={`text-sm sm:text-base font-medium tracking-tight whitespace-nowrap ${
                              isDark ? "text-slate-100" : "text-slate-800"
                            }`}
                          >
                            {name === "MikroTik RouterOS" ? "RouterOS" : name}
                          </span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <p
              className={`text-center text-[11px] font-mono ${
                isDark ? "text-slate-300" : "text-slate-600"
              }`}
            >
              {t.skills.marqueeHint}
            </p>
          </div>
        </GlassCard>
      </section>

      {/* =========================================================
4. PROJECTS, EXPERIENCE, EDUCATION & CERTIFICATIONS
      ========================================================= */}
      <section
        id="projects"
        className={`relative z-10 ${CONTAINER_WIDTH} py-20 sm:py-24 space-y-20`}
      >
        <div className="space-y-12">
          <motion.div
            variants={SECTION_REVEAL}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4"
          >
            <div>
              <p
                className={`text-[11px] font-mono uppercase tracking-[0.2em] ${
                  isDark ? "text-cyan-300" : "text-sky-700"
                }`}
              >
                {t.projects.eyebrow}
              </p>
              <h2
                style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
                className={`text-4xl sm:text-5xl mt-1 ${
                  isDark ? "text-white" : "text-slate-900"
                }`}
              >
                {t.projects.titlePrefix}{" "}
                <span className="italic">{t.projects.titleItalic}</span>
              </h2>
            </div>
            <p
              className={`text-xs max-w-sm ${
                isDark ? "text-slate-300" : "text-slate-600"
              }`}
            >
              {t.projects.subtitle}
            </p>
          </motion.div>

          <div className="relative space-y-7 lg:space-y-10 pb-4">
            {t.projects.items.map((proj, idx) => (
              <StickyProjectCard
                key={proj.id}
                project={proj}
                idx={idx}
                isDark={isDark}
                lang={lang}
              />
            ))}
          </div>
        </div>

        <ExperienceTimelineSection
          eyebrow={t.projects.experienceTimeline.eyebrow}
          spanLabel={t.projects.experienceTimeline.spanLabel}
          heading={t.projects.experienceTimeline.heading}
          subtitle={t.projects.experienceTimeline.subtitle}
          items={t.projects.experienceTimeline.items}
          isDark={isDark}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <motion.div
            variants={SECTION_REVEAL}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-4"
          >
            <h3
              className={`text-4xl sm:text-5xl font-extrabold tracking-tight ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              {t.projects.educationShowcase.heading}
              <span className="text-emerald-400">.</span>
            </h3>
            <p
              className={`text-sm sm:text-base leading-relaxed max-w-md ${
                isDark ? "text-slate-200/90" : "text-slate-700"
              }`}
            >
              {t.projects.educationShowcase.subtitle}
            </p>
          </motion.div>

          <div className="lg:col-span-7">
            <GlassCard isDark={isDark} className="p-6 sm:p-10" delay={0.08}>
              <div className="space-y-7">
                <div className="flex items-center justify-between gap-4">
                  <span
                    className={`px-3.5 py-1 rounded-full border backdrop-blur-md text-[11px] font-mono font-semibold tracking-wider uppercase ${
                      isDark
                        ? "border-emerald-300/40 bg-emerald-400/15 text-emerald-200"
                        : "border-emerald-600/30 bg-emerald-500/15 text-emerald-900"
                    }`}
                  >
                    {t.projects.educationShowcase.badge}
                  </span>
                  <span
                    className={`text-xs sm:text-sm font-mono font-semibold tabular-nums ${
                      isDark ? "text-slate-200" : "text-slate-600"
                    }`}
                  >
                    {t.projects.educationShowcase.period}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <h4
                      className={`text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight ${
                        isDark ? "text-white" : "text-slate-900"
                      }`}
                    >
                      {t.projects.educationShowcase.degree}
                    </h4>
                    <p
                      className={`text-sm sm:text-base font-semibold ${
                        isDark ? "text-slate-100" : "text-slate-800"
                      }`}
                    >
                      {t.projects.educationShowcase.university}
                    </p>
                    <p
                      className={`text-xs sm:text-sm ${
                        isDark ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      {t.projects.educationShowcase.faculty}
                    </p>
                  </div>

                  <div
                    className={`h-12 w-12 sm:h-14 sm:w-14 rounded-2xl border backdrop-blur-md flex items-center justify-center shrink-0 ${
                      isDark
                        ? "border-emerald-300/35 bg-emerald-400/15 text-emerald-300"
                        : "border-emerald-600/25 bg-emerald-500/15 text-emerald-700"
                    }`}
                  >
                    <GraduationCap className="h-6 w-6 sm:h-7 sm:w-7 stroke-[1.75]" />
                  </div>
                </div>

                <div
                  className={`h-px w-full ${
                    isDark ? "bg-white/15" : "bg-slate-900/10"
                  }`}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <p
                      className={`text-[10px] font-mono uppercase tracking-[0.16em] ${
                        isDark ? "text-slate-300" : "text-slate-500"
                      }`}
                    >
                      {t.projects.educationShowcase.leftMetaLabel}
                    </p>
                    <div className="flex flex-wrap items-baseline gap-1.5">
                      <span
                        className={`text-lg sm:text-xl font-extrabold tracking-tight ${
                          isDark ? "text-white" : "text-slate-900"
                        }`}
                      >
                        {t.projects.educationShowcase.leftMetaPrimary}
                      </span>
                      <span
                        className={`text-xs font-medium ${
                          isDark ? "text-slate-300" : "text-slate-600"
                        }`}
                      >
                        {t.projects.educationShowcase.leftMetaSecondary}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <p
                      className={`text-[10px] font-mono uppercase tracking-[0.16em] ${
                        isDark ? "text-slate-300" : "text-slate-500"
                      }`}
                    >
                      {t.projects.educationShowcase.rightMetaLabel}
                    </p>
                    <p
                      className={`text-base sm:text-lg font-bold pt-0.5 ${
                        isDark ? "text-white" : "text-slate-900"
                      }`}
                    >
                      {t.projects.educationShowcase.rightMetaValue}
                    </p>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>

        <div className="space-y-10">
          <motion.div
            variants={SECTION_REVEAL}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end"
          >
            <div className="lg:col-span-6 space-y-2">
              <p
                className={`text-[11px] font-mono uppercase tracking-[0.2em] ${
                  isDark ? "text-cyan-300" : "text-sky-700"
                }`}
              >
                {t.projects.certificationsShowcase.eyebrow}
              </p>
              <h3
                className={`text-4xl sm:text-5xl font-extrabold tracking-tight ${
                  isDark ? "text-white" : "text-slate-900"
                }`}
              >
                {t.projects.certificationsShowcase.heading}
                <span className="text-emerald-400">.</span>
              </h3>
            </div>

            <div className="lg:col-span-6 lg:flex lg:flex-col lg:items-end space-y-4">
              <p
                className={`text-xs sm:text-sm leading-relaxed max-w-md ${
                  isDark ? "text-slate-200/90" : "text-slate-700"
                }`}
              >
                {t.projects.certificationsShowcase.subtitle}
              </p>

              <div className="flex items-center gap-6">
                <div className="flex items-baseline gap-2">
                  <span
                    className={`text-xl sm:text-2xl font-extrabold tabular-nums ${
                      isDark ? "text-emerald-300" : "text-teal-800"
                    }`}
                  >
                    {t.projects.certificationsShowcase.totalCountLabel}
                  </span>
                  <span
                    className={`text-[10px] font-mono uppercase tracking-widest ${
                      isDark ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {t.projects.certificationsShowcase.totalLabel}
                  </span>
                </div>

                <span
                  className={`h-1 w-1 rounded-full ${
                    isDark ? "bg-slate-500" : "bg-slate-400"
                  }`}
                />

                <div className="flex items-baseline gap-2">
                  <span
                    className={`text-xl sm:text-2xl font-extrabold tabular-nums ${
                      isDark ? "text-emerald-300" : "text-teal-800"
                    }`}
                  >
                    {t.projects.certificationsShowcase.platformCountLabel}
                  </span>
                  <span
                    className={`text-[10px] font-mono uppercase tracking-widest ${
                      isDark ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {t.projects.certificationsShowcase.platformsLabel}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            <div className="md:col-span-2 lg:col-span-6">
              {certificateList.map((cert) => (
                <SingleCertificateCard
                  key={cert.id}
                  cert={cert}
                  isDark={isDark}
                  lang={lang}
                  onInspect={(c) => setSelectedCert(c)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
5. BONUS SECTION: GAME MANCING INTERAKTIF
      ========================================================= */}
      <section
        id="bonus"
        className={`relative z-10 ${CONTAINER_WIDTH} py-20 space-y-8`}
      >
        <motion.div
          variants={SECTION_REVEAL}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p
            className={`text-[11px] font-mono uppercase tracking-[0.2em] ${
              isDark ? "text-cyan-300" : "text-sky-700"
            }`}
          >
            {t.bonus.eyebrow}
          </p>
          <h2
            style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
            className={`text-3xl sm:text-4xl mt-1 ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            {t.bonus.titlePrefix}{" "}
            <span className="italic">{t.bonus.titleItalic}</span>
          </h2>
        </motion.div>

        <OceanFishingGame isDark={isDark} lang={lang} />
      </section>

      {/* =========================================================
6. CONTACT SECTION
      ========================================================= */}
      <section id="contact" className={`relative z-10 ${CONTAINER_WIDTH} py-20`}>
        <GlassCard isDark={isDark} className="p-7 sm:p-12 lg:p-14">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10">
            <div className="space-y-4 max-w-xl">
              <p
                className={`text-[11px] font-mono uppercase tracking-[0.2em] ${
                  isDark ? "text-cyan-300" : "text-sky-700"
                }`}
              >
                {t.contact.eyebrow}
              </p>
              <h2
                style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
                className={`text-3xl sm:text-5xl leading-[1.08] ${
                  isDark ? "text-white" : "text-slate-900"
                }`}
              >
                {t.contact.titleLine1}
                <br />
                {t.contact.titleLine2}{" "}
                <span className="italic">{t.contact.titleItalic}</span>
              </h2>
              <p
                className={`text-xs sm:text-sm leading-relaxed ${
                  isDark ? "text-slate-200/90" : "text-slate-700"
                }`}
              >
                {t.contact.subtitle}
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {t.contact.tags.map((chip) => (
                  <span
                    key={chip}
                    className={`px-3.5 py-1.5 rounded-full border text-[11px] ${chipBadge}`}
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-5 w-full lg:w-[400px]">
              <motion.a
                whileHover={{ x: 4, scale: 1.01 }}
                transition={TACTILE_SPRING}
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
                className={`group/item flex items-center justify-between border-b pb-4 transition-colors rounded ${FOCUS_RING} ${
                  isDark
                    ? "border-white/15 hover:border-cyan-300/60"
                    : "border-slate-900/10 hover:border-sky-600/50"
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`h-10 w-10 rounded-full border backdrop-blur-md flex items-center justify-center transition-colors shrink-0 ${
                      isDark
                        ? "border-white/20 bg-white/[0.06] text-slate-200 group-hover/item:text-cyan-300 group-hover/item:border-cyan-300/50"
                        : "border-white/90 bg-white/75 text-slate-800 group-hover/item:text-sky-700 group-hover/item:border-sky-500/40"
                    }`}
                  >
                    <LinkedinIcon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`text-sm font-semibold ${
                        isDark ? "text-white" : "text-slate-900"
                      }`}
                    >
                      LinkedIn
                    </p>
                    <p
                      className={`text-xs truncate ${
                        isDark ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      Muhammad Naufal Gaizka Rajabi
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className={`h-4 w-4 shrink-0 transition-transform duration-200 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 ${
                    isDark ? "text-slate-300" : "text-slate-500"
                  }`}
                />
              </motion.a>

              <motion.a
                whileHover={{ x: 4, scale: 1.01 }}
                transition={TACTILE_SPRING}
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className={`group/item flex items-center justify-between border-b pb-4 transition-colors rounded ${FOCUS_RING} ${
                  isDark
                    ? "border-white/15 hover:border-cyan-300/60"
                    : "border-slate-900/10 hover:border-sky-600/50"
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`h-10 w-10 rounded-full border backdrop-blur-md flex items-center justify-center transition-colors shrink-0 ${
                      isDark
                        ? "border-white/20 bg-white/[0.06] text-slate-200 group-hover/item:text-cyan-300 group-hover/item:border-cyan-300/50"
                        : "border-white/90 bg-white/75 text-slate-800 group-hover/item:text-sky-700 group-hover/item:border-sky-500/40"
                    }`}
                  >
                    <GithubIcon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`text-sm font-semibold ${
                        isDark ? "text-white" : "text-slate-900"
                      }`}
                    >
                      GitHub
                    </p>
                    <p
                      className={`text-xs truncate ${
                        isDark ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      github.com/GaizkaRajabi
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className={`h-4 w-4 shrink-0 transition-transform duration-200 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 ${
                    isDark ? "text-slate-300" : "text-slate-500"
                  }`}
                />
              </motion.a>

              <motion.a
                whileHover={{ x: 4, scale: 1.01 }}
                transition={TACTILE_SPRING}
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className={`group/item flex items-center justify-between border-b pb-4 transition-colors rounded ${FOCUS_RING} ${
                  isDark
                    ? "border-white/15 hover:border-cyan-300/60"
                    : "border-slate-900/10 hover:border-sky-600/50"
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`h-10 w-10 rounded-full border backdrop-blur-md flex items-center justify-center transition-colors shrink-0 ${
                      isDark
                        ? "border-white/20 bg-white/[0.06] text-slate-200 group-hover/item:text-cyan-300 group-hover/item:border-cyan-300/50"
                        : "border-white/90 bg-white/75 text-slate-800 group-hover/item:text-sky-700 group-hover/item:border-sky-500/40"
                    }`}
                  >
                    <InstagramIcon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`text-sm font-semibold ${
                        isDark ? "text-white" : "text-slate-900"
                      }`}
                    >
                      Instagram
                    </p>
                    <p
                      className={`text-xs truncate ${
                        isDark ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      @gaizkarajabii
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className={`h-4 w-4 shrink-0 transition-transform duration-200 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 ${
                    isDark ? "text-slate-300" : "text-slate-500"
                  }`}
                />
              </motion.a>

              <motion.a
                whileHover={{ x: 4, scale: 1.01 }}
                transition={TACTILE_SPRING}
                href={THREADS_URL}
                target="_blank"
                rel="noreferrer"
                className={`group/item flex items-center justify-between border-b pb-4 transition-colors rounded ${FOCUS_RING} ${
                  isDark
                    ? "border-white/15 hover:border-cyan-300/60"
                    : "border-slate-900/10 hover:border-sky-600/50"
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`h-10 w-10 rounded-full border backdrop-blur-md flex items-center justify-center transition-colors shrink-0 ${
                      isDark
                        ? "border-white/20 bg-white/[0.06] text-slate-200 group-hover/item:text-cyan-300 group-hover/item:border-cyan-300/50"
                        : "border-white/90 bg-white/75 text-slate-800 group-hover/item:text-sky-700 group-hover/item:border-sky-500/40"
                    }`}
                  >
                    <ThreadsIcon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`text-sm font-semibold ${
                        isDark ? "text-white" : "text-slate-900"
                      }`}
                    >
                      Threads
                    </p>
                    <p
                      className={`text-xs truncate ${
                        isDark ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      @gaizkarajabii
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className={`h-4 w-4 shrink-0 transition-transform duration-200 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 ${
                    isDark ? "text-slate-300" : "text-slate-500"
                  }`}
                />
              </motion.a>

              <div className="flex items-center justify-between gap-2 pb-2">
                <a
                  href="mailto:gaizkarajabi18@gmail.com"
                  className={`group/item flex items-center gap-3.5 min-w-0 rounded ${FOCUS_RING}`}
                >
                  <div
                    className={`h-10 w-10 rounded-full border backdrop-blur-md flex items-center justify-center transition-colors shrink-0 ${
                      isDark
                        ? "border-white/20 bg-white/[0.06] text-slate-200 group-hover/item:text-cyan-300 group-hover/item:border-cyan-300/50"
                        : "border-white/90 bg-white/75 text-slate-800 group-hover/item:text-sky-700 group-hover/item:border-sky-500/40"
                    }`}
                  >
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`text-sm font-semibold ${
                        isDark ? "text-white" : "text-slate-900"
                      }`}
                    >
                      Email
                    </p>
                    <p
                      className={`text-xs truncate ${
                        isDark ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      gaizkarajabi18@gmail.com
                    </p>
                  </div>
                </a>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  onClick={handleCopyEmail}
                  aria-live="polite"
                  className={`px-3 py-1 rounded-full border backdrop-blur-md text-[10px] font-mono transition-colors cursor-pointer shrink-0 ${FOCUS_RING} ${
                    emailCopied
                      ? "border-emerald-400/60 bg-emerald-500/20 text-emerald-300 font-semibold"
                      : isDark
                      ? "border-white/20 bg-white/[0.07] text-slate-200 hover:border-cyan-300/50 hover:text-white"
                      : "border-white/90 bg-white/80 text-slate-700 hover:border-sky-500/40 hover:text-slate-950"
                  }`}
                >
                  {emailCopied ? t.contact.copiedLabel : t.contact.copyLabel}
                </motion.button>
              </div>
            </div>
          </div>
        </GlassCard>
      </section>

      {/* FOOTER */}
      <footer
        className={`relative z-10 ${CONTAINER_WIDTH} py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono transition-colors border-t ${
          isDark
            ? "border-white/15 text-slate-200/80"
            : "border-white/40 text-white/90 drop-shadow-[0_1px_6px_rgba(3,105,161,0.5)]"
        }`}
      >
        <p>© 2026 Muhammad Naufal Gaizka Rajabi. Depok, Indonesia.</p>
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
          <button
            type="button"
            onClick={handleReplayIntro}
            className={`hover:text-cyan-200 transition-colors cursor-pointer rounded ${FOCUS_RING}`}
          >
            {t.intro.replay}
          </button>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noreferrer"
            className={`hover:text-cyan-200 transition-colors rounded ${FOCUS_RING}`}
          >
            LinkedIn
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className={`hover:text-cyan-200 transition-colors rounded ${FOCUS_RING}`}
          >
            GitHub
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className={`hover:text-cyan-200 transition-colors rounded ${FOCUS_RING}`}
          >
            Instagram
          </a>
          <a
            href={THREADS_URL}
            target="_blank"
            rel="noreferrer"
            className={`hover:text-cyan-200 transition-colors rounded ${FOCUS_RING}`}
          >
            Threads
          </a>
          <a
            href="#top"
            className={`hover:text-cyan-200 transition-colors rounded ${FOCUS_RING}`}
          >
            Top ↑
          </a>
        </div>
      </footer>

      {/* =========================================================
MODAL LIGHTBOX: FULL-VIEW CERTIFICATE IMAGE
      ========================================================= */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-lg p-4 sm:p-8"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedCert.title}
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={TACTILE_SPRING}
              className="relative max-w-4xl w-full rounded-[1.75rem] border border-white/25 bg-[#071326]/90 backdrop-blur-2xl p-4 sm:p-6 shadow-[0_30px_90px_rgba(0,0,0,0.85),inset_0_1px_0_0_rgba(255,255,255,0.2)] space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-3">
                <div className="space-y-0.5 min-w-0">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
                    {selectedCert.categoryLabel} • {selectedCert.year} -{" "}
                    {selectedCert.issuer}
                  </p>
                  <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                    {selectedCert.title}
                  </h3>
                  <p className="text-xs font-mono text-slate-300">
                    Credential ID: {selectedCert.credentialId}
                  </p>
                </div>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close"
                  className={`p-2 rounded-full border border-white/20 bg-white/10 text-slate-200 hover:text-white transition-colors shrink-0 cursor-pointer ${FOCUS_RING}`}
                >
                  <X className="h-4 w-4" />
                </motion.button>
              </div>

              <div className="relative rounded-2xl overflow-hidden bg-slate-950/80 border border-white/15 flex items-center justify-center">
                <img
                  src={selectedCert.imageSrc}
                  alt={selectedCert.title}
                  className="w-full max-h-[72vh] object-contain"
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <a
                  href={selectedCert.imageSrc}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-1.5 text-xs font-mono text-cyan-300 hover:text-cyan-200 transition-colors rounded ${FOCUS_RING}`}
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>
                    {lang === "en"
                      ? "Open full resolution"
                      : "Buka resolusi penuh"}
                  </span>
                </a>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={() => setSelectedCert(null)}
                  className={`rounded-full bg-white px-5 py-2 text-xs font-semibold text-slate-950 hover:bg-cyan-50 transition-colors cursor-pointer ${FOCUS_RING}`}
                >
                  {t.cv.closeBtn}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =========================================================
MODAL PREVIEW CV
      ========================================================= */}
      <AnimatePresence>
        {showCvModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-lg p-3 sm:p-6"
            onClick={() => setShowCvModal(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Curriculum Vitae — Muhammad Naufal Gaizka Rajabi"
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={TACTILE_SPRING}
              className="w-full max-w-5xl h-[88vh] rounded-[1.75rem] border border-white/25 bg-[#071326]/92 backdrop-blur-2xl p-4 sm:p-5 flex flex-col gap-3.5 shadow-[0_30px_90px_rgba(0,0,0,0.85),inset_0_1px_0_0_rgba(255,255,255,0.2)]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-3 shrink-0">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] sm:text-xs text-cyan-300 uppercase tracking-wider truncate">
                    Curriculum Vitae — Muhammad Naufal Gaizka Rajabi
                  </p>
                  <p className="text-[11px] text-slate-300 mt-0.5">
                    {t.cv.mobileHint}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={CV_PDF_PATH}
                    target="_blank"
                    rel="noreferrer"
                    title={t.cv.openTabLabel}
                    aria-label={t.cv.openTabLabel}
                    className={`p-2 rounded-full border border-white/20 bg-white/10 text-slate-200 hover:text-white transition-colors ${FOCUS_RING}`}
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setShowCvModal(false)}
                    aria-label={t.cv.closeBtn}
                    className={`p-2 rounded-full border border-white/20 bg-white/10 text-slate-200 hover:text-white transition-colors cursor-pointer ${FOCUS_RING}`}
                  >
                    <X className="h-4 w-4" />
                  </motion.button>
                </div>
              </div>

              <div className="relative flex-1 w-full rounded-2xl overflow-hidden border border-white/15 bg-slate-900/90">
                <iframe
                  src={`${CV_PDF_PATH}#view=FitH`}
                  title="CV Muhammad Naufal Gaizka Rajabi"
                  className="w-full h-full border-0 bg-white"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}