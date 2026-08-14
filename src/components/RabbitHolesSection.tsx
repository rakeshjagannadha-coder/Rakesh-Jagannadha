import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { RABBIT_HOLE_TOPICS, RabbitHoleTopic } from "../data";

export default function RabbitHolesSection() {
  const [selectedTopic, setSelectedTopic] = useState<RabbitHoleTopic>(RABBIT_HOLE_TOPICS[1]); // Default to 'Branding'

  return (
    <section
      id="curiosities-chapter"
      className="relative min-h-0 md:min-h-screen py-10 sm:py-14 md:py-28 px-6 md:px-12 bg-[#FAF8F5]"
    >
      {/* Editorial side frame margin */}
      <div className="absolute left-6 md:left-12 lg:left-16 top-0 bottom-0 w-[1px] bg-black/[0.05] pointer-events-none"></div>

      <div className="max-w-6xl lg:pl-16 mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-12 items-center">
        
        {/* Left Column (or Single Column on Mobile): Title, Subtitle, and Dynamic Note */}
        <div className="lg:col-span-5 space-y-4 md:space-y-8 lg:sticky lg:top-24">
          <div className="space-y-1.5 md:space-y-3">
            <p className="text-xs font-sans tracking-[0.3em] text-[#737373] uppercase font-medium">Curiosity Engine</p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-6xl text-[#171717] font-normal tracking-tight">
              Rabbit Holes
            </h2>
            <p className="font-serif italic text-sm sm:text-base md:text-lg text-[#525252]">
              Things I keep finding myself thinking about.
            </p>
          </div>

          {/* Mobile Only: Horizontal Scrolling Chip Row (Hidden on Desktop) */}
          <div className="flex md:hidden overflow-x-auto scrollbar-hide py-2.5 gap-2 border-t border-b border-black/[0.06] -mx-6 px-6 whitespace-nowrap">
            {RABBIT_HOLE_TOPICS.map((item: RabbitHoleTopic) => {
              const isSelected = selectedTopic.topic === item.topic;
              return (
                <button
                  key={`mobile-${item.topic}`}
                  onClick={() => setSelectedTopic(item)}
                  className={`inline-block py-1.5 px-3.5 rounded-full border text-xs font-sans transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-[#1E40AF] text-white border-[#1E40AF] px-4 shadow-2xs font-medium"
                      : "bg-white text-[#171717] border-black/[0.08] hover:bg-neutral-50"
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white"></span>}
                    {item.topic}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Dynamic Memo Pad that mimics a physical paper clipping (Compact on Mobile) */}
          <div className="relative border border-black/[0.06] bg-white p-4 sm:p-5 md:p-8 rounded-xl shadow-[0_2px_12px_-4px_rgba(0,0,0,0.04)] min-h-[140px] md:min-h-[230px] flex flex-col justify-between overflow-hidden">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-[#1E40AF]/25"></div>
            
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedTopic.topic}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-1.5 md:space-y-3.5 pl-2"
              >
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#1E40AF] rounded-full"></span>
                  <p className="text-[10px] md:text-xs font-mono uppercase tracking-widest text-[#1E40AF] font-semibold">
                    Annotation
                  </p>
                </div>
                
                <h3 className="font-serif text-lg sm:text-xl md:text-2xl italic text-[#171717]">
                  {selectedTopic.topic}
                </h3>
                
                <p className="font-sans text-xs md:text-sm leading-relaxed text-[#525252] font-light">
                  "{selectedTopic.note}"
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="pt-2.5 border-t border-black/[0.05] mt-2.5 md:mt-4 text-[10px] md:text-[11px] font-mono text-[#737373] flex justify-between pl-2">
              <span>Rakesh's Notebook</span>
              <span className="hidden md:inline">Tap tags to explore</span>
              <span className="inline md:hidden">Swipe row for more topics</span>
            </div>
          </div>
        </div>

        {/* Right Column: Floating Editorial Tag List (Hidden on Mobile) */}
        <div className="hidden lg:col-span-7 md:flex flex-wrap gap-2.5 md:gap-3.5 justify-start items-center">
          {RABBIT_HOLE_TOPICS.map((item: RabbitHoleTopic, index) => {
            const isSelected = selectedTopic.topic === item.topic;
            return (
              <motion.button
                id={`tag-${index}`}
                key={item.topic}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.025, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setSelectedTopic(item)}
                onMouseEnter={() => setSelectedTopic(item)}
                className={`py-2 px-4 rounded-full border text-xs md:text-sm font-sans transition-all duration-200 cursor-pointer select-none ${
                  isSelected
                    ? "bg-[#1E40AF] text-white border-[#1E40AF] px-5 shadow-2xs font-medium"
                    : "bg-white hover:bg-neutral-100/70 text-[#171717] border-black/[0.07] hover:border-black/20"
                }`}
              >
                <div className="flex items-center gap-1.5">
                  {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white"></span>}
                  <span>{item.topic}</span>
                </div>
              </motion.button>
            );
          })}
        </div>

      </div>
    </section>
  );
}

