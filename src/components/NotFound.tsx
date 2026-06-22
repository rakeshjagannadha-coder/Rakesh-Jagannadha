import { motion } from "motion/react";
import { BookOpen } from "lucide-react";

interface NotFoundProps {
  onReturnHome: () => void;
}

export default function NotFound({ onReturnHome }: NotFoundProps) {
  return (
    <div className="relative min-h-screen bg-[#F7F5F2] text-[#171717] selection:bg-blue-600/10 selection:text-neutral-900 overflow-hidden flex flex-col justify-center items-center px-6 md:px-12">
      
      {/* Decorative full notebook subtle border frame around the page */}
      <div className="fixed inset-4 md:inset-8 border border-[#171717]/5 pointer-events-none z-30 rounded-sm"></div>

      {/* Editorial side frame margin */}
      <div className="absolute left-6 md:left-12 top-0 bottom-0 w-[1px] bg-[#171717]/5 pointer-events-none"></div>

      <div className="max-w-xl text-center space-y-8 relative z-10 pl-0 md:pl-12">
        {/* Subtle logo/icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex justify-center"
        >
          <div className="w-12 h-12 rounded-full border border-[#1E40AF]/15 flex items-center justify-center bg-white shadow-sm text-[#1E40AF]">
            <BookOpen className="w-5 h-5" />
          </div>
        </motion.div>

        {/* Text Block */}
        <div className="space-y-4">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs font-mono tracking-[0.3em] text-[#1E40AF] uppercase font-semibold"
          >
            Error 404 • Lost Entry
          </motion.p>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-4xl md:text-6xl text-[#171717] font-normal tracking-tight leading-tight"
          >
            Looks like this <span className="italic">thought</span> wandered off.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif italic text-lg md:text-xl text-[#666666]"
          >
            Let's get you back to the notebook.
          </motion.p>
        </div>

        {/* Return Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <button
            onClick={onReturnHome}
            className="inline-flex items-center gap-2.5 py-3 px-6 bg-[#171717] hover:bg-[#1E40AF] text-[#F7F5F2] hover:text-white transition-all duration-300 rounded-sm font-sans text-xs md:text-sm tracking-widest uppercase cursor-pointer shadow-sm border border-neutral-350"
          >
            <span>Return Home</span>
          </button>
        </motion.div>
      </div>

      {/* Decorative page layout details */}
      <div className="absolute bottom-6 right-6 md:bottom-12 md:right-12 text-right hidden sm:block pointer-events-none">
        <p className="font-mono text-[9px] text-[#666666]/40 uppercase tracking-widest">Index reference: Not Found</p>
        <p className="font-mono text-[9px] text-[#666666]/40 uppercase tracking-widest">Rakesh Jagannadha © 2026</p>
      </div>
    </div>
  );
}
