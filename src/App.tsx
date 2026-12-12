import { BrowserRouter, Outlet, Route, Routes } from 'react-router-dom';
import { AnalyticsTracker } from '@/components/common/AnalyticsTracker';
import { Layout } from '@/components/layout/Layout';
import { SiteDataProvider } from '@/context/SiteDataContext';
import { AboutPage } from '@/pages/AboutPage';
import { AdminPage } from '@/pages/AdminPage';
import { DesignDetailPage } from '@/pages/DesignDetailPage';
import { DesignsPage } from '@/pages/DesignsPage';
import { GalleryPage } from '@/pages/GalleryPage';
import { HomePage } from '@/pages/HomePage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { PrivacyPage } from '@/pages/PrivacyPage';
import { TermsPage } from '@/pages/TermsPage';

function StorefrontShell() {
  return (
    <Layout>
      <Outlet />
    </Layout>
  );
}

export function App() {
  return (
    <SiteDataProvider>
      <BrowserRouter>
        <AnalyticsTracker />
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
      </BrowserRouter>
    </SiteDataProvider>
  );
}

export default App;
