import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function clampRange(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function smoothstep(t: number): number {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpRgb(
  from: [number, number, number],
  to: [number, number, number],
  t: number
): string {
  const r = Math.round(lerp(from[0], to[0], t));
  const g = Math.round(lerp(from[1], to[1], t));
  const b = Math.round(lerp(from[2], to[2], t));
  return `rgb(${r}, ${g}, ${b})`;
}

function lerpRgba(
  from: [number, number, number, number],
  to: [number, number, number, number],
  t: number
): string {
  const r = Math.round(lerp(from[0], to[0], t));
  const g = Math.round(lerp(from[1], to[1], t));
  const b = Math.round(lerp(from[2], to[2], t));
  const a = lerp(from[3], to[3], t).toFixed(3);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

const CSS_VAR_KEYS = [
  "--midnight",
  "--midnight-bg",
  "--midnight-alt-bg",
  "--midnight-ink",
  "--midnight-secondary",
  "--midnight-muted",
  "--midnight-accent",
  "--midnight-border",
  "--midnight-divider",
  "--midnight-nav-bg",
  "--midnight-nav-border",
  "--midnight-nav-pill-bg",
  "--midnight-nav-pill-border",
] as const;

const PARALLAX_VAR_KEYS = [
  "--midnight-sky-y",
  "--midnight-stars-far-y",
  "--midnight-stars-near-y",
  "--midnight-moon-y",
  "--midnight-fragments-y",
] as const;

export function useMidnightAtmosphere(enabled: boolean): boolean {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isMidnightZone, setIsMidnightZone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;

    const clearVars = () => {
      CSS_VAR_KEYS.forEach((key) => root.style.removeProperty(key));
      const sectionEl = document.getElementById("thoughts-chapter");
      if (sectionEl) {
        PARALLAX_VAR_KEYS.forEach((key) => sectionEl.style.removeProperty(key));
      }
      setIsMidnightZone(false);
    };

    if (!enabled) {
      clearVars();
      return;
    }

    let rafId = 0;

    const updateAtmosphere = () => {
      rafId = 0;
      const sectionEl = document.getElementById("thoughts-chapter");
      if (!sectionEl) {
        clearVars();
        return;
      }

      const rect = sectionEl.getBoundingClientRect();
      const vh = window.innerHeight || 900;

      // Smoothly ramp into midnight as Section 9 rises from bottom of viewport,
      // hold a true 1.0 plateau across Section 9, and ramp smoothly back out as it leaves.
      const enterStart = vh * 0.9;
      const enterEnd = vh * 0.34;
      const exitStart = vh * 0.66;
      const exitEnd = vh * 0.14;

      const enterRaw = clamp01((enterStart - rect.top) / Math.max(1, enterStart - enterEnd));
      const exitRaw = clamp01((rect.bottom - exitEnd) / Math.max(1, exitStart - exitEnd));
      const progress = smoothstep(Math.min(enterRaw, exitRaw));

      root.style.setProperty("--midnight", progress.toFixed(4));
      root.style.setProperty(
        "--midnight-bg",
        lerpRgb([250, 248, 245], [8, 14, 30], progress)
      );
      root.style.setProperty(
        "--midnight-alt-bg",
        lerpRgb([247, 245, 242], [8, 14, 30], progress)
      );
      root.style.setProperty(
        "--midnight-ink",
        lerpRgb([23, 23, 23], [244, 240, 232], progress)
      );
      root.style.setProperty(
        "--midnight-secondary",
        lerpRgb([82, 82, 82], [185, 195, 216], progress)
      );
      root.style.setProperty(
        "--midnight-muted",
        lerpRgb([89, 89, 89], [154, 167, 196], progress)
      );
      root.style.setProperty(
        "--midnight-accent",
        lerpRgb([30, 64, 175], [147, 197, 253], progress)
      );
      root.style.setProperty(
        "--midnight-border",
        lerpRgba([0, 0, 0, 0.06], [220, 229, 245, 0.12], progress)
      );
      root.style.setProperty(
        "--midnight-divider",
        lerpRgba([0, 0, 0, 0.08], [220, 229, 245, 0.14], progress)
      );
      root.style.setProperty(
        "--midnight-nav-bg",
        lerpRgba([250, 248, 245, 0.92], [8, 14, 30, 0.88], progress)
      );
      root.style.setProperty(
        "--midnight-nav-border",
        lerpRgba([0, 0, 0, 0.06], [220, 229, 245, 0.14], progress)
      );
      root.style.setProperty(
        "--midnight-nav-pill-bg",
        lerpRgba([255, 255, 255, 0.9], [17, 26, 48, 0.88], progress)
      );
      root.style.setProperty(
        "--midnight-nav-pill-border",
        lerpRgba([0, 0, 0, 0.1], [220, 229, 245, 0.22], progress)
      );

      if (prefersReducedMotion) {
        sectionEl.style.setProperty("--midnight-sky-y", "0px");
        sectionEl.style.setProperty("--midnight-stars-far-y", "0px");
        sectionEl.style.setProperty("--midnight-stars-near-y", "0px");
        sectionEl.style.setProperty("--midnight-moon-y", "0px");
        sectionEl.style.setProperty("--midnight-fragments-y", "0px");
      } else {
        const viewportCenter = vh * 0.5;
        const sectionCenter = rect.top + rect.height * 0.5;
        const offsetNorm = clampRange((viewportCenter - sectionCenter) / Math.max(1, vh * 0.75), -1, 1);

        sectionEl.style.setProperty("--midnight-sky-y", `${(offsetNorm * 12).toFixed(2)}px`);
        sectionEl.style.setProperty("--midnight-stars-far-y", `${(offsetNorm * 8).toFixed(2)}px`);
        sectionEl.style.setProperty("--midnight-stars-near-y", `${(offsetNorm * 20).toFixed(2)}px`);
        sectionEl.style.setProperty("--midnight-moon-y", `${(offsetNorm * -22).toFixed(2)}px`);
        sectionEl.style.setProperty("--midnight-fragments-y", `${(offsetNorm * -12).toFixed(2)}px`);
      }

      const nextInZone = progress >= 0.5;
      setIsMidnightZone((prev) => (prev === nextInZone ? prev : nextInZone));
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateAtmosphere);
      }
    };

    updateAtmosphere();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      clearVars();
    };
  }, [enabled, prefersReducedMotion]);

  return isMidnightZone;
}
