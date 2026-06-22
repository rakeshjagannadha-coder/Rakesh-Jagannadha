import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { LATE_NIGHT_THOUGHTS } from "../data";
import { Moon, ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";

export default function LateNightSection() {
  const [index, setIndex] = useState(0);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Auto-transition thoughts gently every 7 seconds to mimic drifting thoughts
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % LATE_NIGHT_THOUGHTS.length);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  // Collapse drawer when changing thought index
  useEffect(() => {
    setIsDrawerOpen(false);
  }, [index]);

  const currentEntry = LATE_NIGHT_THOUGHTS[index];

  const handleNext = () => {
    setIndex((prevIndex) => (prevIndex + 1) % LATE_NIGHT_THOUGHTS.length);
  };

  const handlePrev = () => {
    setIndex((prevIndex) => (prevIndex - 1 + LATE_NIGHT_THOUGHTS.length) % LATE_NIGHT_THOUGHTS.length);
  };

  return (
    <section
      id="thoughts-chapter"
      className="relative min-h-[60vh] md:min-h-screen py-16 md:py-24 px-6 md:px-12 bg-[#F3F0EC] overflow-hidden flex flex-col justify-center"
    >
      {/* Absolute side frame vertical line */}
      <div className="absolute left-6 md:left-12 top-0 bottom-0 w-[1px] bg-[#171717]/5 pointer-events-none"></div>

      {/* Decorative Night Sky Soft Overlay */}
      <div className="absolute top-12 right-12 opacity-10 pointer-events-none">
        <Moon className="w-16 h-16 text-[#1E40AF]" />
      </div>

      <div className="max-w-4xl lg:pl-16 mx-auto w-full space-y-10 md:space-y-16 relative">
        {/* Editorial header */}
        <div className="space-y-2 md:space-y-4 max-w-xl">
          <span className="text-xs font-mono tracking-[0.25em] text-neutral-400 uppercase flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse"></span>
            Quiet Hours Log
          </span>
          <h2 className="font-serif italic text-3xl md:text-5xl text-neutral-800 tracking-tight font-light">
            Midnight Reflections
          </h2>
          <p className="font-serif italic text-xs md:text-sm text-neutral-500 max-w-md">
            Raw, unfiltered questions scribbled in notes when the rest of the world goes silent.
          </p>
        </div>

        {/* Cozy Midnight Stage */}
        <div className="relative min-h-[240px] md:min-h-[300px] flex flex-col justify-between py-8 px-5 md:py-12 md:px-12 rounded-lg bg-neutral-900/5 border border-black/5">
          {/* Dim Ambient Candle lamp background back-glow */}
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-48 h-48 bg-amber-500/5 blur-3xl rounded-full pointer-events-none"></div>

          {/* Drifting thoughts viewport */}
          <div className="my-auto relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentEntry.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-4 md:space-y-6"
              >
                {/* Mobile Specific Drawer View */}
                <div className="block md:hidden">
                  <button
                    onClick={() => setIsDrawerOpen(!isDrawerOpen)}
                    className="w-full text-left font-serif text-xl text-neutral-800 leading-tight tracking-tight focus:outline-none flex justify-between items-start gap-4"
                  >
                    <span>{currentEntry.thought}</span>
                    <ChevronDown className={`w-4 h-4 text-neutral-400 shrink-0 mt-1 transition-transform duration-300 ${isDrawerOpen ? "rotate-180 text-[#1E40AF]" : ""}`} />
                  </button>
                  
                  {/* Subtle guidance indicator */}
                  {!isDrawerOpen && (
                    <p className="text-[9px] font-sans text-neutral-400 mt-2 uppercase tracking-wider">
                      * Tap question to read reflection
                    </p>
                  )}

                  <AnimatePresence initial={false}>
                    {isDrawerOpen && currentEntry.context && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="mt-4 font-sans text-xs text-neutral-500 font-light leading-relaxed border-l-2 border-[#1E40AF]/40 pl-3 italic">
                          {currentEntry.context}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Desktop Specific Static View (Always Visible) */}
                <div className="hidden md:block space-y-6">
                  <p className="font-serif text-3xl md:text-5xl text-neutral-800 leading-tight tracking-tight max-w-3xl">
                    {currentEntry.thought}
                  </p>

                  {currentEntry.context && (
                    <p className="font-sans text-xs md:text-sm text-neutral-500 font-light leading-relaxed max-w-2xl border-l-2 border-neutral-300 pl-4 py-1 italic">
                      {currentEntry.context}
                    </p>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Emotional floating label and manual slider action */}
          <div className="flex justify-between items-center pt-8 md:pt-12 border-t border-neutral-300/40 mt-6 md:mt-8">
            <span className="text-[10px] md:text-xs font-serif italic text-neutral-400">
              *Watching thoughts drift by.
            </span>

            <div className="flex items-center gap-4 md:gap-6">
              <button
                onClick={handlePrev}
                className="p-1 px-2 md:p-2 text-neutral-500 hover:text-[#1E40AF] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
              </button>

              <span className="font-mono text-xs text-neutral-400 font-medium">
                0{index + 1} / 0{LATE_NIGHT_THOUGHTS.length}
              </span>

              <button
                onClick={handleNext}
                className="p-1 px-2 md:p-2 text-neutral-500 hover:text-[#1E40AF] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Small personal observation (Rakesh Moment) */}
        <div className="pt-4 border-t border-dashed border-neutral-300/60 max-w-xl">
          <p className="font-serif italic text-xs md:text-sm text-neutral-400 leading-relaxed">
            "I go to movies alone sometimes. Not because I have to. Because I enjoy experiencing stories completely without distractions."
          </p>
        </div>

      </div>
    </section>
  );
}
