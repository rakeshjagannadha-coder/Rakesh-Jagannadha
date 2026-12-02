import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LATE_NIGHT_THOUGHTS, MIDNIGHT_FRAGMENTS } from "../data";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

const CYCLE_DURATION_MS = 7000;

interface StarPoint {
  top: string;
  left: string;
  size: number;
  opacity: number;
  depth: "far" | "near";
  twinkle?: boolean;
  delay?: string;
}

const NIGHT_STARS: StarPoint[] = [
  { top: "10%", left: "8%", size: 1.5, opacity: 0.34, depth: "near", twinkle: true, delay: "0s" },
  { top: "14%", left: "22%", size: 1, opacity: 0.22, depth: "far" },
  { top: "9%", left: "38%", size: 1.5, opacity: 0.28, depth: "near" },
  { top: "18%", left: "54%", size: 1, opacity: 0.2, depth: "far", twinkle: true, delay: "2.4s" },
  { top: "11%", left: "71%", size: 1.5, opacity: 0.32, depth: "near" },
  { top: "24%", left: "14%", size: 1, opacity: 0.18, depth: "far" },
  { top: "27%", left: "88%", size: 1.5, opacity: 0.28, depth: "near", twinkle: true, delay: "4.2s" },
  { top: "36%", left: "6%", size: 1.5, opacity: 0.24, depth: "near" },
  { top: "42%", left: "93%", size: 1, opacity: 0.22, depth: "far" },
  { top: "58%", left: "4%", size: 1, opacity: 0.18, depth: "far" },
  { top: "64%", left: "91%", size: 1.5, opacity: 0.3, depth: "near", twinkle: true, delay: "1.6s" },
  { top: "78%", left: "11%", size: 1.5, opacity: 0.24, depth: "near" },
  { top: "82%", left: "79%", size: 1, opacity: 0.22, depth: "far" },
  { top: "86%", left: "46%", size: 1, opacity: 0.16, depth: "far" },
  { top: "21%", left: "64%", size: 1, opacity: 0.22, depth: "far" },
  { top: "74%", left: "29%", size: 1, opacity: 0.18, depth: "far" },
  { top: "48%", left: "84%", size: 1.5, opacity: 0.22, depth: "near", twinkle: true, delay: "3.1s" },
  { top: "31%", left: "31%", size: 1, opacity: 0.16, depth: "far" },
];

const FAR_STARS = NIGHT_STARS.filter((s) => s.depth === "far");
const NEAR_STARS = NIGHT_STARS.filter((s) => s.depth === "near");

const FRAGMENT_POSITIONS: Array<{
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  desktopOnly: boolean;
  reverse: boolean;
  maxWidth?: string;
}> = [
  { top: "14%", left: "5%", desktopOnly: true, reverse: false },
  { top: "15%", right: "18%", desktopOnly: true, reverse: true },
  { top: "45%", right: "3.5%", desktopOnly: true, reverse: true, maxWidth: "180px" },
  { bottom: "24%", right: "4.5%", desktopOnly: true, reverse: false, maxWidth: "180px" },
  { top: "54%", left: "2.5%", desktopOnly: true, reverse: false, maxWidth: "155px" },
  { bottom: "13.5%", right: "5.5%", desktopOnly: false, reverse: true },
];

export default function LateNightSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const [index, setIndex] = useState(0);
  const [isSkyVisible, setIsSkyVisible] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(() =>
    typeof document !== "undefined" ? document.visibilityState === "visible" : true
  );

  // Track atmospheric sky entry on outer section and reflection timer visibility on card stage
  useEffect(() => {
    const sectionEl = sectionRef.current;
    const stageEl = stageRef.current;
    if (!sectionEl || !stageEl || typeof IntersectionObserver === "undefined") {
      setIsSkyVisible(true);
      setIsInView(true);
      return;
    }

    const checkVisibility = () => {
      const secRect = sectionEl.getBoundingClientRect();
      setIsSkyVisible(secRect.top < window.innerHeight * 0.9 && secRect.bottom > window.innerHeight * 0.1);

      const stageRect = stageEl.getBoundingClientRect();
      setIsInView(stageRect.top < window.innerHeight * 0.88 && stageRect.bottom > window.innerHeight * 0.12);
    };
    checkVisibility();

    const skyObserver = new IntersectionObserver(
      ([entry]) => setIsSkyVisible(entry.isIntersecting),
      { threshold: 0.04 }
    );
    const stageObserver = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.25 }
    );

    skyObserver.observe(sectionEl);
    stageObserver.observe(stageEl);
    window.addEventListener("scroll", checkVisibility, { passive: true });
    return () => {
      skyObserver.disconnect();
      stageObserver.disconnect();
      window.removeEventListener("scroll", checkVisibility);
    };
  }, []);

  // Pause progression when browser tab becomes inactive
  useEffect(() => {
    const handleVisibility = () => {
      setIsTabVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  const isActive = isInView && isTabVisible && !prefersReducedMotion;

  // Continuous 7-second stream of reflections without counters or progress bars
  useEffect(() => {
    if (!isActive) return;

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % LATE_NIGHT_THOUGHTS.length);
    }, CYCLE_DURATION_MS);

    return () => window.clearInterval(timer);
  }, [isActive]);

  const currentEntry = LATE_NIGHT_THOUGHTS[index];
  const isRevealed = isSkyVisible || prefersReducedMotion;

  return (
    <section
      ref={sectionRef}
      id="thoughts-chapter"
      className="relative overflow-hidden py-24 sm:py-32 md:py-40 px-4 sm:px-8 md:px-12 text-[#F1EDE4] scroll-mt-14 md:scroll-mt-20"
    >
      {/* Scoped keyframes for lightweight GPU-only nocturnal atmosphere */}
      <style>{`
        @keyframes midnightFloat {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(12px, -8px, 0); }
        }
        @keyframes midnightFloatReverse {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(-14px, 7px, 0); }
        }
        @keyframes midnightMoonBreathe {
          0%, 100% { transform: scale(1) translate3d(0, 0, 0); opacity: 0.78; }
          50% { transform: scale(1.04) translate3d(0, -3px, 0); opacity: 0.94; }
        }
        @keyframes midnightStarTwinkle {
          0%, 100% { opacity: 0.16; }
          50% { opacity: 0.48; }
        }
      `}</style>

      {/* Layer 1: Subtle Midnight Sky Radial Depth (Modulated by Scroll Progress + Subtle Sky Parallax) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          opacity: "var(--midnight, 1)",
          transform: "translate3d(0, var(--midnight-sky-y, 0px), 0)",
        }}
      >
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
            isRevealed ? "opacity-100" : "opacity-0"
          }`}
          style={{
            backgroundImage:
              "radial-gradient(ellipse 75% 55% at 78% 22%, rgba(41, 61, 108, 0.36), transparent 70%), radial-gradient(ellipse 60% 50% at 20% 78%, rgba(23, 37, 74, 0.44), transparent 72%)",
          }}
        />
      </div>

      {/* Layer 2: Multi-Depth Star Field + Soft Crescent Moon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ opacity: "var(--midnight, 1)" }}
      >
        {/* Far Stars Parallax Plane */}
        <div
          className="absolute inset-0"
          style={{ transform: "translate3d(0, var(--midnight-stars-far-y, 0px), 0)" }}
        >
          <div
            className={`absolute inset-0 ${
              prefersReducedMotion
                ? "opacity-100"
                : `transition-[opacity,transform] duration-1000 delay-75 ease-out ${
                    isRevealed ? "opacity-100 scale-100" : "opacity-0 scale-[0.985]"
                  }`
            }`}
          >
            {FAR_STARS.map((star, idx) => (
              <span
                key={`far-${idx}`}
                className="absolute rounded-full bg-[#DCE6F7]"
                style={{
                  top: star.top,
                  left: star.left,
                  width: `${star.size}px`,
                  height: `${star.size}px`,
                  opacity: star.opacity,
                  animation:
                    star.twinkle && isSkyVisible && isTabVisible && !prefersReducedMotion
                      ? `midnightStarTwinkle 9s ease-in-out ${star.delay || "0s"} infinite`
                      : undefined,
                }}
              />
            ))}
          </div>
        </div>

        {/* Near Stars Parallax Plane */}
        <div
          className="absolute inset-0"
          style={{ transform: "translate3d(0, var(--midnight-stars-near-y, 0px), 0)" }}
        >
          <div
            className={`absolute inset-0 ${
              prefersReducedMotion
                ? "opacity-100"
                : `transition-[opacity,transform] duration-1000 delay-150 ease-out ${
                    isRevealed ? "opacity-100 scale-100" : "opacity-0 scale-[0.98]"
                  }`
            }`}
          >
            {NEAR_STARS.map((star, idx) => (
              <span
                key={`near-${idx}`}
                className="absolute rounded-full bg-[#E6EEFC]"
                style={{
                  top: star.top,
                  left: star.left,
                  width: `${star.size}px`,
                  height: `${star.size}px`,
                  opacity: star.opacity,
                  animation:
                    star.twinkle && isSkyVisible && isTabVisible && !prefersReducedMotion
                      ? `midnightStarTwinkle 7.5s ease-in-out ${star.delay || "0s"} infinite`
                      : undefined,
                }}
              />
            ))}
          </div>
        </div>

        {/* Layer 3: Soft Crescent Moon + Atmospheric Halo (Parallax Wrapper + Staged Reveal + Breathe Loop) */}
        <div
          className="absolute top-16 right-4 sm:top-20 sm:right-14 md:top-24 md:right-20 w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 flex items-center justify-center"
          style={{ transform: "translate3d(0, var(--midnight-moon-y, 0px), 0)" }}
        >
          <div
            className={`relative w-full h-full flex items-center justify-center ${
              prefersReducedMotion
                ? "opacity-100"
                : `transition-[opacity,transform] duration-1000 delay-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isRevealed ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-4 scale-90"
                  }`
            }`}
          >
            <div
              className="relative w-full h-full flex items-center justify-center"
              style={{
                animation:
                  isSkyVisible && isTabVisible && !prefersReducedMotion
                    ? "midnightMoonBreathe 18s ease-in-out infinite"
                    : undefined,
              }}
            >
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(220, 232, 250, 0.2) 0%, rgba(148, 168, 209, 0.08) 42%, transparent 72%)",
                }}
              />
              <svg
                viewBox="0 0 80 80"
                className="relative w-11 h-11 sm:w-14 sm:h-14 md:w-16 md:h-16 drop-shadow-[0_0_16px_rgba(226,236,252,0.26)]"
                fill="none"
              >
                <defs>
                  <linearGradient id="moonGlow" x1="16" y1="12" x2="64" y2="68" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#F4F6FB" />
                    <stop offset="65%" stopColor="#D6E0F2" />
                    <stop offset="100%" stopColor="#9FB1D1" />
                  </linearGradient>
                  <mask id="crescentMask">
                    <rect width="80" height="80" fill="black" />
                    <circle cx="40" cy="40" r="24" fill="white" />
                    <circle cx="50" cy="34" r="21" fill="black" />
                  </mask>
                </defs>
                <circle cx="40" cy="40" r="24" fill="url(#moonGlow)" mask="url(#crescentMask)" />
              </svg>
            </div>
          </div>
        </div>

        {/* Layer 5 (Atmospheric): Delicate Floating Thought Fragments */}
        <div
          className="absolute inset-0"
          style={{ transform: "translate3d(0, var(--midnight-fragments-y, 0px), 0)" }}
        >
          <div
            className={`absolute inset-0 ${
              prefersReducedMotion
                ? "opacity-100"
                : `transition-opacity duration-1000 delay-300 ease-out ${
                    isRevealed ? "opacity-100" : "opacity-0"
                  }`
            }`}
          >
            {MIDNIGHT_FRAGMENTS.map((fragment, idx) => {
              const pos = FRAGMENT_POSITIONS[idx % FRAGMENT_POSITIONS.length];
              return (
                <span
                  key={fragment}
                  className={`absolute font-serif italic text-xs sm:text-sm leading-snug tracking-wide text-[#C7D3EB]/[0.18] select-none ${
                    pos.desktopOnly ? "hidden md:block" : "block"
                  }`}
                  style={{
                    top: pos.top,
                    bottom: pos.bottom,
                    left: pos.left,
                    right: pos.right,
                    maxWidth: pos.maxWidth,
                    animation:
                      isSkyVisible && isTabVisible && !prefersReducedMotion
                        ? `${pos.reverse ? "midnightFloatReverse" : "midnightFloat"} ${
                            pos.reverse ? "34s" : "28s"
                          } ease-in-out ${idx * 1.8}s infinite`
                        : undefined,
                  }}
                >
                  {fragment}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Centered Editorial Content */}
      <div className="relative z-20 max-w-6xl mx-auto w-full lg:pl-10 space-y-6 sm:space-y-8 md:space-y-11">
        {/* Layer 4a: Section Header */}
        <div
          className={`space-y-2 md:space-y-2.5 max-w-xl ${
            prefersReducedMotion
              ? "opacity-100"
              : `transition-[opacity,transform] duration-700 delay-100 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isRevealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
                }`
          }`}
        >
          <p className="text-xs font-mono tracking-widest text-[#9AA7C4] uppercase">
            09 · After Midnight
          </p>
          <h2 className="font-serif italic text-[30px] sm:text-4xl md:text-5xl text-[#F4F0E8] font-normal tracking-tight">
            Late-Night Thoughts
          </h2>
          <p className="font-serif italic text-base sm:text-xl text-[#B9C3D8]">
            Random thoughts I usually jot down on my phone late at night.
          </p>
        </div>

        {/* Layer 4b: Reflection Stage (Single Thought at a Time, Smooth 7s Crossfade) */}
        <div
          ref={stageRef}
          className={`max-w-4xl rounded-2xl border border-[#DCE5F5]/[0.1] bg-[#0D1529]/85 backdrop-blur-xs px-5 py-9 sm:px-10 sm:py-12 md:px-14 md:py-16 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)] flex items-center min-h-[215px] sm:min-h-[250px] md:min-h-[280px] ${
            prefersReducedMotion
              ? "opacity-100"
              : `transition-[opacity,transform] duration-1000 delay-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isRevealed ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-4 scale-[0.985]"
                }`
          }`}
        >
          <div
            className="w-full"
            aria-live={isInView && !prefersReducedMotion ? "polite" : "off"}
            aria-atomic="true"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={prefersReducedMotion ? "static" : currentEntry.id}
                className="space-y-3 sm:space-y-4 md:space-y-5"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
                }
              >
                <p className="font-mono text-xs tabular-nums tracking-widest text-[#9AA7C4]">
                  {currentEntry.time}
                </p>

                <h3 className="font-serif text-[23px] sm:text-[30px] md:text-[36px] lg:text-[40px] text-[#F5F1E8] leading-[1.24] tracking-[0.005em] font-normal max-w-3xl">
                  {currentEntry.thought}
                </h3>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Layer 5 (Editorial): Quiet Personal Side Note */}
        <p
          className={`max-w-2xl font-serif italic text-[15px] sm:text-lg text-[#B5C0D6] leading-relaxed pt-0.5 md:pt-2 ${
            prefersReducedMotion
              ? "opacity-100"
              : `transition-[opacity,transform] duration-1000 delay-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isRevealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
                }`
          }`}
        >
          "I go to movies alone sometimes. Not because I have to—I just like watching a good film without any distractions."
        </p>
      </div>
    </section>
  );
}
