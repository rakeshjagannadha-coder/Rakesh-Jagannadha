import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";

export default function HeroSection() {
  const keywords = ["Branding", "Ideas", "Cinema", "Curiosity", "AI Systems"];

  return (
    <section
      id="home"
      className="relative min-h-[88vh] md:min-h-screen flex flex-col justify-between px-6 py-8 sm:py-12 md:px-14 md:py-24 bg-[#FAF8F5] overflow-hidden"
    >
      {/* Editorial background image composition on desktop and tablet */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none hidden md:block">
        <img
          src="/hero-bg.png"
          alt="Rakesh's personal thinking space with an open notebook, coffee, and books"
          loading="eager"
          className="absolute top-0 right-0 h-full w-[100%] object-cover object-right opacity-[0.95] brightness-[0.98] contrast-[0.98]"
        />
        <div className="absolute inset-0 bg-[#FAF8F5]/30 mix-blend-multiply pointer-events-none"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF8F5] via-[#FAF8F5]/90 to-transparent pointer-events-none"></div>
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#FAF8F5] to-transparent pointer-events-none"></div>
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#FAF8F5] to-transparent pointer-events-none"></div>
      </div>
      
      {/* Top spacing to account for header nav */}
      <div className="relative z-10 h-12 md:h-16"></div>

      {/* Primary Hero Text Layout */}
      <div className="relative z-10 my-auto lg:pl-12 max-w-4xl space-y-4 md:space-y-6">
        
        {/* Subtle Editorial Kicker */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.25em] text-[#737373]"
        >
          <span>Visakhapatnam, India</span>
          <span aria-hidden="true" className="text-black/25">·</span>
          <span>Personal Monograph &amp; Notes</span>
        </motion.div>

        {/* Display Title Group */}
        <div className="space-y-1 md:space-y-2">
          <motion.p
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif italic text-3xl sm:text-4xl md:text-5xl text-[#525252] font-light tracking-tight"
          >
            Hey.
          </motion.p>

          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-[#171717] font-normal leading-[0.92] tracking-tight"
          >
            I'm Rakesh.
          </motion.h1>

          <motion.p
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif italic text-2xl sm:text-4xl md:text-5xl text-[#525252] font-light pt-2"
          >
            I think a lot.
          </motion.p>

          <motion.h2
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-4xl sm:text-5xl md:text-7xl text-[#171717] font-normal tracking-tight"
          >
            I build.
          </motion.h2>
        </div>

        {/* Quiet Kicker Line */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.8 }}
          className="font-mono text-xs sm:text-sm text-[#737373] uppercase tracking-[0.22em] pt-2"
        >
          I'm just getting started.
        </motion.p>
      </div>

      {/* Footer Keywords & Scroll Cue */}
      <div className="relative z-10 lg:pl-12 grid grid-cols-1 md:grid-cols-12 items-end gap-6 pt-10 md:pt-14 border-t border-black/[0.06]">
        
        {/* Unboxed Typographic Keywords */}
        <div className="md:col-span-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs md:text-sm font-sans text-[#525252]">
          <span className="text-[#9CA3AF] font-mono text-[11px] uppercase tracking-wider mr-1">Pursuits</span>
          {keywords.map((word, index) => (
            <span key={word} className="inline-flex items-center gap-3">
              <span className="hover:text-[#1E40AF] transition-colors cursor-default font-medium">
                {word}
              </span>
              {index < keywords.length - 1 && (
                <span aria-hidden="true" className="text-black/20 text-xs">·</span>
              )}
            </span>
          ))}
        </div>

        {/* Scroll Cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="md:col-span-4 flex items-center gap-2 justify-start md:justify-end text-[#737373] text-xs font-mono uppercase tracking-[0.2em]"
        >
          <span>Scroll to Explore</span>
          <motion.div
            animate={{ y: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          >
            <ArrowDown className="w-3.5 h-3.5 text-[#171717]" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

