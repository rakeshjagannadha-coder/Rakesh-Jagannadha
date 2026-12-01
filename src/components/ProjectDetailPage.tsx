import { useState, type MouseEvent } from "react";
import { ArrowLeft, ArrowUpRight, Sparkles } from "lucide-react";
import { Project, PUBLISHED_PROJECTS_DATA } from "../data";
import { trackEvent } from "../utils/analytics";
import Navbar from "./Navbar";

interface ProjectDetailPageProps {
  project: Project;
  onBackHome: () => void;
  onNavigateSection: (sectionId: string) => void;
  onNavigateProject: (slug: string) => void;
}

export default function ProjectDetailPage({
  project,
  onBackHome,
  onNavigateSection,
  onNavigateProject,
}: ProjectDetailPageProps) {
  const [imageBroken, setImageBroken] = useState(false);

  const otherProjects = PUBLISHED_PROJECTS_DATA.filter((p) => p.slug !== project.slug);

  const handleLinkNav = (e: MouseEvent<HTMLAnchorElement>, target?: { slug?: string; hashSection?: string }) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    if (target?.slug) {
      onNavigateProject(target.slug);
    } else if (target?.hashSection) {
      onNavigateSection(target.hashSection);
    } else {
      onBackHome();
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#171717] overflow-x-clip">
      <Navbar
        activeSection="things-ive-built"
        onNavigate={onNavigateSection}
        onReturnHome={onBackHome}
        isHome={false}
      />

      <main className="max-w-4xl mx-auto pt-20 pb-12 sm:pt-28 sm:pb-24 px-4 sm:px-8 md:px-12 space-y-6 sm:space-y-10 md:space-y-12">
        {/* Semantic Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs font-mono text-[#595959]">
          <a
            href="/"
            onClick={(e) => handleLinkNav(e)}
            className="hover:text-[#1E40AF] transition-colors inline-flex items-center gap-1.5 min-h-[44px]"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Rakesh Jagannadha</span>
          </a>
          <span aria-hidden="true">/</span>
          <a
            href="/#things-ive-built"
            onClick={(e) => handleLinkNav(e, { hashSection: "things-ive-built" })}
            className="hover:text-[#1E40AF] transition-colors inline-flex items-center min-h-[44px]"
          >
            Things I've Built
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[#171717] font-medium" aria-current="page">
            {project.title}
          </span>
        </nav>

        {/* Project Article */}
        <article className="bg-white border border-black/[0.08] rounded-xl p-4 sm:p-8 md:p-10 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.03)] space-y-5 sm:space-y-7 md:space-y-8">
          <header className="space-y-1.5 md:space-y-2">
            <p className="text-[11px] sm:text-xs font-mono tracking-wider text-[#1E40AF] uppercase font-medium leading-relaxed">
              Project Details · Built by{" "}
              <a
                href="/"
                onClick={(e) => handleLinkNav(e)}
                className="underline decoration-[#1E40AF]/40 hover:decoration-[#1E40AF] whitespace-nowrap"
              >
                Rakesh Jagannadha
              </a>
            </p>
            <h1 className="font-serif text-[28px] sm:text-4xl md:text-5xl text-[#171717] font-normal tracking-tight">
              {project.title}
            </h1>
          </header>

          {/* Warm Neutral Presentation Frame */}
          <div className="aspect-[16/10] overflow-hidden rounded-lg bg-[#F3F0EC] border border-black/[0.06] p-1.5 sm:p-3">
            {!imageBroken && project.imageUrl ? (
              <img
                src={project.imageUrl}
                alt={project.altText || `${project.title} by Rakesh Jagannadha`}
                width={1200}
                height={750}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setImageBroken(true)}
                className="w-full h-full object-contain rounded-[5px]"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-[#171717]">
                <Sparkles className="w-7 h-7 text-[#1E40AF] mb-2" aria-hidden="true" />
                <span className="font-serif italic text-xl">{project.title}</span>
              </div>
            )}
          </div>

          {/* Narrative Story */}
          <section className="space-y-2 md:space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#595959] font-medium">
              About the Project
            </h2>
            <p className="font-sans text-[15px] sm:text-base text-[#525252] leading-[1.65] md:leading-[1.75] whitespace-pre-line max-w-[65ch]">
              {project.summary}
            </p>
          </section>

          {/* Action Footer */}
          <footer className="flex flex-wrap items-center justify-between gap-3 md:gap-4 pt-4 md:pt-5 border-t border-black/[0.08]">
            <div className="flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${project.title} website (opens in new tab)`}
                  onClick={() =>
                    trackEvent("project_live_outbound_click", {
                      project_title: project.title,
                      project_slug: project.slug,
                      url: project.liveUrl || "",
                    })
                  }
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#171717] hover:bg-[#1E40AF] text-[#FAF8F5] text-xs font-mono tracking-wider uppercase rounded-full transition-colors"
                >
                  <span>Visit Website</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} repository on GitHub (opens in new tab)`}
                  onClick={() =>
                    trackEvent("github_outbound_click", {
                      project_title: project.title,
                      project_slug: project.slug,
                      url: project.githubUrl || "",
                    })
                  }
                  className={
                    project.liveUrl
                      ? "inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 border border-black/[0.15] hover:border-[#1E40AF] text-[#171717] hover:text-[#1E40AF] text-xs font-mono tracking-wider uppercase rounded-full transition-colors"
                      : "inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#171717] hover:bg-[#1E40AF] text-[#FAF8F5] text-xs font-mono tracking-wider uppercase rounded-full transition-colors"
                  }
                >
                  <span>View Repository</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              ) : !project.liveUrl ? (
                <span className="text-xs font-mono text-[#595959]">Personal Experiment</span>
              ) : null}
            </div>

            <a
              href="/#things-ive-built"
              onClick={(e) => handleLinkNav(e, { hashSection: "things-ive-built" })}
              className="inline-flex items-center min-h-[44px] text-xs font-mono uppercase tracking-wider text-[#595959] hover:text-[#1E40AF] transition-colors"
            >
              ← All Projects
            </a>
          </footer>
        </article>

        {/* Related Published Projects */}
        {otherProjects.length > 0 && (
          <section aria-label="More Things I've Built" className="space-y-3 md:space-y-4 pt-1 md:pt-2">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#595959] font-medium">
              More Things Built by Rakesh Jagannadha
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-4">
              {otherProjects.map((other, idx) => {
                const isTrailingOdd =
                  otherProjects.length % 2 === 1 && idx === otherProjects.length - 1;
                return (
                  <a
                    key={other.slug}
                    href={`/projects/${other.slug}`}
                    onClick={(e) => handleLinkNav(e, { slug: other.slug })}
                    className={`${
                      isTrailingOdd ? "col-span-2 md:col-span-1" : ""
                    } p-3.5 sm:p-5 rounded-xl bg-white border border-black/[0.08] hover:border-[#1E40AF]/40 transition-colors space-y-1 md:space-y-1.5 group`}
                  >
                    <p className="font-serif text-lg sm:text-xl text-[#171717] group-hover:text-[#1E40AF] transition-colors leading-tight">
                      {other.title}
                    </p>
                    <p className="font-sans text-[13px] sm:text-sm text-[#525252] line-clamp-2 leading-snug sm:leading-relaxed">
                      {other.summary}
                    </p>
                  </a>
                );
              })}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
