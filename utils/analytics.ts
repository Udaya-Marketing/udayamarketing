/**
 * Simple production-ready event tracking helper for Udaya Marketing.
 * Resolves to window.gtag or standard console analytics in development.
 */
export const trackEvent = (
  eventName: string,
  eventParams?: Record<string, string | number | boolean>
) => {
  // Prevent personal data leakage
  const safeParams = { ...eventParams };
  if (safeParams.email) delete safeParams.email;
  if (safeParams.phone) delete safeParams.phone;
  if (safeParams.name) delete safeParams.name;

  if (typeof window !== "undefined") {
    // Check if Google Analytics gtag exists
    const anyWindow = window as any;
    if (typeof anyWindow.gtag === "function") {
      anyWindow.gtag("event", eventName, safeParams);
    }
    
    // Check if custom pixel trackers exist
    if (typeof anyWindow.fbq === "function") {
      anyWindow.fbq("trackCustom", eventName, safeParams);
    }
    
    // Always log in development environment
    if (process.env.NODE_ENV === "development") {
      console.log(`[Analytics] Tracked Event: "${eventName}"`, safeParams);
    }
  }
};
