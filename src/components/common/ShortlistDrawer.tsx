import { Bookmark, MessageCircle, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { useShortlist } from '@/context/ShortlistContext';
import { useSiteData } from '@/context/SiteDataContext';
import { formatDesignPrice } from '@/lib/format';
import { getShortlistWhatsAppHref, trackWhatsAppClick } from '@/lib/whatsapp';

export function ShortlistDrawer() {
  const {
    shortlistedIds,
    removeShortlist,
    clearShortlist,
    isDrawerOpen,
    setDrawerOpen,
  } = useShortlist();
  const { designs, settings } = useSiteData();
  const { pathname } = useLocation();

  const isDesignDetailRoute = /^\/designs\/[^/]+$/.test(pathname);

  const shortlistedDesigns = useMemo(
    () =>
      designs.filter(
        (d) =>
          shortlistedIds.includes(d.id) || shortlistedIds.includes(d.designId),
      ),
    [designs, shortlistedIds],
  );

  useEffect(() => {
    if (!isDrawerOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isDrawerOpen, setDrawerOpen]);

  if (shortlistedDesigns.length === 0 && !isDrawerOpen) {
    return null;
  }

  const whatsappHref = getShortlistWhatsAppHref(
    settings,
    shortlistedDesigns.map((d) => ({
      designId: d.designId,
      title: d.title,
      priceText: formatDesignPrice(d),
      slug: d.slug,
    })),
  );

  return (
    <>
      {/* Floating Bridal Shortlist Pill */}
      {shortlistedDesigns.length > 0 ? (
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label={`Open Bridal Shortlist (${shortlistedDesigns.length} saved)`}
          className={[
            'fixed left-4 z-40 hidden min-h-[40px] items-center gap-2 rounded-full border border-gold/60 bg-maroon px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-gold-light shadow-luxury-hover transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-maroon-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 sm:inline-flex md:bottom-6 md:left-6',
            isDesignDetailRoute ? 'bottom-20' : 'bottom-5',
          ].join(' ')}
        >
          <Bookmark className="h-4 w-4 fill-current text-gold-light" aria-hidden="true" />
          <span>Shortlist ({shortlistedDesigns.length})</span>
        </button>
      ) : null}

      {/* Slide-Over Shortlist Drawer */}
      <AnimatePresence>
        {isDrawerOpen ? (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Bridal Shortlist"
            className="fixed inset-0 z-50"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-ink/55 backdrop-blur-sm"
              onClick={() => setDrawerOpen(false)}
            />

            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-gold/35 bg-ivory shadow-luxury-hover"
            >
              <div className="flex items-center justify-between border-b border-gold-hairline bg-white px-5 py-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-maroon">
                    Bridal Trousseau Selection
                  </p>
                  <h2 className="font-serif text-2xl font-semibold text-ink">
                    My Shortlist ({shortlistedDesigns.length})
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close shortlist drawer"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold-hairline bg-ivory text-maroon transition-colors hover:border-gold"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5">
                {shortlistedDesigns.length === 0 ? (
                  <div className="rounded-md border border-gold-hairline bg-white p-6 text-center">
                    <Bookmark className="mx-auto h-7 w-7 text-gold" aria-hidden="true" />
                    <p className="mt-3 font-serif text-xl font-semibold text-ink">
                      Your Bridal Shortlist is Empty
                    </p>
                    <p className="mt-1.5 text-xs text-ink-muted">
                      Tap the bookmark icon on any design to compare favorites and request a combined WhatsApp quote.
                    </p>
                  </div>
                ) : (
                  <ul className="space-y-3">
                    {shortlistedDesigns.map((design) => {
                      const img = design.images[0];
                      return (
                        <li
                          key={design.id}
                          className="flex items-center gap-3.5 rounded-md border border-gold-hairline bg-white p-3 shadow-luxury"
                        >
                          <Link
                            to={`/designs/${design.slug}`}
                            onClick={() => setDrawerOpen(false)}
                            className="h-20 w-20 shrink-0 overflow-hidden rounded-md bg-ivory-surface"
                          >
                            {img ? (
                              <img
                                src={img.thumbnailUrl || img.url}
                                alt={img.alt || design.title}
                                className="h-full w-full object-cover"
                              />
                            ) : null}
                          </Link>

                          <div className="min-w-0 flex-1">
                            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                              {design.designId} • {design.category.name}
                            </p>
                            <Link
                              to={`/designs/${design.slug}`}
                              onClick={() => setDrawerOpen(false)}
                              className="mt-0.5 block truncate font-serif text-lg font-semibold text-ink hover:text-maroon"
                            >
                              {design.title}
                            </Link>
                            <p className="text-xs font-semibold text-maroon">
                              {formatDesignPrice(design)}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeShortlist(design.id)}
                            aria-label={`Remove ${design.title} from shortlist`}
                            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-ivory-surface hover:text-maroon"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              {shortlistedDesigns.length > 0 ? (
                <div className="space-y-3 border-t border-gold-hairline bg-white p-5">
                  <Button
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="emerald"
                    size="lg"
                    fullWidth
                    leftIcon={<MessageCircle className="h-4 w-4" aria-hidden="true" />}
                    onClick={() => {
                      trackWhatsAppClick({ clickType: 'custom_enquiry' });
                      setDrawerOpen(false);
                    }}
                  >
                    Send Shortlist on WhatsApp ({shortlistedDesigns.length})
                  </Button>
                  <button
                    type="button"
                    onClick={clearShortlist}
                    className="w-full py-1.5 text-center text-xs font-medium uppercase tracking-[0.12em] text-ink-muted transition-colors hover:text-maroon"
                  >
                    Clear All Shortlisted Designs
                  </button>
                </div>
              ) : null}
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
