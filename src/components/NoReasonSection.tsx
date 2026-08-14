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
      {/* Editorial side frame margin */}
      <div className="absolute left-6 md:left-12 lg:left-16 top-0 bottom-0 w-[1px] bg-black/[0.05] pointer-events-none"></div>

      <div className="max-w-4xl lg:pl-16 mx-auto w-full space-y-6 md:space-y-14">
        
        {/* Header Block */}
        <div className="space-y-2 md:space-y-3 max-w-2xl border-l-2 border-[#1E40AF]/20 pl-5 md:pl-6">
          <p className="text-xs font-sans tracking-[0.3em] text-[#737373] uppercase font-medium">Lighter Activities</p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-6xl text-[#171717] font-normal tracking-tight">
            Things I Do For No Reason
          </h2>
          <p className="font-serif italic text-sm sm:text-base md:text-xl text-[#525252]">
            Not everything has to become work.
          </p>
        </div>

        {/* Desktop Layout: Column-Staggered List Rows (Hidden on Mobile) */}
        <div className="hidden md:block divide-y divide-black/[0.06] border-t border-b border-black/[0.06] bg-white/60 rounded-xl overflow-hidden shadow-[0_2px_12px_-4px_rgba(0,0,0,0.03)] border border-black/[0.06]">
          {NO_REASON_ITEMS.map((item, index) => (
            <motion.div
              id={`no-reason-row-${index}`}
              key={item}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="group py-5 md:py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all duration-200 hover:bg-white px-6 cursor-default"
            >
              <div className="flex items-center gap-5">
                <span className="font-mono text-xs text-[#1E40AF] font-semibold tracking-wider">
                  0{index + 1}
                </span>
                <span className="font-serif text-2xl md:text-3xl text-[#171717] group-hover:translate-x-1.5 group-hover:text-[#1E40AF] transition-all duration-200">
                  {item}
                </span>
              </div>
              
              <div className="max-w-md md:text-right">
                <p className="font-sans text-xs md:text-sm text-[#737373] group-hover:text-[#525252] font-light italic transition-colors duration-200">
                  {whimsicalSubtexts[item] || "A harmless wandering of the mind."}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile Layout: Accordion (Visible on Mobile Only) */}
        <div className="block md:hidden border border-black/[0.06] bg-white rounded-xl divide-y divide-black/[0.05] overflow-hidden shadow-2xs">
          {NO_REASON_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={`accordion-${item}`} className="p-3 sm:p-4">
                <button
                  onClick={() => handleToggle(index)}
                  className="w-full flex justify-between items-center text-left py-0.5 cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[10px] text-[#1E40AF] font-semibold">
                      0{index + 1}
                    </span>
                    <span className="font-serif text-base text-[#171717] font-medium">
                      {item}
                    </span>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-[#737373] transition-transform duration-300 ${isOpen ? "rotate-180 text-[#1E40AF]" : ""}`} />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="pt-2 pl-6 pr-2 font-sans text-xs text-[#525252] leading-relaxed italic border-l-2 border-[#1E40AF]/30 mt-2">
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
        <div className="flex justify-start text-xs font-serif italic text-[#737373] mt-4 pl-1">
          *Guilt-free curiosity drives the highest learning curves.
        </div>

      </div>
    </section>
  );
}

