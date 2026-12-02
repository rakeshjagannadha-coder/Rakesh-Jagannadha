import { useState } from "react";
import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";

export default function IntroSection() {
  const [isExpanded, setIsExpanded] = useState(false);
  const observations = ["People", "Ideas", "Patterns", "Conversations"];

  return (
    <section
      id="intro"
      className="relative py-10 sm:py-14 md:py-28 px-4 sm:px-8 md:px-12 bg-[#FAF8F5] border-t border-black/[0.06] scroll-mt-14 md:scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto w-full lg:pl-10 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-14 items-start">
        {/* Left Column */}
        <div className="lg:col-span-5 space-y-2 md:space-y-3">
          <p className="text-xs font-mono tracking-widest text-[#595959] uppercase">
            02 · About Me
          </p>
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif italic text-[28px] sm:text-4xl md:text-5xl text-[#171717] leading-[1.08] tracking-tight"
          >
            Not Fully Introverted.
            <br />
            <span className="text-[#595959]">Not Fully Extroverted.</span>
          </motion.h2>
        </div>

        {/* Right Column Essay: Short Discovery Preview + Accessible Mobile Disclosure; Always Expanded on Desktop */}
        <div className="lg:col-span-7 max-w-[62ch] space-y-3 md:space-y-6 font-sans text-[15px] sm:text-[17px] leading-[1.6] md:leading-[1.7] text-[#525252]">
          <p>I'm quiet around people who don't match my wavelength.</p>

          <p className="text-[#171717] font-medium">
            But give me the right conversation and suddenly I'm the guy talking non-stop.
          </p>

          <div
            id="intro-full-story"
            className={`${isExpanded ? "block" : "hidden md:block"} space-y-3.5 md:space-y-6 pt-1 md:pt-0`}
          >
            <p>
              I love talking about startups, business, branding, money, ideas, movies, technology, and things that make people think.
            </p>

            <p>
              I spend a lot of time observing. I usually ask far more questions than I answer.
            </p>

            {/* Constants Strip */}
            <div className="py-3 md:py-4 border-t border-b border-black/[0.08] grid grid-cols-2 md:flex md:flex-wrap md:items-baseline gap-x-4 gap-y-1.5 md:gap-x-5 md:gap-y-2.5 text-sm">
              <span className="col-span-2 md:w-auto font-mono text-xs uppercase tracking-wider text-[#595959] md:mr-1">
                Always on my mind
              </span>
              {observations.map((item, index) => (
                <div key={item} className="inline-flex items-baseline gap-2">
                  <span className="font-mono text-xs tabular-nums text-[#595959]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-serif italic text-base md:text-lg text-[#171717]">{item}</span>
                </div>
              ))}
            </div>

            <blockquote className="font-serif italic text-xl sm:text-2xl md:text-3xl text-[#171717] pt-1 md:pt-2 leading-snug">
              "Most of the things I've built or cared about started with a simple question I couldn't stop thinking about."
            </blockquote>
          </div>

          <div className="md:hidden pt-1">
            <button
              type="button"
              aria-expanded={isExpanded}
              aria-controls="intro-full-story"
              onClick={() => setIsExpanded((prev) => !prev)}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full border border-black/[0.1] bg-white hover:border-[#1E40AF]/40 text-xs font-mono uppercase tracking-wider text-[#171717] transition-colors cursor-pointer"
            >
              <span>{isExpanded ? "Show less" : "Read more about me"}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#1E40AF] transition-transform duration-200 ${
                  isExpanded ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
