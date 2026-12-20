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
    badgeTitle: 'Send Your Fabric',
    subtitle: 'We stitch onto your saree blouse piece',
  },
  boutique_fabric: {
    badgeTitle: 'Boutique Provides Fabric',
    subtitle: 'Silk base & lining arranged by us',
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

  return (
    <div className="flex flex-col space-y-4 sm:space-y-5">
      {/* Row 1: Category + Badges + Easy Copy Design ID */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <CategoryPill
            label={design.category.name}
            to={`/designs?category=${design.category.slug}`}
          />

          {design.isFeatured ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-gold/50 bg-maroon px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-gold-light">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              <span>Signature</span>
            </span>
          ) : null}

          {design.isNewArrival ? (
            <span className="inline-flex items-center rounded-full border border-gold/35 bg-ivory-surface px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-maroon">
              New
            </span>
          ) : null}
        </div>

        <button
          type="button"
          onClick={handleCopyId}
          aria-label={`Copy Design ID ${design.designId}`}
          className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md border border-gold-hairline bg-white px-2.5 py-1 text-xs font-semibold text-ink shadow-sm transition-colors hover:border-gold hover:bg-ivory-surface"
        >
          <span className="text-ink-muted">ID:</span>
          <span>{design.designId}</span>
          {copiedId ? (
            <span className="inline-flex items-center gap-0.5 text-whatsapp-emerald">
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copied</span>
            </span>
          ) : (
            <Copy className="h-3.5 w-3.5 text-maroon" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Row 2: Title + Clear Price & Crafting Time */}
      <div>
        <h1 className="font-serif text-2xl font-semibold leading-tight text-ink sm:text-3xl lg:text-4xl">
          {design.title}
        </h1>

        <div className="mt-2.5 flex flex-wrap items-center gap-3">
          <p className="font-serif text-2xl font-bold text-maroon sm:text-3xl">
            {priceDisplay}
          </p>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-hairline bg-white px-3 py-1 text-xs font-semibold text-ink">
            <Clock className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>Ready in {design.craftingTime}</span>
          </span>
        </div>
      </div>

      {/* Row 3: Optional Silk Color Pairing Dots (Compact & Visual) */}
      {onSelectShade ? (
        <div className="rounded-md border border-gold-hairline bg-white p-3.5">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-semibold uppercase tracking-[0.12em] text-ink-muted">
              Choose Silk Color (Optional)
            </span>
            <span className="font-semibold text-maroon">
              {selectedShade ? selectedShade.label : 'Match My Saree'}
            </span>
          </div>

          <div
            role="group"
            aria-label="Choose silk shade"
            className="mt-2.5 flex flex-wrap items-center gap-2"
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
                    'inline-flex min-h-[34px] items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors',
                    active
                      ? 'border-maroon bg-maroon text-gold-light'
                      : 'border-gold-hairline bg-ivory text-ink hover:border-gold',
                  ].join(' ')}
                >
                  <span
                    className={`h-3.5 w-3.5 rounded-full border border-gold/60 ${shade.swatchClass}`}
                    aria-hidden="true"
                  />
                  <span>{shade.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* Row 4: Immediate, Unmistakable Action Buttons Above the Fold! */}
      <div className="space-y-2.5">
        <div className="hidden sm:block">
          <Button
            href={orderHref}
            target="_blank"
            rel="noopener noreferrer"
            variant="emerald"
            size="lg"
            fullWidth
            leftIcon={<MessageCircle className="h-5 w-5" aria-hidden="true" />}
            onClick={() =>
              trackWhatsAppClick({
                clickType: 'design_order',
                designId: design.designId,
                designName: design.title,
                categoryName: design.category.name,
              })
            }
          >
            Order This Design on WhatsApp
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <Button
            href={questionHref}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            size="sm"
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
            Ask Question
          </Button>

          <Button
            type="button"
            variant={saved ? 'gold' : 'outline'}
            size="sm"
            leftIcon={
              <Bookmark
                className={['h-4 w-4', saved ? 'fill-current' : ''].join(' ')}
                aria-hidden="true"
              />
            }
            onClick={() => toggleShortlist(design.id)}
          >
            {saved ? 'Saved' : 'Save Design'}
          </Button>
        </div>
      </div>

      {/* Row 5: Clear Description */}
      <div className="space-y-1.5 border-t border-gold-hairline pt-4">
        <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
          Design Details
        </h2>
        <p className="text-sm leading-relaxed text-ink">
          {design.description}
        </p>
      </div>

      {/* Row 6: Compact 2-Option Fabric Cards */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {ALL_FABRIC_OPTIONS.map((option) => {
          const available = design.fabricOptions.includes(option);
          const copy = FABRIC_BADGE_COPY[option];
          const detail = FABRIC_OPTION_LABELS[option];

          return (
            <div
              key={option}
              title={detail.description}
              className={[
                'flex items-start gap-2.5 rounded-md border p-3',
                available
                  ? 'border-gold-hairline bg-white'
                  : 'border-gold-hairline/60 bg-ivory opacity-60',
              ].join(' ')}
            >
              <CheckCircle2
                className={[
                  'mt-0.5 h-4 w-4 shrink-0',
                  available ? 'text-whatsapp-emerald' : 'text-ink-muted',
                ].join(' ')}
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-semibold text-ink">
                  {copy.badgeTitle}
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-ink-muted">
                  {available ? copy.subtitle : 'Not offered for this piece'}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Row 7: Concise Customization Note */}
      <p className="rounded-md border border-gold-hairline bg-ivory-surface px-3.5 py-2.5 text-xs leading-relaxed text-ink-muted">
        <strong className="text-maroon">Custom Fit Included:</strong>{' '}
        {design.customizationNote ||
          'Neck shape, sleeve length, thread colors matched to your saree, and measurements are confirmed directly on WhatsApp.'}
      </p>
    </div>
  );
}
