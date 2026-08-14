import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import IntroSection from "./components/IntroSection";
import ShapedMeSection from "./components/ShapedMeSection";
import RabbitHolesSection from "./components/RabbitHolesSection";
import NoReasonSection from "./components/NoReasonSection";
import ThingsIveBuiltSection from "./components/ThingsIveBuiltSection";
import CurrentChapterSection from "./components/CurrentChapterSection";
import CuriositySection from "./components/CuriositySection";
import LateNightSection from "./components/LateNightSection";
import LifeBeliefsSection from "./components/LifeBeliefsSection";
import CurrentlyEnjoyingSection from "./components/CurrentlyEnjoyingSection";
import ContactSection from "./components/ContactSection";
import NotFound from "./components/NotFound";
import ProjectDetailPage from "./components/ProjectDetailPage";
import { Project } from "./data";
import initialProjectsData from "./data/projects.json";
import { findProjectBySlug, getProjectSlug, restoreDefaultMetaTags } from "./utils/projectSeo";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [path, setPath] = useState(window.location.pathname);

  // Load projects to synchronize routing and knowledge section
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

  useEffect(() => {
    const handlePopState = () => {
      setPath(window.location.pathname);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const handleReturnHome = () => {
    restoreDefaultMetaTags();
    window.history.pushState({}, "", "/#things-ive-built");
    setPath("/");
    setTimeout(() => {
      const el = document.getElementById("things-ive-built");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };

  const handleSelectProject = (project: Project) => {
    const slug = getProjectSlug(project);
    const newPath = `/projects/${slug}`;
    window.history.pushState({}, "", newPath);
    setPath(newPath);
  };

  // Route matching
  const isProjectRoute = path.startsWith("/projects/");
  let activeProject: Project | undefined = undefined;

  if (isProjectRoute) {
    const projectSlug = path.replace(/^\/projects\//, "").replace(/\/$/, "");
    activeProject = findProjectBySlug(projects, projectSlug);
  }

  const isHome = path === "/" || path === "" || path.startsWith("/#") || path.startsWith("/?");
  const is404 = !isHome && (!isProjectRoute || !activeProject);

  useEffect(() => {
    // Elegant Scrollspy to track which section is currently centered in viewport
    const sections = [
      "home",
      "intro",
      "current-chapter",
      "curiosities-chapter",
      "no-reason",
      "things-ive-built",
      "current-chapter-section",
      "curiosity-slider",
      "thoughts-chapter",
      "beliefs-chapter",
      "enjoying-chapter",
      "contact-chapter"
    ];

    const observerOptions = {
      root: null,
      rootMargin: "-40% 0px -40% 0px", // Trigger when section occupies the center 20%
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavigate = (sectionId: string) => {
    // Map navbar category click to exact section anchor point
    let targetId = sectionId;
    if (sectionId === "current-chapter") {
      targetId = "current-chapter"; // start of shaped me
    } else if (sectionId === "curiosities-chapter") {
      targetId = "curiosities-chapter"; // start of rabbit holes
    } else if (sectionId === "thoughts-chapter") {
      targetId = "thoughts-chapter";
    } else if (sectionId === "beliefs-chapter") {
      targetId = "beliefs-chapter";
    } else if (sectionId === "contact-chapter") {
      targetId = "contact-chapter";
    }

    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (is404) {
    return <NotFound onReturnHome={handleReturnHome} />;
  }

  if (isProjectRoute && activeProject) {
    return (
      <ProjectDetailPage
        project={activeProject}
        allProjects={projects}
        onNavigateHome={handleReturnHome}
        onSelectProject={handleSelectProject}
      />
    );
  }

  const publishedProjects = projects.filter((p) => p.published !== false);

  return (
    <div className="relative min-h-screen bg-[#F7F5F2] text-[#171717] selection:bg-blue-600/10 selection:text-neutral-900 overflow-x-hidden">
      
      {/* Decorative full notebook subtle border frame around the page */}
      <div className="fixed inset-4 md:inset-8 border border-[#171717]/5 pointer-events-none z-30 rounded-sm"></div>

      {/* Minimal Header Nav */}
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      {/* Structured Sections (Page chapters) */}
      <main className="relative">
        <HeroSection />
        <IntroSection />
        <ShapedMeSection />
        <RabbitHolesSection />
        <NoReasonSection />
        <ThingsIveBuiltSection onNavigateToProject={handleSelectProject} />
        <CurrentChapterSection />
        <CuriositySection />
        <LateNightSection />
        <LifeBeliefsSection />
        <CurrentlyEnjoyingSection />
        <ContactSection onScrollToTop={handleScrollToTop} />
        
        {/* Hidden but crawlable semantic Author Knowledge Section for AI Search (AEO) and crawlers */}
        <section className="sr-only" aria-hidden="false">
          <h2>Who is Rakesh Jagannadha?</h2>
          <p>Rakesh Jagannadha is a branding and marketing professional from India.</p>
          <p>He is interested in startups, entrepreneurship, business psychology, branding, technology, storytelling, AI, books, movies, and lifelong learning.</p>
          <p>He enjoys observing people, ideas, patterns, conversations, and systems.</p>
          <p>His website serves as a personal notebook documenting curiosity, reflections, observations, and entrepreneurial thinking.</p>
          <p>He is currently building his knowledge, skills, and experience while preparing for a long-term entrepreneurial journey.</p>

          <h2>What has Rakesh Jagannadha built?</h2>
          <p>Rakesh Jagannadha builds software applications, AI tools, and creative experiments under "Things I've Built". Some of his key creations include:</p>
          <ul>
            {publishedProjects.map((p) => (
              <li key={p.id}>
                <strong>{p.title}</strong>: {p.summary} (<a href={`/projects/${getProjectSlug(p)}`}>{p.title} project details</a>)
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
