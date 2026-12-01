import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SHAPED_BY_DATA, ShapedBlock } from "../data";
import { ChevronDown, ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import MobileBottomSheet from "./MobileBottomSheet";

export default function ShapedMeSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [sheetIndex, setSheetIndex] = useState<number | null>(null);
  const [activeRailIndex, setActiveRailIndex] = useState(0);
  const railRef = useRef<HTMLDivElement>(null);

  const handleToggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const handleRailScroll = () => {
    const rail = railRef.current;
    if (!rail) return;
    const firstCard = rail.querySelector<HTMLElement>("[data-rail-card]");
    const step = firstCard ? firstCard.offsetWidth + 14 : 260;
    const nextIdx = Math.min(
      SHAPED_BY_DATA.length - 1,
      Math.max(0, Math.round(rail.scrollLeft / step))
    );
    setActiveRailIndex(nextIdx);
  };

  const scrollToCard = (targetIndex: number) => {
    const clamped = Math.max(0, Math.min(SHAPED_BY_DATA.length - 1, targetIndex));
    setActiveRailIndex(clamped);
    const rail = railRef.current;
    if (!rail) return;
    const cards = rail.querySelectorAll<HTMLElement>("[data-rail-card]");
    cards[clamped]?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
  };

  const activeSheetBlock = sheetIndex !== null ? SHAPED_BY_DATA[sheetIndex] : null;

  return (
    <section
      id="shaped-me"
      className="relative py-10 sm:py-14 md:py-28 px-4 sm:px-8 md:px-12 bg-[#F7F5F2] border-t border-black/[0.06] overflow-x-clip scroll-mt-14 md:scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto w-full lg:pl-10 space-y-5 sm:space-y-8 md:space-y-12">
        {/* Header Block */}
        <div className="flex items-end justify-between gap-4">
          <div className="space-y-1.5 md:space-y-2.5 max-w-2xl">
            <p className="text-xs font-mono tracking-widest text-[#595959] uppercase">
              03 · History &amp; Roots
            </p>
            <h2 className="font-serif text-[28px] sm:text-4xl md:text-5xl text-[#171717] font-normal tracking-tight">
              Things That Shaped Me
            </h2>
            <p className="font-serif italic text-base sm:text-xl text-[#525252]">
              A few places and obsessions that quietly changed how I see the world.
            </p>
          </div>
        </div>

        {/* Horizontal Storytelling Rail on Mobile (<md), Exact Asymmetric 2+3 Grid on Desktop (md+) */}
        <div
          ref={railRef}
          onScroll={handleRailScroll}
          aria-label="Things that shaped me stories"
          className="flex md:grid md:grid-cols-6 gap-3.5 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none scroll-pl-4 -mx-4 px-4 md:mx-0 md:px-0 no-scrollbar pb-1 md:pb-0"
        >
          {SHAPED_BY_DATA.map((block: ShapedBlock, index) => {
            const isExpanded = expandedId === block.id;
            const notePanelId = `shaped-note-${block.id}`;
            const gridSpan = index < 2 ? "md:col-span-3" : "md:col-span-2";

            return (
              <motion.article
                id={`shaped-block-${block.id}`}
                data-rail-card
                key={block.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className={`${gridSpan} shrink-0 w-[74vw] max-w-[272px] snap-start md:w-auto md:max-w-none flex flex-col justify-between bg-white border border-black/[0.08] rounded-xl p-3.5 sm:p-5 md:p-6 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.03)]`}
              >
                {/* Mobile Card Trigger -> Opens Bottom Sheet */}
                <button
                  type="button"
                  onClick={() => setSheetIndex(index)}
                  aria-label={`Read reflection on ${block.title}`}
                  className="md:hidden text-left w-full flex flex-col justify-between h-full gap-3 cursor-pointer group"
                >
                  <div className="space-y-2.5 w-full">
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#F3F0EC] border border-black/[0.06]">
                      <img
                        src={block.imageUrl}
                        alt={block.imageAlt}
                        width={960}
                        height={720}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>

                    <div className="space-y-1">
                      <p className="font-mono text-[11px] tabular-nums text-[#595959]">
                        Chapter {block.num}
                      </p>
                      <h3 className="font-serif italic text-[22px] text-[#171717] leading-tight group-hover:text-[#1E40AF] transition-colors">
                        {block.title}
                      </h3>
                      <p className="font-sans text-[13.5px] text-[#525252] leading-snug">
                        {block.description}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#1E40AF] pt-2 border-t border-black/[0.06] w-full justify-between">
                    <span>Read reflection</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </button>

                {/* Desktop Card Body (Unchanged Approved Design) */}
                <div className="hidden md:block space-y-4">
                  {/* Editorial Photo */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#F3F0EC] border border-black/[0.06]">
                    <img
                      src={block.imageUrl}
                      alt={block.imageAlt}
                      width={960}
                      height={720}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Metadata & Copy */}
                  <div className="space-y-1.5">
                    <p className="font-mono text-xs tabular-nums text-[#595959]">
                      Chapter {block.num}
                    </p>
                    <h3 className="font-serif italic text-2xl sm:text-[26px] text-[#171717] leading-tight">
                      {block.title}
                    </h3>
                    <p className="font-sans text-[15px] sm:text-base text-[#525252] leading-relaxed">
                      {block.description}
                    </p>
                  </div>
                </div>

                {/* Desktop Expandable Deeper Note */}
                <div className="hidden md:block mt-5 pt-3 border-t border-black/[0.06]">
                  <button
                    id={`toggle-note-${block.id}`}
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={notePanelId}
                    onClick={() => handleToggle(block.id)}
                    className="flex justify-between items-center w-full min-h-[44px] text-xs font-mono uppercase tracking-wider text-[#171717] hover:text-[#1E40AF] transition-colors cursor-pointer"
                  >
                    <span>{isExpanded ? "Hide reflection" : "Read reflection"}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#595959] transition-transform duration-200 ${
                        isExpanded ? "rotate-180 text-[#1E40AF]" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        id={notePanelId}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <p className="pt-2 font-serif italic text-base text-[#525252] leading-relaxed">
                          {block.longerNote}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Mobile Rail Controls & Progress */}
        <div className="flex md:hidden items-center justify-between pt-1">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {SHAPED_BY_DATA.map((item, idx) => (
              <span
                key={item.id}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  idx === activeRailIndex ? "w-5 bg-[#1E40AF]" : "w-1.5 bg-black/15"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="font-mono text-xs tabular-nums text-[#595959] mr-1">
              {String(activeRailIndex + 1).padStart(2, "0")} /{" "}
              {String(SHAPED_BY_DATA.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => scrollToCard(activeRailIndex - 1)}
              disabled={activeRailIndex === 0}
              aria-label="Previous chapter card"
              className="w-11 h-11 rounded-full border border-black/[0.12] bg-white flex items-center justify-center text-[#171717] disabled:opacity-35 hover:border-[#1E40AF] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToCard(activeRailIndex + 1)}
              disabled={activeRailIndex === SHAPED_BY_DATA.length - 1}
              aria-label="Next chapter card"
              className="w-11 h-11 rounded-full border border-black/[0.12] bg-white flex items-center justify-center text-[#171717] disabled:opacity-35 hover:border-[#1E40AF] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Reflection Bottom Sheet */}
      <MobileBottomSheet
        isOpen={activeSheetBlock !== null}
        onClose={() => setSheetIndex(null)}
        titleId="shaped-sheet-title"
        kicker={activeSheetBlock ? `Chapter ${activeSheetBlock.num}` : undefined}
        title={activeSheetBlock?.title || ""}
        footer={
          sheetIndex !== null && (
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setSheetIndex((prev) => (prev !== null ? Math.max(0, prev - 1) : 0))}
                disabled={sheetIndex === 0}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3 text-xs font-mono uppercase tracking-wider text-[#171717] disabled:opacity-35 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>Previous</span>
              </button>

              <span className="font-mono text-xs tabular-nums text-[#595959]">
                {String(sheetIndex + 1).padStart(2, "0")} / {String(SHAPED_BY_DATA.length).padStart(2, "0")}
              </span>

              <button
                type="button"
                onClick={() =>
                  setSheetIndex((prev) =>
                    prev !== null ? Math.min(SHAPED_BY_DATA.length - 1, prev + 1) : 0
                  )
                }
                disabled={sheetIndex === SHAPED_BY_DATA.length - 1}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3 text-xs font-mono uppercase tracking-wider text-[#1E40AF] disabled:opacity-35 cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )
        }
      >
        {activeSheetBlock && (
          <>
            <div className="aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#F3F0EC] border border-black/[0.06]">
              <img
                src={activeSheetBlock.imageUrl}
                alt={activeSheetBlock.imageAlt}
                width={960}
                height={720}
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <p className="font-sans text-[15px] text-[#171717] font-medium leading-relaxed">
              {activeSheetBlock.description}
            </p>

            <p className="font-serif italic text-lg text-[#525252] leading-relaxed">
              {activeSheetBlock.longerNote}
            </p>
          </>
        )}
      </MobileBottomSheet>
    </section>
  );
}
