import { AlertCircle, MessageCircle, RotateCcw, SearchX } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import {
  getCustomDesignWhatsAppHref,
  getHeaderWhatsAppHref,
  trackWhatsAppClick,
} from '@/lib/whatsapp';
import type { SiteSettings } from '@/types';

interface CatalogueEmptyStateProps {
  searchQuery: string;
  selectedCategoryName?: string;
  onReset: () => void;
  settings: SiteSettings;
}

export function CatalogueEmptyState({
  searchQuery,
  selectedCategoryName,
  onReset,
  settings,
}: CatalogueEmptyStateProps) {
  const trimmedQuery = searchQuery.trim();

  return (
    <div className="rounded-md border border-[#E8DDD0] bg-white px-6 py-14 text-center shadow-[0_4px_24px_-6px_rgba(74,14,23,0.08)] sm:px-10">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 bg-ivory-surface text-maroon">
        <SearchX className="h-6 w-6" aria-hidden="true" />
      </div>

      <h3 className="mt-5 font-serif text-2xl font-semibold text-ink sm:text-3xl">
        No Matching Signature Designs Found
      </h3>

      <p className="mx-auto mt-2.5 max-w-lg text-sm leading-relaxed text-ink-muted">
        {trimmedQuery
          ? `We couldn't find any designs matching "${trimmedQuery}"${
              selectedCategoryName ? ` in ${selectedCategoryName}` : ''
            }.`
          : `No designs matched your current filter combination${
              selectedCategoryName ? ` in ${selectedCategoryName}` : ''
            }.`}{' '}
        Try clearing your filters or send us your inspiration photo directly on WhatsApp.
      </p>

      <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Button
          variant="maroon"
          onClick={onReset}
          leftIcon={<RotateCcw className="h-4 w-4 text-gold-light" aria-hidden="true" />}
        >
          Reset Filters
        </Button>

        <Button
          href={getCustomDesignWhatsAppHref(settings)}
          target="_blank"
          rel="noopener noreferrer"
          variant="emerald"
          leftIcon={<MessageCircle className="h-4 w-4" aria-hidden="true" />}
          onClick={() => trackWhatsAppClick({ clickType: 'custom_enquiry' })}
        >
          Have Your Own Design? Enquire on WhatsApp
        </Button>
      </div>
    </div>
  );
}

interface CatalogueErrorStateProps {
  message?: string;
  onRetry: () => void;
  settings: SiteSettings;
}

export function CatalogueErrorState({
  message = 'Something went wrong while loading the signature collection. Please try again.',
  onRetry,
  settings,
}: CatalogueErrorStateProps) {
  return (
    <div
      role="alert"
      className="rounded-md border border-[#E8DDD0] bg-white px-6 py-14 text-center shadow-[0_4px_24px_-6px_rgba(74,14,23,0.08)] sm:px-10"
    >
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-maroon/30 bg-ivory-surface text-maroon">
        <AlertCircle className="h-6 w-6" aria-hidden="true" />
      </div>

      <h3 className="mt-5 font-serif text-2xl font-semibold text-ink sm:text-3xl">
        Unable to Load Signature Designs
      </h3>

      <p className="mx-auto mt-2.5 max-w-lg text-sm leading-relaxed text-ink-muted">
        {message}
      </p>

      <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Button
          variant="maroon"
          onClick={onRetry}
          leftIcon={<RotateCcw className="h-4 w-4 text-gold-light" aria-hidden="true" />}
        >
          Try Again
        </Button>

        <Button
          href={getHeaderWhatsAppHref(settings)}
          target="_blank"
          rel="noopener noreferrer"
          variant="outline"
          leftIcon={<MessageCircle className="h-4 w-4 text-whatsapp-emerald" aria-hidden="true" />}
          onClick={() => trackWhatsAppClick({ clickType: 'header_cta' })}
        >
          Enquire on WhatsApp
        </Button>
      </div>
    </div>
  );
}
