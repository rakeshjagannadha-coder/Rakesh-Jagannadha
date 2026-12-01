import { useState, useEffect, useRef, type MouseEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Project, PUBLISHED_PROJECTS_DATA } from "../data";
import { ArrowUpRight, X, Sparkles } from "lucide-react";
import { trackEvent } from "../utils/analytics";

interface ThingsIveBuiltSectionProps {
  onNavigateProject?: (slug: string) => void;
}

const MOBILE_DESCRIPTOR_MAP: Record<string, string> = {
  "derma-ai": "Clinical AI",
  signal: "Daily Briefing",
  "name-your-brand": "Brand Studio",
  "chill-bro": "Cinema Quiz",
  neeru: "Hydration",
  "riddle-room": "Web Game",
  "india-connect": "Civic Directory",
  aura: "Audio Studio",
};

export default function ThingsIveBuiltSection({ onNavigateProject }: ThingsIveBuiltSectionProps) {
  const [projects] = useState<Project[]>(PUBLISHED_PROJECTS_DATA);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const handleImageError = (projectId: string) => {
    setBrokenImages((prev) => ({ ...prev, [projectId]: true }));
  };

  const openQuickLook = (project: Project, triggerEl?: HTMLElement | null) => {
    lastTriggerRef.current = triggerEl || (document.activeElement as HTMLElement | null);
    setSelectedProject(project);
    trackEvent("project_detail_view", {
      project_title: project.title,
      project_slug: project.slug,
      view_mode: "quick_look_modal",
    });
  };

  const closeQuickLook = () => {
    setSelectedProject(null);
  };

  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const rafId = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeQuickLook();
        return;
      }

      if (e.key === "Tab" && modalRef.current) {
        const focusables = modalRef.current.querySelectorAll<HTMLElement>(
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
      lastTriggerRef.current?.focus();
    };
  }, [selectedProject]);

  const handleProjectPageNav = (e: MouseEvent<HTMLAnchorElement>, project: Project) => {
    if (!onNavigateProject || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    setSelectedProject(null);
    onNavigateProject(project.slug);
  };

  return (
    <section
      id="things-ive-built"
      className="relative py-9 sm:py-14 md:py-28 px-4 sm:px-8 md:px-12 bg-[#FAF8F5] border-t border-black/[0.06] scroll-mt-14 md:scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto w-full lg:pl-10 space-y-5 sm:space-y-8 md:space-y-12">
        {/* Header Block */}
        <div className="space-y-1.5 md:space-y-2.5 max-w-2xl">
          <p className="text-xs font-mono tracking-widest text-[#595959] uppercase">
            06 · Creations &amp; Experiments
          </p>
          <h2 className="font-serif text-[28px] sm:text-4xl md:text-5xl text-[#171717] font-normal tracking-tight">
            Things I've Built
          </h2>
          <p className="font-serif italic text-base sm:text-xl text-[#525252]">
            Some things I made because I wanted to see if I could.
          </p>
        </div>

        {/* Visual 2-Col Collection on Mobile, Full Editorial Grid on Tablet/Desktop */}
        {projects.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4 md:gap-6">
            {projects.map((project, index) => {
              const isBroken = brokenImages[project.id];
              const mobileDescriptor =
                MOBILE_DESCRIPTOR_MAP[project.slug] ||
                project.applicationCategory?.replace("Application", "") ||
                "Project";

              return (
                <motion.article
                  id={`project-card-${project.id}`}
                  key={project.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex flex-col justify-between bg-white border border-black/[0.08] hover:border-black/20 rounded-xl p-2.5 sm:p-4 md:p-5 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.03)] transition-colors"
                >
                  <div>
                    {/* Accessible Interactive Trigger for Quick Look */}
                    <button
                      type="button"
                      onClick={(e) => openQuickLook(project, e.currentTarget)}
                      aria-label={`Inspect ${project.title}`}
                      className="w-full text-left cursor-pointer flex flex-col md:block"
                    >
                      <div className="relative w-full aspect-[16/10] overflow-hidden rounded-lg bg-[#F3F0EC] border border-black/[0.06] p-1 md:p-1.5">
                        {!isBroken && project.imageUrl ? (
                          <img
                            src={project.imageUrl}
                            alt={project.altText || `${project.title} built by Rakesh Jagannadha`}
                            width={1200}
                            height={750}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            onError={() => handleImageError(project.id)}
                            className="w-full h-full object-cover rounded-[4px] md:rounded-[5px] transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        ) : (
                          <div className="w-full h-full rounded-[4px] md:rounded-[5px] bg-[#F3F0EC] flex flex-col items-center justify-center p-2 md:p-4 text-center text-[#171717]">
                            <Sparkles className="w-4 h-4 md:w-5 md:h-5 text-[#1E40AF] mb-1 md:mb-1.5" aria-hidden="true" />
                            <span className="font-serif italic text-sm md:text-lg">{project.title}</span>
                          </div>
                        )}
                      </div>

                      <div className="min-w-0 mt-2.5 sm:mt-3 md:mt-4 px-0.5 md:px-0">
                        <h3 className="font-serif text-[17px] sm:text-xl md:text-2xl text-[#171717] font-normal leading-snug tracking-tight group-hover:text-[#1E40AF] transition-colors">
                          {project.title}
                        </h3>
                        <p className="font-mono text-[10.5px] uppercase tracking-wider text-[#595959] mt-0.5 md:hidden">
                          {mobileDescriptor}
                        </p>
                      </div>

                      <p className="hidden md:block md:mt-1.5 font-sans text-[15px] text-[#525252] leading-relaxed">
                        {project.summary.split("\n")[0]}
                      </p>
                    </button>
                  </div>

                  {/* Card Footer Bar (Desktop/Tablet Only; Mobile opens cleanly in Quick Look Sheet) */}
                  <div className="hidden md:flex mt-5 pt-3 border-t border-black/[0.06] items-center justify-between gap-3">
                    <div className="flex items-center gap-4">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${project.title} live website (opens in new tab)`}
                          onClick={() =>
                            trackEvent("project_live_outbound_click", {
                              project_title: project.title,
                              project_slug: project.slug,
                              url: project.liveUrl || "",
                            })
                          }
                          className="inline-flex items-center gap-1 min-h-[44px] text-xs font-mono font-medium tracking-wider text-[#1E40AF] hover:text-[#171717] uppercase transition-colors"
                        >
                          <span>Live App</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} on GitHub (opens in new tab)`}
                          onClick={() =>
                            trackEvent("github_outbound_click", {
                              project_title: project.title,
                              project_slug: project.slug,
                              url: project.githubUrl || "",
                            })
                          }
                          className="inline-flex items-center gap-1 min-h-[44px] text-xs font-mono font-medium tracking-wider text-[#1E40AF] hover:text-[#171717] uppercase transition-colors"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}
                      {!project.liveUrl && !project.githubUrl && (
                        <button
                          type="button"
                          onClick={(e) => openQuickLook(project, e.currentTarget)}
                          className="inline-flex items-center min-h-[44px] text-xs font-mono font-medium tracking-wider text-[#595959] hover:text-[#1E40AF] uppercase transition-colors cursor-pointer"
                        >
                          Quick Look
                        </button>
                      )}
                    </div>

                    <a
                      href={`/projects/${project.slug}`}
                      onClick={(e) => handleProjectPageNav(e, project)}
                      aria-label={`View full details for ${project.title}`}
                      className="inline-flex items-center min-h-[44px] text-xs font-mono uppercase tracking-wider text-[#595959] hover:text-[#1E40AF] transition-colors whitespace-nowrap"
                    >
                      Details →
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </div>
        ) : (
          <div className="p-10 text-center border border-black/[0.08] rounded-xl bg-white space-y-2">
            <p className="font-serif text-xl text-[#171717]">No published projects yet.</p>
            <p className="font-sans text-sm text-[#595959] max-w-sm mx-auto">
              New projects and experiments will appear here as they are published.
            </p>
          </div>
        )}
      </div>

      {/* Quick Look Sheet (Mobile Bottom Sheet, Desktop Centered Dialog) */}
      <AnimatePresence>
        {selectedProject && (
          <div
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/45 backdrop-blur-xs"
            onClick={(e) => {
              if (e.target === e.currentTarget) closeQuickLook();
            }}
          >
            <motion.div
              ref={modalRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="quick-look-title"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl max-h-[88dvh] sm:max-h-[90vh] flex flex-col bg-[#FAF8F5] border-t sm:border border-black/[0.1] rounded-t-2xl sm:rounded-xl shadow-2xl overflow-hidden"
            >
              {/* Header */}
              <div className="px-5 pt-2.5 pb-3.5 sm:px-8 sm:pt-7 sm:pb-4 border-b border-black/[0.06] shrink-0">
                <div className="w-9 h-1 rounded-full bg-black/15 mx-auto mb-2.5 sm:hidden" aria-hidden="true" />
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-0.5 sm:space-y-1">
                    <p className="text-xs font-mono tracking-wider text-[#1E40AF] uppercase font-medium">
                      Project Details
                    </p>
                    <h3
                      id="quick-look-title"
                      className="font-serif text-2xl sm:text-3xl text-[#171717] font-normal tracking-tight"
                    >
                      {selectedProject.title}
                    </h3>
                  </div>

                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={closeQuickLook}
                    className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-black/[0.08] bg-white text-[#525252] hover:text-[#171717] hover:border-black/20 transition-colors cursor-pointer shrink-0"
                    aria-label="Close project details"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Scrollable Middle Content */}
              <div className="px-5 py-4 sm:px-8 sm:py-5 overflow-y-auto flex-1 space-y-4 sm:space-y-5">
                {/* Warm Neutral Presentation Frame */}
                <div className="aspect-[16/10] overflow-hidden rounded-lg bg-[#F3F0EC] border border-black/[0.06] p-1.5 sm:p-2">
                  {!brokenImages[selectedProject.id] && selectedProject.imageUrl ? (
                    <img
                      src={selectedProject.imageUrl}
                      alt={selectedProject.altText || `${selectedProject.title} built by Rakesh Jagannadha`}
                      width={1200}
                      height={750}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(selectedProject.id)}
                      className="w-full h-full object-contain rounded-[5px]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-[#171717]">
                      <Sparkles className="w-6 h-6 text-[#1E40AF] mb-2" aria-hidden="true" />
                      <span className="font-serif italic text-xl">{selectedProject.title}</span>
                    </div>
                  )}
                </div>

                {/* Summary */}
                <div className="space-y-2">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#595959]">
                    Overview
                  </p>
                  <p className="font-sans text-[15px] sm:text-base text-[#525252] leading-[1.7] whitespace-pre-line">
                    {selectedProject.summary}
                  </p>
                </div>
              </div>

              {/* Sticky Footer */}
              <div className="px-5 py-3 pb-[max(0.875rem,env(safe-area-inset-bottom))] sm:px-8 sm:py-5 border-t border-black/[0.08] bg-white/70 sm:bg-transparent shrink-0 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${selectedProject.title} website (opens in new tab)`}
                      onClick={() =>
                        trackEvent("project_live_outbound_click", {
                          project_title: selectedProject.title,
                          project_slug: selectedProject.slug,
                          url: selectedProject.liveUrl || "",
                        })
                      }
                      className="inline-flex items-center gap-2 min-h-[44px] px-4 sm:px-5 py-2.5 bg-[#171717] hover:bg-[#1E40AF] text-[#FAF8F5] text-xs font-mono tracking-wider uppercase rounded-full transition-colors cursor-pointer"
                    >
                      <span>Visit Website</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                  {selectedProject.githubUrl ? (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${selectedProject.title} repository on GitHub (opens in new tab)`}
                      onClick={() =>
                        trackEvent("github_outbound_click", {
                          project_title: selectedProject.title,
                          project_slug: selectedProject.slug,
                          url: selectedProject.githubUrl || "",
                        })
                      }
                      className={
                        selectedProject.liveUrl
                          ? "inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 border border-black/[0.15] hover:border-[#1E40AF] text-[#171717] hover:text-[#1E40AF] text-xs font-mono tracking-wider uppercase rounded-full transition-colors"
                          : "inline-flex items-center gap-2 min-h-[44px] px-4 sm:px-5 py-2.5 bg-[#171717] hover:bg-[#1E40AF] text-[#FAF8F5] text-xs font-mono tracking-wider uppercase rounded-full transition-colors"
                      }
                    >
                      <span>View Repository</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  ) : !selectedProject.liveUrl ? (
                    <span className="text-xs font-mono text-[#595959]">Personal Experiment</span>
                  ) : null}
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={`/projects/${selectedProject.slug}`}
                    onClick={(e) => handleProjectPageNav(e, selectedProject)}
                    className="inline-flex items-center min-h-[44px] px-0 sm:px-3 py-2 text-xs font-mono uppercase tracking-wider text-[#1E40AF] hover:underline"
                  >
                    View Project Details →
                  </a>
                  <button
                    type="button"
                    onClick={closeQuickLook}
                    className="hidden sm:inline-flex items-center min-h-[44px] px-4 py-2 text-xs font-mono uppercase tracking-wider text-[#595959] hover:text-[#171717] cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
