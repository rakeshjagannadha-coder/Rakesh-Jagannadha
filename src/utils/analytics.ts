declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function isDoNotTrackEnabled(): boolean {
  if (typeof navigator === "undefined") return false;
  return navigator.doNotTrack === "1" || (window as unknown as { doNotTrack?: string }).doNotTrack === "1";
}

export function initAnalytics() {
  if (typeof window === "undefined" || isDoNotTrackEnabled()) return;
  window.dataLayer = window.dataLayer || [];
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
  eventName: "project_detail_view" | "github_outbound_click" | "contact_click",
  params: Record<string, string>
) {
  if (typeof window === "undefined" || isDoNotTrackEnabled()) return;

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
}
