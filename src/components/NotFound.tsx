import { BookOpen } from "lucide-react";
import Navbar from "./Navbar";

interface NotFoundProps {
  onReturnHome: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export default function NotFound({ onReturnHome, onNavigateSection }: NotFoundProps) {
  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#171717] overflow-x-clip flex flex-col">
      <Navbar
        activeSection=""
        onNavigate={onNavigateSection}
        onReturnHome={onReturnHome}
        isHome={false}
      />

      <main className="flex-1 flex flex-col justify-center items-center px-5 sm:px-8 pt-20 pb-12">
        <div className="max-w-lg text-center space-y-6">
          <div className="flex justify-center">
            <div className="w-12 h-12 rounded-full border border-black/[0.1] flex items-center justify-center bg-white text-[#1E40AF]">
              <BookOpen className="w-5 h-5" aria-hidden="true" />
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-mono tracking-widest text-[#1E40AF] uppercase font-medium">
              Error 404
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#171717] font-normal tracking-tight leading-tight">
              Looks like this <span className="italic">thought</span> wandered off.
            </h1>
            <p className="font-serif italic text-xl text-[#525252]">
              Let's get you back to the main page.
            </p>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={onReturnHome}
              className="inline-flex items-center justify-center min-h-[44px] py-3 px-7 bg-[#171717] hover:bg-[#1E40AF] text-[#FAF8F5] transition-colors rounded-full font-sans text-xs tracking-wider uppercase font-medium cursor-pointer"
            >
              Return Home
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
