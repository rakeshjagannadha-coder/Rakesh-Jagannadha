import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { RABBIT_HOLE_TOPICS, RabbitHoleTopic } from "../data";
import { Sparkles, ArrowRight, Quote } from "lucide-react";

export default function RabbitHolesSection() {
  const [selectedTopic, setSelectedTopic] = useState<RabbitHoleTopic>(RABBIT_HOLE_TOPICS[1]); // Default to 'Branding'

  return (
    <section
      id="curiosities-chapter"
      className="relative min-h-[60vh] md:min-h-screen py-12 md:py-24 px-6 md:px-12 bg-[#F7F5F2]"
    >
      {/* Editorial side frame margin */}
      <div className="absolute left-6 md:left-12 top-0 bottom-0 w-[1px] bg-[#171717]/5 pointer-events-none"></div>

      <div className="max-w-6xl lg:pl-16 mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-12 items-center">
        
        {/* Left Column (or Single Column on Mobile): Title, Subtitle, and Dynamic Note */}
        <div className="lg:col-span-5 space-y-4 md:space-y-8 lg:sticky lg:top-24">
          <div className="space-y-2 md:space-y-4">
            <p className="text-xs font-sans tracking-[0.3em] text-[#666666] uppercase font-medium">Curiosity Engine</p>
            <h2 className="font-serif text-3xl md:text-6xl text-[#171717] font-normal tracking-tight">
              Rabbit Holes
            </h2>
            <p className="font-serif italic text-base md:text-lg text-[#666666]">
              Things I keep finding myself thinking about.
            </p>
          </div>

          {/* Mobile Only: Horizontal Scrolling Chip Row (Hidden on Desktop) */}
          <div className="flex md:hidden overflow-x-auto scrollbar-hide py-3 gap-2 border-t border-b border-neutral-200/60 w-full whitespace-nowrap">
            {RABBIT_HOLE_TOPICS.map((item: RabbitHoleTopic) => {
              const isSelected = selectedTopic.topic === item.topic;
              return (
                <button
                  key={`mobile-${item.topic}`}
                  onClick={() => setSelectedTopic(item)}
                  className={`inline-block py-1.5 px-4 rounded-full border text-xs font-sans transition-all duration-300 ${
                    isSelected
                      ? "bg-[#1E40AF] text-[#F7F5F2] border-[#1E40AF] px-5 shadow-xs"
                      : "bg-[#F3F0EC] text-[#171717] border-neutral-350"
                  }`}
                >
                  <span className="flex items-center gap-1">
                    {isSelected && <span className="w-1 h-1 rounded-full bg-white"></span>}
                    {item.topic}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Dynamic Memo Pad that mimics a physical paper clipping (Compact on Mobile) */}
          <div className="relative border border-[#171717]/10 bg-white/40 p-4 md:p-8 rounded-sm shadow-sm min-h-[160px] md:min-h-[220px] flex flex-col justify-between overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-[#1E40AF]/15"></div>
            
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedTopic.topic}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.3 }}
                className="space-y-2 md:space-y-4"
              >
                <div className="flex items-center gap-2 md:gap-3">
                  <span className="w-1.5 h-1.5 bg-[#1E40AF] rounded-full"></span>
                  <p className="text-[10px] md:text-xs font-mono uppercase tracking-widest text-[#1E40AF]">
                    Annotation
                  </p>
                </div>
                
                <h3 className="font-serif text-xl md:text-2xl italic text-[#171717]">
                  {selectedTopic.topic}
                </h3>
                
                <p className="font-sans text-xs md:text-base text-[#666666] leading-relaxed font-light">
                  "{selectedTopic.note}"
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="pt-2 border-t border-neutral-200/60 mt-2 md:mt-4 text-[10px] md:text-[11px] font-mono text-neutral-400 flex justify-between">
              <span>Rakesh's Notebook</span>
              <span className="hidden md:inline">Tap tags to explore</span>
              <span className="inline md:hidden">Swipe row for more topics</span>
            </div>
          </div>
        </div>

        {/* Right Column: Floating Editorial Tag List (Hidden on Mobile) */}
        <div className="hidden lg:col-span-7 md:flex flex-wrap gap-3 md:gap-4 justify-start items-center">
          {RABBIT_HOLE_TOPICS.map((item: RabbitHoleTopic, index) => {
            const isSelected = selectedTopic.topic === item.topic;
            return (
              <motion.button
                id={`tag-${index}`}
                key={item.topic}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.03 }}
                onClick={() => setSelectedTopic(item)}
                onMouseEnter={() => setSelectedTopic(item)}
                className={`py-2 px-4 rounded-full border text-xs md:text-sm font-sans transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? "bg-[#1E40AF] text-[#F7F5F2] border-[#1E40AF] px-6 shadow-sm"
                    : "bg-[#F7F5F2] hover:bg-neutral-200 text-[#171717] border-neutral-300/60"
                }`}
              >
                <div className="flex items-center gap-1.5">
                  {isSelected && <span className="w-1 h-1 rounded-full bg-white animate-ping"></span>}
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
