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
      className="relative min-h-0 md:min-h-screen py-16 sm:py-20 md:py-32 px-6 md:px-14 bg-[#FAF8F5] border-t border-black/[0.06]"
    >
      <div className="max-w-4xl lg:pl-12 mx-auto w-full space-y-12 md:space-y-16">
        
        {/* Section Header */}
        <div className="space-y-2 max-w-xl border-b border-black/[0.06] pb-6">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[#6B7280]">
            <span>06</span>
            <span aria-hidden="true" className="text-black/20">·</span>
            <span>Personal Creed &amp; Axioms</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#121212] font-normal tracking-tight">
            How I View the World
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#525252] font-light leading-relaxed">
            Operating principles and philosophical anchors that govern my decisions and creative energy.
          </p>
        </div>

        {/* Editorial Philosophy Monograph (Desktop) */}
        <div className="hidden md:block space-y-12 max-w-3xl">
          {LIFE_BELIEFS.map((belief, index) => {
            const isKamKaro = belief.statement.toLowerCase().includes("kam karo");
            return (
              <motion.div
                id={`philosophy-thought-${index}`}
                key={belief.statement}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-3 pb-8 border-b border-black/[0.06] last:border-b-0"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs text-[#9CA3AF] tracking-wider shrink-0">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className={`font-serif leading-tight tracking-tight ${
                    isKamKaro 
                      ? "text-3xl md:text-4xl italic text-[#1D4ED8] font-normal" 
                      : "text-2xl md:text-3xl text-[#121212] font-normal"
                  }`}>
                    {belief.statement}
                  </h3>
                </div>
                
                <p className="font-sans text-sm md:text-base leading-relaxed text-[#525252] font-light pl-9 max-w-2xl">
                  {belief.meaning}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Responsive Mobile Layout: Clean Monograph List */}
        <div className="block md:hidden space-y-3">
          {LIFE_BELIEFS.map((belief, index) => {
            const isOpen = openIndex === index;
            const isKamKaro = belief.statement.toLowerCase().includes("kam karo");
            return (
              <div
                key={`mobile-belief-${index}`}
                className="border border-black/[0.06] bg-white p-4 shadow-2xs transition-all duration-200"
              >
                <button
                  onClick={() => handleToggle(index)}
                  className="w-full flex justify-between items-center text-left gap-3 cursor-pointer"
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-[11px] text-[#9CA3AF]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className={`font-serif text-base leading-snug tracking-tight ${
                      isKamKaro ? "italic text-[#1D4ED8] font-medium" : "text-[#121212]"
                    }`}>
                      {belief.statement}
                    </span>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-[#6B7280] shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 text-[#1D4ED8]" : ""}`} />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 font-sans text-xs text-[#525252] leading-relaxed border-t border-black/[0.05] mt-3 font-light">
                        {belief.meaning}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Closing Monograph Thought */}
        <div className="pt-8 border-t border-black/[0.06] max-w-xl text-[#6B7280] font-serif italic text-sm md:text-base leading-relaxed">
          "Some of my absolute favorite conversations started with complete strangers on long train rides or in busy airport queues. There is something irreplaceable about immediate, unscripted connection."
        </div>

      </div>
    </section>
  );
}

