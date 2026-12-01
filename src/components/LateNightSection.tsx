import { useState, useEffect, useRef, type TouchEvent, type KeyboardEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { LATE_NIGHT_THOUGHTS } from "../data";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

export default function LateNightSection() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showContextMobile, setShowContextMobile] = useState(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (prefersReducedMotion) {
      setIsPlaying(false);
    }
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % LATE_NIGHT_THOUGHTS.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const currentEntry = LATE_NIGHT_THOUGHTS[index];

  const handleNext = () => {
    setIsPlaying(false);
    setIndex((prevIndex) => (prevIndex + 1) % LATE_NIGHT_THOUGHTS.length);
  };

  const handlePrev = () => {
    setIsPlaying(false);
    setIndex((prevIndex) => (prevIndex - 1 + LATE_NIGHT_THOUGHTS.length) % LATE_NIGHT_THOUGHTS.length);
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    const touch = e.changedTouches[0];
    if (touch) {
      touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    }
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const touch = e.changedTouches[0];
    if (!start || !touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;

    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    }
  };

  return (
    <section
      id="thoughts-chapter"
      className="relative py-9 sm:py-14 md:py-28 px-4 sm:px-8 md:px-12 bg-[#F3F0EC] border-t border-black/[0.06] scroll-mt-14 md:scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto w-full lg:pl-10 space-y-4 sm:space-y-6 md:space-y-10">
        {/* Header */}
        <div className="space-y-1.5 md:space-y-2.5 max-w-xl">
          <p className="text-xs font-mono tracking-widest text-[#595959] uppercase">
            09 · Late Night Notes
          </p>
          <h2 className="font-serif italic text-[28px] sm:text-4xl md:text-5xl text-[#171717] font-normal tracking-tight">
            Midnight Reflections
          </h2>
          <p className="font-serif italic text-base sm:text-xl text-[#525252]">
            Raw questions scribbled in notes when the rest of the world goes quiet.
          </p>
        </div>

        {/* Reflection Stage (Manual Default, Swipe + Arrow Keys, Optional Context Disclosure on Mobile) */}
        <div
          tabIndex={0}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onKeyDown={handleKeyDown}
          aria-roledescription="carousel"
          aria-label="Midnight reflections pager"
          className="max-w-4xl rounded-xl border border-black/[0.08] bg-white px-5 py-6 sm:px-10 sm:py-10 md:px-14 md:py-14 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.03)] flex flex-col justify-between min-h-[200px] md:min-h-[300px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
        >
          <div className="my-auto" aria-live="polite" aria-atomic="true">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentEntry.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-2.5 sm:space-y-4 md:space-y-5"
              >
                <p className="font-mono text-xs tabular-nums text-[#595959]">
                  {currentEntry.time}
                </p>

                <h3 className="font-serif text-[23px] sm:text-3xl md:text-4xl lg:text-[2.75rem] text-[#171717] leading-[1.16] tracking-tight font-normal max-w-3xl">
                  {currentEntry.thought}
                </h3>

                {currentEntry.context && (
                  <>
                    <p
                      id={`late-night-context-${currentEntry.id}`}
                      className={`${
                        showContextMobile ? "block" : "hidden md:block"
                      } font-sans text-[14.5px] sm:text-base text-[#525252] leading-[1.6] md:leading-[1.7] max-w-2xl pt-0.5 md:pt-1`}
                    >
                      {currentEntry.context}
                    </p>

                    <button
                      type="button"
                      onClick={() => setShowContextMobile((prev) => !prev)}
                      aria-expanded={showContextMobile}
                      aria-controls={`late-night-context-${currentEntry.id}`}
                      className="md:hidden inline-flex items-center min-h-[44px] font-mono text-xs uppercase tracking-wider text-[#1E40AF] hover:text-[#171717] transition-colors cursor-pointer"
                    >
                      {showContextMobile ? "Hide context" : "Read context"}
                    </button>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls Toolbar */}
          <div className="flex items-center justify-between gap-4 pt-3.5 md:pt-6 border-t border-black/[0.06] mt-4 md:mt-8">
            <button
              type="button"
              onClick={() => {
                if (!prefersReducedMotion) setIsPlaying((prev) => !prev);
              }}
              disabled={prefersReducedMotion}
              aria-pressed={isPlaying}
              aria-label={isPlaying ? "Pause reflection rotation" : "Auto-advance reflections"}
              className="inline-flex items-center gap-2 min-h-[44px] px-2 text-xs font-mono uppercase tracking-wider text-[#595959] hover:text-[#171717] disabled:opacity-50 transition-colors cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-[#1E40AF]" aria-hidden="true" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-[#595959]" aria-hidden="true" />
                  <span>Auto-play</span>
                </>
              )}
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous reflection"
                className="w-11 h-11 rounded-full border border-black/[0.12] flex items-center justify-center hover:bg-[#171717] hover:text-white transition-colors cursor-pointer text-[#171717]"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>

              <span className="font-mono text-xs tabular-nums text-[#595959] px-2 select-none">
                {String(index + 1).padStart(2, "0")} / {String(LATE_NIGHT_THOUGHTS.length).padStart(2, "0")}
              </span>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next reflection"
                className="w-11 h-11 rounded-full border border-black/[0.12] flex items-center justify-center hover:bg-[#171717] hover:text-white transition-colors cursor-pointer text-[#171717]"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Personal Side Note */}
        <p className="max-w-2xl font-serif italic text-[15px] sm:text-lg text-[#525252] leading-relaxed pt-0.5 md:pt-2">
          "I go to movies alone sometimes. Not because I have to. Because I enjoy experiencing stories completely without distractions."
        </p>
      </div>
    </section>
  );
}
