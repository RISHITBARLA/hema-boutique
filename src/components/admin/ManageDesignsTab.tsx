import {
  Camera,
  ExternalLink,
  Pencil,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import {
  type ChangeEvent,
  type FormEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Button } from '@/components/ui/Button';
import { compressImageFile } from '@/lib/imageCompression';
import {
  type AdminCategory,
  type AdminDesign,
  type AdminImageItem,
  deleteAdminDesign,
  updateAdminDesign,
  uploadAdminPhoto,
} from '@/services/adminApi';

interface ManageDesignsTabProps {
  designs: AdminDesign[];
  categories: AdminCategory[];
  onDesignUpdated: (design: AdminDesign) => void;
  onDesignDeleted: (id: string) => void;
  onStoreRefresh: () => void;
}

interface PendingUploadPhoto {
  type: 'pending';
  previewUrl: string;
  compressed: Awaited<ReturnType<typeof compressImageFile>>;
}

interface ExistingPhoto {
  type: 'existing';
  image: AdminImageItem;
}

type EditablePhoto = ExistingPhoto | PendingUploadPhoto;

function formatAdminPrice(design: AdminDesign): string {
  if (design.priceType === 'enquiry' || !design.priceAmount) {
    return 'Ask on WhatsApp';
  }
  const inr = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(design.priceAmount);
  return design.priceType === 'starting' ? `Starts at ${inr}` : inr;
}

export function ManageDesignsTab({
  designs,
  categories,
  onDesignUpdated,
  onDesignDeleted,
  onStoreRefresh,
}: ManageDesignsTabProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [editingDesign, setEditingDesign] = useState<AdminDesign | null>(null);
  const [deletingDesign, setDeletingDesign] = useState<AdminDesign | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Edit modal form states
  const editFileInputRef = useRef<HTMLInputElement | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editCategoryId, setEditCategoryId] = useState('');
  const [editPriceType, setEditPriceType] = useState<
    'fixed' | 'starting' | 'enquiry'
  >('starting');
  const [editPriceAmount, setEditPriceAmount] = useState('');
  const [editCraftingTime, setEditCraftingTime] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editFeatured, setEditFeatured] = useState(false);
  const [editNewArrival, setEditNewArrival] = useState(false);
  const [editGallery, setEditGallery] = useState(false);
  const [editPhotos, setEditPhotos] = useState<EditablePhoto[]>([]);
  const [isSavingEdit, setIsSavingEdit] = useState(false);
  const [editError, setEditError] = useState<string | null>(null);

  const filteredDesigns = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return designs;
    return designs.filter(
      (d) =>
        d.title.toLowerCase().includes(q) ||
        d.designId.toLowerCase().includes(q) ||
        d.categoryName.toLowerCase().includes(q),
    );
  }, [designs, searchQuery]);

  const openEditModal = (design: AdminDesign) => {
    setEditingDesign(design);
    setEditTitle(design.title);
    setEditCategoryId(design.categoryId || categories[0]?.id || '');
    setEditPriceType(design.priceType);
    setEditPriceAmount(design.priceAmount ? String(design.priceAmount) : '');
    setEditCraftingTime(design.craftingTime || '10–15 Days');
    setEditDescription(design.description || '');
    setEditFeatured(design.isFeatured);
    setEditNewArrival(design.isNewArrival);
    setEditGallery(design.showInGallery);
    setEditPhotos(
      design.images.map((image) => ({ type: 'existing', image })),
    );
    setEditError(null);
  };

  const closeEditModal = useCallback(() => {
    for (const item of editPhotos) {
      if (item.type === 'pending') {
        URL.revokeObjectURL(item.previewUrl);
      }
    }
    setEditingDesign(null);
    setEditPhotos([]);
    setEditError(null);
  }, [editPhotos]);

  useEffect(() => {
    if (!editingDesign && !deletingDesign) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (deletingDesign && !isDeleting) {
        setDeletingDesign(null);
      } else if (editingDesign && !isSavingEdit) {
        closeEditModal();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [closeEditModal, deletingDesign, editingDesign, isDeleting, isSavingEdit]);

  const handleEditFiles = async (event: ChangeEvent<HTMLInputElement>) => {
    const fileList = event.target.files;
    if (!fileList || fileList.length === 0) return;

    const remaining = 4 - editPhotos.length;
    if (remaining <= 0) {
      setEditError('You can keep up to 4 photos per design.');
      event.target.value = '';
      return;
    }

    const selected = Array.from(fileList).slice(0, remaining);
    setEditError(null);
    try {
      const prepared: PendingUploadPhoto[] = [];
      for (const file of selected) {
        const compressed = await compressImageFile(file);
        prepared.push({
          type: 'pending',
          previewUrl: compressed.previewUrl,
          compressed,
        });
      }
      setEditPhotos((prev) => [...prev, ...prepared]);
    } catch (err: unknown) {
      setEditError(
        err instanceof Error ? err.message : 'Unable to prepare photo.',
      );
    } finally {
      event.target.value = '';
    }
  };

  const handleRemoveEditPhoto = (index: number) => {
    setEditPhotos((prev) => {
      const target = prev[index];
      if (target?.type === 'pending') {
        URL.revokeObjectURL(target.previewUrl);
      }
      return prev.filter((_, idx) => idx !== index);
    });
  };

  const handleSaveEdit = async (event: FormEvent) => {
    event.preventDefault();
    if (!editingDesign) return;

    if (editTitle.trim().length < 3) {
      setEditError('Please enter a design name (at least 3 characters).');
      return;
    }
    if (editPhotos.length === 0) {
      setEditError('Please keep at least 1 photo for this design.');
      return;
    }
    const numericPrice = Number(editPriceAmount);
    if (
      editPriceType !== 'enquiry' &&
      (!Number.isFinite(numericPrice) || numericPrice <= 0)
    ) {
      setEditError('Please enter a valid price amount in ₹.');
      return;
    }

    setIsSavingEdit(true);
    setEditError(null);

    try {
      const finalImages: Array<{
        key?: string;
        assetId: string;
        alt?: string;
        caption?: string;
      }> = [];

      for (const item of editPhotos) {
        if (item.type === 'existing') {
          finalImages.push({
            key: item.image.key,
            assetId: item.image.assetId,
            alt: item.image.alt || editTitle.trim(),
            caption: item.image.caption,
          });
        } else {
          const uploaded = await uploadAdminPhoto(item.compressed);
          finalImages.push({
            assetId: uploaded.assetId,
            alt: editTitle.trim(),
          });
        }
      }

      const { design } = await updateAdminDesign({
        id: editingDesign.id,
        title: editTitle.trim(),
        categoryId: editCategoryId,
        priceType: editPriceType,
        priceAmount: editPriceType === 'enquiry' ? undefined : numericPrice,
        craftingTime: editCraftingTime.trim() || '10–15 Days',
        description: editDescription.trim(),
        isFeatured: editFeatured,
        isNewArrival: editNewArrival,
        showInGallery: editGallery,
        images: finalImages,
      });

      if (design) {
        onDesignUpdated(design);
      }
      closeEditModal();
      onStoreRefresh();
    } catch (err: unknown) {
      setEditError(
        err instanceof Error ? err.message : 'Unable to save design changes.',
      );
    } finally {
      setIsSavingEdit(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingDesign) return;
    setIsDeleting(true);
    try {
      await deleteAdminDesign(deletingDesign.id);
      onDesignDeleted(deletingDesign.id);
      setDeletingDesign(null);
      onStoreRefresh();
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Search Bar */}
      <div className="rounded-sm border border-gold-hairline bg-white p-4 shadow-luxury">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-ink">
              My Designs ({designs.length})
            </h2>
            <p className="text-xs text-ink-muted">
              Tap Edit to update price, name, or photos, or Delete to remove a design.
            </p>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search name or HB-001..."
              className="min-h-[44px] w-full rounded-sm border border-gold-hairline bg-ivory pl-10 pr-9 text-sm text-ink placeholder:text-ink-muted/75 focus:border-gold focus:bg-white focus:outline-none"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-ink-muted hover:text-maroon"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>
        </div>
      </div>

      {/* Design List */}
      {filteredDesigns.length === 0 ? (
        <div className="rounded-sm border border-gold-hairline bg-white px-6 py-12 text-center shadow-luxury">
          <p className="font-serif text-2xl font-semibold text-ink">
            {designs.length === 0 ? 'No Published Designs Yet' : 'No Designs Found'}
          </p>
          <p className="mt-1.5 text-sm text-ink-muted">
            {designs.length === 0
              ? 'Tap the "Add Design" tab to publish your first HEMA BOUTIQUE piece.'
              : 'Try searching a different Design Name or HB code.'}
          </p>
        </div>
      ) : (
        <div className="space-y-3.5">
          {filteredDesigns.map((design) => {
            const thumb = design.images[0]?.url;
            return (
              <article
                key={design.id}
                className="flex flex-col gap-4 rounded-sm border border-gold-hairline bg-white p-4 shadow-luxury sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-4">
                  <div className="h-20 w-24 shrink-0 overflow-hidden rounded-sm border border-gold-hairline bg-ivory-surface">
                    {thumb ? (
                      <img
                        src={thumb}
                        alt={design.title}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    ) : null}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-sm bg-maroon px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-gold-light">
                        {design.designId}
                      </span>
                      <span className="text-xs font-medium text-ink-muted">
                        {design.categoryName}
                      </span>
                    </div>

                    <h3 className="mt-1 font-serif text-xl font-semibold leading-snug text-ink">
                      {design.title}
                    </h3>

                    <p className="mt-0.5 text-sm font-semibold text-maroon">
                      {formatAdminPrice(design)}
                    </p>

                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {design.isFeatured ? (
                        <span className="rounded-full border border-gold-hairline bg-ivory-surface px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-maroon">
                          Featured
                        </span>
                      ) : null}
                      {design.isNewArrival ? (
                        <span className="rounded-full border border-gold-hairline bg-ivory-surface px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-ink">
                          New Arrival
                        </span>
                      ) : null}
                      {design.showInGallery ? (
                        <span className="rounded-full border border-gold-hairline bg-ivory-surface px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-muted">
                          Gallery
                        </span>
                      ) : null}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 border-t border-gold-hairline/70 pt-3 sm:border-t-0 sm:pt-0">
                  <Button
                    to={`/designs/${design.slug}`}
                    variant="ghost"
                    size="sm"
                    rightIcon={<ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />}
                    className="min-h-[42px]"
                  >
                    View
                  </Button>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => openEditModal(design)}
                    leftIcon={<Pencil className="h-3.5 w-3.5" aria-hidden="true" />}
                    className="min-h-[42px] flex-1 sm:flex-initial"
                  >
                    Edit
                  </Button>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setDeletingDesign(design)}
                    leftIcon={<Trash2 className="h-3.5 w-3.5 text-red-700" aria-hidden="true" />}
                    className="min-h-[42px] flex-1 border-red-200 text-red-700 hover:border-red-400 hover:bg-red-50 sm:flex-initial"
                  >
                    Delete
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Edit Modal */}
      {editingDesign ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Edit ${editingDesign.designId}`}
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink/60 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
        >
          <div className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-t-md border border-gold-hairline bg-white p-5 shadow-2xl sm:rounded-sm sm:p-7">
            <div className="flex items-center justify-between border-b border-gold-hairline pb-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-maroon">
                  Editing {editingDesign.designId}
                </p>
                <h3 className="font-serif text-2xl font-semibold text-ink">
                  Update Design Details
                </h3>
              </div>
              <button
                type="button"
                onClick={closeEditModal}
                aria-label="Close edit modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-gold-hairline text-ink hover:border-gold"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {editError ? (
              <div
                role="alert"
                className="mt-4 rounded-sm border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
              >
                {editError}
              </div>
            ) : null}

            <form onSubmit={handleSaveEdit} className="mt-5 space-y-5">
              {/* Photos */}
              <div className="space-y-2.5">
                <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                  Photos ({editPhotos.length}/4)
                </label>
                <input
                  ref={editFileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleEditFiles}
                  className="hidden"
                />
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {editPhotos.map((item, idx) => {
                    const src =
                      item.type === 'existing' ? item.image.url : item.previewUrl;
                    return (
                      <div
                        key={
                          item.type === 'existing'
                            ? item.image.key
                            : item.previewUrl
                        }
                        className="relative overflow-hidden rounded-sm border border-gold-hairline bg-ivory-surface"
                      >
                        <img
                          src={src}
                          alt={`Design view ${idx + 1}`}
                          className="aspect-[4/3] w-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveEditPhoto(idx)}
                          aria-label={`Remove photo ${idx + 1}`}
                          className="absolute right-1 top-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-ink/85 text-white hover:bg-maroon"
                        >
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    );
                  })}

                  {editPhotos.length < 4 ? (
                    <button
                      type="button"
                      onClick={() => editFileInputRef.current?.click()}
                      className="flex aspect-[4/3] flex-col items-center justify-center gap-1 rounded-md border border-[#C9A24B]/45 bg-ivory text-ink-muted transition-colors hover:border-[#C9A24B] hover:text-maroon"
                    >
                      <Camera className="h-5 w-5" aria-hidden="true" />
                      <span className="text-[11px] font-semibold uppercase">
                        Add
                      </span>
                    </button>
                  ) : null}
                </div>
              </div>

              {/* Title */}
              <div>
                <label
                  htmlFor="edit-title"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted"
                >
                  Design Name
                </label>
                <input
                  id="edit-title"
                  type="text"
                  value={editTitle}
                  onChange={(event) => setEditTitle(event.target.value)}
                  className="min-h-[46px] w-full rounded-sm border border-gold-hairline bg-ivory px-3.5 text-base text-ink focus:border-gold focus:bg-white focus:outline-none"
                />
              </div>

              {/* Category */}
              <div>
                <label
                  htmlFor="edit-category"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted"
                >
                  Category
                </label>
                <select
                  id="edit-category"
                  value={editCategoryId}
                  onChange={(event) => setEditCategoryId(event.target.value)}
                  className="min-h-[46px] w-full rounded-sm border border-gold-hairline bg-ivory px-3.5 text-base text-ink focus:border-gold focus:bg-white focus:outline-none"
                >
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price */}
              <div className="space-y-2.5">
                <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                  Price Option
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { value: 'fixed' as const, label: 'Fixed' },
                    { value: 'starting' as const, label: 'Starting' },
                    { value: 'enquiry' as const, label: 'WhatsApp' },
                  ].map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setEditPriceType(option.value)}
                      className={[
                        'min-h-[44px] rounded-sm border px-2 text-xs font-semibold uppercase tracking-wider',
                        editPriceType === option.value
                          ? 'border-gold bg-maroon text-gold-light'
                          : 'border-gold-hairline bg-ivory text-ink',
                      ].join(' ')}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>

                {editPriceType !== 'enquiry' ? (
                  <div className="relative">
                    <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 font-semibold text-ink-muted">
                      ₹
                    </span>
                    <input
                      type="number"
                      inputMode="numeric"
                      min="1"
                      value={editPriceAmount}
                      onChange={(event) => setEditPriceAmount(event.target.value)}
                      className="min-h-[46px] w-full rounded-sm border border-gold-hairline bg-ivory pl-8 pr-4 text-base text-ink focus:border-gold focus:bg-white focus:outline-none"
                    />
                  </div>
                ) : null}
              </div>

              {/* Crafting Time */}
              <div>
                <label
                  htmlFor="edit-crafting"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted"
                >
                  Crafting Time
                </label>
                <input
                  id="edit-crafting"
                  type="text"
                  value={editCraftingTime}
                  onChange={(event) => setEditCraftingTime(event.target.value)}
                  className="min-h-[46px] w-full rounded-sm border border-gold-hairline bg-ivory px-3.5 text-base text-ink focus:border-gold focus:bg-white focus:outline-none"
                />
              </div>

              {/* Description */}
              <div>
                <label
                  htmlFor="edit-description"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted"
                >
                  Description
                </label>
                <textarea
                  id="edit-description"
                  rows={3}
                  value={editDescription}
                  onChange={(event) => setEditDescription(event.target.value)}
                  className="w-full rounded-sm border border-gold-hairline bg-ivory p-3.5 text-base text-ink focus:border-gold focus:bg-white focus:outline-none"
                />
              </div>

              {/* Toggles */}
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {[
                  {
                    label: 'Featured',
                    checked: editFeatured,
                    onClick: () => setEditFeatured((p) => !p),
                  },
                  {
                    label: 'New Arrival',
                    checked: editNewArrival,
                    onClick: () => setEditNewArrival((p) => !p),
                  },
                  {
                    label: 'Gallery',
                    checked: editGallery,
                    onClick: () => setEditGallery((p) => !p),
                  },
                ].map((toggle) => (
                  <button
                    key={toggle.label}
                    type="button"
                    aria-pressed={toggle.checked}
                    onClick={toggle.onClick}
                    className={[
                      'min-h-[44px] rounded-sm border px-3 text-xs font-semibold uppercase tracking-wider transition-colors',
                      toggle.checked
                        ? 'border-gold bg-maroon text-gold-light'
                        : 'border-gold-hairline bg-ivory text-ink',
                    ].join(' ')}
                  >
                    {toggle.checked ? `✓ ${toggle.label}` : toggle.label}
                  </button>
                ))}
              </div>

              <div className="flex gap-3 border-t border-gold-hairline pt-4">
                <Button
                  variant="outline"
                  onClick={closeEditModal}
                  className="min-h-[48px] flex-1"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="emerald"
                  disabled={isSavingEdit}
                  className="min-h-[48px] flex-1"
                >
                  {isSavingEdit ? 'Saving...' : 'Save Changes'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      ) : null}

      {/* Delete Confirmation Modal */}
      {deletingDesign ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Confirm delete design"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-[2px]"
        >
          <div className="w-full max-w-md rounded-sm border border-gold-hairline bg-white p-6 shadow-2xl">
            <h3 className="font-serif text-2xl font-semibold text-ink">
              Delete {deletingDesign.designId}?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Are you sure you want to delete{' '}
              <strong className="text-ink">{deletingDesign.title}</strong>? It will be removed from your HEMA BOUTIQUE website right away.
            </p>

            <div className="mt-6 flex gap-3">
              <Button
                variant="outline"
                onClick={() => setDeletingDesign(null)}
                disabled={isDeleting}
                className="min-h-[46px] flex-1"
              >
                Cancel
              </Button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                disabled={isDeleting}
                className="min-h-[46px] flex-1 rounded-sm bg-red-700 px-4 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-red-800 disabled:opacity-50"
              >
                {isDeleting ? 'Deleting...' : 'Yes, Delete'}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
