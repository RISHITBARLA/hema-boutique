import { CheckCircle2 } from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { type AdminSettings, updateAdminSettings } from '@/services/adminApi';

interface ShopSettingsTabProps {
  initialSettings: AdminSettings;
  onSettingsSaved: (settings: AdminSettings) => void;
  onStoreRefresh: () => void;
}

export function ShopSettingsTab({
  initialSettings,
  onSettingsSaved,
  onStoreRefresh,
}: ShopSettingsTabProps) {
  const [formState, setFormState] = useState<AdminSettings>(initialSettings);
  const [isSaving, setIsSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    setFormState(initialSettings);
  }, [initialSettings]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setIsSaving(true);
    setSavedSuccess(false);
    setErrorMessage(null);

    try {
      const { settings } = await updateAdminSettings(formState);
      onSettingsSaved(settings);
      setFormState(settings);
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

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-sm border border-gold-hairline bg-white p-5 shadow-luxury sm:p-7"
    >
      <div>
        <h2 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
          Shop Settings
        </h2>
        <p className="mt-1 text-sm text-ink-muted">
          Update your WhatsApp order number, Instagram links, boutique hours, and top banner text anytime.
        </p>
      </div>

      {savedSuccess ? (
        <div
          role="status"
          className="flex items-center gap-2.5 rounded-sm border border-whatsapp-emerald/40 bg-ivory-surface px-4 py-3 text-sm font-medium text-ink"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-whatsapp-emerald" aria-hidden="true" />
          <span>Shop settings saved and live on your website!</span>
        </div>
      ) : null}

      {errorMessage ? (
        <div
          role="alert"
          className="rounded-sm border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {errorMessage}
        </div>
      ) : null}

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
            className="min-h-[48px] w-full rounded-sm border border-gold-hairline bg-ivory px-4 text-base text-ink focus:border-gold focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold"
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
            className="min-h-[48px] w-full rounded-sm border border-gold-hairline bg-ivory px-4 text-base text-ink focus:border-gold focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold"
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
              placeholder="@hemaboutique.official"
              className="min-h-[48px] w-full rounded-sm border border-gold-hairline bg-ivory px-4 text-base text-ink focus:border-gold focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold"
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
              placeholder="https://instagram.com/..."
              className="min-h-[48px] w-full rounded-sm border border-gold-hairline bg-ivory px-4 text-base text-ink focus:border-gold focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold"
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
            className="min-h-[48px] w-full rounded-sm border border-gold-hairline bg-ivory px-4 text-base text-ink focus:border-gold focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold"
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
            className="w-full rounded-sm border border-gold-hairline bg-ivory p-3.5 text-base text-ink focus:border-gold focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold"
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
            className="min-h-[48px] w-full rounded-sm border border-gold-hairline bg-ivory px-4 text-base text-ink focus:border-gold focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold"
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
        {isSaving ? 'Saving Settings...' : 'Save Settings'}
      </Button>
    </form>
  );
}
