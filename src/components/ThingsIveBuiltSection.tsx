import React, { useState, useEffect, useRef, ChangeEvent, FormEvent, MouseEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Project } from "../data";
import initialProjectsData from "../data/projects.json";
import { ArrowUpRight, Upload, X, Trash2, Edit3, Image as ImageIcon, ExternalLink } from "lucide-react";
import { getProjectSlug } from "../utils/projectSeo";

interface ThingsIveBuiltSectionProps {
  onNavigateToProject?: (project: Project) => void;
}

export default function ThingsIveBuiltSection({ onNavigateToProject }: ThingsIveBuiltSectionProps) {
  // Load initial projects from bundled JSON (or localStorage fallback in browser)
  const [projects, setProjects] = useState<Project[]>(() => {
    try {
      const saved = localStorage.getItem("rakesh_personal_projects");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // ignore
    }
    return Array.isArray(initialProjectsData) ? (initialProjectsData as Project[]) : [];
  });

  // Development environment check (Controls can be toggled by developer if needed)
  const isDevEnv = import.meta.env.DEV;
  const [devModeActive] = useState(false);

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projectToDelete, setProjectToDelete] = useState<Project | null>(null);

  // Form states
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [githubUrl, setGithubUrl] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Fetch disk data on mount in dev mode
  useEffect(() => {
    if (isDevEnv) {
      fetch("/api/projects")
        .then((res) => {
          if (res.ok) return res.json();
          throw new Error("Not available");
        })
        .then((data) => {
          if (Array.isArray(data) && data.length > 0) {
            setProjects(data);
            try {
              localStorage.setItem("rakesh_personal_projects", JSON.stringify(data));
            } catch {
              // ignore
            }
          }
        })
        .catch(() => {
          // ignore if backend endpoint isn't active
        });
    }
  }, [isDevEnv]);

  // State for expanded project detail modal (Quick Look)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Synchronize projects to disk and localStorage
  const persistProjects = async (updatedList: Project[]) => {
    setProjects(updatedList);
    try {
      localStorage.setItem("rakesh_personal_projects", JSON.stringify(updatedList));
    } catch {
      // ignore localStorage quota errors
    }

    if (isDevEnv) {
      try {
        await fetch("/api/projects", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updatedList),
        });
      } catch (err) {
        console.warn("Could not persist to server disk:", err);
      }
    }
  };

  // Image optimization using client canvas
  const processImageFile = (file: File) => {
    setIsUploading(true);
    setErrorMsg("");

    const reader = new FileReader();
    reader.onload = (e) => {
      const src = e.target?.result as string;
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let width = img.width;
        let height = img.height;
        const maxDimension = 1600;

        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const optimizedDataUrl = canvas.toDataURL("image/jpeg", 0.9);
          setImageUrl(optimizedDataUrl);
        } else {
          setImageUrl(src);
        }
        setIsUploading(false);
      };
      img.onerror = () => {
        setErrorMsg("Failed to load image file.");
        setIsUploading(false);
      };
      img.src = src;
    };
    reader.onerror = () => {
      setErrorMsg("Failed to read file.");
      setIsUploading(false);
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processImageFile(file);
    }
  };

  const openAddModal = () => {
    setEditingProjectId(null);
    setTitle("");
    setSummary("");
    setImageUrl("");
    setGithubUrl("");
    setErrorMsg("");
    setIsModalOpen(true);
  };

  const openEditModal = (project: Project) => {
    setEditingProjectId(project.id);
    setTitle(project.title);
    setSummary(project.summary);
    setImageUrl(project.imageUrl);
    setGithubUrl(project.githubUrl || "");
    setErrorMsg("");
    setIsModalOpen(true);
  };

  const handleSaveProject = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setErrorMsg("Please enter a project title.");
      return;
    }
    if (!summary.trim()) {
      setErrorMsg("Please enter a short project summary.");
      return;
    }
    if (!imageUrl.trim()) {
      setErrorMsg("Please upload or provide a project image.");
      return;
    }

    if (editingProjectId) {
      // Update existing project
      const updated = projects.map((p) =>
        p.id === editingProjectId
          ? {
              ...p,
              title: title.trim(),
              summary: summary.trim(),
              imageUrl: imageUrl.trim(),
              githubUrl: githubUrl.trim() || undefined,
            }
          : p
      );
      persistProjects(updated);
    } else {
      // Create new project
      const newProj: Project = {
        id: `proj-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        title: title.trim(),
        summary: summary.trim(),
        imageUrl: imageUrl.trim(),
        githubUrl: githubUrl.trim() || undefined,
        createdAt: Date.now(),
      };
      persistProjects([...projects, newProj]);
    }

    setIsModalOpen(false);
  };

  const confirmDeleteProject = () => {
    if (projectToDelete) {
      const updated = projects.filter((p) => p.id !== projectToDelete.id);
      persistProjects(updated);
      setProjectToDelete(null);
    }
  };

  return (
    <section
      id="things-ive-built"
      className="relative min-h-0 md:min-h-screen py-10 sm:py-14 md:py-28 px-6 md:px-12 bg-[#FAF8F5]"
    >
      {/* Editorial side frame margin */}
      <div className="absolute left-6 md:left-12 lg:left-16 top-0 bottom-0 w-[1px] bg-black/[0.05] pointer-events-none"></div>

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

          {/* Development-only Add Project button */}
          {isDevEnv && devModeActive && (
            <div className="flex items-center gap-3">
              <button
                id="add-project-btn"
                onClick={openAddModal}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#171717] text-[#FAF8F5] hover:bg-[#1E40AF] transition-colors rounded-full text-xs font-mono tracking-wider uppercase cursor-pointer shadow-xs"
              >
                <span>+ ADD PROJECT</span>
              </button>
            </div>
          )}
        </div>

        {/* Project Cards - Smooth Horizontal Carousel on Mobile, 3-Column Grid on Desktop */}
        {projects.length > 0 ? (
          <div className="space-y-3">
            <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-7 pt-2 overflow-x-auto md:overflow-visible snap-x snap-mandatory scrollbar-hide -mx-6 px-6 md:mx-0 md:px-0">
              {projects
                .filter((p) => p.published !== false)
                .map((project, index) => {
                  const slug = getProjectSlug(project);
                  const projectUrl = `/projects/${slug}`;

                  const handleProjectClick = (e: React.MouseEvent) => {
                    // Allow normal browser middle-click or cmd-click to open in new tab
                    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
                    e.preventDefault();
                    if (onNavigateToProject) {
                      onNavigateToProject(project);
                    } else {
                      window.history.pushState({}, "", projectUrl);
                      window.dispatchEvent(new PopStateEvent("popstate"));
                    }
                  };

                  return (
                    <motion.article
                      id={`project-card-${project.id}`}
                      key={project.id}
                      itemScope
                      itemType="https://schema.org/SoftwareApplication"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                      className="group flex flex-col justify-between bg-white border border-black/[0.06] hover:border-black/15 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_-6px_rgba(0,0,0,0.06)] rounded-2xl p-4 sm:p-5 transition-all duration-300 relative shrink-0 w-[82vw] max-w-[310px] md:w-auto md:shrink snap-center"
                    >
                      <div>
                        {/* Development Mode Controls */}
                        {isDevEnv && devModeActive && (
                          <div className="flex items-center justify-end gap-2 text-xs font-mono pb-2.5 mb-2.5 border-b border-black/[0.04]">
                            <button
                              id={`edit-project-${project.id}`}
                              onClick={() => openEditModal(project)}
                              className="text-[#1E40AF] hover:underline cursor-pointer flex items-center gap-1 uppercase"
                            >
                              <Edit3 className="w-3 h-3" />
                              <span>Edit</span>
                            </button>
                            <span className="text-black/10">•</span>
                            <button
                              id={`remove-project-${project.id}`}
                              onClick={() => setProjectToDelete(project)}
                              className="text-red-600 hover:underline cursor-pointer flex items-center gap-1 uppercase"
                            >
                              <Trash2 className="w-3 h-3" />
                              <span>Remove</span>
                            </button>
                          </div>
                        )}

                        {/* Project Image Viewport with Click-to-Expand / Navigate */}
                        <a
                          href={projectUrl}
                          onClick={handleProjectClick}
                          className="block relative aspect-[16/10] overflow-hidden rounded-xl bg-[#F3F0EC] border border-black/[0.04] mb-3.5 cursor-pointer"
                          title={`View ${project.title} details`}
                        >
                          <img
                            src={project.imageUrl}
                            alt={`${project.title} - Project created by Rakesh Jagannadha`}
                            loading="lazy"
                            itemProp="image"
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <span className="bg-white/95 backdrop-blur-xs text-[#171717] text-[11px] font-mono uppercase px-3 py-1.5 rounded-full shadow-xs tracking-wider font-medium">
                              View Specimen
                            </span>
                          </div>
                        </a>

                        {/* Title and Summary */}
                        <div className="space-y-2">
                          <h3 className="font-serif text-xl sm:text-2xl text-[#171717] font-normal leading-snug tracking-tight group-hover:text-[#1E40AF] transition-colors">
                            <a
                              href={projectUrl}
                              onClick={handleProjectClick}
                              itemProp="name"
                              className="hover:underline cursor-pointer"
                            >
                              {project.title}
                            </a>
                          </h3>

                          <p
                            itemProp="description"
                            className="font-sans text-xs sm:text-sm text-[#525252] font-light leading-relaxed line-clamp-3"
                          >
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
                            className="inline-flex items-center gap-1.5 text-xs font-mono font-medium tracking-wider text-[#1E40AF] hover:text-[#171717] uppercase transition-colors"
                          >
                            <span>GitHub</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        ) : (
                          <button
                            onClick={() => setSelectedProject(project)}
                            className="text-xs font-mono font-medium tracking-wider text-[#737373] hover:text-[#1E40AF] uppercase transition-colors cursor-pointer"
                          >
                            Case Note
                          </button>
                        )}

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setSelectedProject(project)}
                            className="text-[11px] font-mono text-[#737373] hover:text-[#171717] transition-colors cursor-pointer"
                            title="Quick preview"
                          >
                            Quick Look
                          </button>
                          <span className="text-black/10">•</span>
                          <a
                            href={projectUrl}
                            onClick={handleProjectClick}
                            className="text-[11px] font-sans text-[#1E40AF] hover:underline transition-colors cursor-pointer font-medium"
                          >
                            Details &rarr;
                          </a>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
            </div>

            {/* Mobile Swipe Helper Label */}
            <div className="flex md:hidden items-center justify-between pt-1">
              <span className="text-[10px] font-mono text-[#737373] uppercase tracking-widest">
                ← Swipe projects ({projects.length}) →
              </span>
              <span className="text-[10px] font-mono text-[#1E40AF] font-medium">
                Tap card to explore
              </span>
            </div>
          </div>
        ) : (
          /* Empty State */
          <div className="py-12 border border-dashed border-black/[0.08] rounded-2xl p-8 text-center space-y-4 bg-white/60">
            <div className="w-10 h-10 mx-auto rounded-full bg-black/5 flex items-center justify-center text-[#737373]">
              <ImageIcon className="w-5 h-5" />
            </div>
            <div className="space-y-1 max-w-md mx-auto">
              <p className="font-serif italic text-lg text-[#171717]">
                A quiet space for builds in progress.
              </p>
              <p className="font-sans text-xs text-[#737373]">
                {isDevEnv && devModeActive
                  ? "Click the button below to add your first project."
                  : "New creations are currently being added."}
              </p>
            </div>
            {isDevEnv && devModeActive && (
              <button
                onClick={openAddModal}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#171717] text-[#FAF8F5] hover:bg-[#1E40AF] transition-colors rounded-full text-xs font-mono uppercase tracking-wider cursor-pointer shadow-xs"
              >
                <span>+ ADD FIRST PROJECT</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* ========================================================
          PROJECT DETAILS QUICK-LOOK MODAL
          ======================================================== */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/40 backdrop-blur-xs overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl bg-[#FAF8F5] border border-black/[0.08] rounded-2xl shadow-xl p-6 md:p-8 space-y-6 my-8 max-h-[90vh] overflow-y-auto"
            >
              {/* Modal Header */}
              <div className="flex justify-between items-start pb-4 border-b border-black/[0.06]">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono tracking-widest text-[#1E40AF] uppercase font-semibold">
                    Build Specimen &amp; Notes
                  </span>
                  <h3 className="font-serif text-2xl md:text-3xl text-[#171717] font-normal leading-tight">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-1.5 rounded-full hover:bg-black/5 text-[#737373] hover:text-[#171717] transition-colors cursor-pointer"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Full Image Preview */}
              <div className="relative aspect-[16/10] border border-black/[0.06] rounded-xl overflow-hidden bg-neutral-100 shadow-2xs">
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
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
                <div className="flex items-center gap-3">
                  {selectedProject.githubUrl ? (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-[#171717] hover:bg-[#1E40AF] text-[#FAF8F5] text-xs font-mono tracking-wider uppercase rounded-full transition-colors cursor-pointer shadow-xs"
                    >
                      <span>View GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="text-xs font-mono text-[#737373]">Private Archive</span>
                  )}

                  <a
                    href={`/projects/${getProjectSlug(selectedProject)}`}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
                      e.preventDefault();
                      const slug = getProjectSlug(selectedProject);
                      if (onNavigateToProject) {
                        onNavigateToProject(selectedProject);
                      } else {
                        window.history.pushState({}, "", `/projects/${slug}`);
                        window.dispatchEvent(new PopStateEvent("popstate"));
                      }
                      setSelectedProject(null);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-black/[0.08] hover:border-[#1E40AF]/30 text-[#171717] hover:text-[#1E40AF] text-xs font-mono tracking-wider uppercase rounded-full transition-colors cursor-pointer bg-white"
                  >
                    <span>Full Page</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-3 py-1.5 text-xs font-mono uppercase tracking-wider text-[#737373] hover:text-[#171717] cursor-pointer"
                >
                  Close Specimen
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ========================================================
          DEVELOPMENT-ONLY PROJECT MODAL (ADD / EDIT)
          ======================================================== */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/40 backdrop-blur-xs overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-lg bg-[#FAF8F5] border border-black/[0.08] rounded-2xl shadow-xl p-6 md:p-8 space-y-6 my-8"
            >
              {/* Modal Header */}
              <div className="flex justify-between items-start pb-4 border-b border-black/[0.06]">
                <div>
                  <p className="text-[10px] font-mono tracking-widest text-[#1E40AF] uppercase font-semibold">
                    Development Tool
                  </p>
                  <h3 className="font-serif text-2xl text-[#171717] font-normal">
                    {editingProjectId ? "Edit Project" : "Add Project"}
                  </h3>
                </div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-1.5 rounded-full hover:bg-black/5 text-[#737373] hover:text-[#171717] transition-colors cursor-pointer"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Form Body */}
              <form onSubmit={handleSaveProject} className="space-y-5">
                {/* Image Upload / Preview */}
                <div className="space-y-2">
                  <label className="block text-xs font-mono font-semibold tracking-wider text-[#171717] uppercase">
                    PROJECT IMAGE
                  </label>

                  {imageUrl ? (
                    <div className="relative aspect-[16/10] border border-black/[0.06] rounded-xl overflow-hidden bg-neutral-100 group">
                      <img
                        src={imageUrl}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="px-3 py-1.5 bg-white text-neutral-900 text-xs font-mono rounded-full shadow-xs cursor-pointer hover:bg-neutral-100"
                        >
                          Replace Image
                        </button>
                        <button
                          type="button"
                          onClick={() => setImageUrl("")}
                          className="px-3 py-1.5 bg-red-600 text-white text-xs font-mono rounded-full shadow-xs cursor-pointer hover:bg-red-700"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="border-2 border-dashed border-black/[0.1] hover:border-[#1E40AF]/40 rounded-xl p-6 text-center cursor-pointer transition-colors bg-white/60 flex flex-col items-center justify-center space-y-2"
                    >
                      <Upload className="w-6 h-6 text-[#737373]" />
                      <div className="text-xs font-sans text-[#525252]">
                        <span className="font-medium text-[#1E40AF]">Click to upload</span> or drag and drop
                      </div>
                      <p className="text-[11px] text-[#737373] font-mono">PNG, JPG, WebP up to 10MB</p>
                    </div>
                  )}

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />

                  {/* Direct URL input fallback */}
                  <div className="pt-1">
                    <input
                      type="url"
                      placeholder="Or paste direct image URL (https://...)"
                      value={imageUrl.startsWith("data:") ? "" : imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      className="w-full px-3.5 py-2 text-xs font-mono bg-white border border-black/[0.08] rounded-lg focus:outline-none focus:border-[#1E40AF]"
                    />
                  </div>
                </div>

                {/* Project Title */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-mono font-semibold tracking-wider text-[#171717] uppercase">
                    PROJECT TITLE
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Signal"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-3.5 py-2 text-base font-serif bg-white border border-black/[0.08] rounded-lg focus:outline-none focus:border-[#1E40AF]"
                  />
                </div>

                {/* Short Summary */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-mono font-semibold tracking-wider text-[#171717] uppercase">
                    SHORT SUMMARY
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="e.g. A small experiment around headlines, attention, and how we consume information."
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm font-sans bg-white border border-black/[0.08] rounded-lg focus:outline-none focus:border-[#1E40AF] leading-relaxed resize-none"
                  />
                </div>

                {/* GitHub Link */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-mono font-semibold tracking-wider text-[#171717] uppercase">
                    GITHUB LINK <span className="text-[#737373] font-normal font-sans">(optional)</span>
                  </label>
                  <input
                    type="url"
                    placeholder="e.g. https://github.com/rakeshjagannadha/signal"
                    value={githubUrl}
                    onChange={(e) => setGithubUrl(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs font-mono bg-white border border-black/[0.08] rounded-lg focus:outline-none focus:border-[#1E40AF]"
                  />
                </div>

                {/* Error Message */}
                {errorMsg && (
                  <p className="text-xs text-red-600 font-sans">{errorMsg}</p>
                )}

                {/* Actions */}
                <div className="flex items-center justify-end gap-3 pt-4 border-t border-black/[0.06]">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 text-xs font-mono uppercase tracking-wider text-[#737373] hover:text-[#171717] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isUploading}
                    className="px-5 py-2.5 bg-[#171717] text-[#FAF8F5] hover:bg-[#1E40AF] disabled:opacity-50 transition-colors rounded-full text-xs font-mono uppercase tracking-wider cursor-pointer shadow-xs"
                  >
                    {editingProjectId ? "SAVE CHANGES" : "ADD PROJECT"}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ========================================================
          DELETE CONFIRMATION MODAL
          ======================================================== */}
      <AnimatePresence>
        {projectToDelete && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#FAF8F5] border border-black/[0.08] rounded-2xl p-6 max-w-sm w-full space-y-4 shadow-xl"
            >
              <h4 className="font-serif text-xl text-[#171717]">Remove Project?</h4>
              <p className="font-sans text-xs text-[#525252] leading-relaxed">
                Are you sure you want to remove <span className="font-semibold text-neutral-900">"{projectToDelete.title}"</span> from your projects?
              </p>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  onClick={() => setProjectToDelete(null)}
                  className="px-3 py-1.5 text-xs font-mono uppercase text-[#737373] hover:text-[#171717] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDeleteProject}
                  className="px-4 py-1.5 bg-red-700 text-white text-xs font-mono uppercase rounded-full hover:bg-red-800 cursor-pointer shadow-xs"
                >
                  Remove
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
