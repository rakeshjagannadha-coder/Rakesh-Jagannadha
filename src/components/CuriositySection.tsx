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
      {/* Editorial side frame margin */}
      <div className="absolute left-6 md:left-12 top-0 bottom-0 w-[1px] bg-[#171717]/5 pointer-events-none"></div>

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
                <div className="text-[10px] md:text-xs font-mono text-[#1E40AF]/70 tracking-[0.2em] uppercase">
                  Thought Module {index + 1} of {CURIO_THOUGHTS.length}
                </div>
                <h3 className="font-serif italic text-xl sm:text-2xl md:text-5xl text-[#171717] leading-tight tracking-tight">
                  "{currentThought}"
                </h3>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Interaction toolbar */}
          <div className="flex flex-row items-center justify-between gap-2 pt-4 md:pt-12 border-t border-neutral-200/50 mt-4 md:mt-12">
            
            {/* Play Pause button */}
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-1.5 text-[10px] md:text-xs font-sans tracking-wider uppercase text-[#666666] hover:text-[#171717] transition-colors cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-[#1E40AF]" />
                  <span className="hidden sm:inline">Auto-rotating (5s)</span>
                  <span className="inline sm:hidden">Auto</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-neutral-400" />
                  <span>Paused</span>
                </>
              )}
            </button>

            {/* Pagination Controls */}
            <div className="flex items-center gap-2 sm:gap-4">
              <button
                onClick={handlePrev}
                className="w-8 h-8 sm:w-10 sm:h-10 border border-neutral-300 rounded-full flex items-center justify-center hover:bg-[#1E40AF] hover:text-[#F7F5F2] hover:border-[#1E40AF] transition-all duration-300 cursor-pointer text-[#171717]"
              >
                <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
              
              <span className="font-mono text-xs text-[#666666] tracking-widest select-none">
                {index + 1} / {CURIO_THOUGHTS.length}
              </span>

              <button
                onClick={handleNext}
                className="w-8 h-8 sm:w-10 sm:h-10 border border-neutral-300 rounded-full flex items-center justify-center hover:bg-[#1E40AF] hover:text-[#F7F5F2] hover:border-[#1E40AF] transition-all duration-300 cursor-pointer text-[#171717]"
              >
                <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
