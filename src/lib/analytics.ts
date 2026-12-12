import type { WhatsAppClickType } from '@/types';

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const MEASUREMENT_ID = (
  import.meta.env.VITE_GA4_MEASUREMENT_ID ||
  import.meta.env.VITE_GA_MEASUREMENT_ID ||
  ''
).trim();

const DEBUG_MODE = import.meta.env.VITE_GA4_DEBUG === 'true';

export const isGaConfigured = MEASUREMENT_ID.length > 0;

let analyticsInitialized = false;

function getDebugParam(): { debug_mode: true } | Record<string, never> {
  return DEBUG_MODE ? { debug_mode: true } : {};
}

function isAdminPath(path: string): boolean {
  return path === '/admin' || path.startsWith('/admin/');
}

/**
 * Dynamically loads Google Analytics 4 (gtag.js) only when VITE_GA4_MEASUREMENT_ID
 * is configured. Sends manual page_view events via AnalyticsTracker to avoid
 * double-counting and exclude /admin traffic.
 */
export function initAnalytics(): void {
  if (!isGaConfigured || analyticsInitialized || typeof window === 'undefined') {
    return;
  }

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer.push(arguments);
    };
  }

  if (!document.querySelector('script[data-ga4-script="true"]')) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
      MEASUREMENT_ID,
    )}`;
    script.dataset.ga4Script = 'true';
    document.head.appendChild(script);
  }

  window.gtag('js', new Date());
  window.gtag('config', MEASUREMENT_ID, {
    send_page_view: false,
    ...getDebugParam(),
  });

  analyticsInitialized = true;
}

export function trackPageView(pagePath: string, pageTitle?: string): void {
  if (
    !isGaConfigured ||
    typeof window === 'undefined' ||
    typeof window.gtag !== 'function' ||
    isAdminPath(pagePath)
  ) {
    return;
  }

  window.gtag('event', 'page_view', {
    page_path: pagePath,
    page_location: window.location.href,
    page_title: pageTitle || document.title,
    ...getDebugParam(),
  });
}

export interface DesignViewTrackingParams {
  designId: string;
  designName: string;
  categoryName: string;
}

export function trackDesignView({
  designId,
  designName,
  categoryName,
}: DesignViewTrackingParams): void {
  if (
    !isGaConfigured ||
    typeof window === 'undefined' ||
    typeof window.gtag !== 'function' ||
    isAdminPath(window.location.pathname)
  ) {
    return;
  }

  window.gtag('event', 'view_design', {
    design_id: designId,
    design_name: designName,
    category_name: categoryName,
    ...getDebugParam(),
  });
}

export interface WhatsAppGaEventParams {
  clickType: WhatsAppClickType;
  designId?: string;
  designName?: string;
  categoryName?: string;
  sourcePath?: string;
}

/**
 * Records outbound WhatsApp button/link clicks as engagement events.
 * Tracks click intent only (never reported as confirmed purchases).
 */
export function trackGa4WhatsAppClick({
  clickType,
  designId,
  designName,
  categoryName,
  sourcePath,
}: WhatsAppGaEventParams): void {
  if (
    !isGaConfigured ||
    typeof window === 'undefined' ||
    typeof window.gtag !== 'function'
  ) {
    return;
  }

  const resolvedPath = sourcePath || window.location.pathname;
  if (isAdminPath(resolvedPath)) {
    return;
  }

  window.gtag('event', 'whatsapp_click', {
    click_type: clickType,
    ...(designId ? { design_id: designId } : {}),
    ...(designName ? { design_name: designName } : {}),
    ...(categoryName ? { category_name: categoryName } : {}),
    source_path: resolvedPath,
    ...getDebugParam(),
  });
}
