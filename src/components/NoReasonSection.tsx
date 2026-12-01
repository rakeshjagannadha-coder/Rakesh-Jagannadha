import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  PenTool,
  SlidersHorizontal,
  Film,
  Camera,
  Video,
  Cpu,
  Wrench,
  Compass,
  Plus,
  Minus,
} from "lucide-react";
import { NO_REASON_ITEMS } from "../data";

const ACTIVITY_ICONS = [
  PenTool,
  SlidersHorizontal,
  Film,
  Camera,
  Video,
  Cpu,
  Wrench,
  Compass,
];

export default function NoReasonSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeItem = activeIndex !== null ? NO_REASON_ITEMS[activeIndex] : null;

  return (
    <section
      id="no-reason"
      className="relative py-10 sm:py-14 md:py-28 px-4 sm:px-8 md:px-12 bg-[#F7F5F2] border-t border-black/[0.06] scroll-mt-14 md:scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto w-full lg:pl-10 space-y-5 sm:space-y-8 md:space-y-12">
        {/* Header Block */}
        <div className="space-y-1.5 md:space-y-2.5 max-w-2xl">
          <p className="text-xs font-mono tracking-widest text-[#595959] uppercase">
            05 · Unscheduled Curiosity
          </p>
          <h2 className="font-serif text-[28px] sm:text-4xl md:text-5xl text-[#171717] font-normal tracking-tight">
            Things I Do For No Reason
          </h2>
          <p className="font-sans text-[14.5px] sm:text-base text-[#525252] leading-relaxed">
            Not everything has to become work. Some things exist purely for the joy of craft and observation.
          </p>
        </div>

        {/* Mobile 2-Column Visual Activity Tiles (Hidden md+ where desktop ledger renders) */}
        <div className="md:hidden space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {NO_REASON_ITEMS.map((item, index) => {
              const Icon = ACTIVITY_ICONS[index % ACTIVITY_ICONS.length];
              const isSelected = activeIndex === index;

              return (
                <button
                  key={item.activity}
                  type="button"
                  aria-expanded={isSelected}
                  aria-controls="no-reason-mobile-note"
                  onClick={() => setActiveIndex((prev) => (prev === index ? null : index))}
                  className={`min-h-[68px] text-left p-3 rounded-xl border transition-colors flex flex-col justify-between gap-2 cursor-pointer ${
                    isSelected
                      ? "bg-white border-[#1E40AF]/40 shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
                      : "bg-white/70 border-black/[0.08] hover:bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="flex items-center gap-1.5">
                      <Icon
                        className={`w-3.5 h-3.5 ${isSelected ? "text-[#1E40AF]" : "text-[#595959]"}`}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-[11px] tabular-nums text-[#595959]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </span>
                    {isSelected ? (
                      <Minus className="w-3.5 h-3.5 text-[#1E40AF]" aria-hidden="true" />
                    ) : (
                      <Plus className="w-3.5 h-3.5 text-[#595959]" aria-hidden="true" />
                    )}
                  </div>

                  <span
                    className={`font-serif italic text-[17px] leading-tight ${
                      isSelected ? "text-[#1E40AF]" : "text-[#171717]"
                    }`}
                  >
                    {item.activity}
                  </span>
                </button>
              );
            })}
          </div>

          <AnimatePresence initial={false}>
            {activeItem && activeIndex !== null && (
              <motion.div
                id="no-reason-mobile-note"
                key={activeItem.activity}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-xl border border-black/[0.08] bg-white p-4 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-serif italic text-xl text-[#171717]">
                    {activeItem.activity}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(null)}
                    className="min-h-[44px] px-2 text-xs font-mono uppercase tracking-wider text-[#595959] hover:text-[#171717] cursor-pointer"
                  >
                    Close
                  </button>
                </div>
                <p className="font-sans text-[14.5px] text-[#525252] leading-relaxed">
                  {activeItem.note}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Desktop Editorial Ledger (Preserved 100% Unchanged) */}
        <div className="hidden md:block border-t border-black/[0.08]">
          {NO_REASON_ITEMS.map((item, index) => (
            <motion.div
              id={`no-reason-row-${index}`}
              key={item.activity}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: index * 0.03, ease: [0.16, 1, 0.3, 1] }}
              className="py-5 border-b border-black/[0.08] grid grid-cols-12 gap-8 items-baseline"
            >
              <div className="col-span-5 flex items-baseline gap-4">
                <span className="font-mono text-xs tabular-nums text-[#595959] shrink-0">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-serif italic text-2xl text-[#171717]">
                  {item.activity}
                </span>
              </div>

              <p className="col-span-7 font-sans text-base text-[#525252] leading-relaxed">
                {item.note}
              </p>
            </motion.div>
          ))}
        </div>

        <p className="font-serif italic text-sm sm:text-base text-[#595959]">
          *Guilt-free curiosity drives the deepest learning curves.
        </p>
      </div>
    </section>
  );
}
