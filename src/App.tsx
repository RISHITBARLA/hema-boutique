import { MotionConfig } from 'motion/react';
import { lazy, Suspense } from 'react';
import { BrowserRouter, Outlet, Route, Routes } from 'react-router-dom';
import { AnalyticsTracker } from '@/components/common/AnalyticsTracker';
import { RouteLoadingFallback } from '@/components/common/RouteLoadingFallback';
import { Layout } from '@/components/layout/Layout';
import { ShortlistProvider } from '@/context/ShortlistContext';
import { SiteDataProvider } from '@/context/SiteDataContext';
import { HomePage } from '@/pages/HomePage';

const DesignsPage = lazy(() =>
  import('@/pages/DesignsPage').then((m) => ({ default: m.DesignsPage })),
);
const DesignDetailPage = lazy(() =>
  import('@/pages/DesignDetailPage').then((m) => ({
    default: m.DesignDetailPage,
  })),
);
const GalleryPage = lazy(() =>
  import('@/pages/GalleryPage').then((m) => ({ default: m.GalleryPage })),
);
const AboutPage = lazy(() =>
  import('@/pages/AboutPage').then((m) => ({ default: m.AboutPage })),
);
const PrivacyPage = lazy(() =>
  import('@/pages/PrivacyPage').then((m) => ({ default: m.PrivacyPage })),
);
const TermsPage = lazy(() =>
  import('@/pages/TermsPage').then((m) => ({ default: m.TermsPage })),
);
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);
const AdminPage = lazy(() =>
  import('@/pages/AdminPage').then((m) => ({ default: m.AdminPage })),
);

function StorefrontShell() {
  return (
    <Layout>
      <Suspense fallback={<RouteLoadingFallback />}>
        <Outlet />
      </Suspense>
    </Layout>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SiteDataProvider>
        <ShortlistProvider>
          <BrowserRouter>
            <AnalyticsTracker />
            <Suspense fallback={<RouteLoadingFallback />}>
              <Routes>
                <Route path="/admin" element={<AdminPage />} />
                <Route element={<StorefrontShell />}>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/designs" element={<DesignsPage />} />
                  <Route path="/designs/:slug" element={<DesignDetailPage />} />
                  <Route path="/gallery" element={<GalleryPage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/privacy" element={<PrivacyPage />} />
                  <Route path="/terms" element={<TermsPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Route>
              </Routes>
            </Suspense>
          </BrowserRouter>
        </ShortlistProvider>
      </SiteDataProvider>
    </MotionConfig>
  );
}

export default App;
