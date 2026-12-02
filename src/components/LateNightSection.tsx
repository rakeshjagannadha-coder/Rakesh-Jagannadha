import { useState, useEffect, useRef } from "react";
import { LATE_NIGHT_THOUGHTS, MIDNIGHT_FRAGMENTS } from "../data";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

const CYCLE_DURATION_MS = 12000;

interface StarPoint {
  top: string;
  left: string;
  size: number;
  opacity: number;
  twinkle?: boolean;
  delay?: string;
}

const NIGHT_STARS: StarPoint[] = [
  { top: "10%", left: "8%", size: 1.5, opacity: 0.34, twinkle: true, delay: "0s" },
  { top: "14%", left: "22%", size: 1, opacity: 0.22 },
  { top: "9%", left: "38%", size: 1.5, opacity: 0.26 },
  { top: "18%", left: "54%", size: 1, opacity: 0.2, twinkle: true, delay: "2.4s" },
  { top: "11%", left: "71%", size: 1.5, opacity: 0.3 },
  { top: "24%", left: "14%", size: 1, opacity: 0.18 },
  { top: "27%", left: "88%", size: 1.5, opacity: 0.26, twinkle: true, delay: "4.2s" },
  { top: "36%", left: "6%", size: 1.5, opacity: 0.24 },
  { top: "42%", left: "93%", size: 1, opacity: 0.22 },
  { top: "58%", left: "4%", size: 1, opacity: 0.18 },
  { top: "64%", left: "91%", size: 1.5, opacity: 0.28, twinkle: true, delay: "1.6s" },
  { top: "78%", left: "11%", size: 1.5, opacity: 0.22 },
  { top: "82%", left: "79%", size: 1, opacity: 0.22 },
  { top: "86%", left: "46%", size: 1, opacity: 0.16 },
  { top: "21%", left: "64%", size: 1, opacity: 0.22 },
  { top: "74%", left: "29%", size: 1, opacity: 0.18 },
];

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
      setIsSkyVisible(secRect.top < window.innerHeight * 0.94 && secRect.bottom > window.innerHeight * 0.06);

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

  // Continuous 12-second stream of reflections without counters or progress bars
  useEffect(() => {
    if (!isActive) return;

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % LATE_NIGHT_THOUGHTS.length);
    }, CYCLE_DURATION_MS);

    return () => window.clearInterval(timer);
  }, [isActive]);

  const currentEntry = LATE_NIGHT_THOUGHTS[index];

  return (
    <section
      ref={sectionRef}
      id="thoughts-chapter"
      className="relative overflow-hidden pt-28 pb-28 sm:py-36 md:py-44 px-4 sm:px-8 md:px-12 bg-[#080E1E] text-[#F1EDE4] scroll-mt-14 md:scroll-mt-20 transition-colors duration-700"
    >
      {/* Scoped keyframes for lightweight GPU-only nocturnal atmosphere (avoids global CSS edits) */}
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
          0%, 100% { transform: scale(1) translate3d(0, 0, 0); opacity: 0.74; }
          50% { transform: scale(1.04) translate3d(0, -3px, 0); opacity: 0.92; }
        }
        @keyframes midnightStarTwinkle {
          0%, 100% { opacity: 0.16; }
          50% { opacity: 0.45; }
        }
        @keyframes midnightReflectionIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>

      {/* Smooth Multi-Stop Ivory-to-Midnight & Midnight-to-Ivory Gradient Blends */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-28 sm:h-36 md:h-44 z-10"
        style={{
          background:
            "linear-gradient(to bottom, #FAF8F5 0%, rgba(250, 248, 245, 0.92) 14%, rgba(240, 238, 236, 0.72) 28%, rgba(206, 209, 218, 0.44) 46%, rgba(124, 134, 158, 0.2) 66%, rgba(35, 47, 76, 0.08) 84%, rgba(8, 14, 30, 0) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-28 sm:h-36 md:h-44 z-10"
        style={{
          background:
            "linear-gradient(to top, #FAF8F5 0%, rgba(250, 248, 245, 0.92) 14%, rgba(240, 238, 236, 0.72) 28%, rgba(206, 209, 218, 0.44) 46%, rgba(124, 134, 158, 0.2) 66%, rgba(35, 47, 76, 0.08) 84%, rgba(8, 14, 30, 0) 100%)",
        }}
      />

      {/* Subtle Midnight Radial Depth */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ease-out ${
          isSkyVisible || prefersReducedMotion ? "opacity-100" : "opacity-60"
        }`}
        style={{
          backgroundImage:
            "radial-gradient(ellipse 75% 55% at 78% 22%, rgba(41, 61, 108, 0.34), transparent 70%), radial-gradient(ellipse 60% 50% at 20% 78%, rgba(23, 37, 74, 0.42), transparent 72%)",
        }}
      />

      {/* Restrained Star Field & Soft Crescent Moon */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 ease-out ${
          isSkyVisible || prefersReducedMotion ? "opacity-100" : "opacity-0"
        }`}
      >
        {NIGHT_STARS.map((star, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-[#DCE6F7]"
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity,
              animation:
                star.twinkle && isSkyVisible && isTabVisible && !prefersReducedMotion
                  ? `midnightStarTwinkle 8s ease-in-out ${star.delay || "0s"} infinite`
                  : undefined,
            }}
          />
        ))}

        {/* Soft Crescent Moon + Atmospheric Halo */}
        <div
          className="absolute top-20 right-4 sm:top-24 sm:right-14 md:top-28 md:right-20 w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 flex items-center justify-center"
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
                "radial-gradient(circle, rgba(220, 232, 250, 0.16) 0%, rgba(148, 168, 209, 0.06) 44%, transparent 72%)",
            }}
          />
          <svg
            viewBox="0 0 80 80"
            className="w-11 h-11 sm:w-14 sm:h-14 md:w-16 md:h-16 drop-shadow-[0_0_14px_rgba(226,236,252,0.22)]"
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

        {/* Delicate Floating Thought Fragments (Screen-Reader Hidden, Margin-Safe) */}
        {MIDNIGHT_FRAGMENTS.map((fragment, idx) => {
          const pos = FRAGMENT_POSITIONS[idx % FRAGMENT_POSITIONS.length];
          return (
            <span
              key={fragment}
              className={`absolute font-serif italic text-xs sm:text-sm leading-snug tracking-wide text-[#C7D3EB]/[0.17] select-none ${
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

      {/* Main Centered Editorial Content */}
      <div className="relative z-20 max-w-6xl mx-auto w-full lg:pl-10 space-y-6 sm:space-y-8 md:space-y-11">
        {/* Section Header */}
        <div className="space-y-2 md:space-y-2.5 max-w-xl">
          <p className="text-xs font-mono tracking-widest text-[#9AA7C4] uppercase">
            09 · The Mind After Hours
          </p>
          <h2 className="font-serif italic text-[30px] sm:text-4xl md:text-5xl text-[#F4F0E8] font-normal tracking-tight">
            Midnight Reflections
          </h2>
          <p className="font-serif italic text-base sm:text-xl text-[#B9C3D8]">
            Raw questions scribbled in notes when the rest of the world goes quiet.
          </p>
        </div>

        {/* Reflection Stage: Single Thought at a Time, Endless 12s Crossfade */}
        <div
          ref={stageRef}
          className={`max-w-4xl rounded-2xl border border-[#DCE5F5]/[0.1] bg-[#0D1529]/85 backdrop-blur-xs px-5 py-9 sm:px-10 sm:py-12 md:px-14 md:py-16 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)] flex items-center min-h-[205px] sm:min-h-[245px] md:min-h-[275px] transition-opacity duration-700 ${
            isSkyVisible || prefersReducedMotion ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            className="w-full"
            aria-live={isInView && !prefersReducedMotion ? "polite" : "off"}
            aria-atomic="true"
          >
            <div
              key={prefersReducedMotion ? "static" : currentEntry.id}
              className="space-y-3 sm:space-y-4 md:space-y-5"
              style={
                prefersReducedMotion
                  ? undefined
                  : { animation: "midnightReflectionIn 0.85s cubic-bezier(0.16, 1, 0.3, 1) both" }
              }
            >
              <p className="font-mono text-xs tabular-nums tracking-widest text-[#9AA7C4]">
                {currentEntry.time}
              </p>

              <h3 className="font-serif text-[23px] sm:text-[30px] md:text-[36px] lg:text-[40px] text-[#F5F1E8] leading-[1.24] tracking-[0.005em] font-normal max-w-3xl">
                {currentEntry.thought}
              </h3>
            </div>
          </div>
        </div>

        {/* Quiet Personal Side Note */}
        <p className="max-w-2xl font-serif italic text-[15px] sm:text-lg text-[#B5C0D6] leading-relaxed pt-0.5 md:pt-2">
          "I go to movies alone sometimes. Not because I have to. Because I enjoy experiencing stories completely without distractions."
        </p>
      </div>
    </section>
  );
}
