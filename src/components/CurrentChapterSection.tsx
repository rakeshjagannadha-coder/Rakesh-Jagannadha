import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CURRENT_CHAPTER_NOTE } from "../data";
import { Calendar, ChevronDown } from "lucide-react";

export default function CurrentChapterSection() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section
      id="current-chapter-section"
      className="relative min-h-0 md:min-h-screen py-10 sm:py-14 md:py-24 px-6 md:px-12 bg-[#F7F5F2]"
    >
      {/* Editorial side frame margin */}
      <div className="absolute left-6 md:left-12 top-0 bottom-0 w-[1px] bg-[#171717]/5 pointer-events-none"></div>

      <div className="max-w-4xl lg:pl-16 mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-12 mt-2 md:mt-8">
        
        {/* Left Column: Big Chapter Marker */}
        <div className="lg:col-span-5 space-y-3 md:space-y-6">
          <p className="text-xs font-sans tracking-[0.3em] text-[#666666] uppercase font-medium">Under Assembly</p>
          <h2 className="font-serif text-3xl md:text-6xl text-[#171717] font-normal tracking-tight">
            Current Chapter
          </h2>
          
          {/* Calendar style Launch Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="border-2 border-[#1E40AF]/15 bg-white p-3.5 sm:p-4 md:p-6 rounded-sm shadow-sm space-y-2.5 md:space-y-3 max-w-xs"
          >
            <div className="flex justify-between items-center pb-2 border-b border-neutral-100">
              <span className="text-xs font-sans font-medium text-[#1E40AF]">Status Report</span>
              <Calendar className="w-4 h-4 text-[#1E40AF]" />
            </div>
            <div className="space-y-1">
              <p className="text-lg sm:text-xl md:text-2xl font-serif italic text-neutral-900">
                {CURRENT_CHAPTER_NOTE.targetLaunch}
              </p>
              <p className="text-xs text-[#666666] font-sans">
                Silent building, steady pacing, iterative learning.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Typed Narrative */}
        <div className="lg:col-span-7">
          {/* Mobile Collapse View Wrapper (Mobile only) */}
          <div className="block md:hidden space-y-4">
            <div className="p-4 bg-orange-400/5 border border-orange-400/10 rounded-sm space-y-2">
              <p className="text-xs font-mono uppercase text-[#1E40AF] tracking-wider font-semibold">Active Mode</p>
              <div className="flex gap-4 text-sm font-serif italic text-neutral-800">
                <span>Learning.</span>
                <span className="text-neutral-300">•</span>
                <span>Building.</span>
                <span className="text-neutral-300">•</span>
                <span>Preparing.</span>
              </div>
            </div>

            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="inline-flex items-center gap-2 py-2 px-4 border border-neutral-300 text-xs font-sans uppercase tracking-widest text-[#171717] hover:bg-neutral-100 transition-all rounded-sm cursor-pointer"
            >
              <span>{isExpanded ? "Collapse Narrative" : "Read More"}</span>
              <ChevronDown className={`w-3.5 h-3.5 text-neutral-600 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`} />
            </button>

            <AnimatePresence initial={false}>
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden space-y-6 pt-4 border-t border-neutral-200/60"
                >
                  <p className="font-sans text-sm leading-relaxed text-[#171717]">
                    {CURRENT_CHAPTER_NOTE.paragraph1}
                  </p>

                  <p className="font-sans text-sm leading-relaxed text-[#666666] font-light">
                    {CURRENT_CHAPTER_NOTE.paragraph2}
                  </p>

                  {/* Bullet points */}
                  <div className="space-y-3 py-4 border-t border-b border-neutral-200/60 font-sans text-xs">
                    {CURRENT_CHAPTER_NOTE.details.map((detail, idx) => (
                      <div key={idx} className="flex items-start gap-2.5">
                        <div className="mt-1 w-1.5 h-1.5 rounded-full bg-[#1E40AF]" />
                        <p className="text-[#666666]">{detail}</p>
                      </div>
                    ))}
                  </div>

                  {/* Quote */}
                  <div className="space-y-2 pt-1 font-serif italic text-xl text-[#171717]">
                    <p>"{CURRENT_CHAPTER_NOTE.quote}"</p>
                    <div className="flex items-center gap-1.5 text-xs uppercase tracking-wider font-sans font-medium text-[#1E40AF]">
                      <span className="w-3 h-[1px] bg-[#1E40AF]"></span>
                      <span>{CURRENT_CHAPTER_NOTE.closing}</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Desktop view (Always Visible on Desktop) */}
          <div className="hidden md:block space-y-8 font-sans text-base md:text-lg leading-relaxed text-[#666666] font-light">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-[#171717] font-normal"
            >
              {CURRENT_CHAPTER_NOTE.paragraph1}
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              {CURRENT_CHAPTER_NOTE.paragraph2}
            </motion.p>

            {/* Daily progress points */}
            <div className="space-y-4 py-6 border-t border-b border-neutral-200/60 font-sans text-sm my-6">
              {CURRENT_CHAPTER_NOTE.details.map((detail, idx) => (
                <motion.div
                  id={`detail-row-${idx}`}
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#1E40AF]" />
                  <p className="text-[#666666]">{detail}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="space-y-3 pt-2"
            >
              <p className="font-serif italic text-2xl md:text-3xl text-[#171717] leading-snug">
                "{CURRENT_CHAPTER_NOTE.quote}"
              </p>
              <div className="flex items-center gap-2 text-xs tracking-wider uppercase font-medium text-[#1E40AF]">
                <span className="w-4 h-[1px] bg-[#1E40AF]"></span>
                <span>{CURRENT_CHAPTER_NOTE.closing}</span>
              </div>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
}
