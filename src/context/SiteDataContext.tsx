import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  PLACEHOLDER_CATEGORIES,
  PLACEHOLDER_DESIGNS,
  PLACEHOLDER_REELS,
  PLACEHOLDER_SITE_SETTINGS,
  PLACEHOLDER_TESTIMONIALS,
} from '@/data/mockData';
import { isSanityConfigured } from '@/lib/sanity';
import { fetchSiteData } from '@/services/cms';
import type {
  Category,
  Design,
  PromotionalReel,
  SiteSettings,
  Testimonial,
} from '@/types';

export interface SiteDataContextValue {
  settings: SiteSettings;
  categories: Category[];
  designs: Design[];
  testimonials: Testimonial[];
  reels: PromotionalReel[];
  isLoading: boolean;
  error: string | null;
  isUsingFallback: boolean;
  retry: () => void;
}

const FALLBACK_STATE = {
  settings: PLACEHOLDER_SITE_SETTINGS,
  categories: [...PLACEHOLDER_CATEGORIES].sort(
    (a, b) => a.displayOrder - b.displayOrder,
  ),
  designs: [...PLACEHOLDER_DESIGNS].sort((a, b) => a.displayOrder - b.displayOrder),
  testimonials: [...PLACEHOLDER_TESTIMONIALS].sort(
    (a, b) => a.displayOrder - b.displayOrder,
  ),
  reels: PLACEHOLDER_REELS,
};

const SiteDataContext = createContext<SiteDataContextValue | null>(null);

export function SiteDataProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings>(FALLBACK_STATE.settings);
  const [categories, setCategories] = useState<Category[]>(
    isSanityConfigured ? [] : FALLBACK_STATE.categories,
  );
  const [designs, setDesigns] = useState<Design[]>(
    isSanityConfigured ? [] : FALLBACK_STATE.designs,
  );
  const [testimonials, setTestimonials] = useState<Testimonial[]>(
    isSanityConfigured ? [] : FALLBACK_STATE.testimonials,
  );
  const [reels, setReels] = useState<PromotionalReel[]>(
    isSanityConfigured ? [] : FALLBACK_STATE.reels,
  );
  const [isLoading, setIsLoading] = useState<boolean>(isSanityConfigured);
  const [error, setError] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState(0);

  const retry = useCallback(() => {
    setReloadToken((prev) => prev + 1);
  }, []);

  useEffect(() => {
    if (!isSanityConfigured) {
      setSettings(FALLBACK_STATE.settings);
      setCategories(FALLBACK_STATE.categories);
      setDesigns(FALLBACK_STATE.designs);
      setTestimonials(FALLBACK_STATE.testimonials);
      setReels(FALLBACK_STATE.reels);
      setIsLoading(false);
      setError(null);
      return;
    }

    let cancelled = false;
    setIsLoading(true);
    setError(null);

    fetchSiteData()
      .then((bundle) => {
        if (cancelled) return;
        setSettings(bundle.settings);
        setCategories(bundle.categories);
        setDesigns(bundle.designs);
        setTestimonials(bundle.testimonials);
        setReels(bundle.reels);
        setIsLoading(false);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        const message =
          err instanceof Error && err.message
            ? err.message
            : 'Unable to connect to the content service right now.';
        setError(message);
        setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [reloadToken]);

  const value = useMemo<SiteDataContextValue>(
    () => ({
      settings,
      categories,
      designs,
      testimonials,
      reels,
      isLoading,
      error,
      isUsingFallback: !isSanityConfigured,
      retry,
    }),
    [settings, categories, designs, testimonials, reels, isLoading, error, retry],
  );

  return (
    <SiteDataContext.Provider value={value}>{children}</SiteDataContext.Provider>
  );
}

export function useSiteData(): SiteDataContextValue {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error('useSiteData must be used inside a SiteDataProvider');
  }
  return ctx;
}
