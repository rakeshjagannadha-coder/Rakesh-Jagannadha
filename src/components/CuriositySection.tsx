import { useState, useEffect, useRef } from "react";
import { CURIO_THOUGHTS } from "../data";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

const CYCLE_DURATION_MS = 7000;

export default function CuriositySection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const [index, setIndex] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(() =>
    typeof document !== "undefined" ? document.visibilityState === "visible" : true
  );

  // Track question card visibility for pause/resume when card enters or leaves view
  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsInView(true);
      return;
    }

    const checkRect = () => {
      const rect = el.getBoundingClientRect();
      const visible = rect.top < window.innerHeight * 0.88 && rect.bottom > window.innerHeight * 0.12;
      setIsInView(visible);
    };
    checkRect();

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    window.addEventListener("scroll", checkRect, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", checkRect);
    };
  }, []);

  // Pause automatic rotation when browser tab becomes inactive
  useEffect(() => {
    const handleVisibility = () => {
      setIsTabVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  const isActive = isInView && isTabVisible && !prefersReducedMotion;

  // Continuous unhurried 7-second stream with no counters or playback UI
  useEffect(() => {
    if (!isActive) return;

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % CURIO_THOUGHTS.length);
    }, CYCLE_DURATION_MS);

    return () => window.clearInterval(timer);
  }, [isActive]);

  const currentThought = CURIO_THOUGHTS[index];

  return (
    <section
      id="curiosity-slider"
      className="relative py-9 sm:py-14 md:py-28 px-4 sm:px-8 md:px-12 border-t scroll-mt-14 md:scroll-mt-20"
      style={{
        backgroundColor: "var(--midnight-bg, #FAF8F5)",
        borderColor: "var(--midnight-border, rgba(0, 0, 0, 0.06))",
      }}
    >
      {/* Scoped entrance keyframe for smooth question transitions */}
      <style>{`
        @keyframes curiosityFadeUp {
          from { opacity: 0; transform: translate3d(0, 8px, 0); }
          to { opacity: 1; transform: translate3d(0, 0, 0); }
        }
      `}</style>
      <div className="max-w-6xl mx-auto w-full lg:pl-10 space-y-4 sm:space-y-6 md:space-y-10">
        {/* Header Title */}
        <div className="space-y-1.5 md:space-y-2.5 max-w-xl">
          <p
            className="text-xs font-mono tracking-widest uppercase"
            style={{ color: "var(--midnight-muted, #595959)" }}
          >
            08 · Just Wondering
          </p>
          <h2
            className="font-serif text-[28px] sm:text-4xl md:text-5xl font-normal tracking-tight"
            style={{ color: "var(--midnight-ink, #171717)" }}
          >
            Things I'm Curious About
          </h2>
        </div>

        {/* Question Frame: Endless 7s Stream Without Counters or Progress UI */}
        <div
          ref={stageRef}
          className="max-w-4xl rounded-xl border border-black/[0.08] bg-white px-6 py-9 sm:px-10 sm:py-12 md:px-14 md:py-16 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.03)] flex items-center min-h-[172px] sm:min-h-[210px] md:min-h-[240px]"
        >
          <div
            className="w-full"
            aria-live={isInView && !prefersReducedMotion ? "polite" : "off"}
            aria-atomic="true"
          >
            <div
              key={prefersReducedMotion ? "static" : index}
              style={
                prefersReducedMotion
                  ? undefined
                  : { animation: "curiosityFadeUp 0.55s cubic-bezier(0.16, 1, 0.3, 1) both" }
              }
            >
              <h3 className="font-serif italic text-[22px] sm:text-[28px] md:text-[34px] lg:text-[38px] text-[#171717] leading-[1.26] tracking-tight">
                "{currentThought}"
              </h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
