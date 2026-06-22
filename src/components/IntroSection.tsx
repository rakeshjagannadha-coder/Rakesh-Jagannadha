import { motion } from "motion/react";

export default function IntroSection() {
  const observations = ["People.", "Ideas.", "Patterns.", "Conversations."];

  return (
    <section
      id="intro"
      className="relative min-h-[60vh] md:min-h-screen flex flex-col justify-center px-6 py-12 md:px-12 md:py-32 bg-[#F7F5F2]"
    >
      {/* Accent frame margin line */}
      <div className="absolute left-6 md:left-12 top-0 bottom-0 w-[1px] bg-[#171717]/5 pointer-events-none"></div>

      <div className="max-w-4xl lg:pl-16 mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start mt-4 md:mt-8">
        
        {/* Left Column: Huge, Bold Editorial Title */}
        <div className="lg:col-span-5 space-y-2 md:space-y-4">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-xs font-sans tracking-[0.3em] text-[#666666] uppercase"
          >
            Philosophy
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif italic text-3xl md:text-5xl text-[#171717] leading-tight tracking-tight capitalize"
          >
            Not Fully Introverted.<br />
            <span className="text-[#666666]">Not Fully Extroverted.</span>
          </motion.h2>
        </div>

        {/* Right Column: Editorial Essay */}
        <div className="lg:col-span-7 space-y-4 md:space-y-8 font-sans text-sm md:text-lg leading-relaxed text-[#666666] font-light">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            I'm quiet around people who don't match my wavelength.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-[#171717] font-normal"
          >
            But give me the right conversation and suddenly I'm the guy talking non-stop.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            I love talking about startups, business, branding, money, ideas, movies, technology, and things that make people think.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            I spend a lot of time observing. I usually ask far more questions than I answer.
          </motion.p>

          {/* Observations staggered layout */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4 border-t border-b border-neutral-200">
            {observations.map((item, index) => (
              <motion.div
                id={`obs-item-${index}`}
                key={item}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                className="space-y-1"
              >
                <span className="text-xs font-mono text-[#1E40AF]">0{index + 1}</span>
                <p className="font-serif italic text-xl md:text-2xl text-[#171717]">
                  {item.replace(".", "")}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 1 }}
            className="font-serif italic text-xl md:text-2xl text-[#171717] pt-2"
          >
            "Maybe that's why curiosity has become such a big part of who I am."
          </motion.p>
        </div>

      </div>
    </section>
  );
}
