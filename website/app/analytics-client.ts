// Google Analytics is optional and must never interfere with an inquiry.
type AnalyticsState = { id: string; enabled: boolean };
declare global {
 interface Window {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  autoMavenAnalytics?: AnalyticsState;
 }
}
const consent = (allowed: boolean) => ({
 analytics_storage: allowed ? "granted" : "denied",
 ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
});
export function allowAnalytics(id: string) {
 if (!/^G-[A-Z0-9]+$/.test(id)) return;
 try {
  const w = window as unknown as Record<string, unknown>;
  w["ga-disable-" + id] = false;
  const previous = window.autoMavenAnalytics;
  if (previous?.id === id) {
   if (!previous.enabled) {
    previous.enabled = true;
    window.gtag?.("consent", "update", consent(true));
   }
   return;
  }
  window.autoMavenAnalytics = { id, enabled: true };
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer!.push(arguments); };
  window.gtag("consent", "default", consent(true));
  window.gtag("js", new Date());
  // Let GA4's automatic page-load and enhanced-measurement history events
  // count page views. Do not also dispatch a manual route-change page_view.
  window.gtag("config", id, { send_page_view: true, allow_google_signals: false, allow_ad_personalization_signals: false });
  if (!document.getElementById("automaven-google-tag")) {
   const script = document.createElement("script");
   script.id = "automaven-google-tag";
   script.async = true;
   script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
   document.head.appendChild(script);
  }
 } catch { /* analytics failure must not prevent normal website use */ }
}
export function declineAnalytics(id: string) {
 try {
  (window as unknown as Record<string, unknown>)["ga-disable-" + id] = true;
  if (window.autoMavenAnalytics?.id === id) {
   window.autoMavenAnalytics.enabled = false;
   window.gtag?.("consent", "update", consent(false));
  }
 } catch { /* optional analytics */ }
}
function track(event: "phone_click" | "whatsapp_click", params: Record<string, string>) {
 try {
  const analytics = window.autoMavenAnalytics;
  if (!analytics?.enabled || !window.gtag) return false;
  window.gtag("event", event, { ...params, send_to: analytics.id });
  return true;
 } catch { return false; }
}
export function trackContactLink(href: string) {
 if (/^tel:/i.test(href)) return track("phone_click", { page_path: window.location.pathname });
 if (/^whatsapp:/i.test(href)) return track("whatsapp_click", { page_path: window.location.pathname });
 try {
  const url = new URL(href, window.location.origin);
  if (url.protocol === "https:" && ["wa.me", "api.whatsapp.com", "web.whatsapp.com", "whatsapp.com", "www.whatsapp.com"].includes(url.hostname)) {
   return track("whatsapp_click", { page_path: window.location.pathname });
  }
 } catch { /* not a valid URL */ }
 return false;
}
// The public estimate form opens WhatsApp, but the visitor must actually send
// the message there. This is contact intent only, never generate_lead.
export function trackWhatsAppHandoff() {
 return track("whatsapp_click", { page_path: window.location.pathname, click_source: "inquiry_form" });
}
