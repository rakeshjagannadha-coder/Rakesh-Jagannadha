import { useState, type MouseEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Project, PUBLISHED_PROJECTS_DATA } from "../data";
import { ArrowUpRight, X, Sparkles } from "lucide-react";
import { trackEvent } from "../utils/analytics";

interface ThingsIveBuiltSectionProps {
  onNavigateProject?: (slug: string) => void;
}

export default function ThingsIveBuiltSection({ onNavigateProject }: ThingsIveBuiltSectionProps) {
  // Use published projects directly from TypeScript data
  const [projects] = useState<Project[]>(PUBLISHED_PROJECTS_DATA);

  // State for expanded project detail modal (Quick Look Specimen)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Image load error fallback tracker
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const handleImageError = (projectId: string) => {
    setBrokenImages((prev) => ({ ...prev, [projectId]: true }));
  };

  const resolveImageUrl = (url: string) => {
    return url || "";
  };

  const openQuickLook = (project: Project) => {
    setSelectedProject(project);
    trackEvent("project_detail_view", {
      project_title: project.title,
      project_slug: project.slug,
      view_mode: "quick_look_modal",
    });
  };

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
      className="relative min-h-0 md:min-h-screen py-10 sm:py-14 md:py-28 px-6 md:px-12 bg-[#FAF8F5]"
    >
      <div className="max-w-6xl lg:pl-16 mx-auto w-full space-y-6 md:space-y-14">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 border-l-2 border-[#1E40AF]/20 pl-5 md:pl-6">
          <div className="space-y-1.5 md:space-y-2 max-w-2xl">
            <p className="text-xs font-sans tracking-[0.3em] text-[#737373] uppercase font-medium">
              Creations &amp; Experiments
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-6xl text-[#171717] font-normal tracking-tight">
              Things I've Built
            </h2>
            <p className="font-serif italic text-sm sm:text-base md:text-xl text-[#525252]">
              Some things I made because I wanted to see if I could.
            </p>
          </div>
        </div>

        {/* Project Cards - Smooth Horizontal Carousel on Mobile, 3-Column Grid on Desktop */}
        {projects.length > 0 ? (
          <div className="space-y-3">
            <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-7 pt-2 overflow-x-auto md:overflow-visible snap-x snap-mandatory scrollbar-hide -mx-6 px-6 md:mx-0 md:px-0">
              {projects.map((project, index) => {
                const isBroken = brokenImages[project.id];
                const resolvedSrc = resolveImageUrl(project.imageUrl);

                return (
                  <motion.div
                    id={`project-card-${project.id}`}
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.5, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                    className="group flex flex-col justify-between bg-white border border-black/[0.06] hover:border-black/15 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_-6px_rgba(0,0,0,0.06)] rounded-2xl p-4 sm:p-5 transition-all duration-300 relative shrink-0 w-[82vw] max-w-[310px] md:w-auto md:shrink snap-center"
                  >
                    <div>
                      {/* Project Image Viewport with Click-to-Expand Quick Look */}
                      <div
                        onClick={() => openQuickLook(project)}
                        className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#F3F0EC] border border-black/[0.04] mb-3.5 cursor-pointer"
                      >
                        {!isBroken && resolvedSrc ? (
                          <img
                            src={resolvedSrc}
                            alt={project.altText || `${project.title} built by Rakesh Jagannadha`}
                            width={1280}
                            height={800}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            onError={() => handleImageError(project.id)}
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-neutral-800 to-neutral-950 flex flex-col items-center justify-center p-4 text-center text-white">
                            <Sparkles className="w-6 h-6 text-amber-300/80 mb-1.5" />
                            <span className="font-serif text-sm tracking-wide text-neutral-200">{project.title}</span>
                          </div>
                        )}
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <span className="bg-white/95 backdrop-blur-xs text-[#171717] text-[11px] font-mono uppercase px-3 py-1.5 rounded-full shadow-xs tracking-wider font-medium">
                            View Specimen
                          </span>
                        </div>
                      </div>

                      {/* Title and Summary */}
                      <div className="space-y-2">
                        <h3
                          onClick={() => openQuickLook(project)}
                          className="font-serif text-xl sm:text-2xl text-[#171717] font-normal leading-snug tracking-tight group-hover:text-[#1E40AF] transition-colors cursor-pointer"
                        >
                          {project.title}
                        </h3>

                        <p className="font-sans text-xs sm:text-sm text-[#525252] font-light leading-relaxed line-clamp-3">
                          {project.summary}
                        </p>
                      </div>
                    </div>

                    {/* Card Footer Bar */}
                    <div className="mt-4 pt-3 border-t border-dashed border-black/[0.06] flex items-center justify-between">
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackEvent("github_outbound_click", {
                              project_title: project.title,
                              project_slug: project.slug,
                              url: project.githubUrl || "",
                            })
                          }
                          className="inline-flex items-center gap-1.5 text-xs font-mono font-medium tracking-wider text-[#1E40AF] hover:text-[#171717] uppercase transition-colors"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      ) : project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackEvent("project_live_outbound_click", {
                              project_title: project.title,
                              project_slug: project.slug,
                              url: project.liveUrl || "",
                            })
                          }
                          className="inline-flex items-center gap-1.5 text-xs font-mono font-medium tracking-wider text-[#1E40AF] hover:text-[#171717] uppercase transition-colors"
                        >
                          <span>Live App</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <button
                          onClick={() => openQuickLook(project)}
                          className="text-xs font-mono font-medium tracking-wider text-[#737373] hover:text-[#1E40AF] uppercase transition-colors cursor-pointer"
                        >
                          Case Note
                        </button>
                      )}

                      <a
                        href={`/projects/${project.slug}`}
                        onClick={(e) => handleProjectPageNav(e, project)}
                        className="text-[11px] font-sans text-[#737373] hover:text-[#1E40AF] transition-colors cursor-pointer"
                      >
                        Details &rarr;
                      </a>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Mobile Swipe Helper Label */}
            <p className="block md:hidden text-[11px] font-mono tracking-wider text-[#737373] text-center pt-1">
              &larr; Swipe to explore projects &rarr;
            </p>
          </div>
        ) : (
          /* Empty State Fallback */
          <div className="p-12 text-center border border-dashed border-black/[0.1] rounded-2xl bg-white/40 space-y-3">
            <p className="font-serif text-lg text-[#171717]">No projects recorded yet.</p>
            <p className="font-sans text-xs text-[#737373] max-w-sm mx-auto">
              Projects will appear here once defined in projects.json.
            </p>
          </div>
        )}
      </div>

      {/* ========================================================
          EXPANDED SPECIMEN DETAIL MODAL (QUICK LOOK)
          ======================================================== */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/40 backdrop-blur-xs overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl bg-[#FAF8F5] border border-black/[0.08] rounded-2xl shadow-2xl p-6 md:p-8 space-y-6 my-8"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-black/5 text-[#737373] hover:text-[#171717] transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Header */}
              <div className="space-y-1.5 pr-8">
                <p className="text-[10px] font-mono tracking-widest text-[#1E40AF] uppercase font-semibold">
                  Project Specimen
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#171717] font-normal tracking-tight">
                  {selectedProject.title}
                </h3>
              </div>

              {/* Expanded Image */}
              <div className="aspect-[16/10] overflow-hidden rounded-xl bg-neutral-900 border border-black/[0.06] shadow-inner">
                <img
                  src={resolveImageUrl(selectedProject.imageUrl)}
                  alt={selectedProject.altText || `${selectedProject.title} built by Rakesh Jagannadha`}
                  width={1280}
                  height={800}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain bg-[#171717]"
                />
              </div>

              {/* Narrative Story / Summary */}
              <div className="space-y-3">
                <p className="font-mono text-xs uppercase tracking-widest text-[#737373] font-medium">
                  Architecture &amp; Concept
                </p>
                <p className="font-sans text-sm md:text-base text-[#525252] font-light leading-relaxed whitespace-pre-line">
                  {selectedProject.summary}
                </p>
              </div>

              {/* Modal Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-black/[0.06]">
                <div className="flex flex-wrap items-center gap-2.5">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent("project_live_outbound_click", {
                          project_title: selectedProject.title,
                          project_slug: selectedProject.slug,
                          url: selectedProject.liveUrl || "",
                        })
                      }
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#171717] hover:bg-[#1E40AF] text-[#FAF8F5] text-xs font-mono tracking-wider uppercase rounded-full transition-colors cursor-pointer shadow-xs"
                    >
                      <span>Visit Website</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                  {selectedProject.githubUrl ? (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent("github_outbound_click", {
                          project_title: selectedProject.title,
                          project_slug: selectedProject.slug,
                          url: selectedProject.githubUrl || "",
                        })
                      }
                      className={
                        selectedProject.liveUrl
                          ? "inline-flex items-center gap-2 px-4 py-2.5 border border-black/[0.12] hover:border-[#1E40AF] text-[#171717] hover:text-[#1E40AF] text-xs font-mono tracking-wider uppercase rounded-full transition-colors cursor-pointer"
                          : "inline-flex items-center gap-2 px-5 py-2.5 bg-[#171717] hover:bg-[#1E40AF] text-[#FAF8F5] text-xs font-mono tracking-wider uppercase rounded-full transition-colors cursor-pointer shadow-xs"
                      }
                    >
                      <span>View Repository</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  ) : !selectedProject.liveUrl ? (
                    <span className="text-xs font-mono text-[#737373]">Private Archive</span>
                  ) : null}
                </div>

                <div className="flex items-center gap-3">
                  <a
                    href={`/projects/${selectedProject.slug}`}
                    onClick={(e) => handleProjectPageNav(e, selectedProject)}
                    className="px-3 py-2 text-xs font-mono uppercase tracking-wider text-[#1E40AF] hover:underline"
                  >
                    Specimen Link
                  </a>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="px-4 py-2 text-xs font-mono uppercase tracking-wider text-[#737373] hover:text-[#171717] cursor-pointer"
                  >
                    Close Specimen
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
