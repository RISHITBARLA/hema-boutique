import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { initAnalytics, isGaConfigured, trackPageView } from '@/lib/analytics';

/**
 * Mounts inside BrowserRouter to initialize GA4 once and emit SPA page_view
 * events on route or query changes while excluding /admin.
 * Uses a micro-timer so page-level useEffect document.title updates settle first
 * and React StrictMode double-mounts do not double-count page views.
 */
export function AnalyticsTracker() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    if (!isGaConfigured) {
      return;
    }
    initAnalytics();
  }, []);

  useEffect(() => {
    if (!isGaConfigured || pathname === '/admin' || pathname.startsWith('/admin/')) {
      return;
    }

    const fullPath = `${pathname}${search}`;
    const timerId = window.setTimeout(() => {
      trackPageView(fullPath, document.title);
    }, 0);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [pathname, search]);

  return null;
}
