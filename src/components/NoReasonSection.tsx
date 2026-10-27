import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { NO_REASON_ITEMS } from "../data";
import { ChevronDown } from "lucide-react";

export default function NoReasonSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Personal companion sub-texts representing whimsical creative annotations
  const whimsicalSubtexts: Record<string, string> = {
    "I design.": "Pushing pixels to find visual rhythm. It satisfies the need for structural beauty.",
    "I edit photos.": "Playing with temperature and grains. Turning simple mobile snapshots into cinematic stills.",
    "I edit videos.": "Synthesizing speed, rhythm, and acoustic frames to match standard memory clips.",
    "I click photos.": "Stealing split seconds of golden rays. Capturing people when they are looking away.",
    "I shoot videos.": "Framing wide-angle street scenes. Testing how slow panning tells quiet stories.",
    "I experiment with AI tools.": "Playing with generative canvases. Discovering what models understand and where they break.",
    "I build random things.": "Writing non-commercial scripts or notebooks. Doing things just to see if I can satisfy a curios hint.",
    "I follow curiosities.": "Wandering down Wikipedia links, reading historical maps, observing silent business patterns."
  };

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="no-reason"
      className="relative min-h-0 md:min-h-screen py-10 sm:py-14 md:py-28 px-6 md:px-12 bg-[#FAF8F5]"
    >
      <div className="max-w-4xl lg:pl-16 mx-auto w-full space-y-6 md:space-y-14">
        
        {/* Header Block */}
        <div className="space-y-2 max-w-2xl border-b border-black/[0.06] pb-6">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[#6B7280]">
            <span>07</span>
            <span aria-hidden="true" className="text-black/20">·</span>
            <span>Unscheduled Play</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#121212] font-normal tracking-tight">
            Things I Do For No Reason
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#525252] font-light leading-relaxed">
            Not everything has to become work. Some things exist purely for the joy of craft and observation.
          </p>
        </div>

        {/* Desktop Layout: Column-Staggered List Rows */}
        <div className="hidden md:block divide-y divide-black/[0.06] border-t border-b border-black/[0.06] bg-white shadow-[0_4px_20px_-4px_rgba(0,0,0,0.03)] border border-black/[0.08]">
          {NO_REASON_ITEMS.map((item, index) => (
            <motion.div
              id={`no-reason-row-${index}`}
              key={item}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.03, ease: [0.16, 1, 0.3, 1] }}
              className="group py-5 flex items-center justify-between gap-6 transition-colors duration-150 hover:bg-[#FAF8F5] px-6 cursor-default"
            >
              <div className="flex items-baseline gap-5">
                <span className="font-mono text-xs text-[#9CA3AF] tracking-wider shrink-0">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-serif italic text-2xl text-[#121212] group-hover:text-[#1D4ED8] transition-colors">
                  {item}
                </span>
              </div>
              
              <div className="max-w-md text-right">
                <p className="font-sans text-xs sm:text-sm text-[#6B7280] font-light">
                  {whimsicalSubtexts[item] || "A harmless wandering of the mind."}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile Layout: Accordion (Clean) */}
        <div className="block md:hidden border border-black/[0.08] bg-white divide-y divide-black/[0.05] shadow-2xs">
          {NO_REASON_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={`accordion-${item}`} className="p-4">
                <button
                  onClick={() => handleToggle(index)}
                  className="w-full flex justify-between items-center text-left cursor-pointer"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[11px] text-[#9CA3AF]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-serif italic text-lg text-[#121212]">
                      {item}
                    </span>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-[#6B7280] transition-transform duration-300 ${isOpen ? "rotate-180 text-[#1D4ED8]" : ""}`} />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 pl-6 font-sans text-xs text-[#525252] leading-relaxed border-t border-black/[0.04] mt-3 font-light">
                        {whimsicalSubtexts[item] || "A harmless wandering of the mind."}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Handcrafted sign off */}
        <div className="text-xs font-serif italic text-[#6B7280] pt-2">
          *Guilt-free curiosity drives the deepest learning curves.
        </div>

      </div>
    </section>
  );
}

