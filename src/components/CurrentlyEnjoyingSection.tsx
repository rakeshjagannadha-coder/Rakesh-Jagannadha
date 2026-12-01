import { motion } from "motion/react";
import { BookOpen, Headphones, Film, Compass, Rocket, Users } from "lucide-react";
import { CURRENTLY_ENJOYING_ITEMS } from "../data";

const ICON_MAP: Record<string, typeof BookOpen> = {
  Reading: BookOpen,
  Listening: Headphones,
  Watching: Film,
  Exploring: Compass,
  Building: Rocket,
  Meeting: Users,
};

export default function CurrentlyEnjoyingSection() {
  return (
    <section
      id="enjoying-chapter"
      className="relative py-9 sm:py-14 md:py-28 px-4 sm:px-8 md:px-12 bg-[#F3F0EC] border-t border-black/[0.06] scroll-mt-14 md:scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto w-full lg:pl-10 space-y-5 sm:space-y-8 md:space-y-12">
        <div className="space-y-1.5 md:space-y-2.5 max-w-xl">
          <p className="text-xs font-mono tracking-widest text-[#595959] uppercase">
            11 · Snapshot
          </p>
          <h2 className="font-serif text-[28px] sm:text-4xl md:text-5xl text-[#171717] font-normal tracking-tight">
            Currently Enjoying
          </h2>
          <p className="font-serif italic text-base sm:text-xl text-[#525252]">
            A quiet look at where my attention and curiosity are going lately.
          </p>
        </div>

        {/* Monochromatic Visual Collection (2-col on Mobile, 3-col on Desktop) */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4 md:gap-5">
          {CURRENTLY_ENJOYING_ITEMS.map((item, index) => {
            const Icon = ICON_MAP[item.label] || Compass;
            return (
              <motion.div
                id={`enjoy-note-${index}`}
                key={item.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="p-3 sm:p-5 md:p-6 bg-white border border-black/[0.08] rounded-xl shadow-[0_2px_10px_-4px_rgba(0,0,0,0.03)] flex flex-col justify-between gap-2.5 md:gap-4"
              >
                <div className="flex items-start sm:items-center justify-between gap-2 pb-2 md:pb-3 border-b border-black/[0.06]">
                  <p className="font-mono text-[10.5px] sm:text-[11px] md:text-xs text-[#595959] leading-tight">
                    <span className="uppercase tracking-wider text-[#171717] font-medium block sm:inline">
                      {item.label}
                    </span>
                    <span aria-hidden="true" className="hidden sm:inline mx-2 text-[#595959]">·</span>
                    <span>{item.type}</span>
                  </p>
                  <Icon className="w-4 h-4 text-[#595959] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
                </div>

                <p className="font-serif italic text-[16px] sm:text-xl md:text-[22px] text-[#171717] leading-snug">
                  {item.value}
                </p>
              </motion.div>
            );
          })}
        </div>

        <p className="max-w-2xl font-serif text-[15px] sm:text-lg text-[#525252] leading-relaxed italic pt-0.5 md:pt-2">
          "Curiosity has taken me to podcasts, books, communities, and ideas I never planned to explore, but I've realized finding the right source is half the journey."
        </p>
      </div>
    </section>
  );
}
