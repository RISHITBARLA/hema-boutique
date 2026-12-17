import { ArrowUpRight, ChevronRight, Play, ZoomIn } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CatalogueErrorState } from '@/components/catalogue/CatalogueStates';
import { ImageLightbox } from '@/components/common/ImageLightbox';
import { PageTransition } from '@/components/common/PageTransition';
import { CustomDesignBanner } from '@/components/home/CustomDesignBanner';
import { resolveReelPlayback } from '@/components/home/InstagramReelsSection';
import { Button } from '@/components/ui/Button';
import { CategoryPill } from '@/components/ui/CategoryPill';
import {
  CategoryPillRowSkeleton,
  DesignGridSkeleton,
} from '@/components/ui/LoadingSkeleton';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useSiteData } from '@/context/SiteDataContext';
import { resetPageMeta, setPageMeta } from '@/lib/seo';
import type { DesignImage, PromotionalReel } from '@/types';

interface GalleryShowcaseItem {
  id: string;
  designId: string;
  title: string;
  slug: string;
  categoryName: string;
  categorySlug: string;
  image: DesignImage;
  aspectVariant: 'landscape' | 'square';
  isPlaceholder?: boolean;
}

export function GalleryPage() {
  const { settings, categories, designs, reels, isLoading, error, retry } =
    useSiteData();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [activeReelEmbed, setActiveReelEmbed] = useState<PromotionalReel | null>(
    null,
  );

  useEffect(() => {
    setPageMeta({
      title: 'Completed Maggam & Bridal Gallery & Reels',
      description:
        'Explore completed Maggam work, bridal blouses, Aari embroidery close-ups, and promotional Reels from HEMA BOUTIQUE.',
      canonicalPath: '/gallery',
    });
    return () => resetPageMeta();
  }, []);

  useEffect(() => {
    if (!activeReelEmbed) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveReelEmbed(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeReelEmbed]);

  const activeCategories = useMemo(
    () =>
      [...categories]
        .filter((cat) => cat.isActive)
        .sort((a, b) => a.displayOrder - b.displayOrder),
    [categories],
  );

  const galleryItems: GalleryShowcaseItem[] = useMemo(() => {
    const items: GalleryShowcaseItem[] = [];
    const showcaseDesigns = [...designs]
      .filter((design) => design.showInGallery && design.images.length > 0)
      .sort((a, b) => a.displayOrder - b.displayOrder);

    showcaseDesigns.forEach((design, index) => {
      const primaryImage = design.images[0];
      items.push({
        id: `${design.id}-main`,
        designId: design.designId,
        title: design.title,
        slug: design.slug,
        categoryName: design.category.name,
        categorySlug: design.category.slug,
        image: {
          ...primaryImage,
          caption: primaryImage.caption
            ? `${design.designId} • ${design.title} — ${primaryImage.caption}`
            : `${design.designId} • ${design.title} (${design.category.name})`,
        },
        aspectVariant: index % 3 === 1 ? 'square' : 'landscape',
        isPlaceholder: design.isPlaceholder,
      });
    });

    return items;
  }, [designs]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const item of galleryItems) {
      counts[item.categorySlug] = (counts[item.categorySlug] ?? 0) + 1;
    }
    return counts;
  }, [galleryItems]);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'all') {
      return galleryItems;
    }
    return galleryItems.filter((item) => item.categorySlug === selectedCategory);
  }, [galleryItems, selectedCategory]);

  const lightboxImages: DesignImage[] = useMemo(
    () => filteredItems.map((item) => item.image),
    [filteredItems],
  );

  const handleOpenLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <PageTransition>
      <div>
      {/* Header & Breadcrumb */}
      <section
        aria-label="Gallery & Reels Header"
        className="border-b border-gold-hairline bg-ivory-surface py-10 sm:py-14"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 flex justify-center">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-ink-muted">
              <li>
                <Link to="/" className="transition-colors hover:text-maroon">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-gold" />
              </li>
              <li>
                <span aria-current="page" className="text-maroon">
                  Gallery &amp; Reels
                </span>
              </li>
            </ol>
          </nav>

          <SectionHeading
            as="h1"
            eyebrow="Atelier Lookbook"
            title="Completed Work & Embroidery Gallery"
            subtitle="Inspect fine Maggam stitches, bridal blouse necklines, antique zardozi borders, and behind-the-scenes Reels crafted by HEMA BOUTIQUE."
          />

          {settings.isPlaceholder ? (
            <div className="mt-6 flex justify-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold-hairline bg-white px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                Placeholder Gallery Assets — Real Completed Client Photos Pending
              </span>
            </div>
          ) : null}
        </div>
      </section>

      {/* Filterable Masonry Showcase */}
      <section aria-label="Embroidery Showcase Grid" className="bg-ivory py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="space-y-8">
              <CategoryPillRowSkeleton count={5} />
              <DesignGridSkeleton count={6} />
            </div>
          ) : error ? (
            <CatalogueErrorState message={error} onRetry={retry} settings={settings} />
          ) : (
            <>
              <div
                role="group"
                aria-label="Filter gallery by category"
                className="mb-10 flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap sm:justify-center"
              >
                <CategoryPill
                  label="All Work"
                  count={galleryItems.length}
                  active={selectedCategory === 'all'}
                  onClick={() => setSelectedCategory('all')}
                  className="shrink-0"
                />
                {activeCategories.map((category) => (
                  <CategoryPill
                    key={category.id}
                    label={category.name}
                    count={categoryCounts[category.slug] ?? 0}
                    active={selectedCategory === category.slug}
                    onClick={() => setSelectedCategory(category.slug)}
                    className="shrink-0"
                  />
                ))}
              </div>

              {filteredItems.length === 0 ? (
                <div className="rounded-sm border border-gold-hairline bg-white px-6 py-12 text-center shadow-luxury">
                  <p className="font-serif text-2xl font-semibold text-ink">
                    No Gallery Items in This Category Yet
                  </p>
                  <p className="mt-2 text-sm text-ink-muted">
                    Select &ldquo;All Work&rdquo; or enable &ldquo;Include in Gallery Showcase&rdquo; on published designs in Sanity Studio.
                  </p>
                  <div className="mt-6">
                    <Button variant="maroon" onClick={() => setSelectedCategory('all')}>
                      View All Gallery Work
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
                  {filteredItems.map((item, idx) => (
                    <motion.article
                      key={item.id}
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="group break-inside-avoid overflow-hidden rounded-md border border-gold/25 bg-white shadow-luxury transition-[border-color,box-shadow] duration-300 hover:border-gold/65 hover:shadow-luxury-hover"
                    >
                      <div className="relative overflow-hidden bg-ivory-surface">
                        <button
                          type="button"
                          onClick={() => handleOpenLightbox(idx)}
                          aria-label={`Inspect ${item.title} (${item.designId}) in full-screen lightbox`}
                          className="block w-full cursor-zoom-in focus:outline-none"
                        >
                          <img
                            src={item.image.thumbnailUrl || item.image.url}
                            alt={item.image.alt}
                            loading="lazy"
                            decoding="async"
                            className={[
                              'w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105',
                              item.aspectVariant === 'square' ? 'aspect-square' : 'aspect-[4/3]',
                            ].join(' ')}
                          />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleOpenLightbox(idx)}
                          aria-label={`Zoom ${item.designId}`}
                          className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-md border border-gold-hairline bg-white/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink shadow-sm transition-colors hover:border-gold hover:text-maroon"
                        >
                          <ZoomIn className="h-3.5 w-3.5 text-maroon" aria-hidden="true" />
                          <span>Zoom</span>
                        </button>

                        {item.isPlaceholder ? (
                          <span className="pointer-events-none absolute bottom-2.5 right-2.5 rounded-md bg-ink/80 px-2 py-0.5 text-[10px] font-medium text-ivory">
                            Placeholder Photo
                          </span>
                        ) : null}
                      </div>

                      <div className="flex items-center justify-between gap-3 p-4">
                        <div className="min-w-0">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                            {item.designId} • {item.categoryName}
                          </p>
                          <h2 className="mt-1 truncate font-serif text-lg font-semibold text-ink">
                            {item.title}
                          </h2>
                        </div>

                        <Link
                          to={`/designs/${item.slug}`}
                          aria-label={`View design details for ${item.title}`}
                          className="inline-flex shrink-0 items-center gap-1 rounded-md border border-gold-hairline px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-maroon transition-colors hover:border-gold hover:bg-ivory-surface"
                        >
                          <span>Design</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </motion.article>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Promotional Videos & Reels Showcase */}
      {reels.length > 0 ? (
        <section
          aria-label="Promotional Videos and Reels"
          className="border-t border-gold-hairline bg-white py-14 sm:py-16 lg:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Motion & Craftsmanship"
              title="Promotional Reels & Atelier Videos"
              subtitle="Preview short embroidery highlights showcasing gold zardozi, silk thread shading, and finished bridal cuffs."
            />

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {reels.map((reel) => (
                <motion.article
                  key={reel.id}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex flex-col overflow-hidden rounded-md border border-gold/25 bg-ivory shadow-luxury transition-[border-color,box-shadow] duration-300 hover:border-gold/65 hover:shadow-luxury-hover"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-maroon-deep">
                    <img
                      src={reel.thumbnail.thumbnailUrl || reel.thumbnail.url}
                      alt={reel.thumbnail.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    <div className="absolute inset-0 flex items-center justify-center bg-ink/20">
                      {resolveReelPlayback(reel).videoSrc ||
                      resolveReelPlayback(reel).embedSrc ? (
                        <button
                          type="button"
                          onClick={() => setActiveReelEmbed(reel)}
                          aria-label={`Play ${reel.title}`}
                          className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-light bg-maroon/90 text-gold-light shadow-luxury transition-transform hover:scale-105"
                        >
                          <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                        </button>
                      ) : (
                        <a
                          href={reel.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${reel.title} on Instagram`}
                          className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-light bg-maroon/90 text-gold-light shadow-luxury transition-transform hover:scale-105"
                        >
                          <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                        </a>
                      )}
                    </div>

                    <span className="pointer-events-none absolute left-3 top-3 rounded-sm border border-gold/40 bg-maroon/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-light">
                      {reel.categoryLabel}
                    </span>

                    <span className="pointer-events-none absolute bottom-3 left-3 rounded-sm bg-ink/80 px-2 py-0.5 text-[11px] font-medium text-ivory">
                      {reel.duration}
                    </span>

                    {reel.isPlaceholder ? (
                      <span className="pointer-events-none absolute bottom-3 right-3 rounded-sm bg-ink/80 px-2 py-0.5 text-[10px] font-medium text-ivory">
                        Placeholder Reel
                      </span>
                    ) : null}
                  </div>

                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="font-serif text-lg font-semibold leading-snug text-ink">
                      {reel.title}
                    </h3>
                    {reel.description ? (
                      <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                        {reel.description}
                      </p>
                    ) : null}

                    <div className="mt-auto pt-4">
                      <a
                        href={reel.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-maroon transition-colors hover:text-gold"
                      >
                        <span>Watch on Instagram</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>

            <div className="mt-10 flex justify-center">
              <Button
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="maroon"
                size="lg"
                rightIcon={<ArrowUpRight className="h-4 w-4 text-gold-light" aria-hidden="true" />}
              >
                Follow {settings.instagramHandle} on Instagram
              </Button>
            </div>
          </div>
        </section>
      ) : null}

      {/* Optional Embedded Video Player Modal */}
      {activeReelEmbed &&
      (resolveReelPlayback(activeReelEmbed).videoSrc ||
        resolveReelPlayback(activeReelEmbed).embedSrc) ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeReelEmbed.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm"
          onClick={() => setActiveReelEmbed(null)}
        >
          <div
            className="w-full max-w-md overflow-hidden rounded-md border border-gold/40 bg-maroon-deep shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gold/25 px-4 py-3 text-ivory">
              <p className="truncate font-serif text-lg font-semibold text-gold-light">
                {activeReelEmbed.title}
              </p>
              <button
                type="button"
                onClick={() => setActiveReelEmbed(null)}
                className="rounded-md border border-gold/30 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-ivory hover:border-gold"
              >
                Close
              </button>
            </div>
            <div className="aspect-[9/16] max-h-[75vh] w-full bg-black">
              {resolveReelPlayback(activeReelEmbed).videoSrc ? (
                <video
                  src={resolveReelPlayback(activeReelEmbed).videoSrc}
                  poster={activeReelEmbed.thumbnail.url}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-contain"
                />
              ) : (
                <iframe
                  src={resolveReelPlayback(activeReelEmbed).embedSrc}
                  title={activeReelEmbed.title}
                  loading="lazy"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              )}
            </div>
          </div>
        </div>
      ) : null}

      {/* Reused Zoomable Lightbox */}
      <ImageLightbox
        images={lightboxImages}
        activeIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onChangeIndex={setLightboxIndex}
        title="HEMA BOUTIQUE Gallery"
      />

      {/* Custom Design Callout Banner */}
      <div className="bg-ivory pt-12">
        <CustomDesignBanner settings={settings} />
      </div>
      </div>
    </PageTransition>
  );
}
