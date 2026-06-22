import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SHAPED_BY_DATA, ShapedBlock } from "../data";
import { Sparkles, Calendar, BookOpen, Quote, ChevronDown, Check } from "lucide-react";

export default function ShapedMeSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // High-fidelity image URLs curated from Unsplash that have soft, muted, warm, editorial grain tones (Kinfolk style)
  const imageMap: Record<string, string> = {
    coast: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800", // Soft sandy shore, representing Vizag's coast
    city: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&q=80&w=800", // Green modern tech workspace, representing Bangalore
    cinematic: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=800", // Cinematic soft light film theater, representing movies
    studio: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&q=80&w=800", // Vintage microphone or clean studio, representing podcasts
    workspace: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800", // Minimalist meeting space, representing startups
  };

  const handleToggle = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section
      id="current-chapter"
      className="relative min-h-screen py-24 px-6 md:px-12 bg-[#F7F5F2]"
    >
      {/* Editorial side frame margin */}
      <div className="absolute left-6 md:left-12 top-0 bottom-0 w-[1px] bg-[#171717]/5 pointer-events-none"></div>

      <div className="max-w-6xl lg:pl-16 mx-auto w-full space-y-16">
        
        {/* Header Block */}
        <div className="space-y-4 max-w-2xl border-l-2 border-[#1E40AF]/15 pl-6">
          <p className="text-xs font-sans tracking-[0.3em] text-[#666666] uppercase font-medium">History & Roots</p>
          <h2 className="font-serif text-4xl md:text-6xl text-[#171717] font-normal tracking-tight">
            Things That Shaped Me
          </h2>
          <p className="font-serif italic text-lg md:text-xl text-[#666666]">
            A few things quietly changed the way I see the world.
          </p>
        </div>

        {/* Desktop Editorial Blocks Grid (Hidden on Mobile) */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {SHAPED_BY_DATA.map((block: ShapedBlock, index) => {
            const isExpanded = expandedId === block.id;
            return (
              <motion.div
                id={`shaped-block-${block.id}`}
                key={block.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="group flex flex-col justify-between border border-[#171717]/5 bg-[#F7F5F2]/50 hover:bg-[#F7F5F2] hover:shadow-sm p-6 md:p-8 rounded-sm transition-all duration-500 relative overflow-hidden"
              >
                <div className="space-y-6">
                  {/* Card head: Number & Icon indicator */}
                  <div className="flex justify-between items-baseline pb-4 border-b border-neutral-200">
                    <span className="font-mono text-xs text-[#666666] tracking-wider">
                      [{block.num}]
                    </span>
                    <span className="font-serif italic text-sm text-[#1E40AF]">
                      Chapter
                    </span>
                  </div>

                  {/* Curated Editorial Photo (Kinfolk aesthetic, matching color theme) */}
                  <div className="relative w-full h-44 overflow-hidden rounded-sm filter grayscale hover:grayscale-0 transition-all duration-700 bg-neutral-200 border border-black/5">
                    <img
                      src={imageMap[block.imageSeed]}
                      alt={block.title}
                      className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-[#F7F5F2]/10 mix-blend-multiply"></div>
                  </div>

                  {/* Core Content */}
                  <div className="space-y-2">
                    <h3 className="font-serif italic text-2xl text-[#171717] group-hover:text-[#1E40AF] transition-colors duration-300">
                      {block.title}
                    </h3>
                    <p className="font-sans text-sm text-[#666666] leading-relaxed">
                      {block.description}
                    </p>
                  </div>
                </div>

                {/* Micro interactivity: Expandable notebook folded note */}
                <div className="mt-8 pt-4 border-t border-dashed border-neutral-200">
                  <button
                     id={`toggle-note-${block.id}`}
                     onClick={() => handleToggle(block.id)}
                     className="flex justify-between items-center w-full text-xs font-sans uppercase tracking-wider text-[#171717] hover:text-[#1E40AF] cursor-pointer"
                  >
                     <span>{isExpanded ? "Fold reflection" : "Read handwritten note"}</span>
                     <ChevronDown className={`w-3.5 h-3.5 text-[#171717] transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`} />
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pt-4 text-xs font-serif italic text-[#666666] leading-relaxed border-l border-blue-600/30 pl-3">
                          {block.longerNote}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile Horizontal Journal Swipe Experience (Visible on Mobile Only) */}
        <div className="block md:hidden space-y-6">
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4">
            {SHAPED_BY_DATA.map((block: ShapedBlock) => {
              const isExpanded = expandedId === block.id;
              return (
                <div
                  key={block.id}
                  className="snap-start shrink-0 w-[85vw] max-w-[320px] flex flex-col justify-between border border-[#171717]/10 bg-white p-6 rounded-sm shadow-xs relative"
                >
                  <div className="space-y-4">
                    {/* Card Head */}
                    <div className="flex justify-between items-baseline pb-3 border-b border-neutral-100">
                      <span className="font-mono text-[10px] text-[#666666] tracking-wider">
                        [{block.num}]
                      </span>
                      <span className="font-serif italic text-xs text-[#1E40AF]">
                        Chapter
                      </span>
                    </div>

                    {/* Image */}
                    <div className="relative w-full h-36 overflow-hidden rounded-sm filter grayscale bg-neutral-100 border border-black/5">
                      <img
                        src={imageMap[block.imageSeed]}
                        alt={block.title}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Core Content */}
                    <div className="space-y-1">
                      <h3 className="font-serif italic text-xl text-[#171717]">
                        {block.title}
                      </h3>
                      <p className="font-sans text-xs text-[#666666] leading-relaxed">
                        {block.description}
                      </p>
                    </div>
                  </div>

                  {/* Micro note for Mobile */}
                  <div className="mt-6 pt-3 border-t border-dashed border-neutral-100">
                    <button
                      onClick={() => handleToggle(block.id)}
                      className="flex justify-between items-center w-full text-[10px] font-sans uppercase tracking-wider text-[#171717] hover:text-[#1E40AF]"
                    >
                      <span>{isExpanded ? "Fold reflection" : "Read handwritten note"}</span>
                      <ChevronDown className={`w-3 h-3 text-[#171717] transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`} />
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <p className="pt-3 text-[11px] font-serif italic text-[#666666] leading-relaxed border-l border-blue-600/30 pl-3">
                            {block.longerNote}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              );
            })}
          </div>
          
          {/* Subtle Help Label */}
          <div className="text-center text-[10px] font-mono text-neutral-400 uppercase tracking-widest">
            ← Swipe to read other chapters →
          </div>
        </div>

      </div>
    </section>
  );
}
