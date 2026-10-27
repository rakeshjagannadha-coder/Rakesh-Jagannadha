import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowRight, Clock } from "lucide-react";

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export default function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [localTime, setLocalTime] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    // Vizag & IST (UTC+5:30)
    const updateTime = () => {
      const now = new Date();
      const options = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit" as const,
        minute: "2-digit" as const,
        second: "2-digit" as const,
        hour12: true,
      };
      setLocalTime(new Intl.DateTimeFormat("en-US", options).format(now));
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { name: "Home", id: "home", label: "01", desc: "Greeting & Opening Thoughts" },
    { name: "Built Works", id: "things-ive-built", label: "02", desc: "Digital Products & Systems" },
    { name: "Philosophy", id: "intro", label: "03", desc: "Observations & Perspective" },
    { name: "Curiosities", id: "curiosities-chapter", label: "04", desc: "Rabbit Holes & Research" },
    { name: "Reflections", id: "thoughts-chapter", label: "05", desc: "Late Night Clippings" },
    { name: "Creed", id: "beliefs-chapter", label: "06", desc: "Personal Axioms & Beliefs" },
    { name: "Contact", id: "contact-chapter", label: "07", desc: "Direct Writing & Inquiries" },
  ];

  const handleLinkClick = (id: string) => {
    setIsOpen(false);
    setTimeout(() => {
      onNavigate(id);
    }, 280);
  };

  return (
    <>
      <header
        id="header-nav"
        className={`fixed top-0 left-0 w-full z-40 px-6 py-4 md:px-14 md:py-5 flex justify-between items-center transition-all duration-300 ${
          isScrolled
            ? "bg-[#FAF8F5]/90 backdrop-blur-md border-b border-black/[0.05] shadow-[0_2px_12px_rgba(0,0,0,0.02)]"
            : "bg-transparent"
        }`}
      >
        {/* Left: Author Identity */}
        <button
          onClick={() => onNavigate("home")}
          className="text-left group cursor-pointer"
          aria-label="Scroll to top"
        >
          <span className="font-serif italic text-xl md:text-2xl text-[#121212] tracking-tight block group-hover:text-[#1D4ED8] transition-colors">
            Rakesh Jagannadha
          </span>
          <span className="font-mono text-[10px] text-[#6B7280] uppercase tracking-wider block">
            Brand Strategist · Builder
          </span>
        </button>

        {/* Right: Clean desktop nav & index toggle */}
        <div className="flex items-center gap-6 md:gap-8">
          <nav className="hidden lg:flex items-center gap-7 text-xs font-sans font-medium text-[#525252]">
            <button
              onClick={() => onNavigate("things-ive-built")}
              className="hover:text-[#121212] transition-colors pb-0.5 border-b border-transparent hover:border-black/30 cursor-pointer"
            >
              Works
            </button>
            <button
              onClick={() => onNavigate("curiosities-chapter")}
              className="hover:text-[#121212] transition-colors pb-0.5 border-b border-transparent hover:border-black/30 cursor-pointer"
            >
              Curiosities
            </button>
            <button
              onClick={() => onNavigate("thoughts-chapter")}
              className="hover:text-[#121212] transition-colors pb-0.5 border-b border-transparent hover:border-black/30 cursor-pointer"
            >
              Notes
            </button>
            <button
              onClick={() => onNavigate("contact-chapter")}
              className="hover:text-[#121212] transition-colors pb-0.5 border-b border-transparent hover:border-black/30 cursor-pointer"
            >
              Contact
            </button>
          </nav>

          <button
            id="menu-toggle-btn"
            onClick={() => setIsOpen(true)}
            className="group inline-flex items-center gap-2.5 px-4 py-2 border border-black/10 hover:border-black/30 bg-white/70 hover:bg-white transition-all duration-200 cursor-pointer text-[#121212] text-xs font-mono uppercase tracking-widest shadow-2xs"
            aria-label="Open Navigation Directory"
          >
            <span className="w-1.5 h-1.5 bg-[#121212] group-hover:bg-[#1D4ED8] transition-colors"></span>
            <span>Index</span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-[#FAF8F5] text-[#121212] flex flex-col justify-between p-6 sm:p-10 md:p-16 overflow-y-auto"
          >
            {/* Top Bar of Overlay */}
            <div className="relative flex justify-between items-center z-10 border-b border-black/[0.06] pb-6">
              <div className="flex items-center gap-4">
                <span className="font-serif italic text-2xl md:text-3xl text-[#121212]">Directory</span>
                <span className="text-xs font-mono tracking-widest text-[#6B7280] uppercase hidden sm:inline">
                  · Notebook Chapters
                </span>
              </div>
              <button
                id="close-menu-btn"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center gap-2 px-4 py-2 border border-black/10 hover:border-black/30 bg-white text-xs font-mono tracking-widest uppercase text-[#121212] transition-all cursor-pointer shadow-2xs"
              >
                <span>Close [ESC]</span>
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Layout content main */}
            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-14 my-auto items-center py-8">
              {/* Left Column: Author context & live timezone */}
              <div className="lg:col-span-5 space-y-6 md:space-y-8 lg:pr-8">
                <div className="space-y-2">
                  <p className="text-[11px] font-mono tracking-[0.2em] text-[#6B7280] uppercase">Origin &amp; Focus</p>
                  <p className="text-2xl sm:text-3xl font-serif italic text-[#121212]">Rakesh Jagannadha</p>
                  <p className="text-xs sm:text-sm text-[#404040] leading-relaxed max-w-sm font-light">
                    Brand strategist, creative thinker, and builder exploring startups, business psychology, technology, and storytelling.
                  </p>
                </div>

                <div className="space-y-1.5 pt-2">
                  <p className="text-[11px] font-mono tracking-[0.2em] text-[#6B7280] uppercase">Local Time (IST)</p>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#1D4ED8]" />
                    <p className="text-lg md:text-xl font-mono text-[#121212] tracking-tight font-medium tabular-nums">
                      {localTime || "04:00 PM Vizag"}
                    </p>
                  </div>
                  <p className="text-xs text-[#6B7280] font-sans">Visakhapatnam, India · UTC+5:30</p>
                </div>

                <div className="pt-4 border-t border-black/[0.06] flex items-center gap-4 text-xs font-mono uppercase tracking-wider text-[#525252]">
                  <a
                    href="https://github.com/rakeshjagganadh"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#1D4ED8] transition-colors"
                  >
                    GitHub
                  </a>
                  <span className="text-black/20">·</span>
                  <a
                    href="https://www.linkedin.com/in/rakesh-jagannadha/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#1D4ED8] transition-colors"
                  >
                    LinkedIn
                  </a>
                  <span className="text-black/20">·</span>
                  <a
                    href="https://x.com/RakeshJagganad"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#1D4ED8] transition-colors"
                  >
                    X (Twitter)
                  </a>
                </div>
              </div>

              {/* Right Column: Menu Items */}
              <nav className="lg:col-span-7 flex flex-col space-y-2">
                {menuItems.map((item, index) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.button
                      id={`menu-item-${item.id}`}
                      key={item.id}
                      initial={{ x: -16, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.03, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      onClick={() => handleLinkClick(item.id)}
                      className={`text-left p-3 sm:p-4 transition-all duration-200 group cursor-pointer w-full flex items-center justify-between border-b border-black/[0.04] ${
                        isActive
                          ? "bg-white/80 border-black/10 shadow-2xs"
                          : "hover:bg-white/50"
                      }`}
                    >
                      <div className="flex items-baseline gap-4 md:gap-6">
                        <span className="font-mono text-xs text-[#9CA3AF] tracking-wider shrink-0">
                          {item.label}
                        </span>
                        <div>
                          <span
                            className={`font-serif italic text-2xl sm:text-3xl md:text-4xl transition-colors duration-150 block ${
                              isActive ? "text-[#1D4ED8]" : "text-[#121212] group-hover:text-[#1D4ED8]"
                            }`}
                          >
                            {item.name}
                          </span>
                          <span className="text-xs font-sans text-[#6B7280] block mt-0.5">
                            {item.desc}
                          </span>
                        </div>
                      </div>

                      <div className="shrink-0 pl-4">
                        <ArrowRight
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isActive
                              ? "text-[#1D4ED8] translate-x-1"
                              : "text-neutral-300 opacity-0 group-hover:opacity-100 group-hover:translate-x-1"
                          }`}
                        />
                      </div>
                    </motion.button>
                  );
                })}
              </nav>
            </div>

            {/* Bottom Footer block inside Menu */}
            <div className="relative text-xs text-[#6B7280] flex flex-col md:flex-row justify-between items-center gap-3 z-10 pt-6 border-t border-black/[0.06] font-mono">
              <span>Personal notebook &amp; archive.</span>
              <span className="font-serif italic text-xs md:text-sm">Rakesh Jagannadha</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

