import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";

export default function HeroSection() {
  const words = ["Branding.", "Ideas.", "Movies.", "Curiosity.", "AI."];

  return (
    <section
      id="home"
      className="relative min-h-[80vh] md:min-h-screen flex flex-col justify-between px-6 py-6 sm:py-8 md:px-12 md:py-20 bg-[#FAF8F5] overflow-hidden"
    >
      {/* Premium static background image for desktop and tablet, hidden on mobile */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none hidden md:block">
        <img
          src="/hero-bg.png"
          alt="Rakesh's personal thinking space with an open notebook, a cup of coffee, and a book"
          loading="eager"
          className="absolute top-0 right-0 h-full w-[100%] object-cover object-right opacity-[0.96] brightness-[0.98] contrast-[0.99]"
        />
        {/* Soft warm overlay to blend the image into the notebook color palette */}
        <div className="absolute inset-0 bg-[#FAF8F5]/20 mix-blend-multiply pointer-events-none"></div>

        {/* Dynamic smooth gradients to fade the image towards the left (text area) and the margins */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF8F5] via-[#FAF8F5]/92 to-transparent pointer-events-none"></div>
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#FAF8F5] to-transparent pointer-events-none"></div>
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#FAF8F5] to-transparent pointer-events-none"></div>
      </div>

      {/* Decorative vertical line representing standard premium notebook bookbind layout */}
      <div className="absolute left-6 md:left-12 lg:left-16 top-0 bottom-0 w-[1px] bg-black/[0.05] pointer-events-none z-20"></div>
      
      {/* Spacer to clear the absolute standard header height */}
      <div className="relative z-10 h-10 md:h-20"></div>

      {/* Primary Hero Text Layout */}
      <div className="relative z-10 my-auto lg:pl-16 max-w-4xl space-y-2.5 md:space-y-6">
        <div className="overflow-hidden">
          <motion.p
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif italic text-3xl md:text-5xl text-[#525252] tracking-tight font-normal"
          >
            Hey.
          </motion.p>
        </div>

        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: 90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.12, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-5xl sm:text-6xl md:text-8xl lg:text-9xl text-[#171717] font-normal leading-[0.95] tracking-tighter"
          >
            I'm Rakesh.
          </motion.h1>
        </div>

        <div className="overflow-hidden">
          <motion.p
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.24, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif italic text-3xl md:text-5xl text-[#525252] tracking-tight font-normal"
          >
            I think a lot.
          </motion.p>
        </div>

        <div className="overflow-hidden">
          <motion.h2
            initial={{ y: 70, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.36, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-4xl sm:text-5xl md:text-7xl text-[#171717] font-normal tracking-tight leading-none"
          >
            I build.
          </motion.h2>
        </div>

        <div className="overflow-hidden pt-2 md:pt-3">
          <motion.p
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.48, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="font-sans text-xs md:text-sm text-[#737373] uppercase tracking-[0.25em] font-medium"
          >
            I'm just getting started.
          </motion.p>
        </div>
      </div>

      {/* Footer Keywords & Scroll Indicator */}
      <div className="relative z-10 lg:pl-16 grid grid-cols-1 md:grid-cols-2 items-end gap-6 md:gap-8 pt-8 md:pt-12">
        {/* Keywords */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 text-xs md:text-sm tracking-wider font-sans font-medium text-[#525252]">
          {words.map((word, index) => (
            <motion.span
              id={`hero-word-${index}`}
              key={word}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="px-3 py-1 rounded-full bg-white/70 border border-black/[0.06] hover:bg-white hover:border-[#1E40AF]/30 hover:text-[#1E40AF] hover:shadow-2xs transition-all duration-200 cursor-pointer backdrop-blur-xs select-none"
            >
              {word}
            </motion.span>
          ))}
        </div>

        {/* Scroll Cue (No CTA buttons) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="flex items-center gap-2.5 justify-start md:justify-end text-[#737373] text-[11px] md:text-xs uppercase tracking-[0.25em] font-medium"
        >
          <span>Scroll to Wander</span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            <ArrowDown className="w-3.5 h-3.5 text-[#171717]" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

