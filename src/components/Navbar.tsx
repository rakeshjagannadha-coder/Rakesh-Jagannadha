import { useState, useEffect, useRef, type MouseEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowRight, Clock, Menu } from "lucide-react";

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onReturnHome?: () => void;
  isHome?: boolean;
}

const MENU_ITEMS = [
  { num: "01", name: "Home", id: "home" },
  { num: "02", name: "About Me", id: "intro" },
  { num: "03", name: "Things That Shaped Me", id: "shaped-me" },
  { num: "04", name: "What I'm Into", id: "curiosities-chapter" },
  { num: "05", name: "Things I Do For No Reason", id: "no-reason" },
  { num: "06", name: "Things I've Built", id: "things-ive-built" },
  { num: "07", name: "Current Chapter", id: "current-chapter-section" },
  { num: "08", name: "Things I'm Curious About", id: "curiosity-slider" },
  { num: "09", name: "Late-Night Thoughts", id: "thoughts-chapter" },
  { num: "10", name: "What I Believe In", id: "beliefs-chapter" },
  { num: "11", name: "What I'm Enjoying Lately", id: "enjoying-chapter" },
  { num: "12", name: "Say Hello", id: "contact-chapter" },
];

export default function Navbar({
  activeSection,
  onNavigate,
  onReturnHome,
  isHome = true,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [localTime, setLocalTime] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);

  const triggerButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setLocalTime(
        new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(now)
      );
    };

    updateTime();
    const timer = setInterval(updateTime, 15000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const rafId = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setIsOpen(false);
        return;
      }

      if (e.key === "Tab" && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      triggerButtonRef.current?.focus();
    };
  }, [isOpen]);

  const handleQuickNav = (e: MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(sectionId);
  };

  const handleBrandClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    if (isHome) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (onReturnHome) {
      onReturnHome();
    } else {
      onNavigate("home");
    }
  };

  const handleDrawerLink = (sectionId: string) => {
    setIsOpen(false);
    setTimeout(() => {
      onNavigate(sectionId);
    }, 180);
  };

  return (
    <>
      <header
        id="header-nav"
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-200 ${
          isScrolled || !isHome
            ? "bg-[#FAF8F5]/92 backdrop-blur-md border-b border-black/[0.06]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-8 md:px-12 h-14 md:h-16 flex items-center justify-between gap-4 md:gap-6">
          {/* Zone 1: Single-line editorial wordmark */}
          <a
            href="/"
            onClick={handleBrandClick}
            className="font-serif italic text-[19px] sm:text-2xl text-[#171717] hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0 min-h-[44px] inline-flex items-center"
          >
            Rakesh Jagannadha
          </a>

          {/* Zone 2: Clean single-line quick links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-sans text-[#525252]"
          >
            <a
              href="/#intro"
              onClick={(e) => handleQuickNav(e, "intro")}
              className={`whitespace-nowrap shrink-0 py-2 transition-colors border-b ${
                isHome && activeSection === "intro"
                  ? "text-[#1E40AF] border-[#1E40AF]"
                  : "border-transparent hover:text-[#171717]"
              }`}
            >
              About
            </a>
            <a
              href="/#curiosities-chapter"
              onClick={(e) => handleQuickNav(e, "curiosities-chapter")}
              className={`whitespace-nowrap shrink-0 py-2 transition-colors border-b ${
                isHome && activeSection === "curiosities-chapter"
                  ? "text-[#1E40AF] border-[#1E40AF]"
                  : "border-transparent hover:text-[#171717]"
              }`}
            >
              Topics
            </a>
            <a
              href="/#things-ive-built"
              onClick={(e) => handleQuickNav(e, "things-ive-built")}
              className={`whitespace-nowrap shrink-0 py-2 transition-colors border-b ${
                !isHome || activeSection === "things-ive-built"
                  ? "text-[#1E40AF] border-[#1E40AF]"
                  : "border-transparent hover:text-[#171717]"
              }`}
            >
              Projects
            </a>
            <a
              href="/#contact-chapter"
              onClick={(e) => handleQuickNav(e, "contact-chapter")}
              className={`whitespace-nowrap shrink-0 py-2 transition-colors border-b ${
                isHome && activeSection === "contact-chapter"
                  ? "text-[#1E40AF] border-[#1E40AF]"
                  : "border-transparent hover:text-[#171717]"
              }`}
            >
              Contact
            </a>
          </nav>

          {/* Zone 3: Single primary Menu trigger */}
          <div className="shrink-0">
            <button
              ref={triggerButtonRef}
              id="menu-toggle-btn"
              type="button"
              onClick={() => setIsOpen(true)}
              aria-expanded={isOpen}
              aria-controls="site-index-drawer"
              aria-label="Open website menu"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3.5 md:px-4 py-2 rounded-full border border-black/[0.1] bg-white/90 hover:bg-white hover:border-[#1E40AF]/40 text-xs font-sans font-medium tracking-wider uppercase text-[#171717] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Menu className="w-3.5 h-3.5 text-[#1E40AF]" aria-hidden="true" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="site-index-drawer"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="index-drawer-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-[#FAF8F5] text-[#171717] overflow-y-auto"
          >
            <div className="min-h-full max-w-6xl mx-auto px-4 py-3.5 sm:px-8 sm:py-8 md:px-12 md:py-10 flex flex-col justify-between gap-3 md:gap-6">
              {/* Top Bar */}
              <div className="flex justify-between items-center pb-2.5 md:pb-4 border-b border-black/[0.08]">
                <div className="flex items-baseline gap-3">
                  <h2 id="index-drawer-title" className="font-serif italic text-2xl sm:text-3xl text-[#171717]">
                    Menu
                  </h2>
                  <span className="text-xs font-mono text-[#595959]">12 Sections</span>
                </div>
                <button
                  ref={closeButtonRef}
                  id="close-menu-btn"
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close website menu"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-full border border-black/[0.1] bg-white hover:border-[#1E40AF]/40 text-xs font-sans tracking-wider uppercase font-medium text-[#171717] transition-colors cursor-pointer"
                >
                  <span>Close</span>
                  <X className="w-3.5 h-3.5 text-[#171717]" aria-hidden="true" />
                </button>
              </div>

              {/* Drawer Main Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-12 my-auto">
                {/* Compact Identity & IST Context */}
                <div className="lg:col-span-4 space-y-2 lg:space-y-4 lg:pr-6">
                  <div className="hidden lg:block space-y-1.5">
                    <p className="text-xs font-mono text-[#595959]">About</p>
                    <p className="font-serif italic text-2xl text-[#171717]">Rakesh Jagannadha</p>
                    <p className="text-sm text-[#525252] leading-relaxed">
                      I work in branding and marketing, and I'm curious about startups, people and building small products. Between Vizag and Bangalore.
                    </p>
                  </div>

                  <div className="flex items-center justify-between lg:block lg:pt-3 lg:border-t lg:border-black/[0.06] lg:space-y-1">
                    <p className="font-serif italic text-lg text-[#171717] lg:hidden">Rakesh Jagannadha</p>
                    <p className="hidden lg:block text-xs font-mono text-[#595959]">Vizag · IST</p>
                    <div className="flex items-center gap-1.5 lg:gap-2">
                      <Clock className="w-3.5 h-3.5 text-[#1E40AF]" aria-hidden="true" />
                      <p className="text-xs lg:text-sm font-mono tabular-nums text-[#171717] font-medium">
                        {localTime || "IST (UTC+5:30)"} <span className="text-[#595959] lg:hidden">· IST</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* All 12 Sections Reachable Cleanly Without Clipping */}
                <nav aria-label="All website sections" className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-1 lg:gap-2">
                  {MENU_ITEMS.map((item) => {
                    const isActive = isHome && activeSection === item.id;
                    return (
                      <button
                        key={item.id}
                        id={`menu-item-${item.id}`}
                        type="button"
                        onClick={() => handleDrawerLink(item.id)}
                        className={`min-h-[44px] lg:min-h-[48px] text-left px-3 lg:px-3.5 py-1.5 lg:py-2.5 rounded-xl border transition-colors flex items-center justify-between gap-3 cursor-pointer group ${
                          isActive
                            ? "bg-white border-[#1E40AF]/30 text-[#1E40AF]"
                            : "bg-white/60 border-black/[0.06] hover:bg-white hover:border-black/15 text-[#171717]"
                        }`}
                      >
                        <span className="flex items-baseline gap-3 min-w-0">
                          <span className="font-mono text-xs tabular-nums text-[#595959] shrink-0">
                            {item.num}
                          </span>
                          <span
                            className={`font-serif italic text-[17px] sm:text-xl truncate transition-colors ${
                              isActive ? "text-[#1E40AF]" : "text-[#171717] group-hover:text-[#1E40AF]"
                            }`}
                          >
                            {item.name}
                          </span>
                        </span>
                        <ArrowRight
                          className={`w-3.5 h-3.5 shrink-0 transition-transform duration-150 ${
                            isActive
                              ? "text-[#1E40AF]"
                              : "text-[#595959] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:text-[#1E40AF]"
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Quiet Drawer Footer */}
              <div className="pt-2.5 md:pt-4 border-t border-black/[0.06] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1 sm:gap-2 text-xs text-[#595959]">
                <span>Ideas, projects and random thoughts.</span>
                <span className="font-mono">Visakhapatnam, India</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
