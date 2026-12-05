'use client';

type FunnelEvent =
  | 'skp_upload'
  | 'skp_inspect_success'
  | 'skp_convert_start'
  | 'skp_convert_success'
  | 'skp_convert_error'
  | 'skp_checkout_click'
  | 'skp_free_daily_download'
  | 'skp_credit_unlock'
  | 'skp_download_click'
  | 'auth_modal_open'
  | 'auth_magic_link_sent'
  | 'auth_google_click';

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
    clarity?: (...args: any[]) => void;
    posthog?: { capture: (event: string, props?: Record<string, any>) => void };
  }
}

export function trackEvent(
  event: FunnelEvent,
  props: Record<string, string | number | boolean | undefined> = {}
) {
  if (typeof window === 'undefined') return;

  try {
    // 1. Google Analytics 4
    if (typeof window.gtag === 'function') {
      window.gtag('event', event, props);
    }

    // 2. PostHog (if configured)
    if (window.posthog && typeof window.posthog.capture === 'function') {
      window.posthog.capture(event, props);
    }

    // 3. Microsoft Clarity custom event tag
    if (typeof window.clarity === 'function') {
      window.clarity('event', event);
    }
  } catch {
    // Never block user interactions on analytics failures
  }
}
