import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";

export default function HeroSection() {
  const scrollToIntro = () => {
    const el = document.getElementById("intro");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="home"
      className="relative md:min-h-screen flex flex-col justify-between bg-[#FAF8F5] pt-16 pb-5 md:pt-24 md:pb-12 px-4 sm:px-8 md:px-12 overflow-hidden scroll-mt-14 md:scroll-mt-20"
    >
      {/* Desktop Warm Desk Background with Left Negative-Space Fade */}
      <div className="hidden md:block absolute inset-0 z-0 pointer-events-none select-none">
        <img
          src="/images/editorial/hero-desk.webp"
          alt="Sunlit oak desk beside a coastal window with an open cream notebook, pen, and coffee cup"
          width={1600}
          height={900}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-right opacity-95"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF8F5] via-[#FAF8F5]/92 via-45% to-transparent" />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#FAF8F5] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#FAF8F5] to-transparent" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-6xl mx-auto w-full my-auto flex flex-col gap-5 md:gap-10">
        {/* Core Personal Greeting */}
        <div className="max-w-2xl lg:pl-10 space-y-1 sm:space-y-2 md:space-y-4">
          <p className="hidden md:block font-mono text-xs tracking-widest uppercase text-[#595959] pb-1">
            01 · Visakhapatnam, India
          </p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif italic text-[30px] sm:text-4xl md:text-5xl text-[#525252] leading-none"
          >
            Hey.
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[48px] sm:text-6xl md:text-8xl lg:text-[7.25rem] text-[#171717] font-normal leading-[0.94] tracking-tight"
          >
            I'm Rakesh.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif italic text-[30px] sm:text-4xl md:text-5xl text-[#525252] leading-tight"
          >
            I think a lot.
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[38px] sm:text-5xl md:text-7xl text-[#171717] font-normal tracking-tight leading-none"
          >
            I build.
          </motion.h2>

          <p className="font-sans text-xs sm:text-sm text-[#595959] uppercase tracking-[0.2em] font-medium pt-1.5 md:pt-3">
            I'm just getting started.
          </p>
        </div>

        {/* Dedicated Art-Directed Mobile Photograph (Never hidden on phones) */}
        <div className="block md:hidden">
          <div className="h-48 sm:h-56 w-full overflow-hidden rounded-xl border border-black/[0.08] bg-[#F3F0EC]">
            <img
              src="/images/editorial/hero-desk-mobile.webp"
              alt="Sunlit oak desk beside a coastal window with an open cream notebook, pen, and coffee cup"
              width={900}
              height={562}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </div>

      {/* Bottom Editorial Strip & Real Scroll Action */}
      <div className="relative z-10 max-w-6xl mx-auto w-full lg:pl-10 pt-3 md:pt-10 mt-4 md:mt-0 md:border-t md:border-black/[0.08] flex items-center justify-between gap-4">
        <p className="hidden md:block font-sans text-xs sm:text-sm text-[#525252] tracking-wide">
          Branding <span aria-hidden="true" className="text-[#595959] mx-1.5">·</span> Ideas{" "}
          <span aria-hidden="true" className="text-[#595959] mx-1.5">·</span> Movies{" "}
          <span aria-hidden="true" className="text-[#595959] mx-1.5">·</span> Curiosity{" "}
          <span aria-hidden="true" className="text-[#595959] mx-1.5">·</span> AI
        </p>

        <button
          type="button"
          onClick={scrollToIntro}
          className="inline-flex items-center gap-2 min-h-[44px] text-xs font-mono uppercase tracking-wider text-[#171717] hover:text-[#1E40AF] transition-colors cursor-pointer"
        >
          <span>Scroll to read</span>
          <ArrowDown className="w-3.5 h-3.5 text-[#1E40AF]" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
