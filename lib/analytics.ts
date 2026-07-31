// lib/analytics.ts
// Telefon, WhatsApp, e-posta ve form için GTM dataLayer + GA4 event takibi.

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

type TrackedEvent =
  | "phone_click"
  | "whatsapp_click"
  | "email_click"
  | "form_submit"
  | "map_click"
  | "cta_click";

export function trackEvent(
  eventName: TrackedEvent,
  params: Record<string, unknown> = {}
) {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: eventName, ...params });

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
}
