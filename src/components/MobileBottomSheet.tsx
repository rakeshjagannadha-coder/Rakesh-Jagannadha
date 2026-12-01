import { useEffect, useRef, type ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";

interface MobileBottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  titleId: string;
  kicker?: string;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
}

export default function MobileBottomSheet({
  isOpen,
  onClose,
  titleId,
  kicker,
  title,
  children,
  footer,
}: MobileBottomSheetProps) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const rafId = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "Tab" && sheetRef.current) {
        const focusables = sheetRef.current.querySelectorAll<HTMLElement>(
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
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            ref={sheetRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-xl max-h-[85dvh] flex flex-col bg-[#FAF8F5] border-t border-black/[0.1] rounded-t-2xl shadow-2xl overflow-hidden"
          >
            {/* Drag Handle & Sticky Header */}
            <div className="px-5 pt-2.5 pb-3 border-b border-black/[0.06] shrink-0">
              <div className="w-9 h-1 rounded-full bg-black/15 mx-auto mb-2.5" aria-hidden="true" />
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-0.5 min-w-0">
                  {kicker && (
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#1E40AF]">
                      {kicker}
                    </p>
                  )}
                  <h3
                    id={titleId}
                    className="font-serif italic text-2xl text-[#171717] leading-tight"
                  >
                    {title}
                  </h3>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close detail sheet"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-black/[0.08] bg-white text-[#525252] hover:text-[#171717] transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Scrollable Detail Content */}
            <div className="px-5 py-4 overflow-y-auto flex-1 space-y-4">
              {children}
            </div>

            {/* Thumb-Zone Bottom Controls */}
            {footer && (
              <div className="px-5 py-3 pb-[max(0.875rem,env(safe-area-inset-bottom))] border-t border-black/[0.08] bg-white/70 shrink-0">
                {footer}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
