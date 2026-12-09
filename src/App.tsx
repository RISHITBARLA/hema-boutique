import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { PLACEHOLDER_SITE_SETTINGS } from '@/data/mockData';
import { HomePage } from '@/pages/HomePage';
import { RouteShellPage } from '@/pages/RouteShellPage';

export function App() {
  return (
    <BrowserRouter>
      <Layout settings={PLACEHOLDER_SITE_SETTINGS}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/designs"
            element={
              <RouteShellPage
                eyebrow="Phase 3 Route"
                title="Signature Designs Catalogue"
                description="The searchable, category-filtered HEMA BOUTIQUE Maggam & Aari catalogue will be implemented here in Phase 3."
              />
            }
          />
          <Route
            path="/designs/:slug"
            element={
              <RouteShellPage
                eyebrow="Phase 4 Route"
                title="Individual Design Details"
                description="Multi-image gallery with lightbox zoom, fabric availability badges, crafting timeline, and WhatsApp order CTA will be implemented here in Phase 4."
              />
            }
          />
          <Route
            path="/gallery"
            element={
              <RouteShellPage
                eyebrow="Phase 5 Route"
                title="Completed Work & Reels"
                description="Curated completed bridal Maggam showcase and promotional video Reels will be implemented here in Phase 5."
              />
            }
          />
          <Route
            path="/about"
            element={
              <RouteShellPage
                eyebrow="Phase 5 Route"
                title="About HEMA BOUTIQUE"
                description="Brand craftsmanship story, custom design process, FAQs accordion, and atelier contact details will be implemented here in Phase 5."
              />
            }
          />
          <Route
            path="/privacy"
            element={
              <RouteShellPage
                eyebrow="Phase 5 Route"
                title="Privacy Policy"
                description="HEMA BOUTIQUE privacy policy page will be finalized in Phase 5."
              />
            }
          />
          <Route
            path="/terms"
            element={
              <RouteShellPage
                eyebrow="Phase 5 Route"
                title="Terms & Conditions"
                description="HEMA BOUTIQUE custom crafting & WhatsApp order terms will be finalized in Phase 5."
              />
            }
          />
          <Route
            path="*"
            element={
              <RouteShellPage
                eyebrow="404"
                title="Page Not Found"
                description="The page you requested could not be found. Browse our signature Maggam & Aari collections or message HEMA BOUTIQUE on WhatsApp."
              />
            }
          />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
