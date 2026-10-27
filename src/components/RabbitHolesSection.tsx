import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { RABBIT_HOLE_TOPICS, RabbitHoleTopic } from "../data";

export default function RabbitHolesSection() {
  const [selectedTopic, setSelectedTopic] = useState<RabbitHoleTopic>(RABBIT_HOLE_TOPICS[1]); // Default to 'Branding'

  return (
    <section
      id="curiosities-chapter"
      className="relative min-h-0 md:min-h-screen py-16 sm:py-20 md:py-32 px-6 md:px-14 bg-[#FAF8F5] border-t border-black/[0.06]"
    >
      <div className="max-w-6xl lg:pl-12 mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-14 items-start">
        
        {/* Left Column: Title & Dynamic Field Note */}
        <div className="lg:col-span-5 space-y-6 md:space-y-8 lg:sticky lg:top-28">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[#6B7280]">
              <span>03</span>
              <span aria-hidden="true" className="text-black/20">·</span>
              <span>Inquiries &amp; Fixations</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#121212] font-normal tracking-tight">
              Rabbit Holes
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#525252] font-light leading-relaxed">
              Recurring themes, mental models, and ideas I find myself dissecting late into the night.
            </p>
          </div>

          {/* Dynamic Memo Pad (Field Note Card) */}
          <div className="border border-black/[0.08] bg-white p-6 sm:p-8 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.03)] space-y-4">
            <div className="flex items-center justify-between border-b border-black/[0.06] pb-3 text-xs font-mono uppercase tracking-wider text-[#6B7280]">
              <span>Field Note</span>
              <span>{selectedTopic.topic}</span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedTopic.topic}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-3"
              >
                <h3 className="font-serif italic text-2xl sm:text-3xl text-[#121212] leading-tight">
                  {selectedTopic.topic}
                </h3>
                
                <p className="font-sans text-sm sm:text-base leading-relaxed text-[#404040] font-light">
                  "{selectedTopic.note}"
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="pt-3 border-t border-black/[0.06] text-[11px] font-mono text-[#9CA3AF] flex justify-between">
              <span>Personal Notebook</span>
              <span>Select topic to read notes</span>
            </div>
          </div>
        </div>

        {/* Right Column: Architectural Topic Ledger (Zero Pills) */}
        <div className="lg:col-span-7">
          <div className="border-t border-black/[0.08]">
            {RABBIT_HOLE_TOPICS.map((item: RabbitHoleTopic, index) => {
              const isSelected = selectedTopic.topic === item.topic;
              return (
                <button
                  key={item.topic}
                  onClick={() => setSelectedTopic(item)}
                  onMouseEnter={() => setSelectedTopic(item)}
                  className={`w-full text-left py-4 px-4 sm:px-6 transition-all duration-200 border-b border-black/[0.06] flex items-center justify-between group cursor-pointer ${
                    isSelected
                      ? "bg-white shadow-2xs border-l-2 border-l-[#1D4ED8]"
                      : "hover:bg-white/60"
                  }`}
                >
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span className="font-mono text-xs text-[#9CA3AF] tracking-wider shrink-0">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`font-serif italic text-xl sm:text-2xl transition-colors ${
                        isSelected ? "text-[#1D4ED8]" : "text-[#121212] group-hover:text-[#1D4ED8]"
                      }`}
                    >
                      {item.topic}
                    </span>
                  </div>

                  <span className="text-xs font-mono uppercase tracking-wider text-[#9CA3AF] group-hover:text-[#121212] transition-colors shrink-0">
                    {isSelected ? "Active Note" : "Read &rarr;"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}

