import {
  Camera,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Plus,
  X,
} from 'lucide-react';
import { type ChangeEvent, type FormEvent, useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/Button';
import {
  type CompressedImagePayload,
  compressImageFile,
} from '@/lib/imageCompression';
import {
  type AdminCategory,
  type AdminDesign,
  createAdminCategory,
  createAdminDesign,
  uploadAdminPhoto,
} from '@/services/adminApi';

interface AddDesignTabProps {
  categories: AdminCategory[];
  onCategoryCreated: (category: AdminCategory) => void;
  onDesignCreated: (design: AdminDesign) => void;
  onStoreRefresh: () => void;
}

const MAX_PHOTOS = 4;
const CRAFTING_PRESETS = ['5–7 Days', '10–15 Days', '15–21 Days'];

interface ToggleRowProps {
  label: string;
  helper: string;
  checked: boolean;
  onToggle: () => void;
}

function ToggleRow({ label, helper, checked, onToggle }: ToggleRowProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onToggle}
      className="flex min-h-[56px] w-full items-center justify-between gap-4 rounded-sm border border-gold-hairline bg-ivory/60 px-4 py-3 text-left transition-colors hover:border-gold"
    >
      <div>
        <p className="text-sm font-semibold text-ink">{label}</p>
        <p className="text-xs text-ink-muted">{helper}</p>
      </div>
      <span
        aria-hidden="true"
        className={[
          'relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors',
          checked
            ? 'border-maroon bg-maroon'
            : 'border-gold-hairline bg-white',
        ].join(' ')}
      >
        <span
          className={[
            'inline-block h-5 w-5 rounded-full transition-transform',
            checked ? 'translate-x-6 bg-gold-light' : 'translate-x-1 bg-ink-muted/60',
          ].join(' ')}
        />
      </span>
    </button>
  );
}

export function AddDesignTab({
  categories,
  onCategoryCreated,
  onDesignCreated,
  onStoreRefresh,
}: AddDesignTabProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [photos, setPhotos] = useState<CompressedImagePayload[]>([]);
  const photosRef = useRef<CompressedImagePayload[]>([]);
  photosRef.current = photos;

  const [title, setTitle] = useState('');
  const [categoryId, setCategoryId] = useState(categories[0]?.id || '');
  const [priceType, setPriceType] = useState<'fixed' | 'starting' | 'enquiry'>(
    'starting',
  );
  const [priceAmount, setPriceAmount] = useState('');
  const [craftingTime, setCraftingTime] = useState('10–15 Days');
  const [description, setDescription] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);
  const [isNewArrival, setIsNewArrival] = useState(true);
  const [showInGallery, setShowInGallery] = useState(true);

  const [showNewCategoryForm, setShowNewCategoryForm] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [creatingCategory, setCreatingCategory] = useState(false);

  const [isCompressing, setIsCompressing] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [publishedResult, setPublishedResult] = useState<AdminDesign | null>(
    null,
  );

  useEffect(() => {
    if (!categoryId && categories.length > 0) {
      setCategoryId(categories[0].id);
    }
  }, [categories, categoryId]);

  useEffect(() => {
    return () => {
      for (const item of photosRef.current) {
        URL.revokeObjectURL(item.previewUrl);
      }
    };
  }, []);

  const handleSelectFiles = async (event: ChangeEvent<HTMLInputElement>) => {
    const fileList = event.target.files;
    if (!fileList || fileList.length === 0) return;

    const remainingSlots = MAX_PHOTOS - photos.length;
    if (remainingSlots <= 0) {
      setErrorMessage(`You can upload up to ${MAX_PHOTOS} photos per design.`);
      event.target.value = '';
      return;
    }

    const selectedFiles = Array.from(fileList).slice(0, remainingSlots);
    setIsCompressing(true);
    setErrorMessage(null);

    try {
      const compressedList: CompressedImagePayload[] = [];
      for (const file of selectedFiles) {
        const compressed = await compressImageFile(file);
        compressedList.push(compressed);
      }
      setPhotos((prev) => [...prev, ...compressedList]);
    } catch (err: unknown) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to prepare selected photos.',
      );
    } finally {
      setIsCompressing(false);
      event.target.value = '';
    }
  };

  const handleRemovePhoto = (index: number) => {
    setPhotos((prev) => {
      const target = prev[index];
      if (target) {
        URL.revokeObjectURL(target.previewUrl);
      }
      return prev.filter((_, idx) => idx !== index);
    });
  };

  const handleAddCategory = async () => {
    const trimmed = newCategoryName.trim();
    if (trimmed.length < 2) {
      setErrorMessage('Enter a category name (at least 2 letters).');
      return;
    }

    setCreatingCategory(true);
    setErrorMessage(null);
    try {
      const { category } = await createAdminCategory(trimmed);
      onCategoryCreated(category);
      setCategoryId(category.id);
      setNewCategoryName('');
      setShowNewCategoryForm(false);
    } catch (err: unknown) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to add category.',
      );
    } finally {
      setCreatingCategory(false);
    }
  };

  const handleResetForm = () => {
    for (const item of photos) {
      URL.revokeObjectURL(item.previewUrl);
    }
    setPhotos([]);
    setTitle('');
    setPriceType('starting');
    setPriceAmount('');
    setCraftingTime('10–15 Days');
    setDescription('');
    setIsFeatured(false);
    setIsNewArrival(true);
    setShowInGallery(true);
    setPublishedResult(null);
    setErrorMessage(null);
    setStatusMessage(null);
  };

  const handlePublish = async (event: FormEvent) => {
    event.preventDefault();
    setErrorMessage(null);
    setPublishedResult(null);

    if (photos.length === 0) {
      setErrorMessage('Please select at least 1 design photo first.');
      return;
    }
    if (title.trim().length < 3) {
      setErrorMessage('Please enter a design name (at least 3 characters).');
      return;
    }
    if (!categoryId) {
      setErrorMessage('Please choose or add a category.');
      return;
    }

    const numericPrice = Number(priceAmount);
    if (priceType !== 'enquiry' && (!Number.isFinite(numericPrice) || numericPrice <= 0)) {
      setErrorMessage('Please enter a valid price in ₹ (or select Ask on WhatsApp).');
      return;
    }

    setIsPublishing(true);

    try {
      const uploadedImages: Array<{ assetId: string; alt: string }> = [];
      for (let i = 0; i < photos.length; i += 1) {
        setStatusMessage(`Uploading photo ${i + 1} of ${photos.length}...`);
        const uploaded = await uploadAdminPhoto(photos[i]);
        uploadedImages.push({
          assetId: uploaded.assetId,
          alt: title.trim(),
        });
      }

      setStatusMessage('Publishing your design...');
      const { design } = await createAdminDesign({
        title: title.trim(),
        categoryId,
        priceType,
        priceAmount: priceType === 'enquiry' ? undefined : numericPrice,
        craftingTime: craftingTime.trim() || '10–15 Days',
        description: description.trim(),
        isFeatured,
        isNewArrival,
        showInGallery,
        images: uploadedImages,
      });

      if (design) {
        onDesignCreated(design);
        setPublishedResult(design);
      }

      for (const item of photos) {
        URL.revokeObjectURL(item.previewUrl);
      }
      setPhotos([]);
      setTitle('');
      setPriceAmount('');
      setDescription('');
      setStatusMessage(null);
      onStoreRefresh();
    } catch (err: unknown) {
      setStatusMessage(null);
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to publish design right now.',
      );
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <div className="space-y-6">
      {publishedResult ? (
        <div
          role="status"
          className="rounded-sm border border-whatsapp-emerald/40 bg-white p-5 shadow-luxury"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-6 w-6 shrink-0 text-whatsapp-emerald"
              aria-hidden="true"
            />
            <div className="flex-1">
              <h2 className="font-serif text-2xl font-semibold text-ink">
                Published as {publishedResult.designId}!
              </h2>
              <p className="mt-1 text-sm text-ink-muted">
                <strong>{publishedResult.title}</strong> is now live on your HEMA BOUTIQUE website.
              </p>

              <div className="mt-4 flex flex-wrap gap-3">
                <Button
                  to={`/designs/${publishedResult.slug}`}
                  variant="maroon"
                  size="sm"
                  rightIcon={<ExternalLink className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />}
                >
                  View on Website
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleResetForm}
                >
                  Add Another Design
                </Button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <form
        onSubmit={handlePublish}
        className="space-y-6 rounded-sm border border-gold-hairline bg-white p-5 shadow-luxury sm:p-7"
      >
        <div>
          <h2 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
            Add New Design
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            Upload photos from your phone, pick a category and price, and tap Publish. Your Design ID (like HB-001) is created automatically.
          </p>
        </div>

        {errorMessage ? (
          <div
            role="alert"
            className="rounded-sm border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
          >
            {errorMessage}
          </div>
        ) : null}

        {/* 1. Photos */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
              1. Design Photos ({photos.length}/{MAX_PHOTOS})
            </label>
            <span className="text-xs text-ink-muted">Auto-resized for fast upload</span>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleSelectFiles}
            className="hidden"
          />

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {photos.map((photo, index) => (
              <div
                key={photo.previewUrl}
                className="relative overflow-hidden rounded-sm border border-gold-hairline bg-ivory-surface"
              >
                <img
                  src={photo.previewUrl}
                  alt={`Selected upload ${index + 1}`}
                  className="aspect-[4/3] w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => handleRemovePhoto(index)}
                  aria-label={`Remove photo ${index + 1}`}
                  className="absolute right-1.5 top-1.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-ink/85 text-white shadow hover:bg-maroon"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="absolute bottom-1.5 left-1.5 rounded-sm bg-ink/75 px-1.5 py-0.5 text-[10px] font-medium text-white">
                  {index === 0 ? 'Main Photo' : `Photo ${index + 1}`}
                </span>
              </div>
            ))}

            {photos.length < MAX_PHOTOS ? (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isCompressing || isPublishing}
                className="flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-sm border-2 border-dashed border-gold-hairline bg-ivory p-4 text-center text-ink-muted transition-colors hover:border-gold hover:bg-ivory-surface hover:text-maroon"
              >
                {isCompressing ? (
                  <Loader2 className="h-6 w-6 animate-spin text-maroon" aria-hidden="true" />
                ) : (
                  <Camera className="h-6 w-6 text-maroon" aria-hidden="true" />
                )}
                <span className="text-xs font-semibold uppercase tracking-[0.1em]">
                  {isCompressing ? 'Preparing...' : 'Add Photos'}
                </span>
              </button>
            ) : null}
          </div>
        </div>

        {/* 2. Design Name */}
        <div>
          <label
            htmlFor="add-design-title"
            className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted"
          >
            2. Design Name
          </label>
          <input
            id="add-design-title"
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="e.g., Royal Peacock Bridal Blouse"
            className="min-h-[48px] w-full rounded-sm border border-gold-hairline bg-ivory px-4 text-base text-ink placeholder:text-ink-muted/70 focus:border-gold focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold"
          />
        </div>

        {/* 3. Category Pills + Quick Add Category */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
              3. Category
            </span>
            <button
              type="button"
              onClick={() => setShowNewCategoryForm((prev) => !prev)}
              className="inline-flex items-center gap-1 rounded-sm px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.1em] text-maroon transition-colors hover:bg-ivory-surface"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add Category</span>
            </button>
          </div>

          {showNewCategoryForm ? (
            <div className="flex flex-col gap-2 rounded-sm border border-gold-hairline bg-ivory-surface p-3 sm:flex-row">
              <input
                type="text"
                value={newCategoryName}
                onChange={(event) => setNewCategoryName(event.target.value)}
                placeholder="New category name (e.g., Bridal Sleeves)"
                className="min-h-[44px] flex-1 rounded-sm border border-gold-hairline bg-white px-3.5 text-sm text-ink focus:border-gold focus:outline-none"
              />
              <div className="flex gap-2">
                <Button
                  variant="maroon"
                  size="sm"
                  onClick={handleAddCategory}
                  disabled={creatingCategory}
                  className="min-h-[44px]"
                >
                  {creatingCategory ? 'Adding...' : 'Save Category'}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowNewCategoryForm(false)}
                  className="min-h-[44px]"
                >
                  Cancel
                </Button>
              </div>
            </div>
          ) : null}

          <div className="flex flex-wrap gap-2.5">
            {categories.map((cat) => {
              const selected = cat.id === categoryId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setCategoryId(cat.id)}
                  className={[
                    'min-h-[44px] rounded-full border px-4 py-2 text-sm font-medium transition-all',
                    selected
                      ? 'border-gold bg-maroon text-ivory shadow-sm'
                      : 'border-gold-hairline bg-ivory text-ink hover:border-gold hover:bg-ivory-surface',
                  ].join(' ')}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4. Price Option + Amount */}
        <div className="space-y-3">
          <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
            4. Price Option
          </span>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {[
              { value: 'fixed' as const, label: 'Fixed Price' },
              { value: 'starting' as const, label: 'Starting From' },
              { value: 'enquiry' as const, label: 'Ask on WhatsApp' },
            ].map((option) => {
              const active = priceType === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setPriceType(option.value)}
                  className={[
                    'min-h-[48px] rounded-sm border px-4 py-2.5 text-sm font-semibold transition-all',
                    active
                      ? 'border-gold bg-maroon text-gold-light shadow-sm'
                      : 'border-gold-hairline bg-ivory text-ink hover:border-gold',
                  ].join(' ')}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          {priceType !== 'enquiry' ? (
            <div className="relative max-w-xs">
              <label htmlFor="add-design-price" className="sr-only">
                Price in Rupees
              </label>
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-base font-semibold text-ink-muted">
                ₹
              </span>
              <input
                id="add-design-price"
                type="number"
                inputMode="numeric"
                min="1"
                step="1"
                value={priceAmount}
                onChange={(event) => setPriceAmount(event.target.value)}
                placeholder={priceType === 'starting' ? 'e.g., 4500' : 'e.g., 6000'}
                className="min-h-[48px] w-full rounded-sm border border-gold-hairline bg-ivory pl-9 pr-4 text-base text-ink focus:border-gold focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold"
              />
            </div>
          ) : null}
        </div>

        {/* 5. Crafting Time */}
        <div className="space-y-2.5">
          <label
            htmlFor="add-crafting-time"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted"
          >
            5. Estimated Crafting Time
          </label>
          <input
            id="add-crafting-time"
            type="text"
            value={craftingTime}
            onChange={(event) => setCraftingTime(event.target.value)}
            placeholder="10–15 Days"
            className="min-h-[48px] w-full max-w-sm rounded-sm border border-gold-hairline bg-ivory px-4 text-base text-ink focus:border-gold focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold"
          />
          <div className="flex flex-wrap gap-2">
            {CRAFTING_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setCraftingTime(preset)}
                className="rounded-full border border-gold-hairline bg-ivory px-3 py-1 text-xs font-medium text-ink-muted hover:border-gold hover:text-maroon"
              >
                {preset}
              </button>
            ))}
          </div>
        </div>

        {/* 6. Optional Description */}
        <div>
          <label
            htmlFor="add-design-description"
            className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted"
          >
            6. Short Description (Optional)
          </label>
          <textarea
            id="add-design-description"
            rows={3}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Share fabric, beadwork, or sleeve details (optional)..."
            className="w-full rounded-sm border border-gold-hairline bg-ivory p-3.5 text-base text-ink placeholder:text-ink-muted/70 focus:border-gold focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold"
          />
        </div>

        {/* 7. Simple Switches */}
        <div className="space-y-2.5">
          <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
            7. Where Should This Design Appear?
          </span>

          <div className="space-y-2.5">
            <ToggleRow
              label="Show on Homepage (Featured)"
              helper="Highlights this piece in your Homepage Signature Designs section"
              checked={isFeatured}
              onToggle={() => setIsFeatured((prev) => !prev)}
            />
            <ToggleRow
              label="New Arrival"
              helper="Adds a New Arrival badge and shows it in New Arrivals"
              checked={isNewArrival}
              onToggle={() => setIsNewArrival((prev) => !prev)}
            />
            <ToggleRow
              label="Show in Gallery"
              helper="Displays the main photo inside your Gallery & Reels lookbook"
              checked={showInGallery}
              onToggle={() => setShowInGallery((prev) => !prev)}
            />
          </div>
        </div>

        {/* Publish Button */}
        <div className="pt-2">
          <Button
            type="submit"
            variant="emerald"
            size="lg"
            fullWidth
            disabled={isPublishing || isCompressing}
            className="min-h-[54px] text-sm"
          >
            {isPublishing
              ? statusMessage || 'Publishing Design...'
              : 'Publish Design'}
          </Button>
        </div>
      </form>
    </div>
  );
}
