import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { LIFE_BELIEFS } from "../data";
import { ChevronDown } from "lucide-react";

export default function LifeBeliefsSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="beliefs-chapter"
      className="relative min-h-[60vh] md:min-h-screen py-12 md:py-24 px-6 md:px-12 bg-[#F7F5F2]"
    >
      {/* Editorial side frame margin */}
      <div className="absolute left-6 md:left-12 top-0 bottom-0 w-[1px] bg-[#171717]/5 pointer-events-none"></div>

      <div className="max-w-4xl lg:pl-16 mx-auto w-full space-y-12 md:space-y-24">
        
        {/* Section Header */}
        <div className="space-y-2 md:space-y-4 max-w-xl">
          <p className="text-xs font-sans tracking-[0.3em] text-[#666666] uppercase font-medium">Personal Creed</p>
          <h2 className="font-serif text-3xl md:text-6xl text-[#171717] font-normal tracking-tight">
            How I View the World
          </h2>
          <p className="font-serif italic text-base md:text-lg text-[#666666]">
            A loose compilation of parameter files that guide my day-to-day thinking.
          </p>
        </div>

        {/* Editorial Philosophy Wall of Words (Desktop - Always Expanded) */}
        <div className="hidden md:block space-y-20 md:space-y-28 max-w-3xl">
          {LIFE_BELIEFS.map((belief, index) => {
            const isKamKaro = belief.statement.toLowerCase().includes("kam karo");
            return (
              <motion.div
                id={`philosophy-thought-${index}`}
                key={belief.statement}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-4 relative pl-4 md:pl-8 border-l border-[#171717]/10"
              >
                {/* Visual anchor for Kam Karo */}
                {isKamKaro && (
                  <div className="absolute left-0 top-0 h-full w-[2px] bg-[#1E40AF]"></div>
                )}

                <h3 className={`font-serif leading-tight tracking-tight ${
                  isKamKaro 
                    ? "text-4xl md:text-6xl italic text-[#1E40AF] font-normal" 
                    : "text-2xl md:text-4xl text-[#171717] font-normal"
                }`}>
                  {belief.statement}
                </h3>
                
                <p className="font-sans text-sm md:text-base leading-relaxed text-[#666666] font-light max-w-2xl">
                  {belief.meaning}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Responsive Mobile Layout: Click-to-Expand Accordion Thought Cards (Mobile Only) */}
        <div className="block md:hidden space-y-4">
          {LIFE_BELIEFS.map((belief, index) => {
            const isOpen = openIndex === index;
            const isKamKaro = belief.statement.toLowerCase().includes("kam karo");
            return (
              <div
                key={`mobile-belief-${index}`}
                className={`border border-[#171717]/10 bg-white rounded-sm p-4 transition-all duration-300 ${
                  isOpen ? "shadow-sm border-blue-600/30" : ""
                }`}
              >
                <button
                  onClick={() => handleToggle(index)}
                  className="w-full flex justify-between items-center text-left gap-4"
                >
                  <span className={`font-serif text-base leading-snug tracking-tight ${
                    isKamKaro ? "italic text-[#1E40AF] font-medium" : "text-[#171717]"
                  }`}>
                    {belief.statement}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-neutral-400 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 text-[#1D4ED8]" : ""}`} />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 font-sans text-xs text-[#666666] leading-relaxed pl-1 border-t border-neutral-100 mt-3 font-light">
                        {belief.meaning}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Subtle Rakesh Moment embedded */}
        <div className="pt-8 md:pt-12 border-t border-neutral-200/80 max-w-xl text-neutral-450 font-serif italic text-xs md:text-sm">
          "Some of my absolute favorite conversations started with complete strangers on long train rides or in busy airport queues. There is something unique about raw, immediate connection."
        </div>

      </div>
    </section>
  );
}
