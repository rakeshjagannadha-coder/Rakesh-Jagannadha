import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowRight, Sun, Moon, Sparkles } from "lucide-react";

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export default function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [localTime, setLocalTime] = useState("");

  useEffect(() => {
    // Update active Vizag time clock (GST/IST offset)
    const updateTime = () => {
      const now = new Date();
      // IST is UTC+5:30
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
    // Add small delay to let menu close smoothly before jumping
    setTimeout(() => {
      onNavigate(id);
    }, 400);
  };

  return (
    <>
      <header id="header-nav" className="fixed top-0 left-0 w-full z-40 px-6 py-4 md:px-12 md:py-8 flex justify-between items-center bg-[#F7F5F2]/95 backdrop-blur-md md:bg-transparent md:backdrop-blur-none border-b border-neutral-200/50 md:border-none">
        
        {/* Left side remains empty as requested per Update 1 */}
        <div></div>

        <button
          id="menu-toggle-btn"
          onClick={() => setIsOpen(true)}
          className="text-[#171717] md:text-white md:mix-blend-difference hover:opacity-85 transition-opacity duration-300 text-sm md:text-xl font-sans tracking-wide cursor-pointer flex items-center gap-1.5 whitespace-nowrap"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-blue-650 animate-pulse"></span>
          <span className="inline md:hidden font-medium">☰ Menu</span>
          <span className="hidden md:inline font-medium">Menu</span>
        </button>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-[#F7F5F2] text-[#171717] flex flex-col justify-between p-8 md:p-16 overflow-y-auto"
          >
            {/* Outline Frame representing book cover margin */}
            <div className="absolute inset-4 md:inset-8 border border-[#171717]/5 pointer-events-none rounded-sm"></div>

            {/* Inner Header */}
            <div className="relative flex justify-between items-center z-10">
              <span className="font-serif italic text-2xl text-neutral-800">Index</span>
              <button
                id="close-menu-btn"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2 text-sm tracking-widest uppercase hover:opacity-70 transition-opacity p-2 cursor-pointer font-sans"
              >
                Close <X className="w-4 h-4 text-[#171717]" />
              </button>
            </div>

            {/* Layout content main */}
            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-12 my-auto items-center">
              {/* Left Column: Metadata / Vibe */}
              <div className="lg:col-span-5 space-y-8 pl-2 md:pl-8 border-l border-neutral-200">
                <div className="space-y-2">
                  <p className="text-xs tracking-widest text-[#666666] uppercase font-sans font-medium">Author</p>
                  <p className="text-xl font-serif italic text-neutral-900">Rakesh Jagannadha</p>
                  <p className="text-sm text-[#666666] max-w-sm">
                    A branding thinker, marketing builder, and curious person observing patterns in Vizag & Bangalore.
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs tracking-widest text-[#666666] uppercase font-sans font-medium">Local Time</p>
                  <p className="text-xl font-mono text-neutral-800 tracking-tight">{localTime || "04:00 PM Vizag"}</p>
                  <p className="text-xs text-[#666666]/80 font-serif italic">Indian Standard Time (GMT+5:30)</p>
                </div>

                <div className="hidden lg:block pt-8">
                  <p className="text-xs tracking-widest text-neutral-400 uppercase font-sans">Aesthetic Core</p>
                  <p className="text-xs italic text-neutral-400 font-serif mt-1">
                    Kinfolk • Aesop Editorial • Personal Journal
                  </p>
                </div>
              </div>

              {/* Right Column: Menu Items */}
              <nav className="lg:col-span-7 flex flex-col space-y-4">
                {menuItems.map((item, index) => {
                  const isActive = activeSection === item.id ||
                    (item.id === "home" && (activeSection === "home" || activeSection === "intro"));
                  return (
                    <motion.button
                      id={`menu-item-${item.id}`}
                      key={item.id}
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.05, duration: 0.4 }}
                      onClick={() => handleLinkClick(item.id)}
                      className="text-left py-2 group cursor-pointer w-fit"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-[#666666] transition-transform duration-300 tracking-wider group-hover:translate-x-1 inline-block">
                          {item.label.split(".")[0]}
                        </span>
                        <h2 className={`font-serif italic text-3xl md:text-5xl transition-all duration-300 ${
                          isActive
                            ? "text-[#1E40AF] underline decoration-blue-200 underline-offset-4"
                            : "text-[#171717] hover:text-[#1E40AF] hover:pl-2"
                        }`}>
                          {item.name}
                        </h2>
                      </div>
                      <p className="pl-8 text-xs font-sans text-[#666666]/70 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {item.label.split(".")[1]}
                      </p>
                    </motion.button>
                  );
                })}
              </nav>
            </div>

            {/* Bottom Footer block inside Menu */}
            <div className="relative text-xs text-[#666666]/60 flex flex-col md:flex-row justify-between items-center gap-4 z-10 pt-4 border-t border-neutral-200/50">
              <span>This is not a portfolio. This is a quiet conversation.</span>
              <span className="font-serif italic text-sm">Est. 2026. Still learning.</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
