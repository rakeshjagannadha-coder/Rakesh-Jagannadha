import { motion } from "motion/react";
import { BookOpen, Headphones, Film, Compass, Rocket, Users } from "lucide-react";

export default function CurrentlyEnjoyingSection() {
  const items = [
    {
      label: "Reading",
      value: "Unseen: The Untold Story of Deepinder Goyal",
      icon: <BookOpen className="w-4 h-4 text-emerald-600/80" />,
      tag: "Book"
    },
    {
      label: "Listening",
      value: "WTF Podcasts (Nikhil Kamath & builders)",
      icon: <Headphones className="w-4 h-4 text-blue-600/80" />,
      tag: "Podcast"
    },
    {
      label: "Watching",
      value: "Classic cinema & story-driven movies",
      icon: <Film className="w-4 h-4 text-purple-600/80" />,
      tag: "Cinema"
    },
    {
      label: "Exploring",
      value: "Next-generation generative AI tools",
      icon: <Compass className="w-4 h-4 text-amber-600/80" />,
      tag: "Tech"
    },
    {
      label: "Building",
      value: "My own entrepreneurship journey",
      icon: <Rocket className="w-4 h-4 text-rose-600/80" />,
      tag: "Ventures"
    },
    {
      label: "Meeting",
      value: "High-agency, extremely curious people",
      icon: <Users className="w-4 h-4 text-indigo-600/80" />,
      tag: "Humans"
    }
  ];

  return (
    <section id="enjoying-chapter" className="relative py-20 px-6 md:px-12 bg-[#F3F0EC] border-t border-b border-black/5">
      {/* Editorial side vertical frame line */}
      <div className="absolute left-6 md:left-12 top-0 bottom-0 w-[1px] bg-[#171717]/5 pointer-events-none"></div>

      <div className="max-w-4xl lg:pl-16 mx-auto w-full space-y-12">
        <div className="space-y-3">
          <p className="text-xs font-mono tracking-[0.25em] text-[#666666] uppercase font-medium">Present Focus</p>
          <h2 className="font-serif text-3xl md:text-4xl text-[#171717] font-normal tracking-tight">
            Currently Enjoying
          </h2>
          <p className="font-serif italic text-sm text-[#666666]">
            A snapshot of where my time, attention, and mental energy are being spent right now.
          </p>
        </div>

        {/* Minimal human notebook clip style grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, index) => (
            <motion.div
              id={`enjoy-note-${index}`}
              key={item.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.04 }}
              className="relative p-6 bg-white border border-[#171717]/10 rounded-sm shadow-xs hover:shadow-md transition-shadow duration-300"
            >
              {/* Highlight ribbon header */}
              <div className="absolute top-0 left-0 w-full h-[3px] bg-neutral-300/40"></div>
              
              <div className="flex justify-between items-center mb-4">
                <span className="font-mono text-[10px] tracking-widest text-[#666666] uppercase bg-neutral-100 px-2 py-0.5 rounded-sm">
                  {item.label}
                </span>
                {item.icon}
              </div>

              <p className="font-serif text-lg text-neutral-800 leading-snug font-normal italic">
                {item.value}
              </p>

              <div className="mt-4 pt-3 border-t border-dashed border-neutral-100 flex justify-between items-center">
                <span className="text-[9px] font-mono text-neutral-400 uppercase tracking-widest">Type: {item.tag}</span>
                <span className="text-[9px] font-sans text-neutral-400">2026</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Small personal observation (Rakesh Moment) */}
        <p className="font-serif text-xs md:text-sm text-neutral-400 leading-relaxed italic border-l border-neutral-200 pl-4">
          "Curiosity has taken me to podcasts, books, communities, and ideas I never planned to explore, but I've realized finding the right source is half the journey."
        </p>

      </div>
    </section>
  );
}
