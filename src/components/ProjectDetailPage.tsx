import { useState, type MouseEvent } from "react";
import { ArrowLeft, ArrowUpRight, Sparkles } from "lucide-react";
import { Project, PUBLISHED_PROJECTS_DATA } from "../data";
import { trackEvent } from "../utils/analytics";

interface ProjectDetailPageProps {
  project: Project;
  onBackHome: () => void;
  onNavigateProject: (slug: string) => void;
}

export default function ProjectDetailPage({
  project,
  onBackHome,
  onNavigateProject,
}: ProjectDetailPageProps) {
  const [imageBroken, setImageBroken] = useState(false);

  const otherProjects = PUBLISHED_PROJECTS_DATA.filter((p) => p.slug !== project.slug);

  const handleLinkNav = (e: MouseEvent<HTMLAnchorElement>, slug?: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    if (slug) {
      onNavigateProject(slug);
    } else {
      onBackHome();
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#171717] selection:bg-blue-600/10 selection:text-neutral-900 px-6 py-10 md:px-12 md:py-16">
      <main className="max-w-3xl mx-auto space-y-8 md:space-y-12">
        {/* Semantic Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#737373]">
          <a
            href="/"
            onClick={(e) => handleLinkNav(e)}
            className="hover:text-[#1E40AF] transition-colors inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Rakesh Jagannadha</span>
          </a>
          <span>/</span>
          <a
            href="/#things-ive-built"
            onClick={(e) => handleLinkNav(e)}
            className="hover:text-[#1E40AF] transition-colors"
          >
            Things I've Built
          </a>
          <span>/</span>
          <span className="text-[#171717] font-medium" aria-current="page">
            {project.title}
          </span>
        </nav>

        {/* Project Specimen Article */}
        <article className="bg-white border border-black/[0.06] rounded-2xl p-6 md:p-10 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.04)] space-y-6 md:space-y-8">
          <header className="space-y-2 border-l-2 border-[#1E40AF]/25 pl-4 md:pl-5">
            <p className="text-[11px] font-mono tracking-widest text-[#1E40AF] uppercase font-semibold">
              Project Specimen • Built by{" "}
              <a
                href="/"
                onClick={(e) => handleLinkNav(e)}
                className="underline decoration-[#1E40AF]/30 hover:decoration-[#1E40AF]"
              >
                Rakesh Jagannadha
              </a>
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#171717] font-normal tracking-tight">
              {project.title}
            </h1>
          </header>

          {/* Project Visual */}
          <div className="aspect-[16/10] overflow-hidden rounded-xl bg-neutral-900 border border-black/[0.06] shadow-inner">
            {!imageBroken && project.imageUrl ? (
              <img
                src={project.imageUrl}
                alt={project.altText || `${project.title} by Rakesh Jagannadha`}
                width={1280}
                height={800}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setImageBroken(true)}
                className="w-full h-full object-contain bg-[#171717]"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-neutral-800 to-neutral-950 flex flex-col items-center justify-center p-6 text-center text-white">
                <Sparkles className="w-7 h-7 text-amber-300/80 mb-2" />
                <span className="font-serif text-lg tracking-wide text-neutral-200">{project.title}</span>
              </div>
            )}
          </div>

          {/* Narrative Story / Summary */}
          <section className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[#737373] font-medium">
              Architecture &amp; Concept
            </h2>
            <p className="font-sans text-sm md:text-base text-[#525252] font-light leading-relaxed whitespace-pre-line">
              {project.summary}
            </p>
          </section>

          {/* Action Footer */}
          <footer className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-black/[0.06]">
            <div className="flex flex-wrap items-center gap-3">
              {project.liveUrl && (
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
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#171717] hover:bg-[#1E40AF] text-[#FAF8F5] text-xs font-mono tracking-wider uppercase rounded-full transition-colors shadow-xs"
                >
                  <span>Visit Website</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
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
                  className={
                    project.liveUrl
                      ? "inline-flex items-center gap-2 px-4 py-2.5 border border-black/[0.12] hover:border-[#1E40AF] text-[#171717] hover:text-[#1E40AF] text-xs font-mono tracking-wider uppercase rounded-full transition-colors"
                      : "inline-flex items-center gap-2 px-5 py-2.5 bg-[#171717] hover:bg-[#1E40AF] text-[#FAF8F5] text-xs font-mono tracking-wider uppercase rounded-full transition-colors shadow-xs"
                  }
                >
                  <span>View Repository</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              ) : !project.liveUrl ? (
                <span className="text-xs font-mono text-[#737373]">Private Archive</span>
              ) : null}
            </div>

            <a
              href="/#things-ive-built"
              onClick={(e) => handleLinkNav(e)}
              className="text-xs font-mono uppercase tracking-wider text-[#737373] hover:text-[#171717] transition-colors"
            >
              &larr; All Projects
            </a>
          </footer>
        </article>

        {/* Internal Links to Other Published Projects */}
        {otherProjects.length > 0 && (
          <section aria-label="More Things I've Built" className="space-y-4 pt-2">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[#737373] font-medium">
              More Things Built by Rakesh Jagannadha
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {otherProjects.map((other) => (
                <a
                  key={other.slug}
                  href={`/projects/${other.slug}`}
                  onClick={(e) => handleLinkNav(e, other.slug)}
                  className="p-4 rounded-xl bg-white border border-black/[0.06] hover:border-[#1E40AF]/30 transition-all space-y-1 group"
                >
                  <p className="font-serif text-lg text-[#171717] group-hover:text-[#1E40AF] transition-colors">
                    {other.title}
                  </p>
                  <p className="font-sans text-xs text-[#737373] line-clamp-2 font-light">
                    {other.summary}
                  </p>
                </a>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
