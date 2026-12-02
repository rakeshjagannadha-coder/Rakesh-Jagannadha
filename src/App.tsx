import { useState, useEffect, useCallback } from "react";
import { MotionConfig } from "motion/react";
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
import ProjectDetailPage from "./components/ProjectDetailPage";
import NotFound from "./components/NotFound";
import { PUBLISHED_PROJECTS_DATA } from "./data";
import { applySeoForHome, applySeoForNotFound, applySeoForProject } from "./utils/seo";
import { initAnalytics, trackPageView } from "./utils/analytics";
import { useMidnightAtmosphere } from "./hooks/useMidnightAtmosphere";

function normalizePathname(rawPath: string): string {
  if (!rawPath || rawPath === "/") return "/";
  return rawPath.length > 1 && rawPath.endsWith("/") ? rawPath.slice(0, -1) : rawPath;
}

function resolveSectionId(rawId: string): string {
  if (rawId === "current-chapter") return "shaped-me";
  return rawId;
}

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [path, setPath] = useState(() => normalizePathname(window.location.pathname));

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setPath(normalizePathname(window.location.pathname));
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const projectSlugMatch = path.match(/^\/projects\/([^/]+)$/);
  const matchedProject = projectSlugMatch
    ? PUBLISHED_PROJECTS_DATA.find((p) => p.slug === projectSlugMatch[1])
    : undefined;

  const isHome = path === "/" || path === "";
  const is404 = !isHome && !matchedProject;
  const isMidnightZone = useMidnightAtmosphere(isHome);

  useEffect(() => {
    if (matchedProject) {
      applySeoForProject(matchedProject);
      trackPageView(`/projects/${matchedProject.slug}`);
    } else if (isHome) {
      applySeoForHome();
      trackPageView("/");
    } else {
      applySeoForNotFound();
      trackPageView(path);
    }
  }, [isHome, matchedProject, path]);

  const handleReturnHome = useCallback(() => {
    window.history.pushState({}, "", "/");
    setPath("/");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleNavigateProject = useCallback((slug: string) => {
    const nextPath = `/projects/${slug}`;
    window.history.pushState({}, "", nextPath);
    setPath(nextPath);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const handleNavigate = useCallback(
    (sectionId: string) => {
      const targetId = resolveSectionId(sectionId);
      if (!isHome) {
        const nextUrl = targetId === "home" ? "/" : `/#${targetId}`;
        window.history.pushState({}, "", nextUrl);
        setPath("/");
        requestAnimationFrame(() => {
          setTimeout(() => {
            if (targetId === "home") {
              window.scrollTo({ top: 0, behavior: "smooth" });
            } else {
              document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          }, 60);
        });
        return;
      }

      if (targetId === "home") {
        window.history.replaceState({}, "", "/");
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },
    [isHome]
  );

  useEffect(() => {
    if (!isHome) return;

    if (window.location.hash) {
      const targetId = resolveSectionId(window.location.hash.slice(1));
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        setTimeout(() => {
          targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 60);
      }
    }

    const sections = [
      "home",
      "intro",
      "shaped-me",
      "curiosities-chapter",
      "no-reason",
      "things-ive-built",
      "current-chapter-section",
      "curiosity-slider",
      "thoughts-chapter",
      "beliefs-chapter",
      "enjoying-chapter",
      "contact-chapter",
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: "-40% 0px -40% 0px",
        threshold: 0,
      }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isHome]);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <MotionConfig reducedMotion="user">
      {matchedProject ? (
        <ProjectDetailPage
          project={matchedProject}
          onBackHome={handleReturnHome}
          onNavigateSection={handleNavigate}
          onNavigateProject={handleNavigateProject}
        />
      ) : is404 ? (
        <NotFound onReturnHome={handleReturnHome} onNavigateSection={handleNavigate} />
      ) : (
        <div
          className="relative min-h-screen bg-[#FAF8F5] text-[#171717] overflow-x-clip"
          style={{ backgroundColor: "var(--midnight-bg, #FAF8F5)" }}
        >
          <Navbar
            activeSection={activeSection}
            onNavigate={handleNavigate}
            isHome
            isMidnightZone={isMidnightZone}
          />

          <main className="relative">
            <HeroSection />
            <IntroSection />
            <ShapedMeSection />
            <RabbitHolesSection />
            <NoReasonSection />
            <ThingsIveBuiltSection onNavigateProject={handleNavigateProject} />
            <CurrentChapterSection />
            <CuriositySection />
            <LateNightSection />
            <LifeBeliefsSection />
            <CurrentlyEnjoyingSection />
          </main>

          <ContactSection onScrollToTop={handleScrollToTop} />
        </div>
      )}
    </MotionConfig>
  );
}
