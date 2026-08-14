import React, { useState, useEffect } from "react";
import { ArrowLeft, ArrowUpRight, Check, Copy, ExternalLink, Sparkles } from "lucide-react";
import { Project } from "../data";
import { getProjectSlug, setProjectMetaTags } from "../utils/projectSeo";

interface ProjectDetailPageProps {
  project: Project;
  allProjects?: Project[];
  onNavigateHome: () => void;
  onSelectProject?: (project: Project) => void;
}

export default function ProjectDetailPage({
  project,
  allProjects = [],
  onNavigateHome,
  onSelectProject,
}: ProjectDetailPageProps) {
  const [copied, setCopied] = useState(false);
  const slug = getProjectSlug(project);
  const canonicalUrl = `https://rakeshjagannadha.vercel.app/projects/${slug}`;

  // Dynamically update document title, Open Graph, Twitter, and JSON-LD meta tags
  useEffect(() => {
    const cleanup = setProjectMetaTags(project);
    window.scrollTo({ top: 0, behavior: "smooth" });
    return () => {
      cleanup();
    };
  }, [project]);

  const handleCopyLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(canonicalUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const publishedProjects = allProjects.filter((p) => p.published !== false);
  const currentIndex = publishedProjects.findIndex((p) => p.id === project.id);
  const prevProject = currentIndex > 0 ? publishedProjects[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < publishedProjects.length - 1
      ? publishedProjects[currentIndex + 1]
      : null;

  return (
    <article
      id={`project-page-${slug}`}
      itemScope
      itemType="https://schema.org/SoftwareApplication"
      className="relative min-h-screen bg-[#FAF8F5] text-[#171717] selection:bg-blue-600/10 selection:text-neutral-900 pb-24 md:pb-32"
    >
      {/* Decorative frame margin */}
      <div className="fixed inset-4 md:inset-8 border border-[#171717]/5 pointer-events-none z-30 rounded-sm"></div>

      {/* Top Header / Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-black/[0.05]">
        <div className="max-w-5xl mx-auto px-6 md:px-12 py-4 flex items-center justify-between">
          <a
            href="/#things-ive-built"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
            className="group inline-flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-[#737373] hover:text-[#1E40AF] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
            <span>Back to Things I've Built</span>
          </a>

          <div className="flex items-center gap-3">
            <button
              id="copy-project-link-btn"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-[#525252] hover:text-[#171717] bg-white border border-black/[0.08] hover:border-black/20 rounded-full transition-all cursor-pointer shadow-2xs"
              title="Copy link to this project"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Link Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Share</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Project Content */}
      <main className="max-w-4xl mx-auto px-6 md:px-12 pt-10 md:pt-16 space-y-10 md:space-y-14">
        
        {/* Project Header Block */}
        <div className="space-y-4 border-l-2 border-[#1E40AF]/30 pl-5 md:pl-7">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono tracking-[0.25em] text-[#1E40AF] uppercase font-semibold">
              Things I've Built • Specimen
            </span>
          </div>

          <h1
            itemProp="name"
            className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#171717] font-normal tracking-tight leading-[1.12]"
          >
            {project.title}
          </h1>

          {/* Author/Creator Byline */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-[#737373] font-sans pt-1">
            <span>
              Created by{" "}
              <a
                href="https://rakeshjagannadha.vercel.app/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateHome();
                }}
                className="font-medium text-[#171717] hover:text-[#1E40AF] transition-colors"
                itemProp="author"
              >
                Rakesh Jagannadha
              </a>
            </span>
            <span>•</span>
            <span className="font-mono text-xs text-[#737373]">
              Brand Strategist &amp; Curious Builder
            </span>
          </div>
        </div>

        {/* Featured Project Image Viewport */}
        <figure className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#F3F0EC] border border-black/[0.08] shadow-[0_4px_20px_-6px_rgba(0,0,0,0.06)]">
          <img
            itemProp="image"
            src={project.imageUrl}
            alt={`${project.title} - Project created by Rakesh Jagannadha`}
            className="w-full h-full object-cover"
          />
        </figure>

        {/* Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-5 bg-white border border-black/[0.06] rounded-xl shadow-2xs">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#1E40AF]" />
            <span className="text-xs font-mono text-[#525252] uppercase tracking-wider">
              Project Access
            </span>
          </div>

          <div className="flex items-center gap-3">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#171717] hover:bg-[#1E40AF] text-[#FAF8F5] text-xs font-mono tracking-wider uppercase rounded-full transition-all cursor-pointer shadow-xs"
              >
                <span>View on GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            ) : (
              <span className="text-xs font-mono text-[#737373] bg-neutral-100 px-4 py-2 rounded-full">
                Private Archive
              </span>
            )}
          </div>
        </div>

        {/* Narrative & Concept Section */}
        <section className="space-y-4 pt-2">
          <h2 className="text-xs font-mono tracking-[0.25em] text-[#737373] uppercase font-semibold">
            Concept &amp; Overview
          </h2>
          <div
            itemProp="description"
            className="font-sans text-base md:text-lg text-[#383838] font-light leading-relaxed whitespace-pre-line space-y-4"
          >
            {project.summary}
          </div>
        </section>

        {/* Author Insight Card */}
        <section className="p-6 md:p-8 bg-[#F3F0EC]/80 border border-black/[0.06] rounded-2xl space-y-3">
          <p className="text-[11px] font-mono tracking-widest text-[#1E40AF] uppercase font-semibold">
            About the Creator
          </p>
          <h3 className="font-serif text-xl sm:text-2xl text-[#171717] font-normal">
            Rakesh Jagannadha
          </h3>
          <p className="font-sans text-sm sm:text-base text-[#525252] font-light leading-relaxed">
            Rakesh is a brand strategist and curious builder exploring startups, branding, human
            psychology, and artificial intelligence. He builds experiments like{" "}
            <strong className="font-medium text-[#171717]">{project.title}</strong> to explore
            how intelligent systems and thoughtful design can solve genuine human problems.
          </p>
          <div className="pt-2">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome();
              }}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#1E40AF] hover:underline uppercase tracking-wider"
            >
              <span>Explore Rakesh's digital notebook &rarr;</span>
            </a>
          </div>
        </section>

        {/* Project Pagination (Next / Prev) */}
        {(prevProject || nextProject) && (
          <nav
            aria-label="Project Navigation"
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-black/[0.06]"
          >
            {prevProject ? (
              <a
                href={`/projects/${getProjectSlug(prevProject)}`}
                onClick={(e) => {
                  e.preventDefault();
                  if (onSelectProject) onSelectProject(prevProject);
                }}
                className="group p-4 bg-white hover:bg-neutral-50 border border-black/[0.06] hover:border-black/15 rounded-xl transition-all block cursor-pointer"
              >
                <span className="text-[10px] font-mono uppercase text-[#737373] tracking-widest block">
                  &larr; Previous Project
                </span>
                <span className="font-serif text-base text-[#171717] group-hover:text-[#1E40AF] transition-colors font-medium">
                  {prevProject.title}
                </span>
              </a>
            ) : (
              <div />
            )}

            {nextProject ? (
              <a
                href={`/projects/${getProjectSlug(nextProject)}`}
                onClick={(e) => {
                  e.preventDefault();
                  if (onSelectProject) onSelectProject(nextProject);
                }}
                className="group p-4 bg-white hover:bg-neutral-50 border border-black/[0.06] hover:border-black/15 rounded-xl transition-all block text-right cursor-pointer"
              >
                <span className="text-[10px] font-mono uppercase text-[#737373] tracking-widest block">
                  Next Project &rarr;
                </span>
                <span className="font-serif text-base text-[#171717] group-hover:text-[#1E40AF] transition-colors font-medium">
                  {nextProject.title}
                </span>
              </a>
            ) : (
              <div />
            )}
          </nav>
        )}

        {/* Return Home Footer CTA */}
        <div className="text-center pt-8">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#171717] hover:bg-[#1E40AF] text-[#FAF8F5] text-xs font-mono tracking-widest uppercase rounded-full transition-all cursor-pointer shadow-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Main Notebook</span>
          </a>
        </div>
      </main>
    </article>
  );
}
