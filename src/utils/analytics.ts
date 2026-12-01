declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const DEFAULT_GA_MEASUREMENT_ID = "G-HLQGYLB682";
let isConfigured = false;

function getMeasurementId(): string {
  const envId = import.meta.env.VITE_GA_MEASUREMENT_ID;
  if (typeof envId === "string" && envId.trim()) {
    return envId.trim();
  }
  return DEFAULT_GA_MEASUREMENT_ID;
}

function isDoNotTrackEnabled(): boolean {
  if (typeof navigator === "undefined") return false;
  return navigator.doNotTrack === "1" || (window as unknown as { doNotTrack?: string }).doNotTrack === "1";
}

export function initAnalytics() {
  if (isConfigured || typeof window === "undefined" || isDoNotTrackEnabled()) return;

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
  }

  // Configure GA4 measurement ID via the single Google tag loaded in index.html (no duplicate script injection)
  window.gtag("config", getMeasurementId(), {
    send_page_view: false,
    anonymize_ip: true,
    allow_google_signals: false,
  });

  isConfigured = true;
}

export function trackPageView(pagePath: string, pageTitle?: string) {
  if (typeof window === "undefined" || isDoNotTrackEnabled()) return;

  if (typeof window.gtag === "function") {
    window.gtag("event", "page_view", {
      page_path: pagePath,
      page_title: pageTitle || document.title,
      page_location: window.location.href,
    });
  }
}

export function trackEvent(
  eventName: "project_detail_view" | "github_outbound_click" | "project_live_outbound_click" | "contact_click",
  params: Record<string, string>
) {
  if (typeof window === "undefined" || isDoNotTrackEnabled()) return;

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
}
