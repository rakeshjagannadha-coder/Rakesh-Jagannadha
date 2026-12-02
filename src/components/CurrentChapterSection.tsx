import { useState } from "react";
import { motion } from "motion/react";
import { CURRENT_CHAPTER_NOTE } from "../data";

export default function CurrentChapterSection() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section
      id="current-chapter-section"
      className="relative py-9 sm:py-14 md:py-28 px-4 sm:px-8 md:px-12 border-t scroll-mt-14 md:scroll-mt-20"
      style={{
        backgroundColor: "var(--midnight-alt-bg, #F7F5F2)",
        borderColor: "var(--midnight-border, rgba(0, 0, 0, 0.06))",
      }}
    >
      <div className="max-w-6xl mx-auto w-full lg:pl-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-14 items-start">
        {/* Left Column */}
        <div className="lg:col-span-5 space-y-3.5 md:space-y-6">
          <div className="space-y-1.5 md:space-y-2.5">
            <p
              className="text-xs font-mono tracking-widest uppercase"
              style={{ color: "var(--midnight-muted, #595959)" }}
            >
              07 · Right Now
            </p>
            <h2
              className="font-serif text-[28px] sm:text-4xl md:text-5xl font-normal tracking-tight"
              style={{ color: "var(--midnight-ink, #171717)" }}
            >
              Current Chapter
            </h2>
          </div>

          <div className="rounded-xl border border-black/[0.08] bg-white p-4 md:p-6 space-y-1.5 md:space-y-2.5 md:max-w-sm shadow-[0_2px_10px_-4px_rgba(0,0,0,0.03)]">
            <p className="text-[11px] md:text-xs font-mono uppercase tracking-wider text-[#595959]">
              At the moment
            </p>
            <p className="text-xl md:text-2xl font-serif italic text-[#171717]">
              {CURRENT_CHAPTER_NOTE.focusHeading}
            </p>
            <p className="text-[14px] md:text-[15px] text-[#525252] leading-relaxed">
              {CURRENT_CHAPTER_NOTE.focusCaption}
            </p>
          </div>
        </div>

        {/* Right Column Narrative */}
        <div
          className="lg:col-span-7 max-w-[62ch] space-y-3.5 md:space-y-6 font-sans text-[15px] sm:text-[17px] leading-[1.6] md:leading-[1.7]"
          style={{ color: "var(--midnight-secondary, #525252)" }}
        >
          <p className="font-medium" style={{ color: "var(--midnight-ink, #171717)" }}>
            {CURRENT_CHAPTER_NOTE.paragraph1}
          </p>

          <div
            id="current-chapter-more"
            className={isExpanded ? "space-y-3.5 md:space-y-6" : "hidden md:block md:space-y-6"}
          >
            <p>{CURRENT_CHAPTER_NOTE.paragraph2}</p>

            {/* Daily Focus Items */}
            <div
              className="space-y-2 md:space-y-3 py-3.5 md:py-5 border-t border-b text-[14.5px] sm:text-base"
              style={{ borderColor: "var(--midnight-divider, rgba(0, 0, 0, 0.08))" }}
            >
              {CURRENT_CHAPTER_NOTE.details.map((detail, idx) => (
                <motion.div
                  id={`detail-row-${idx}`}
                  key={idx}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="flex items-baseline gap-3 md:gap-4"
                  style={{ color: "var(--midnight-ink, #171717)" }}
                >
                  <span
                    className="font-mono text-xs tabular-nums shrink-0"
                    style={{ color: "var(--midnight-muted, #595959)" }}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <p
                    className="leading-snug md:leading-relaxed"
                    style={{ color: "var(--midnight-secondary, #525252)" }}
                  >
                    {detail}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="space-y-1.5 md:space-y-2 pt-0.5 md:pt-1">
              <blockquote
                className="font-serif italic text-xl sm:text-2xl md:text-3xl leading-snug"
                style={{ color: "var(--midnight-ink, #171717)" }}
              >
                "{CURRENT_CHAPTER_NOTE.quote}"
              </blockquote>
              <p
                className="font-mono text-xs uppercase tracking-wider"
                style={{ color: "var(--midnight-accent, #1E40AF)" }}
              >
                — {CURRENT_CHAPTER_NOTE.closing}
              </p>
            </div>
          </div>

          {/* Mobile Disclosure Toggle */}
          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-expanded={isExpanded}
            aria-controls="current-chapter-more"
            className="md:hidden inline-flex items-center gap-2 min-h-[44px] font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer"
            style={{ color: "var(--midnight-accent, #1E40AF)" }}
          >
            <span>{isExpanded ? "Show less" : "Read the full note"}</span>
            <span aria-hidden="true">{isExpanded ? "↑" : "↓"}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
