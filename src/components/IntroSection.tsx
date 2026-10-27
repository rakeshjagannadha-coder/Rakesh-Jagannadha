import { motion } from "motion/react";

export default function IntroSection() {
  const observations = ["People.", "Ideas.", "Patterns.", "Conversations."];

  return (
    <section
      id="intro"
      className="relative min-h-0 md:min-h-screen flex flex-col justify-center px-6 py-10 sm:py-14 md:px-12 md:py-28 bg-[#FAF8F5]"
    >
      <div className="max-w-4xl lg:pl-16 mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-14 items-start">
        
        {/* Left Column: Bold Editorial Title */}
        <div className="lg:col-span-5 space-y-2 md:space-y-4">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="text-xs font-sans tracking-[0.3em] text-[#737373] uppercase font-medium"
          >
            Philosophy
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif italic text-3xl sm:text-4xl md:text-5xl text-[#171717] leading-[1.1] tracking-tight"
          >
            Not Fully Introverted.<br />
            <span className="text-[#737373]">Not Fully Extroverted.</span>
          </motion.h2>
        </div>

        {/* Right Column: Editorial Essay */}
        <div className="lg:col-span-7 space-y-4 md:space-y-7 font-sans text-sm sm:text-base md:text-lg leading-relaxed text-[#525252] font-light">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            I'm quiet around people who don't match my wavelength.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-[#171717] font-normal"
          >
            But give me the right conversation and suddenly I'm the guy talking non-stop.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            I love talking about startups, business, branding, money, ideas, movies, technology, and things that make people think.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            I spend a lot of time observing. I usually ask far more questions than I answer.
          </motion.p>

          {/* Observations editorial strip */}
          <div className="py-4 border-t border-b border-black/[0.06] flex flex-wrap items-center gap-x-6 sm:gap-x-8 gap-y-3 font-mono text-xs text-[#121212]">
            <span className="text-[#6B7280] text-[10px] uppercase tracking-widest mr-1">Constants</span>
            {observations.map((item, index) => (
              <div key={item} className="flex items-center gap-2">
                <span className="text-[#9CA3AF] text-[11px]">0{index + 1}</span>
                <span className="font-serif italic text-base sm:text-lg text-[#121212]">
                  {item.replace(".", "")}
                </span>
                {index < observations.length - 1 && (
                  <span aria-hidden="true" className="text-black/15 ml-3 sm:ml-4">/</span>
                )}
              </div>
            ))}
          </div>

          <motion.blockquote
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="font-serif italic text-xl sm:text-2xl md:text-3xl text-[#121212] pt-3 leading-snug"
          >
            "Curiosity isn't an intellectual hobby. It is the only reliable compass for building things that matter."
          </motion.blockquote>
        </div>

      </div>
    </section>
  );
}

