import {
  Camera,
  CheckCircle2,
  Film,
  Loader2,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { type ChangeEvent, type FormEvent, useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { compressImageFile } from '@/lib/imageCompression';
import {
  type AdminReelSetting,
  type AdminSettings,
  updateAdminSettings,
  uploadAdminPhoto,
  uploadAdminVideoFile,
} from '@/services/adminApi';

interface ShopSettingsTabProps {
  initialSettings: AdminSettings;
  onSettingsSaved: (settings: AdminSettings) => void;
  onStoreRefresh: () => void;
}

function deriveInstagramEmbedUrl(rawUrl: string): string {
  const match = rawUrl
    .trim()
    .match(/instagram\.com\/(?:[^/]+\/)?(reel|reels|p)\/([A-Za-z0-9_-]+)/i);
  if (!match) return '';
  const shortcode = match[2];
  return `https://www.instagram.com/reel/${shortcode}/embed`;
}

export function ShopSettingsTab({
  initialSettings,
  onSettingsSaved,
  onStoreRefresh,
}: ShopSettingsTabProps) {
  const [formState, setFormState] = useState<AdminSettings>({
    ...initialSettings,
    promotionalReels: initialSettings.promotionalReels ?? [],
  });
  const [isSaving, setIsSaving] = useState(false);
  const [uploadingHero, setUploadingHero] = useState(false);
  const [uploadingReelKey, setUploadingReelKey] = useState<string | null>(null);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const heroInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setFormState({
      ...initialSettings,
      promotionalReels: initialSettings.promotionalReels ?? [],
    });
  }, [initialSettings]);

  const handleHeroFileSelect = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    setUploadingHero(true);
    setErrorMessage(null);
    try {
      const compressed = await compressImageFile(file);
      const uploaded = await uploadAdminPhoto(compressed);
      setFormState((prev) => ({
        ...prev,
        heroImageAssetId: uploaded.assetId,
        heroImageUrl: uploaded.url,
        clearHeroImage: false,
      }));
    } catch (err: unknown) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to upload hero image.',
      );
    } finally {
      setUploadingHero(false);
    }
  };

  const handleAddReel = () => {
    setFormState((prev) => {
      const current = prev.promotionalReels ?? [];
      if (current.length >= 5) return prev;
      const nextReel: AdminReelSetting = {
        key: `reel-${Date.now()}`,
        title: '',
        categoryLabel: 'Maggam Craft',
        duration: '0:30',
        description: '',
        reelUrl: prev.instagramUrl || 'https://www.instagram.com/hemaa_boutique/',
        embedUrl: '',
        videoUrl: '',
      };
      return {
        ...prev,
        promotionalReels: [...current, nextReel],
      };
    });
  };

  const updateReel = (key: string, patch: Partial<AdminReelSetting>) => {
    setFormState((prev) => ({
      ...prev,
      promotionalReels: (prev.promotionalReels ?? []).map((item) =>
        item.key === key ? { ...item, ...patch } : item,
      ),
    }));
  };

  const handleRemoveReel = (key: string) => {
    setFormState((prev) => ({
      ...prev,
      promotionalReels: (prev.promotionalReels ?? []).filter(
        (item) => item.key !== key,
      ),
    }));
  };

  const handleReelThumbUpload = async (
    key: string,
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    setUploadingReelKey(`${key}-thumb`);
    setErrorMessage(null);
    try {
      const compressed = await compressImageFile(file);
      const uploaded = await uploadAdminPhoto(compressed);
      updateReel(key, {
        thumbnailAssetId: uploaded.assetId,
        thumbnailUrl: uploaded.url,
      });
    } catch (err: unknown) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to upload reel thumbnail.',
      );
    } finally {
      setUploadingReelKey(null);
    }
  };

  const handleReelVideoUpload = async (
    key: string,
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    setUploadingReelKey(`${key}-video`);
    setErrorMessage(null);
    try {
      const uploaded = await uploadAdminVideoFile(file);
      updateReel(key, {
        videoAssetId: uploaded.assetId,
        videoUrl: uploaded.url,
      });
    } catch (err: unknown) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to upload reel video.',
      );
    } finally {
      setUploadingReelKey(null);
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setIsSaving(true);
    setSavedSuccess(false);
    setErrorMessage(null);

    try {
      const { settings } = await updateAdminSettings(formState);
      onSettingsSaved(settings);
      setFormState({
        ...settings,
        promotionalReels: settings.promotionalReels ?? [],
      });
      setSavedSuccess(true);
      onStoreRefresh();
    } catch (err: unknown) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to save settings right now.',
      );
    } finally {
      setIsSaving(false);
    }
  };

  const sanitizedWhatsappPreview = formState.whatsappNumber.replace(/\D/g, '');
  const reelsList = formState.promotionalReels ?? [];

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-8 rounded-md border border-gold-hairline bg-white p-5 shadow-luxury sm:p-7"
    >
      <div>
        <h2 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
          Shop, Hero &amp; Reels Settings
        </h2>
        <p className="mt-1 text-sm text-ink-muted">
          Manage your WhatsApp number, homepage Hero photo, Instagram Reels / MP4 videos, and boutique details directly on your live site.
        </p>
      </div>

      {savedSuccess ? (
        <div
          role="status"
          className="flex items-center gap-2.5 rounded-md border border-whatsapp-emerald/40 bg-ivory-surface px-4 py-3 text-sm font-medium text-ink"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-whatsapp-emerald" aria-hidden="true" />
          <span>Settings, Hero &amp; Reels saved and live on your website!</span>
        </div>
      ) : null}

      {errorMessage ? (
        <div
          role="alert"
          className="rounded-md border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {errorMessage}
        </div>
      ) : null}

      {/* Section 1: Homepage Hero Image & Copy */}
      <div className="space-y-4 rounded-md border border-gold-hairline bg-ivory p-4 sm:p-5">
        <div>
          <h3 className="font-serif text-xl font-semibold text-maroon">
            Homepage 3D Hero Showcase
          </h3>
          <p className="text-xs text-ink-muted">
            Upload your primary bridal blouse showcase photograph and customize the hero headline.
          </p>
        </div>

        <input
          ref={heroInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleHeroFileSelect}
          className="hidden"
        />

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          {formState.heroImageUrl && !formState.clearHeroImage ? (
            <div className="relative h-32 w-44 shrink-0 overflow-hidden rounded-md border border-gold/45 bg-maroon-deep">
              <img
                src={formState.heroImageUrl}
                alt="Current Homepage Hero"
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() =>
                  setFormState((prev) => ({
                    ...prev,
                    heroImageAssetId: undefined,
                    heroImageUrl: undefined,
                    clearHeroImage: true,
                  }))
                }
                aria-label="Remove custom hero image"
                className="absolute right-1.5 top-1.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-ink/80 text-ivory hover:bg-maroon"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ) : null}

          <div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={uploadingHero}
              leftIcon={
                uploadingHero ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Camera className="h-4 w-4 text-maroon" aria-hidden="true" />
                )
              }
              onClick={() => heroInputRef.current?.click()}
            >
              {uploadingHero
                ? 'Uploading Hero Photo...'
                : formState.heroImageUrl && !formState.clearHeroImage
                  ? 'Replace Hero Photo'
                  : 'Upload Hero Photo'}
            </Button>
            <p className="mt-1.5 text-xs text-ink-muted">
              Auto-compressed for fast mobile loading. If empty, the default studio bridal photo is shown.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <div>
            <label
              htmlFor="settings-hero-headline"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted"
            >
              Hero Headline
            </label>
            <input
              id="settings-hero-headline"
              type="text"
              value={formState.heroHeadline || ''}
              onChange={(event) =>
                setFormState((prev) => ({
                  ...prev,
                  heroHeadline: event.target.value,
                }))
              }
              placeholder="Royal Indian Bridal Embroidery & Bespoke Maggam Work"
              className="min-h-[46px] w-full rounded-md border border-gold-hairline bg-white px-4 text-sm text-ink focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
            />
          </div>

          <div>
            <label
              htmlFor="settings-hero-subheadline"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted"
            >
              Hero Subheadline
            </label>
            <textarea
              id="settings-hero-subheadline"
              rows={2}
              value={formState.heroSubheadline || ''}
              onChange={(event) =>
                setFormState((prev) => ({
                  ...prev,
                  heroSubheadline: event.target.value,
                }))
              }
              placeholder="Handcrafted bridal blouses and luxury traditional craftsmanship tailored to perfection..."
              className="w-full rounded-md border border-gold-hairline bg-white p-3 text-sm text-ink focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
            />
          </div>
        </div>
      </div>

      {/* Section 2: Promotional Reels & Videos (Instagram Reels or MP4) */}
      <div className="space-y-4 rounded-md border border-gold-hairline bg-ivory p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-serif text-xl font-semibold text-maroon">
              Instagram Reels &amp; Showcase Videos ({reelsList.length}/5)
            </h3>
            <p className="text-xs text-ink-muted">
              Paste any @hemaa_boutique Instagram Reel link (auto-embeds in-page) or upload a short MP4 video clip + cover photo.
            </p>
          </div>

          {reelsList.length < 5 ? (
            <Button
              type="button"
              variant="outline"
              size="sm"
              leftIcon={<Plus className="h-4 w-4" aria-hidden="true" />}
              onClick={handleAddReel}
            >
              Add Reel / Video
            </Button>
          ) : null}
        </div>

        {reelsList.length === 0 ? (
          <p className="rounded-md border border-gold-hairline bg-white p-4 text-xs text-ink-muted">
            No custom reels added yet — the storefront currently displays the curated bridal preview reels. Tap &ldquo;Add Reel / Video&rdquo; to feature your real @hemaa_boutique reels or videos.
          </p>
        ) : (
          <div className="space-y-4">
            {reelsList.map((reel, index) => {
              const isUploadingThumb = uploadingReelKey === `${reel.key}-thumb`;
              const isUploadingVideo = uploadingReelKey === `${reel.key}-video`;

              return (
                <div
                  key={reel.key}
                  className="space-y-3.5 rounded-md border border-gold-hairline bg-white p-4 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-gold-hairline pb-2.5">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-maroon">
                      Reel / Video 0{index + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemoveReel(reel.key)}
                      aria-label={`Remove Reel ${index + 1}`}
                      className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Remove</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                        Reel Title
                      </label>
                      <input
                        type="text"
                        value={reel.title}
                        onChange={(e) =>
                          updateReel(reel.key, { title: e.target.value })
                        }
                        placeholder="Bridal Zardozi Back Neckline Reveal"
                        className="min-h-[42px] w-full rounded-md border border-gold-hairline bg-ivory px-3 text-sm text-ink focus:border-gold focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                          Label
                        </label>
                        <input
                          type="text"
                          value={reel.categoryLabel}
                          onChange={(e) =>
                            updateReel(reel.key, {
                              categoryLabel: e.target.value,
                            })
                          }
                          placeholder="Maggam"
                          className="min-h-[42px] w-full rounded-md border border-gold-hairline bg-ivory px-2.5 text-sm text-ink focus:border-gold focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                          Duration
                        </label>
                        <input
                          type="text"
                          value={reel.duration}
                          onChange={(e) =>
                            updateReel(reel.key, { duration: e.target.value })
                          }
                          placeholder="0:28"
                          className="min-h-[42px] w-full rounded-md border border-gold-hairline bg-ivory px-2.5 text-sm text-ink focus:border-gold focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                        Instagram Reel Link
                      </label>
                      <input
                        type="url"
                        value={reel.reelUrl}
                        onChange={(e) => {
                          const nextUrl = e.target.value;
                          const autoEmbed = deriveInstagramEmbedUrl(nextUrl);
                          updateReel(reel.key, {
                            reelUrl: nextUrl,
                            ...(autoEmbed && !reel.embedUrl
                              ? { embedUrl: autoEmbed }
                              : {}),
                          });
                        }}
                        placeholder="https://www.instagram.com/reel/..."
                        className="min-h-[42px] w-full rounded-md border border-gold-hairline bg-ivory px-3 text-sm text-ink focus:border-gold focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                        Direct MP4 Video URL or Embed URL (Optional)
                      </label>
                      <input
                        type="url"
                        value={reel.videoUrl || reel.embedUrl || ''}
                        onChange={(e) => {
                          const val = e.target.value;
                          if (/\.(mp4|webm)(\?.*)?$/i.test(val)) {
                            updateReel(reel.key, {
                              videoUrl: val,
                              videoAssetId: undefined,
                            });
                          } else {
                            updateReel(reel.key, {
                              embedUrl: val,
                              videoUrl: reel.videoAssetId ? reel.videoUrl : '',
                            });
                          }
                        }}
                        placeholder="Auto-filled from Reel URL or paste .mp4 link"
                        className="min-h-[42px] w-full rounded-md border border-gold-hairline bg-ivory px-3 text-sm text-ink focus:border-gold focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Cover Photo + Optional Direct MP4 Upload */}
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    {reel.thumbnailUrl ? (
                      <img
                        src={reel.thumbnailUrl}
                        alt={reel.title || 'Reel cover'}
                        className="h-14 w-12 rounded-md border border-gold-hairline object-cover"
                      />
                    ) : null}

                    <label className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-md border border-gold/45 bg-ivory px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-ink transition-colors hover:border-gold hover:bg-ivory-surface">
                      {isUploadingThumb ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin text-maroon" aria-hidden="true" />
                      ) : (
                        <Camera className="h-3.5 w-3.5 text-maroon" aria-hidden="true" />
                      )}
                      <span>
                        {isUploadingThumb
                          ? 'Uploading Cover...'
                          : reel.thumbnailUrl
                            ? 'Change Cover Photo'
                            : 'Upload Cover Photo'}
                      </span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={(e) => handleReelThumbUpload(reel.key, e)}
                        className="hidden"
                      />
                    </label>

                    <label className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-md border border-gold/45 bg-ivory px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-ink transition-colors hover:border-gold hover:bg-ivory-surface">
                      {isUploadingVideo ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin text-maroon" aria-hidden="true" />
                      ) : (
                        <Film className="h-3.5 w-3.5 text-maroon" aria-hidden="true" />
                      )}
                      <span>
                        {isUploadingVideo
                          ? 'Uploading MP4...'
                          : reel.videoAssetId
                            ? 'MP4 Uploaded (Replace)'
                            : 'Upload Short MP4 (<4MB)'}
                      </span>
                      <input
                        type="file"
                        accept="video/mp4,video/webm"
                        onChange={(e) => handleReelVideoUpload(reel.key, e)}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Section 3: Contact, WhatsApp & Announcement */}
      <div className="space-y-5">
        <div>
          <label
            htmlFor="settings-whatsapp"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted"
          >
            WhatsApp Number (With Country Code)
          </label>
          <input
            id="settings-whatsapp"
            type="tel"
            inputMode="numeric"
            value={formState.whatsappNumber}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                whatsappNumber: event.target.value,
              }))
            }
            placeholder="919876543210"
            className="min-h-[48px] w-full rounded-md border border-gold-hairline bg-ivory px-4 text-base text-ink focus:border-gold focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold"
          />
          <p className="mt-1 text-xs text-ink-muted">
            Digits only (e.g., 919876543210). Order links will message:{' '}
            <span className="font-medium text-ink">
              wa.me/{sanitizedWhatsappPreview || '...'}
            </span>
          </p>
        </div>

        <div>
          <label
            htmlFor="settings-phone"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted"
          >
            Display Phone Number
          </label>
          <input
            id="settings-phone"
            type="text"
            value={formState.contactPhone}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                contactPhone: event.target.value,
              }))
            }
            placeholder="+91 98765 43210"
            className="min-h-[48px] w-full rounded-md border border-gold-hairline bg-ivory px-4 text-base text-ink focus:border-gold focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="settings-ig-handle"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted"
            >
              Instagram Handle
            </label>
            <input
              id="settings-ig-handle"
              type="text"
              value={formState.instagramHandle}
              onChange={(event) =>
                setFormState((prev) => ({
                  ...prev,
                  instagramHandle: event.target.value,
                }))
              }
              placeholder="@hemaa_boutique"
              className="min-h-[48px] w-full rounded-md border border-gold-hairline bg-ivory px-4 text-base text-ink focus:border-gold focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold"
            />
          </div>

          <div>
            <label
              htmlFor="settings-ig-url"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted"
            >
              Instagram Profile Link
            </label>
            <input
              id="settings-ig-url"
              type="url"
              value={formState.instagramUrl}
              onChange={(event) =>
                setFormState((prev) => ({
                  ...prev,
                  instagramUrl: event.target.value,
                }))
              }
              placeholder="https://www.instagram.com/hemaa_boutique/"
              className="min-h-[48px] w-full rounded-md border border-gold-hairline bg-ivory px-4 text-base text-ink focus:border-gold focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="settings-hours"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted"
          >
            Business Hours
          </label>
          <input
            id="settings-hours"
            type="text"
            value={formState.businessHours}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                businessHours: event.target.value,
              }))
            }
            placeholder="Monday – Saturday, 10:30 AM – 7:30 PM"
            className="min-h-[48px] w-full rounded-md border border-gold-hairline bg-ivory px-4 text-base text-ink focus:border-gold focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold"
          />
        </div>

        <div>
          <label
            htmlFor="settings-address"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted"
          >
            Boutique Address
          </label>
          <textarea
            id="settings-address"
            rows={3}
            value={formState.address}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                address: event.target.value,
              }))
            }
            placeholder="Enter your boutique street address and city"
            className="w-full rounded-md border border-gold-hairline bg-ivory p-3.5 text-base text-ink focus:border-gold focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold"
          />
        </div>

        <div>
          <label
            htmlFor="settings-announcement"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted"
          >
            Top Announcement Banner
          </label>
          <input
            id="settings-announcement"
            type="text"
            value={formState.announcementText}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                announcementText: event.target.value,
              }))
            }
            placeholder="Custom Maggam & Bridal Embroidery — Direct WhatsApp Orders"
            className="min-h-[48px] w-full rounded-md border border-gold-hairline bg-ivory px-4 text-base text-ink focus:border-gold focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold"
          />
        </div>
      </div>

      <Button
        type="submit"
        variant="maroon"
        size="lg"
        fullWidth
        disabled={isSaving}
        className="min-h-[54px]"
      >
        {isSaving ? 'Saving Settings...' : 'Save All Settings'}
      </Button>
    </form>
  );
}
