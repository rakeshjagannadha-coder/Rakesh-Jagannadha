import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SHAPED_BY_DATA, ShapedBlock } from "../data";
import { ChevronDown } from "lucide-react";

export default function ShapedMeSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // High-fidelity image URLs curated from Unsplash with soft, warm, editorial grain tones (Kinfolk style)
  const imageMap: Record<string, string> = {
    coast: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800", // Vizag's coast
    city: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&q=80&w=800", // Bangalore tech & greenery
    cinematic: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=800", // Cinema & storytelling
    studio: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&q=80&w=800", // Studio & podcasts
    workspace: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800", // Workspace & startups
  };

  const altMap: Record<string, string> = {
    coast: "Ocean coastline representing Visakhapatnam (Vizag), India",
    city: "Urban greenery and city skyline representing Bangalore, India",
    cinematic: "Cinema theater seats representing story-driven films",
    studio: "Recording microphone in a quiet studio representing podcasts",
    workspace: "Modern studio workspace representing startups and building",
  };

  const handleToggle = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section
      id="current-chapter"
      className="relative min-h-0 md:min-h-screen py-10 sm:py-14 md:py-28 px-6 md:px-12 bg-[#FAF8F5]"
    >
      <div className="max-w-6xl lg:pl-16 mx-auto w-full space-y-8 md:space-y-16">
        
        {/* Header Block */}
        <div className="space-y-2.5 md:space-y-3 max-w-2xl border-l-2 border-[#1E40AF]/20 pl-5 md:pl-6">
          <p className="text-xs font-sans tracking-[0.3em] text-[#737373] uppercase font-medium">History & Roots</p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-6xl text-[#171717] font-normal tracking-tight">
            Things That Shaped Me
          </h2>
          <p className="font-serif italic text-base md:text-xl text-[#525252]">
            A few things quietly changed the way I see the world.
          </p>
        </div>

        {/* Desktop Editorial Blocks Grid (Hidden on Mobile) */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SHAPED_BY_DATA.map((block: ShapedBlock, index) => {
            const isExpanded = expandedId === block.id;
            return (
              <motion.div
                id={`shaped-block-${block.id}`}
                key={block.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col justify-between bg-white border border-black/[0.06] hover:border-black/15 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_-6px_rgba(0,0,0,0.06)] p-6 rounded-xl transition-all duration-300 relative overflow-hidden"
              >
                <div className="space-y-5">
                  {/* Card head: Number & Icon indicator */}
                  <div className="flex justify-between items-baseline pb-3 border-b border-black/[0.05]">
                    <span className="font-mono text-xs text-[#737373] tracking-wider font-medium">
                      [{block.num}]
                    </span>
                    <span className="font-serif italic text-sm text-[#1E40AF] font-medium">
                      Chapter
                    </span>
                  </div>

                  {/* Curated Editorial Photo (Kinfolk aesthetic) */}
                  <div className="relative w-full h-44 overflow-hidden rounded-lg bg-neutral-100 border border-black/[0.04]">
                    <img
                      src={imageMap[block.imageSeed]}
                      alt={altMap[block.imageSeed] || block.title}
                      width={800}
                      height={500}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-[#FAF8F5]/10 mix-blend-multiply pointer-events-none"></div>
                  </div>

                  {/* Core Content */}
                  <div className="space-y-1.5">
                    <h3 className="font-serif italic text-2xl text-[#171717] group-hover:text-[#1E40AF] transition-colors duration-250">
                      {block.title}
                    </h3>
                    <p className="font-sans text-sm text-[#525252] leading-relaxed font-light">
                      {block.description}
                    </p>
                  </div>
                </div>

                {/* Micro interactivity: Expandable notebook folded note */}
                <div className="mt-6 pt-3.5 border-t border-dashed border-black/[0.08]">
                  <button
                    id={`toggle-note-${block.id}`}
                    onClick={() => handleToggle(block.id)}
                    className="flex justify-between items-center w-full text-xs font-sans uppercase tracking-wider text-[#171717] hover:text-[#1E40AF] cursor-pointer py-1"
                  >
                    <span className="font-medium">{isExpanded ? "Fold reflection" : "Read handwritten note"}</span>
                    <ChevronDown className={`w-3.5 h-3.5 text-[#171717] transition-transform duration-300 ${isExpanded ? "rotate-180 text-[#1E40AF]" : ""}`} />
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 text-xs font-serif italic text-[#525252] leading-relaxed border-l-2 border-[#1E40AF]/30 pl-3">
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
        <div className="block md:hidden space-y-3">
          <div className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-2 -mx-6 px-6">
            {SHAPED_BY_DATA.map((block: ShapedBlock) => {
              const isExpanded = expandedId === block.id;
              return (
                <div
                  key={block.id}
                  className="snap-center shrink-0 w-[80vw] max-w-[290px] flex flex-col justify-between border border-black/[0.06] bg-white p-4 rounded-xl shadow-xs relative"
                >
                  <div className="space-y-2.5">
                    {/* Card Head */}
                    <div className="flex justify-between items-baseline pb-2 border-b border-black/[0.05]">
                      <span className="font-mono text-[10px] text-[#737373] tracking-wider font-medium">
                        [{block.num}]
                      </span>
                      <span className="font-serif italic text-xs text-[#1E40AF] font-medium">
                        Chapter
                      </span>
                    </div>

                    {/* Image */}
                    <div className="relative w-full h-32 overflow-hidden rounded-lg bg-neutral-100 border border-black/[0.04]">
                      <img
                        src={imageMap[block.imageSeed]}
                        alt={altMap[block.imageSeed] || block.title}
                        width={800}
                        height={500}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Core Content */}
                    <div className="space-y-1">
                      <h3 className="font-serif italic text-lg sm:text-xl text-[#171717]">
                        {block.title}
                      </h3>
                      <p className="font-sans text-xs text-[#525252] leading-relaxed font-light line-clamp-3">
                        {block.description}
                      </p>
                    </div>
                  </div>

                  {/* Micro note for Mobile */}
                  <div className="mt-3.5 pt-2.5 border-t border-dashed border-black/[0.08]">
                    <button
                      onClick={() => handleToggle(block.id)}
                      className="flex justify-between items-center w-full text-[10px] font-sans uppercase tracking-wider text-[#171717] hover:text-[#1E40AF] py-1 cursor-pointer"
                    >
                      <span className="font-medium">{isExpanded ? "Fold reflection" : "Read handwritten note"}</span>
                      <ChevronDown className={`w-3 h-3 text-[#171717] transition-transform duration-300 ${isExpanded ? "rotate-180 text-[#1E40AF]" : ""}`} />
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <p className="pt-2 text-[11px] font-serif italic text-[#525252] leading-relaxed border-l-2 border-[#1E40AF]/30 pl-2.5">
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
          <div className="text-center text-[10px] font-mono text-[#737373] uppercase tracking-widest">
            ← Swipe to read other chapters →
          </div>
        </div>

      </div>
    </section>
  );
}

