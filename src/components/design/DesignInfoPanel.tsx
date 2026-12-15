import {
  Bookmark,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  SILK_SHADE_OPTIONS,
  type SilkShadeOption,
} from '@/components/design/DesignGallery';
import { Button } from '@/components/ui/Button';
import { CategoryPill } from '@/components/ui/CategoryPill';
import { useShortlist } from '@/context/ShortlistContext';
import { FABRIC_OPTION_LABELS, formatDesignPrice } from '@/lib/format';
import {
  getDesignQuestionWhatsAppHref,
  getDesignWhatsAppHref,
  trackWhatsAppClick,
} from '@/lib/whatsapp';
import type { Design, FabricOption, SiteSettings } from '@/types';

interface DesignInfoPanelProps {
  design: Design;
  settings: SiteSettings;
  selectedShade?: SilkShadeOption | null;
  onSelectShade?: (shade: SilkShadeOption | null) => void;
}

const ALL_FABRIC_OPTIONS: FabricOption[] = ['customer_fabric', 'boutique_fabric'];

const FABRIC_BADGE_COPY: Record<
  FabricOption,
  { badgeTitle: string; subtitle: string }
> = {
  customer_fabric: {
    badgeTitle: 'Customer Fabric Available',
    subtitle: 'Provide your own saree or blouse fabric',
  },
  boutique_fabric: {
    badgeTitle: 'Boutique Fabric Available',
    subtitle: 'Raw material arranged by HEMA BOUTIQUE',
  },
};

export function DesignInfoPanel({
  design,
  settings,
  selectedShade = null,
  onSelectShade,
}: DesignInfoPanelProps) {
  const [copiedId, setCopiedId] = useState(false);
  const { isShortlisted, toggleShortlist } = useShortlist();
  const saved = isShortlisted(design.id);
  const priceDisplay = formatDesignPrice(design);

  const orderHref = getDesignWhatsAppHref(settings, {
    designId: design.designId,
    title: design.title,
    priceText: priceDisplay,
    description: design.description,
    imageUrl: design.images[0]?.url,
    slug: design.slug,
    fabricShade: selectedShade?.label,
  });

  const questionHref = getDesignQuestionWhatsAppHref(settings, {
    designId: design.designId,
    title: design.title,
  });

  useEffect(() => {
    setCopiedId(false);
  }, [design.designId]);

  const handleCopyId = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(design.designId);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = design.designId;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedId(true);
      window.setTimeout(() => setCopiedId(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const priceHelperText =
    design.priceType === 'fixed'
      ? 'Standard craftsmanship rate; confirm fabric option on WhatsApp.'
      : design.priceType === 'starting'
        ? 'Starting rate; final quote is confirmed on WhatsApp based on sleeve length & fabric.'
        : 'Bespoke pricing shared directly on WhatsApp based on your saree & motif preferences.';

  return (
    <div className="flex flex-col space-y-6">
      {/* Category Pill + Badges + Design ID */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <CategoryPill
            label={design.category.name}
            to={`/designs?category=${design.category.slug}`}
          />

          {design.isFeatured ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-gold/50 bg-maroon px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-gold-light">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              <span>Featured</span>
            </span>
          ) : null}

          {design.isNewArrival ? (
            <span className="inline-flex items-center rounded-full border border-gold/35 bg-ivory-surface px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-maroon">
              New Arrival
            </span>
          ) : null}
        </div>

        <div className="inline-flex items-center gap-2 rounded-md border border-gold-hairline bg-white px-3 py-1.5 shadow-luxury">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
            ID: <strong className="text-ink">{design.designId}</strong>
          </span>
          <button
            type="button"
            onClick={handleCopyId}
            aria-label={`Copy Design ID ${design.designId}`}
            className="inline-flex min-h-[32px] items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium text-maroon transition-colors hover:bg-ivory-surface"
          >
            {copiedId ? (
              <>
                <Check className="h-3.5 w-3.5 text-whatsapp-emerald" aria-hidden="true" />
                <span className="text-whatsapp-emerald">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="sr-only sm:not-sr-only">Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Serif Design Name */}
      <div>
        <h1 className="font-serif text-3xl font-semibold leading-[1.15] text-ink sm:text-4xl">
          {design.title}
        </h1>
      </div>

      {/* Price & Crafting Time Card */}
      <div className="grid grid-cols-1 gap-4 rounded-md border border-gold-hairline bg-white p-5 shadow-luxury sm:grid-cols-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
            {design.priceType === 'fixed'
              ? 'Design Price'
              : design.priceType === 'starting'
                ? 'Starting Price'
                : 'Bespoke Quote'}
          </p>
          <p className="mt-1 font-serif text-2xl font-semibold text-maroon sm:text-3xl">
            {priceDisplay}
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
            {priceHelperText}
          </p>
        </div>

        <div className="border-t border-gold-hairline pt-4 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
            Estimated Crafting Time
          </p>
          <div className="mt-1.5 inline-flex items-center gap-2 text-lg font-semibold text-ink">
            <Clock className="h-5 w-5 text-gold" aria-hidden="true" />
            <span>{design.craftingTime}</span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
            Crafted to order by our Maggam &amp; Aari karigars; express bridal timelines discussed on WhatsApp.
          </p>
        </div>
      </div>

      {/* Rich Description */}
      <div className="space-y-2">
        <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
          Embroidery &amp; Motif Details
        </h2>
        <p className="text-sm leading-relaxed text-ink sm:text-base">
          {design.description}
        </p>
      </div>

      {/* Interactive Silk Shade Swatch Selector */}
      {onSelectShade ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
              Silk Shade Pairing Preview
            </h2>
            {selectedShade ? (
              <span className="text-xs font-semibold text-maroon">
                {selectedShade.label}
              </span>
            ) : (
              <span className="text-xs text-ink-muted">Optional</span>
            )}
          </div>

          <div
            role="group"
            aria-label="Preview silk shade pairing"
            className="flex flex-wrap items-center gap-2.5"
          >
            {SILK_SHADE_OPTIONS.map((shade) => {
              const active = selectedShade?.id === shade.id;
              return (
                <button
                  key={shade.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSelectShade(active ? null : shade)}
                  className={[
                    'inline-flex min-h-[44px] items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-200',
                    active
                      ? 'border-gold bg-maroon text-gold-light shadow-luxury'
                      : 'border-gold-hairline bg-white text-ink hover:border-gold',
                  ].join(' ')}
                >
                  <span
                    className={`h-4 w-4 rounded-full border border-gold/60 ${shade.swatchClass}`}
                    aria-hidden="true"
                  />
                  <span>{shade.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* Two Fabric Availability Badges */}
      <div className="space-y-3">
        <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
          Fabric &amp; Raw Material Options
        </h2>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {ALL_FABRIC_OPTIONS.map((option) => {
            const available = design.fabricOptions.includes(option);
            const copy = FABRIC_BADGE_COPY[option];
            const detail = FABRIC_OPTION_LABELS[option];

            return (
              <div
                key={option}
                title={detail.description}
                className={[
                  'flex items-start gap-3 rounded-md border p-4 shadow-[0_4px_20px_-8px_rgba(74,14,23,0.06)] transition-colors',
                  available
                    ? 'border-gold/35 bg-white'
                    : 'border-gold-hairline/70 bg-ivory opacity-60',
                ].join(' ')}
              >
                <CheckCircle2
                  className={[
                    'mt-0.5 h-5 w-5 shrink-0',
                    available ? 'text-whatsapp-emerald' : 'text-ink-muted',
                  ].join(' ')}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-ink">
                    {copy.badgeTitle}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    {available ? copy.subtitle : 'Currently not offered for this piece'}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Customization Information Block */}
      <div className="rounded-md border border-gold-hairline bg-ivory-surface p-5 shadow-[0_4px_20px_-8px_rgba(74,14,23,0.06)]">
        <h2 className="font-serif text-xl font-semibold text-ink">
          Bespoke Customization Included
        </h2>
        <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-sm">
          {design.customizationNote ||
            'Neck depth (U, boat, sweetheart, or pot-neck), sleeve length (short, elbow, or bridal cuff), zari & resham thread shades matched to your saree photo, and garment measurements are all coordinated personally over WhatsApp.'}
        </p>
      </div>

      {/* Desktop CTAs (refined non-stretched luxury proportions) */}
      <div className="hidden flex-wrap items-center gap-3 pt-1 md:flex">
        <Button
          href={orderHref}
          target="_blank"
          rel="noopener noreferrer"
          variant="emerald"
          size="lg"
          leftIcon={<MessageCircle className="h-4 w-4" aria-hidden="true" />}
          onClick={() =>
            trackWhatsAppClick({
              clickType: 'design_order',
              designId: design.designId,
              designName: design.title,
              categoryName: design.category.name,
            })
          }
        >
          Order on WhatsApp
        </Button>

        <Button
          href={questionHref}
          target="_blank"
          rel="noopener noreferrer"
          variant="outline"
          size="lg"
          onClick={() =>
            trackWhatsAppClick({
              clickType: 'design_question',
              designId: design.designId,
              designName: design.title,
              categoryName: design.category.name,
            })
          }
        >
          Ask a Question
        </Button>

        <Button
          type="button"
          variant={saved ? 'gold' : 'outline'}
          size="lg"
          leftIcon={
            <Bookmark
              className={['h-4 w-4', saved ? 'fill-current' : ''].join(' ')}
              aria-hidden="true"
            />
          }
          onClick={() => toggleShortlist(design.id)}
        >
          {saved ? 'Saved in Shortlist' : 'Save to Shortlist'}
        </Button>
      </div>

      {/* Mobile Secondary Question Link (Primary Order CTA sits in MobileStickyOrderBar) */}
      <div className="flex justify-start md:hidden">
        <Button
          href={questionHref}
          target="_blank"
          rel="noopener noreferrer"
          variant="outline"
          size="md"
          leftIcon={<MessageCircle className="h-4 w-4 text-maroon" aria-hidden="true" />}
          onClick={() =>
            trackWhatsAppClick({
              clickType: 'design_question',
              designId: design.designId,
              designName: design.title,
              categoryName: design.category.name,
            })
          }
        >
          Ask a Question
        </Button>
      </div>
    </div>
  );
}
