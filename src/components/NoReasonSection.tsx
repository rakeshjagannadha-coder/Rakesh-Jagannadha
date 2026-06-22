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
      className="relative min-h-[60vh] md:min-h-screen py-12 md:py-24 px-6 md:px-12 bg-[#F7F5F2]"
    >
      {/* Editorial side frame margin */}
      <div className="absolute left-6 md:left-12 top-0 bottom-0 w-[1px] bg-[#171717]/5 pointer-events-none"></div>

      <div className="max-w-4xl lg:pl-16 mx-auto w-full space-y-10 md:space-y-16">
        
        {/* Header Block */}
        <div className="space-y-2 md:space-y-4 max-w-2xl border-l border-neutral-300 pl-6">
          <p className="text-xs font-sans tracking-[0.3em] text-[#666666] uppercase font-medium">Lighter Activities</p>
          <h2 className="font-serif text-3xl md:text-6xl text-[#171717] font-normal tracking-tight">
            Things I Do For No Reason
          </h2>
          <p className="font-serif italic text-base md:text-lg text-[#666666]">
            Not everything has to become work.
          </p>
        </div>

        {/* Desktop Layout: Column-Staggered List Rows (Hidden on Mobile) */}
        <div className="hidden md:block divide-y divide-neutral-200 border-t border-b border-neutral-200">
          {NO_REASON_ITEMS.map((item, index) => (
            <motion.div
              id={`no-reason-row-${index}`}
              key={item}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              className="group py-6 md:py-8 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors duration-300 hover:bg-neutral-100/50 px-4 -mx-4 rounded-sm"
            >
              <div className="flex items-center gap-6">
                <span className="font-mono text-xs text-[#1E40AF] font-semibold">
                  0{index + 1}
                </span>
                <span className="font-serif text-2xl md:text-3xl text-[#171717] group-hover:translate-x-2 transition-transform duration-300">
                  {item}
                </span>
              </div>
              
              <div className="max-w-md md:text-right">
                <p className="font-sans text-xs md:text-sm text-[#666666] font-light italic">
                  {whimsicalSubtexts[item] || "A harmless wandering of the mind."}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile Layout: Accordion (Visible on Mobile Only) */}
        <div className="block md:hidden border-t border-b border-neutral-200 divide-y divide-neutral-200">
          {NO_REASON_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={`accordion-${item}`} className="py-4">
                <button
                  onClick={() => handleToggle(index)}
                  className="w-full flex justify-between items-center text-left py-1"
                >
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-[10px] text-[#1E40AF]">
                      0{index + 1}
                    </span>
                    <span className="font-serif text-lg text-[#171717] font-medium">
                      {item}
                    </span>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-neutral-400 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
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
                      <p className="pt-2 pl-8 pr-4 font-sans text-xs text-[#666666] leading-relaxed italic">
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
        <div className="flex justify-start text-xs font-serif italic text-neutral-400 mt-4">
          *Guilt-free curiosity drives the highest learning curves.
        </div>

      </div>
    </section>
  );
}
