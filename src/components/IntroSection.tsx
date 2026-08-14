import { motion } from "motion/react";

export default function IntroSection() {
  const observations = ["People.", "Ideas.", "Patterns.", "Conversations."];

  return (
    <section
      id="intro"
      className="relative min-h-0 md:min-h-screen flex flex-col justify-center px-6 py-10 sm:py-14 md:px-12 md:py-28 bg-[#FAF8F5]"
    >
      {/* Accent frame margin line */}
      <div className="absolute left-6 md:left-12 lg:left-16 top-0 bottom-0 w-[1px] bg-black/[0.05] pointer-events-none"></div>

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

          {/* Observations tactile grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 py-3 md:py-4 border-t border-b border-black/[0.06]">
            {observations.map((item, index) => (
              <motion.div
                id={`obs-item-${index}`}
                key={item}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.45 + index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="p-2.5 sm:p-3 bg-white rounded-lg border border-black/[0.05] space-y-1 shadow-2xs hover:border-black/15 transition-all duration-200"
              >
                <span className="text-[10px] font-mono text-[#1E40AF] font-semibold tracking-wider">
                  0{index + 1}
                </span>
                <p className="font-serif italic text-base sm:text-lg md:text-xl text-[#171717] leading-none">
                  {item.replace(".", "")}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="font-serif italic text-lg sm:text-xl md:text-2xl text-[#171717] pt-1 md:pt-2"
          >
            "Maybe that's why curiosity has become such a big part of who I am."
          </motion.p>
        </div>

      </div>
    </section>
  );
}

