import { motion } from "motion/react";
import { BookOpen, Headphones, Film, Compass, Rocket, Users } from "lucide-react";

export default function CurrentlyEnjoyingSection() {
  const items = [
    {
      label: "Reading",
      value: "Unseen: The Untold Story of Deepinder Goyal",
      icon: <BookOpen className="w-4 h-4 text-emerald-600" />,
      tag: "Book"
    },
    {
      label: "Listening",
      value: "WTF Podcasts (Nikhil Kamath & builders)",
      icon: <Headphones className="w-4 h-4 text-[#1E40AF]" />,
      tag: "Podcast"
    },
    {
      label: "Watching",
      value: "Classic cinema & story-driven movies",
      icon: <Film className="w-4 h-4 text-purple-600" />,
      tag: "Cinema"
    },
    {
      label: "Exploring",
      value: "Next-generation generative AI tools",
      icon: <Compass className="w-4 h-4 text-amber-600" />,
      tag: "Tech"
    },
    {
      label: "Building",
      value: "My own entrepreneurship journey",
      icon: <Rocket className="w-4 h-4 text-rose-600" />,
      tag: "Ventures"
    },
    {
      label: "Meeting",
      value: "High-agency, extremely curious people",
      icon: <Users className="w-4 h-4 text-indigo-600" />,
      tag: "Humans"
    }
  ];

  return (
    <section id="enjoying-chapter" className="relative py-10 sm:py-14 md:py-28 px-6 md:px-12 bg-[#F3F0EC] border-t border-b border-black/5">
      {/* Editorial side vertical frame line */}
      <div className="absolute left-6 md:left-12 lg:left-16 top-0 bottom-0 w-[1px] bg-black/[0.05] pointer-events-none"></div>

      <div className="max-w-4xl lg:pl-16 mx-auto w-full space-y-6 md:space-y-16">
        <div className="space-y-2 md:space-y-3">
          <p className="text-xs font-mono tracking-[0.25em] text-[#737373] uppercase font-medium">Present Focus</p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#171717] font-normal tracking-tight">
            Currently Enjoying
          </h2>
          <p className="font-serif italic text-xs sm:text-sm md:text-base text-[#525252]">
            A snapshot of where my time, attention, and mental energy are being spent right now.
          </p>
        </div>

        {/* Minimal human notebook clip style grid - 2 columns on mobile, 3 on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 md:gap-6">
          {items.map((item, index) => (
            <motion.div
              id={`enjoy-note-${index}`}
              key={item.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="relative p-4 sm:p-6 bg-white border border-black/[0.06] rounded-xl shadow-[0_2px_12px_-4px_rgba(0,0,0,0.03)] hover:shadow-[0_6px_20px_-6px_rgba(0,0,0,0.06)] hover:border-black/15 transition-all duration-200 flex flex-col justify-between"
            >
              {/* Highlight top accent */}
              <div className="absolute top-0 left-4 right-4 sm:left-6 sm:right-6 h-[2px] bg-black/[0.06] rounded-full"></div>
              
              <div>
                <div className="flex justify-between items-center mb-2.5 sm:mb-4">
                  <span className="font-mono text-[9px] sm:text-[10px] tracking-widest text-[#737373] uppercase bg-[#FAF8F5] border border-black/[0.04] px-2 py-0.5 rounded-full font-medium">
                    {item.label}
                  </span>
                  {item.icon}
                </div>

                <p className="font-serif text-base sm:text-lg text-[#171717] leading-snug font-normal italic">
                  {item.value}
                </p>
              </div>

              <div className="mt-3 sm:mt-5 pt-2 sm:pt-3 border-t border-dashed border-black/[0.06] flex justify-between items-center">
                <span className="text-[9px] font-mono text-[#737373] uppercase tracking-widest font-medium">Type: {item.tag}</span>
                <span className="text-[10px] font-mono text-[#737373]">2026</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Small personal observation (Rakesh Moment) */}
        <p className="font-serif text-xs md:text-sm text-[#737373] leading-relaxed italic border-l-2 border-[#1E40AF]/30 pl-3 sm:pl-4">
          "Curiosity has taken me to podcasts, books, communities, and ideas I never planned to explore, but I've realized finding the right source is half the journey."
        </p>

      </div>
    </section>
  );
}

