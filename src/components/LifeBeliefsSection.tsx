import { useState } from "react";
import { motion } from "motion/react";
import { Plus, Minus } from "lucide-react";
import { LIFE_BELIEFS } from "../data";

export default function LifeBeliefsSection() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleBelief = (idx: number) => {
    setExpandedIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="beliefs-chapter"
      className="relative py-9 sm:py-14 md:py-28 px-4 sm:px-8 md:px-12 bg-[#FAF8F5] border-t border-black/[0.06] scroll-mt-14 md:scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto w-full lg:pl-10 space-y-5 sm:space-y-8 md:space-y-14">
        {/* Section Header */}
        <div className="space-y-1.5 md:space-y-2.5 max-w-xl">
          <p className="text-xs font-mono tracking-widest text-[#595959] uppercase">
            10 · Principles &amp; Beliefs
          </p>
          <h2 className="font-serif text-[28px] sm:text-4xl md:text-5xl text-[#171717] font-normal tracking-tight">
            How I View the World
          </h2>
          <p className="font-sans text-[14.5px] sm:text-base text-[#525252] leading-relaxed">
            Some things I believe in, some things I'm still figuring out. These are a few that matter to me.
          </p>
        </div>

        {/* Mobile Interactive Statement List / Desktop Permanent Monograph */}
        <div className="max-w-3xl divide-y divide-black/[0.08] border-t border-b border-black/[0.08]">
          {LIFE_BELIEFS.map((belief, index) => {
            const isKamKaro = belief.statement.toLowerCase().includes("kam karo");
            const isOpen = expandedIndex === index;
            const meaningId = `belief-meaning-${index}`;

            return (
              <motion.article
                id={`philosophy-thought-${index}`}
                key={belief.statement}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="py-1.5 md:py-8 md:space-y-2.5"
              >
                <h3
                  className={`font-serif leading-tight tracking-tight ${
                    isKamKaro
                      ? "text-[26px] sm:text-4xl italic text-[#1E40AF] font-normal"
                      : "text-[20px] sm:text-3xl text-[#171717] font-normal"
                  }`}
                >
                  {/* Mobile Interactive Disclosure Header */}
                  <button
                    type="button"
                    onClick={() => toggleBelief(index)}
                    aria-expanded={isOpen}
                    aria-controls={meaningId}
                    className="md:hidden w-full min-h-[44px] py-2 flex items-baseline justify-between gap-3 text-left cursor-pointer"
                  >
                    <span className="flex items-baseline gap-2.5 min-w-0">
                      <span className="font-mono text-[11px] tabular-nums text-[#595959] shrink-0">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0">{belief.statement}</span>
                    </span>
                    <span className="shrink-0 text-[#595959] self-center" aria-hidden="true">
                      {isOpen ? <Minus className="w-4 h-4 text-[#1E40AF]" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  {/* Desktop Static Heading */}
                  <span className="hidden md:flex items-baseline gap-4">
                    <span className="font-mono text-xs tabular-nums text-[#595959] shrink-0">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{belief.statement}</span>
                  </span>
                </h3>

                <p
                  id={meaningId}
                  className={`${
                    isOpen ? "block pb-2.5 pt-0.5" : "hidden md:block"
                  } font-sans text-[14px] sm:text-base leading-[1.6] md:leading-[1.7] text-[#525252] pl-6 md:pl-8 max-w-[60ch]`}
                >
                  {belief.meaning}
                </p>
              </motion.article>
            );
          })}
        </div>

        {/* Closing Observation */}
        <blockquote className="max-w-2xl text-[#525252] font-serif italic text-base sm:text-xl leading-relaxed pt-0.5 md:pt-2">
          "Some of my favourite conversations have happened with people I had never met before. On a train, at an airport or just somewhere unexpected. I like how a random conversation can sometimes stay with you."
        </blockquote>
      </div>
    </section>
  );
}
