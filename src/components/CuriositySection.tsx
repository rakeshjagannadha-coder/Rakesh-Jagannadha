import { useState, useEffect, useRef, type TouchEvent, type KeyboardEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CURIO_THOUGHTS } from "../data";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

export default function CuriositySection() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (prefersReducedMotion) {
      setIsPlaying(false);
    }
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % CURIO_THOUGHTS.length);
    }, 5500);

    return () => clearInterval(timer);
  }, [isPlaying]);

  const handleNext = () => {
    setIsPlaying(false);
    setIndex((prevIndex) => (prevIndex + 1) % CURIO_THOUGHTS.length);
  };

  const handlePrev = () => {
    setIsPlaying(false);
    setIndex((prevIndex) => (prevIndex - 1 + CURIO_THOUGHTS.length) % CURIO_THOUGHTS.length);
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

  const currentThought = CURIO_THOUGHTS[index];

  return (
    <section
      id="curiosity-slider"
      className="relative py-9 sm:py-14 md:py-28 px-4 sm:px-8 md:px-12 bg-[#FAF8F5] border-t border-black/[0.06] scroll-mt-14 md:scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto w-full lg:pl-10 space-y-4 sm:space-y-6 md:space-y-10">
        {/* Header Title */}
        <div className="space-y-1.5 md:space-y-2.5 max-w-xl">
          <p className="text-xs font-mono tracking-widest text-[#595959] uppercase">
            08 · Daily Musings
          </p>
          <h2 className="font-serif text-[28px] sm:text-4xl md:text-5xl text-[#171717] font-normal tracking-tight">
            Things I'm Curious About Right Now
          </h2>
        </div>

        {/* Question Frame (Manual by Default, Touch Swipe + Arrow Keys Enabled) */}
        <div
          tabIndex={0}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onKeyDown={handleKeyDown}
          aria-roledescription="carousel"
          aria-label="Daily curiosities pager"
          className="max-w-4xl rounded-xl border border-black/[0.08] bg-white px-5 py-6 sm:px-10 sm:py-12 md:px-14 md:py-16 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.03)] flex flex-col justify-between min-h-[200px] md:min-h-[290px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
        >
          <div className="my-auto" aria-live="polite" aria-atomic="true">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentThought}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-2.5 md:space-y-3"
              >
                <p className="text-xs font-mono tabular-nums text-[#1E40AF] tracking-wider uppercase">
                  Question {String(index + 1).padStart(2, "0")} of{" "}
                  {String(CURIO_THOUGHTS.length).padStart(2, "0")}
                </p>
                <h3 className="font-serif italic text-[24px] sm:text-3xl md:text-5xl text-[#171717] leading-[1.15] tracking-tight">
                  "{currentThought}"
                </h3>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between gap-4 pt-3.5 md:pt-6 border-t border-black/[0.06] mt-5 md:mt-8">
            <button
              type="button"
              onClick={() => {
                if (!prefersReducedMotion) setIsPlaying((prev) => !prev);
              }}
              disabled={prefersReducedMotion}
              aria-pressed={isPlaying}
              aria-label={isPlaying ? "Pause question rotation" : "Auto-rotate questions"}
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
                className="w-11 h-11 rounded-full border border-black/[0.12] flex items-center justify-center hover:bg-[#171717] hover:text-white transition-colors cursor-pointer text-[#171717]"
                aria-label="Previous question"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>

              <span className="font-mono text-xs tabular-nums text-[#595959] px-2 select-none">
                {String(index + 1).padStart(2, "0")} / {String(CURIO_THOUGHTS.length).padStart(2, "0")}
              </span>

              <button
                type="button"
                onClick={handleNext}
                className="w-11 h-11 rounded-full border border-black/[0.12] flex items-center justify-center hover:bg-[#171717] hover:text-white transition-colors cursor-pointer text-[#171717]"
                aria-label="Next question"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
