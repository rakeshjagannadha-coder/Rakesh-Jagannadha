import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";

export default function HeroSection() {
  const words = ["Branding.", "Ideas.", "Movies.", "Curiosity.", "AI."];

  return (
    <section
      id="home"
      className="relative h-[80vh] min-h-[550px] md:h-auto md:min-h-screen flex flex-col justify-between px-6 py-6 md:px-12 md:py-24 bg-[#F7F5F2]"
    >
      {/* Premium static background image for desktop and tablet, hidden on mobile */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none hidden md:block">
        <img
          src="/hero-bg.png"
          alt="Rakesh's personal thinking space with an open notebook, a cup of coffee, and a book"
          loading="eager"
          className="absolute top-0 right-0 h-full w-[100%] object-cover object-right opacity-[0.97] brightness-[0.97] contrast-[0.99]"
        />
        {/* Soft warm overlay to blend the image into the notebook color palette */}
        <div className="absolute inset-0 bg-[#F7F5F2]/15 mix-blend-multiply pointer-events-none"></div>

        {/* Dynamic smooth gradients to fade the image towards the left (text area) and the margins */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F7F5F2] via-[#F7F5F2]/90 to-transparent pointer-events-none"></div>
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#F7F5F2] to-transparent pointer-events-none"></div>
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#F7F5F2] to-transparent pointer-events-none"></div>
      </div>

      {/* Decorative vertical lines representing standard premium notebook bookbind layout */}
      <div className="absolute left-6 md:left-12 top-0 bottom-0 w-[1px] bg-[#171717]/5 pointer-events-none z-20"></div>
      
      {/* Spacer to clear the absolute standard header height */}
      <div className="relative z-10 h-14 md:h-24"></div>

      {/* Primary Hero Text Layout */}
      <div className="relative z-10 my-auto lg:pl-16 max-w-4xl space-y-2 md:space-y-6">
        <div className="overflow-hidden">
          <motion.p
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif italic text-3xl md:text-5xl text-[#666666] tracking-tight"
          >
            Hey.
          </motion.p>
        </div>

        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.15, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-5xl md:text-9xl text-[#171717] font-normal leading-none tracking-tighter"
          >
            I'm Rakesh.
          </motion.h1>
        </div>

        <div className="overflow-hidden">
          <motion.p
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif italic text-3xl md:text-5xl text-[#666666] tracking-tight"
          >
            I think a lot.
          </motion.p>
        </div>

        <div className="overflow-hidden">
          <motion.h2
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.45, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-4xl md:text-7xl text-[#171717] font-normal tracking-tight"
          >
            I build.
          </motion.h2>
        </div>

        <div className="overflow-hidden pt-1 md:pt-2">
          <motion.p
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-sans text-xs md:text-base text-[#666666] uppercase tracking-[0.2em]"
          >
            I'm just getting started.
          </motion.p>
        </div>
      </div>

      {/* Footer Keywords & Scroll Indicator */}
      <div className="relative z-10 lg:pl-16 grid grid-cols-1 md:grid-cols-2 items-end gap-4 md:gap-8 pt-4 md:pt-12">
        {/* Keywords */}
        <div className="flex flex-wrap gap-x-4 gap-y-1.5 md:gap-x-6 md:gap-y-2 text-xs md:text-sm tracking-wider font-sans font-medium text-[#666666]">
          {words.map((word, index) => (
            <motion.span
              id={`hero-word-${index}`}
              key={word}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 + index * 0.1, duration: 0.8 }}
              className="hover:text-[#1E40AF] transition-colors duration-300 relative group py-1 cursor-pointer"
            >
              {word}
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#1E40AF]/30 transition-all duration-300 group-hover:w-full"></span>
            </motion.span>
          ))}
        </div>

        {/* Scroll Cue (No CTA buttons) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="flex items-center gap-3 justify-start md:justify-end text-[#666666] text-xs uppercase tracking-[0.25em]"
        >
          <span>Scroll to Wander</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            <ArrowDown className="w-3.5 h-3.5 text-[#171717]/60" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
