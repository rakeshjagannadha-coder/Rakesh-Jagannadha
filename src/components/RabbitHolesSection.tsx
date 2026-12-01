import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { RABBIT_HOLE_TOPICS, RabbitHoleTopic } from "../data";
import MobileBottomSheet from "./MobileBottomSheet";

export default function RabbitHolesSection() {
  const [selectedIndex, setSelectedIndex] = useState<number>(1); // 'Branding'
  const [isMobileSheetOpen, setIsMobileSheetOpen] = useState(false);

  const selectedTopic: RabbitHoleTopic = RABBIT_HOLE_TOPICS[selectedIndex];

  const handleSelectTopic = (index: number) => {
    setSelectedIndex(index);
    if (window.innerWidth < 1024) {
      setIsMobileSheetOpen(true);
    }
  };

  return (
    <section
      id="curiosities-chapter"
      className="relative py-10 sm:py-14 md:py-28 px-4 sm:px-8 md:px-12 bg-[#FAF8F5] border-t border-black/[0.06] scroll-mt-14 md:scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto w-full lg:pl-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-14 items-start">
        {/* Left Column: Header + Desktop Sticky Field Note */}
        <div className="lg:col-span-5 space-y-4 lg:space-y-6 lg:sticky lg:top-24">
          <div className="space-y-1.5 lg:space-y-2.5">
            <p className="text-xs font-mono tracking-widest text-[#595959] uppercase">
              04 · Recurring Questions
            </p>
            <h2 className="font-serif text-[28px] sm:text-4xl md:text-5xl text-[#171717] font-normal tracking-tight">
              Rabbit Holes
            </h2>
            <p className="font-sans text-[14.5px] sm:text-base text-[#525252] leading-relaxed max-w-md">
              Recurring themes, mental models, and ideas I find myself dissecting late into the night.
            </p>
          </div>

          {/* Desktop Field Note Card (Hidden below lg; mobile uses clean selector -> BottomSheet) */}
          <div
            aria-live="polite"
            aria-atomic="true"
            className="hidden lg:block rounded-xl border border-black/[0.08] bg-white p-7 shadow-[0_4px_20px_-6px_rgba(0,0,0,0.04)] space-y-4"
          >
            <div className="flex items-center justify-between border-b border-black/[0.06] pb-3 text-xs font-mono uppercase tracking-wider text-[#595959]">
              <span>Field Note</span>
              <span>{selectedTopic.topic}</span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedTopic.topic}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-3"
              >
                <h3 className="font-serif italic text-3xl text-[#171717] leading-tight">
                  {selectedTopic.topic}
                </h3>
                <p className="font-sans text-base leading-[1.7] text-[#525252]">
                  "{selectedTopic.note}"
                </p>
              </motion.div>
            </AnimatePresence>

            <p className="pt-3 border-t border-black/[0.06] text-xs font-mono text-[#595959]">
              Select a topic on the right to read notes
            </p>
          </div>
        </div>

        {/* Right Column: Compact 2-Column Topic Selector on Mobile/Tablet, Vertical Ledger on Desktop */}
        <div
          aria-label="Rabbit hole topics"
          className="lg:col-span-7 grid grid-cols-2 lg:grid-cols-1 gap-1.5 lg:gap-0 lg:border-t lg:border-black/[0.08]"
        >
          {RABBIT_HOLE_TOPICS.map((item: RabbitHoleTopic, index) => {
            const isSelected = selectedIndex === index;

            return (
              <div key={item.topic} className="lg:border-b lg:border-black/[0.08]">
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelectTopic(index)}
                  className={`w-full h-full min-h-[44px] lg:min-h-[52px] text-left px-3 py-2 lg:py-3.5 lg:px-5 rounded-lg lg:rounded-none border lg:border-0 transition-colors flex items-center justify-between gap-2 lg:gap-4 cursor-pointer group ${
                    isSelected
                      ? "bg-white border-[#1E40AF]/35 shadow-[0_1px_4px_rgba(0,0,0,0.04)] lg:shadow-none"
                      : "bg-white/60 lg:bg-transparent border-black/[0.07] hover:bg-white lg:hover:bg-white/60"
                  }`}
                >
                  <span className="flex items-baseline gap-2 lg:gap-5 min-w-0">
                    <span className="font-mono text-[11px] lg:text-xs tabular-nums text-[#595959] shrink-0">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`font-serif italic text-[16px] sm:text-lg lg:text-2xl leading-tight transition-colors ${
                        isSelected ? "text-[#1E40AF]" : "text-[#171717] group-hover:text-[#1E40AF]"
                      }`}
                    >
                      {item.topic}
                    </span>
                  </span>

                  <span className="hidden lg:inline text-xs font-mono uppercase tracking-wider text-[#595959] shrink-0">
                    {isSelected ? "Reading" : "Read"}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile & Tablet Field Note Bottom Sheet */}
      <MobileBottomSheet
        isOpen={isMobileSheetOpen}
        onClose={() => setIsMobileSheetOpen(false)}
        titleId="rabbit-hole-sheet-title"
        kicker={`Field Note · ${String(selectedIndex + 1).padStart(2, "0")} / ${String(RABBIT_HOLE_TOPICS.length).padStart(2, "0")}`}
        title={selectedTopic.topic}
        footer={
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() =>
                setSelectedIndex((prev) => (prev - 1 + RABBIT_HOLE_TOPICS.length) % RABBIT_HOLE_TOPICS.length)
              }
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3 text-xs font-mono uppercase tracking-wider text-[#171717] hover:text-[#1E40AF] cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>Previous</span>
            </button>

            <span className="font-mono text-xs tabular-nums text-[#595959]">
              {String(selectedIndex + 1).padStart(2, "0")} / {String(RABBIT_HOLE_TOPICS.length).padStart(2, "0")}
            </span>

            <button
              type="button"
              onClick={() => setSelectedIndex((prev) => (prev + 1) % RABBIT_HOLE_TOPICS.length)}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3 text-xs font-mono uppercase tracking-wider text-[#1E40AF] cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        }
      >
        <p className="font-sans text-[16px] leading-[1.7] text-[#525252] pt-1">
          "{selectedTopic.note}"
        </p>
      </MobileBottomSheet>
    </section>
  );
}
