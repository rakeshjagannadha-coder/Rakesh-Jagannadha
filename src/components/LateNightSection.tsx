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
      className="relative min-h-0 md:min-h-screen py-10 sm:py-14 md:py-28 px-6 md:px-12 bg-[#F3F0EC] overflow-hidden flex flex-col justify-center"
    >
      {/* Absolute side frame vertical line */}
      <div className="absolute left-6 md:left-12 lg:left-16 top-0 bottom-0 w-[1px] bg-black/[0.05] pointer-events-none"></div>

      {/* Decorative Night Sky Soft Overlay */}
      <div className="absolute top-12 right-12 opacity-15 pointer-events-none">
        <Moon className="w-16 h-16 text-[#1E40AF]" />
      </div>

      <div className="max-w-4xl lg:pl-16 mx-auto w-full space-y-6 md:space-y-14 relative">
        {/* Editorial header */}
        <div className="space-y-1.5 md:space-y-3 max-w-xl">
          <span className="text-xs font-mono tracking-[0.25em] text-[#737373] uppercase flex items-center gap-2 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
            Quiet Hours Log
          </span>
          <h2 className="font-serif italic text-3xl sm:text-4xl md:text-5xl text-[#171717] tracking-tight font-light">
            Midnight Reflections
          </h2>
          <p className="font-serif italic text-xs md:text-sm text-[#525252] max-w-md">
            Raw, unfiltered questions scribbled in notes when the rest of the world goes silent.
          </p>
        </div>

        {/* Cozy Midnight Stage */}
        <div className="relative min-h-[170px] md:min-h-[290px] flex flex-col justify-between py-5 px-4 sm:py-6 sm:px-6 md:py-12 md:px-12 rounded-2xl bg-white/80 border border-black/[0.06] shadow-[0_2px_16px_-4px_rgba(0,0,0,0.04)] backdrop-blur-xs">
          {/* Drifting thoughts viewport */}
          <div className="my-auto relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentEntry.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-3 md:space-y-6"
              >
                {/* Mobile Specific Drawer View */}
                <div className="block md:hidden">
                  <button
                    onClick={() => setIsDrawerOpen(!isDrawerOpen)}
                    className="w-full text-left font-serif text-lg sm:text-xl text-[#171717] leading-tight tracking-tight focus:outline-none flex justify-between items-start gap-3 cursor-pointer"
                  >
                    <span>{currentEntry.thought}</span>
                    <ChevronDown className={`w-4 h-4 text-[#737373] shrink-0 mt-1 transition-transform duration-300 ${isDrawerOpen ? "rotate-180 text-[#1E40AF]" : ""}`} />
                  </button>
                  
                  {/* Subtle guidance indicator */}
                  {!isDrawerOpen && (
                    <p className="text-[10px] font-sans text-[#737373] mt-1.5 uppercase tracking-wider">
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
                        <p className="mt-3 font-sans text-xs text-[#525252] font-light leading-relaxed border-l-2 border-[#1E40AF]/40 pl-2.5 italic">
                          {currentEntry.context}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Desktop Specific Static View (Always Visible) */}
                <div className="hidden md:block space-y-5">
                  <p className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#171717] leading-tight tracking-tight max-w-3xl font-light">
                    {currentEntry.thought}
                  </p>

                  {currentEntry.context && (
                    <p className="font-sans text-xs md:text-sm text-[#525252] font-light leading-relaxed max-w-2xl border-l-2 border-[#1E40AF]/30 pl-4 py-1 italic">
                      {currentEntry.context}
                    </p>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Emotional floating label and manual slider action */}
          <div className="flex justify-between items-center pt-4 md:pt-10 border-t border-black/[0.06] mt-4 md:mt-8">
            <span className="text-[10px] sm:text-[11px] md:text-xs font-serif italic text-[#737373]">
              *Watching thoughts drift by.
            </span>

            <div className="flex items-center gap-3 md:gap-5">
              <button
                onClick={handlePrev}
                aria-label="Previous thought"
                className="p-1 rounded-full hover:bg-black/5 text-[#525252] hover:text-[#1E40AF] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
              </button>

              <span className="font-mono text-xs text-[#737373] font-medium tracking-wider">
                0{index + 1} / 0{LATE_NIGHT_THOUGHTS.length}
              </span>

              <button
                onClick={handleNext}
                aria-label="Next thought"
                className="p-1 rounded-full hover:bg-black/5 text-[#525252] hover:text-[#1E40AF] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Small personal observation (Rakesh Moment) */}
        <div className="pt-4 border-t border-dashed border-black/[0.08] max-w-xl">
          <p className="font-serif italic text-xs md:text-sm text-[#737373] leading-relaxed">
            "I go to movies alone sometimes. Not because I have to. Because I enjoy experiencing stories completely without distractions."
          </p>
        </div>

      </div>
    </section>
  );
}

