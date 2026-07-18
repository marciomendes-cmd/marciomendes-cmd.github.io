// Google Analytics 4 event tracking helper
// Só dispara se o GA4 estiver carregado (não quebra em localhost)

declare function gtag(...args: unknown[]): void;

export function trackClick(action: string, label: string) {
  try {
    if (typeof gtag !== 'undefined') {
      gtag('event', action, {
        event_category: 'engagement',
        event_label: label,
      });
    }
  } catch {
    // silently ignore in development
  }
}
