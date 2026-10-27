import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CURRENT_CHAPTER_NOTE } from "../data";
import { Calendar, ChevronDown } from "lucide-react";

export default function CurrentChapterSection() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section
      id="current-chapter-section"
      className="relative min-h-0 md:min-h-screen py-16 sm:py-20 md:py-32 px-6 md:px-14 bg-[#F7F5F2] border-t border-black/[0.06]"
    >
      <div className="max-w-4xl lg:pl-12 mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-14 items-start">
        
        {/* Left Column: Big Chapter Marker */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[#6B7280]">
              <span>05</span>
              <span aria-hidden="true" className="text-black/20">·</span>
              <span>Present Focus</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#121212] font-normal tracking-tight">
              Current Chapter
            </h2>
          </div>
          
          {/* Calendar style Launch Card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="border border-black/[0.08] bg-white p-5 sm:p-6 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.03)] space-y-3 max-w-xs"
          >
            <div className="flex justify-between items-center pb-3 border-b border-black/[0.06] text-xs font-mono uppercase tracking-wider text-[#6B7280]">
              <span>Milestone</span>
              <Calendar className="w-3.5 h-3.5 text-[#1D4ED8]" />
            </div>
            <div className="space-y-1">
              <p className="text-xl sm:text-2xl font-serif italic text-[#121212]">
                {CURRENT_CHAPTER_NOTE.targetLaunch}
              </p>
              <p className="text-xs text-[#525252] font-sans font-light leading-relaxed">
                Quiet building, deliberate pacing, continuous market research.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Typed Narrative */}
        <div className="lg:col-span-7 space-y-8 font-sans text-sm sm:text-base md:text-lg leading-relaxed text-[#525252] font-light">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-[#121212] font-normal"
          >
            {CURRENT_CHAPTER_NOTE.paragraph1}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {CURRENT_CHAPTER_NOTE.paragraph2}
          </motion.p>

          {/* Daily progress points */}
          <div className="space-y-3.5 py-6 border-t border-b border-black/[0.06] font-sans text-sm my-6">
            {CURRENT_CHAPTER_NOTE.details.map((detail, idx) => (
              <motion.div
                id={`detail-row-${idx}`}
                key={idx}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.15 + idx * 0.08 }}
                className="flex items-baseline gap-3 text-[#404040]"
              >
                <span className="font-mono text-xs text-[#9CA3AF] shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <p className="leading-relaxed">{detail}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="space-y-2 pt-2"
          >
            <p className="font-serif italic text-2xl md:text-3xl text-[#121212] leading-snug">
              "{CURRENT_CHAPTER_NOTE.quote}"
            </p>
            <p className="font-mono text-xs uppercase tracking-widest text-[#1D4ED8] pt-1">
              — {CURRENT_CHAPTER_NOTE.closing}
            </p>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
