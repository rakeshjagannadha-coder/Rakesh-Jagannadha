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
    // Update active Vizag time clock (IST UTC+5:30)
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
    { name: "Home", id: "home", label: "01. Overarching Greeting" },
    { name: "Thoughts", id: "thoughts-chapter", label: "02. Late Night Clippings" },
    { name: "Curiosities", id: "curiosities-chapter", label: "03. Rabbit Holes & Whims" },
    { name: "Current Chapter", id: "current-chapter", label: "04. Present Days & Coasts" },
    { name: "Beliefs", id: "beliefs-chapter", label: "05. Personal Creed" },
    { name: "Contact", id: "contact-chapter", label: "06. Silent Echoes & Writing" },
  ];

  const handleLinkClick = (id: string) => {
    setIsOpen(false);
    setTimeout(() => {
      onNavigate(id);
    }, 350);
  };

  return (
    <>
      <header
        id="header-nav"
        className={`fixed top-0 left-0 w-full z-40 px-6 py-4 md:px-12 md:py-6 flex justify-between items-center transition-all duration-300 ${
          isScrolled
            ? "bg-[#FAF8F5]/85 backdrop-blur-md border-b border-black/[0.04] py-3.5 md:py-4 shadow-[0_2px_10px_rgba(0,0,0,0.02)]"
            : "bg-transparent"
        }`}
      >
        {/* Left side remains empty per user specifications */}
        <div></div>

        <button
          id="menu-toggle-btn"
          onClick={() => setIsOpen(true)}
          className="group relative inline-flex items-center gap-2 px-3.5 py-1.5 md:px-4 md:py-2 rounded-full border border-black/[0.08] bg-[#FAF8F5]/80 backdrop-blur-md hover:bg-white hover:border-black/20 hover:shadow-xs transition-all duration-250 cursor-pointer text-[#171717]"
          aria-label="Open Navigation Menu"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#1E40AF] group-hover:scale-125 transition-transform duration-300"></span>
          <span className="inline md:hidden font-sans text-xs tracking-wider uppercase font-medium">☰ Menu</span>
          <span className="hidden md:inline font-sans text-xs tracking-widest uppercase font-medium">Menu</span>
        </button>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-[#FAF8F5] text-[#171717] flex flex-col justify-between p-6 md:p-14 overflow-y-auto"
          >
            {/* Outline Frame representing book cover margin */}
            <div className="absolute inset-3 md:inset-6 border border-black/[0.04] pointer-events-none rounded-xl"></div>

            {/* Inner Header */}
            <div className="relative flex justify-between items-center z-10">
              <div className="flex items-center gap-3">
                <span className="font-serif italic text-2xl md:text-3xl text-[#171717]">Index</span>
                <span className="text-xs font-mono tracking-widest text-[#737373] uppercase hidden sm:inline">
                  • Directory
                </span>
              </div>
              <button
                id="close-menu-btn"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-black/[0.08] bg-white/80 hover:bg-white text-xs font-sans tracking-widest uppercase font-medium text-[#171717] hover:border-black/25 transition-all duration-200 cursor-pointer shadow-2xs"
              >
                <span>Close</span>
                <X className="w-3.5 h-3.5 text-[#171717]" />
              </button>
            </div>

            {/* Layout content main */}
            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 my-auto items-center py-6">
              {/* Left Column: Metadata / Vibe */}
              <div className="lg:col-span-5 space-y-6 md:space-y-8 pl-4 md:pl-8 border-l border-black/[0.08]">
                <div className="space-y-2">
                  <p className="text-[11px] font-mono tracking-[0.2em] text-[#737373] uppercase font-medium">Author</p>
                  <p className="text-2xl font-serif italic text-[#171717]">Rakesh Jagannadha</p>
                  <p className="text-xs md:text-sm text-[#525252] leading-relaxed max-w-sm font-light">
                    A branding thinker, marketing builder, and curious person observing patterns in Vizag & Bangalore.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <p className="text-[11px] font-mono tracking-[0.2em] text-[#737373] uppercase font-medium">Local Time</p>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#1E40AF]" />
                    <p className="text-lg md:text-xl font-mono text-[#171717] tracking-tight font-medium">
                      {localTime || "04:00 PM Vizag"}
                    </p>
                  </div>
                  <p className="text-xs text-[#737373] font-serif italic">Indian Standard Time (GMT+5:30)</p>
                </div>

                <div className="hidden lg:block pt-4">
                  <p className="text-[11px] font-mono tracking-[0.2em] text-[#737373] uppercase">Aesthetic Core</p>
                  <p className="text-xs italic text-[#525252] font-serif mt-1">
                    Kinfolk • Aesop Editorial • Personal Journal
                  </p>
                </div>
              </div>

              {/* Right Column: Menu Items */}
              <nav className="lg:col-span-7 flex flex-col space-y-2 md:space-y-3">
                {menuItems.map((item, index) => {
                  const isActive =
                    activeSection === item.id ||
                    (item.id === "home" && (activeSection === "home" || activeSection === "intro"));
                  return (
                    <motion.button
                      id={`menu-item-${item.id}`}
                      key={item.id}
                      initial={{ x: -16, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.04, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      onClick={() => handleLinkClick(item.id)}
                      className={`text-left p-2.5 md:p-3.5 rounded-xl transition-all duration-250 group cursor-pointer w-full flex items-baseline justify-between ${
                        isActive
                          ? "bg-white border border-black/[0.06] shadow-2xs"
                          : "hover:bg-white/60 hover:border hover:border-black/[0.04]"
                      }`}
                    >
                      <div className="flex items-baseline gap-3 md:gap-5">
                        <span className="font-mono text-xs text-[#737373] tracking-wider shrink-0">
                          {item.label.split(".")[0]}
                        </span>
                        <div>
                          <h2
                            className={`font-serif italic text-2xl sm:text-3xl md:text-4xl transition-colors duration-200 ${
                              isActive ? "text-[#1E40AF]" : "text-[#171717] group-hover:text-[#1E40AF]"
                            }`}
                          >
                            {item.name}
                          </h2>
                          <p className="text-xs font-sans text-[#737373] mt-0.5 hidden sm:block">
                            {item.label.split(".")[1]}
                          </p>
                        </div>
                      </div>

                      <div className="shrink-0 pl-2">
                        <ArrowRight
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isActive
                              ? "text-[#1E40AF] translate-x-1"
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
            <div className="relative text-xs text-[#737373] flex flex-col md:flex-row justify-between items-center gap-3 z-10 pt-4 border-t border-black/[0.06]">
              <span>This is not a portfolio. This is a quiet conversation.</span>
              <span className="font-serif italic text-xs md:text-sm">Est. 2026. Still learning.</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

