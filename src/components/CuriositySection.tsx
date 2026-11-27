import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CURIO_THOUGHTS } from "../data";
import { ChevronLeft, ChevronRight, Pause, Play, Compass } from "lucide-react";

export default function CuriositySection() {
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % CURIO_THOUGHTS.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [isPlaying]);

  const handleNext = () => {
    setIndex((prevIndex) => (prevIndex + 1) % CURIO_THOUGHTS.length);
  };

  const handlePrev = () => {
    setIndex((prevIndex) => (prevIndex - 1 + CURIO_THOUGHTS.length) % CURIO_THOUGHTS.length);
  };

  const currentThought = CURIO_THOUGHTS[index];

  return (
    <section
      id="curiosity-slider"
      className="relative min-h-0 md:min-h-[80vh] flex flex-col justify-center py-10 sm:py-14 md:py-20 px-6 md:px-12 bg-[#F7F5F2]"
    >
      <div className="max-w-4xl lg:pl-16 mx-auto w-full space-y-6 md:space-y-12">
        {/* Header Title */}
        <div className="space-y-2 md:space-y-4 max-w-xl">
          <p className="text-xs font-sans tracking-[0.3em] text-[#666666] uppercase font-medium">Daily Musings</p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#171717] font-normal tracking-tight">
            Things I'm Curious About Right Now
          </h2>
        </div>

        {/* Outer Frame Carousel Container */}
        <div className="relative border border-[#171717]/5 bg-white/20 px-4 py-5 sm:px-6 sm:py-8 md:px-16 md:py-24 rounded-lg shadow-sm overflow-hidden flex flex-col justify-between min-h-[190px] md:min-h-[300px]">
          {/* Faint corner background accent icon */}
          <div className="absolute top-6 right-6 md:top-8 md:right-8 text-[#1E40AF]/10">
            <Compass className="w-8 h-8 md:w-12 md:h-12" />
          </div>

          {/* Current thought projection viewport */}
          <div className="my-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentThought}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-2.5 md:space-y-4"
              >
                <div className="text-[11px] font-mono text-[#1D4ED8] tracking-[0.2em] uppercase">
                  Active Inquiry {String(index + 1).padStart(2, "0")} / {String(CURIO_THOUGHTS.length).padStart(2, "0")}
                </div>
                <h3 className="font-serif italic text-2xl sm:text-3xl md:text-5xl text-[#121212] leading-tight tracking-tight">
                  "{currentThought}"
                </h3>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Interaction toolbar */}
          <div className="flex flex-row items-center justify-between gap-2 pt-6 md:pt-10 border-t border-black/[0.06] mt-6 md:mt-10">
            
            {/* Play Pause button */}
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#6B7280] hover:text-[#121212] transition-colors cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-[#1D4ED8]" />
                  <span className="hidden sm:inline">Auto-cycling (5s)</span>
                  <span className="inline sm:hidden">Auto</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-neutral-400" />
                  <span>Paused</span>
                </>
              )}
            </button>

            {/* Pagination Controls (Clean Architectural Buttons) */}
            <div className="flex items-center gap-3">
              <button
                onClick={handlePrev}
                className="w-8 h-8 sm:w-9 sm:h-9 border border-black/10 flex items-center justify-center hover:bg-[#121212] hover:text-white transition-colors cursor-pointer text-[#121212]"
                aria-label="Previous inquiry"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              
              <span className="font-mono text-xs text-[#6B7280] tracking-widest select-none tabular-nums">
                {String(index + 1).padStart(2, "0")} / {String(CURIO_THOUGHTS.length).padStart(2, "0")}
              </span>

              <button
                onClick={handleNext}
                className="w-8 h-8 sm:w-9 sm:h-9 border border-black/10 flex items-center justify-center hover:bg-[#121212] hover:text-white transition-colors cursor-pointer text-[#121212]"
                aria-label="Next inquiry"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
