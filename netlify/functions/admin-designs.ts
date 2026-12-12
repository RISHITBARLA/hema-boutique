import { randomUUID } from 'node:crypto';
import type { Handler } from '@netlify/functions';
import {
  jsonResponse,
  parseJsonBody,
  requireAuthResponse,
} from './_lib/auth';
import { getSanityAdminClient } from './_lib/sanityAdmin';

interface AdminImageInput {
  key?: string;
  assetId: string;
  alt?: string;
  caption?: string;
}

interface AdminCategoryDto {
  id: string;
  name: string;
  slug: string;
  displayOrder: number;
  isActive: boolean;
}

interface AdminDesignDto {
  id: string;
  designId: string;
  title: string;
  slug: string;
  categoryId: string;
  categoryName: string;
  categorySlug: string;
  images: Array<{
    key: string;
    assetId: string;
    url: string;
    alt?: string;
    caption?: string;
  }>;
  priceType: 'fixed' | 'starting' | 'enquiry';
  priceAmount?: number;
  craftingTime: string;
  description: string;
  customerFabricAvailable: boolean;
  boutiqueFabricAvailable: boolean;
  isFeatured: boolean;
  isNewArrival: boolean;
  showInGallery: boolean;
  displayOrder: number;
}

interface RawCategoryDoc {
  _id: string;
  name?: string;
  slug?: string;
  displayOrder?: number;
  isActive?: boolean;
}

interface RawDesignDoc {
  _id: string;
  designId?: string;
  title?: string;
  slug?: string;
  category?: {
    _id?: string;
    name?: string;
    slug?: string;
  };
  images?: Array<{
    _key?: string;
    alt?: string;
    caption?: string;
    asset?: {
      _id?: string;
      url?: string;
    };
  }>;
  priceType?: 'fixed' | 'starting' | 'enquiry';
  priceAmount?: number;
  craftingTime?: string;
  description?: string;
  customerFabricAvailable?: boolean;
  boutiqueFabricAvailable?: boolean;
  isFeatured?: boolean;
  isNewArrival?: boolean;
  showInGallery?: boolean;
  displayOrder?: number;
}

const ADMIN_DESIGNS_QUERY = `
  *[_type == "design" && !(_id in path("drafts.**"))]
  | order(_createdAt desc) {
    _id,
    designId,
    title,
    "slug": slug.current,
    category->{
      _id,
      name,
      "slug": slug.current
    },
    images[] {
      _key,
      alt,
      caption,
      asset->{
        _id,
        url
      }
    },
    priceType,
    priceAmount,
    craftingTime,
    description,
    customerFabricAvailable,
    boutiqueFabricAvailable,
    isFeatured,
    isNewArrival,
    showInGallery,
    displayOrder
  }
`;

const ADMIN_CATEGORIES_QUERY = `
  *[_type == "category" && !(_id in path("drafts.**"))]
  | order(displayOrder asc, name asc) {
    _id,
    name,
    "slug": slug.current,
    displayOrder,
    isActive
  }
`;

function slugify(value: string): string {
  const cleaned = value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return cleaned || 'design';
}

function mapAdminDesign(doc: RawDesignDoc): AdminDesignDto {
  return {
    id: doc._id,
    designId: doc.designId || 'HB-000',
    title: doc.title || 'Untitled Design',
    slug: doc.slug || '',
    categoryId: doc.category?._id || '',
    categoryName: doc.category?.name || 'Uncategorized',
    categorySlug: doc.category?.slug || '',
    images: (doc.images ?? [])
      .filter((img) => img.asset?._id)
      .map((img, idx) => ({
        key: img._key || `img-${idx}`,
        assetId: img.asset?._id || '',
        url: img.asset?.url || '',
        alt: img.alt,
        caption: img.caption,
      })),
    priceType:
      doc.priceType === 'fixed' ||
      doc.priceType === 'starting' ||
      doc.priceType === 'enquiry'
        ? doc.priceType
        : 'starting',
    priceAmount: doc.priceAmount,
    craftingTime: doc.craftingTime || '10–15 Days',
    description: doc.description || '',
    customerFabricAvailable: doc.customerFabricAvailable !== false,
    boutiqueFabricAvailable: doc.boutiqueFabricAvailable !== false,
    isFeatured: Boolean(doc.isFeatured),
    isNewArrival: Boolean(doc.isNewArrival),
    showInGallery: Boolean(doc.showInGallery),
    displayOrder: doc.displayOrder ?? 100,
  };
}

function mapAdminCategory(doc: RawCategoryDoc): AdminCategoryDto {
  return {
    id: doc._id,
    name: doc.name || 'Collection',
    slug: doc.slug || doc._id,
    displayOrder: doc.displayOrder ?? 10,
    isActive: doc.isActive !== false,
  };
}

function formatSanityImages(images: AdminImageInput[], fallbackTitle: string) {
  return images
    .filter((img) => Boolean(img.assetId))
    .map((img) => ({
      _type: 'image',
      _key: img.key || randomUUID().replace(/-/g, '').slice(0, 12),
      asset: {
        _type: 'reference',
        _ref: img.assetId,
      },
      alt: img.alt?.trim() || fallbackTitle,
      ...(img.caption?.trim() ? { caption: img.caption.trim() } : {}),
    }));
}

async function generateNextDesignId(
  client: ReturnType<typeof getSanityAdminClient>,
): Promise<string> {
  const existingIds = await client.fetch<Array<string | null>>(
    `*[_type == "design"].designId`,
  );

  let maxNumber = 0;
  for (const id of existingIds ?? []) {
    if (!id) continue;
    const match = /^HB-(\d+)$/i.exec(id.trim());
    if (match) {
      const parsed = Number.parseInt(match[1], 10);
      if (Number.isFinite(parsed) && parsed > maxNumber) {
        maxNumber = parsed;
      }
    }
  }

  const nextNum = maxNumber + 1;
  return `HB-${String(nextNum).padStart(3, '0')}`;
}

export const handler: Handler = async (event) => {
  const authError = requireAuthResponse(event.headers);
  if (authError) {
    return authError;
  }

  const method = event.httpMethod.toUpperCase();

  try {
    const client = getSanityAdminClient();

    if (method === 'GET') {
      const [designDocs, categoryDocs] = await Promise.all([
        client.fetch<RawDesignDoc[]>(ADMIN_DESIGNS_QUERY),
        client.fetch<RawCategoryDoc[]>(ADMIN_CATEGORIES_QUERY),
      ]);

      return jsonResponse(200, {
        designs: (designDocs ?? []).map(mapAdminDesign),
        categories: (categoryDocs ?? [])
          .map(mapAdminCategory)
          .sort((a, b) => a.displayOrder - b.displayOrder),
      });
    }

    if (method === 'POST') {
      const body = parseJsonBody<
        | {
            action: 'createCategory';
            name?: string;
          }
        | {
            action?: 'createDesign';
            title?: string;
            categoryId?: string;
            priceType?: 'fixed' | 'starting' | 'enquiry';
            priceAmount?: number;
            craftingTime?: string;
            description?: string;
            isFeatured?: boolean;
            isNewArrival?: boolean;
            showInGallery?: boolean;
            customerFabricAvailable?: boolean;
            boutiqueFabricAvailable?: boolean;
            images?: AdminImageInput[];
          }
      >(event);

      if (!body) {
        return jsonResponse(400, { error: 'Invalid request body.' });
      }

      if (body.action === 'createCategory') {
        const name = body.name?.trim();
        if (!name || name.length < 2) {
          return jsonResponse(400, {
            error: 'Please enter a valid category name.',
          });
        }

        const baseSlug = slugify(name);
        const existingSlugCount = await client.fetch<number>(
          `count(*[_type == "category" && slug.current == $slug])`,
          { slug: baseSlug },
        );
        const finalSlug =
          existingSlugCount > 0
            ? `${baseSlug}-${randomUUID().slice(0, 4)}`
            : baseSlug;

        const maxOrder = await client.fetch<number | null>(
          `math::max(*[_type == "category"].displayOrder)`,
        );

        const created = await client.create({
          _type: 'category',
          name,
          slug: { _type: 'slug', current: finalSlug },
          displayOrder: (typeof maxOrder === 'number' ? maxOrder : 10) + 10,
          isActive: true,
        });

        return jsonResponse(201, {
          category: {
            id: created._id,
            name,
            slug: finalSlug,
            displayOrder: (typeof maxOrder === 'number' ? maxOrder : 10) + 10,
            isActive: true,
          } satisfies AdminCategoryDto,
        });
      }

      const title = body.title?.trim();
      const categoryId = body.categoryId?.trim();
      const priceType = body.priceType ?? 'starting';
      const images = Array.isArray(body.images) ? body.images : [];

      if (!title || title.length < 3) {
        return jsonResponse(400, {
          error: 'Please enter a design name (at least 3 characters).',
        });
      }
      if (!categoryId) {
        return jsonResponse(400, { error: 'Please select a category.' });
      }
      if (images.length === 0) {
        return jsonResponse(400, {
          error: 'Please upload at least 1 design photo.',
        });
      }
      if (
        priceType !== 'enquiry' &&
        (typeof body.priceAmount !== 'number' || body.priceAmount <= 0)
      ) {
        return jsonResponse(400, {
          error: 'Please enter a valid price amount in INR.',
        });
      }

      const designId = await generateNextDesignId(client);
      const baseSlug = slugify(`${title}-${designId}`).slice(0, 90);
      const slugExists = await client.fetch<number>(
        `count(*[_type == "design" && slug.current == $slug])`,
        { slug: baseSlug },
      );
      const finalSlug =
        slugExists > 0 ? `${baseSlug}-${randomUUID().slice(0, 4)}` : baseSlug;

      const docPayload: {
        _type: 'design';
        title: string;
        designId: string;
        slug: { _type: 'slug'; current: string };
        category: { _type: 'reference'; _ref: string };
        images: ReturnType<typeof formatSanityImages>;
        priceType: 'fixed' | 'starting' | 'enquiry';
        priceAmount?: number;
        craftingTime: string;
        description: string;
        customerFabricAvailable: boolean;
        boutiqueFabricAvailable: boolean;
        isFeatured: boolean;
        isNewArrival: boolean;
        showInGallery: boolean;
        displayOrder: number;
      } = {
        _type: 'design',
        title,
        designId,
        slug: { _type: 'slug', current: finalSlug },
        category: { _type: 'reference', _ref: categoryId },
        images: formatSanityImages(images, title),
        priceType,
        craftingTime: body.craftingTime?.trim() || '10–15 Days',
        description: body.description?.trim() || '',
        customerFabricAvailable: body.customerFabricAvailable ?? true,
        boutiqueFabricAvailable: body.boutiqueFabricAvailable ?? true,
        isFeatured: Boolean(body.isFeatured),
        isNewArrival: Boolean(body.isNewArrival),
        showInGallery: Boolean(body.showInGallery),
        displayOrder: 100,
      };

      if (priceType !== 'enquiry' && typeof body.priceAmount === 'number') {
        docPayload.priceAmount = body.priceAmount;
      }

      const createdDoc = await client.create(docPayload);
      const fetched = await client.fetch<RawDesignDoc | null>(
        `*[_type == "design" && _id == $id][0] {
          _id,
          designId,
          title,
          "slug": slug.current,
          category->{ _id, name, "slug": slug.current },
          images[] { _key, alt, caption, asset->{ _id, url } },
          priceType,
          priceAmount,
          craftingTime,
          description,
          customerFabricAvailable,
          boutiqueFabricAvailable,
          isFeatured,
          isNewArrival,
          showInGallery,
          displayOrder
        }`,
        { id: createdDoc._id },
      );

      return jsonResponse(201, {
        design: fetched ? mapAdminDesign(fetched) : null,
      });
    }

    if (method === 'PATCH') {
      const body = parseJsonBody<{
        id?: string;
        title?: string;
        categoryId?: string;
        priceType?: 'fixed' | 'starting' | 'enquiry';
        priceAmount?: number | null;
        craftingTime?: string;
        description?: string;
        isFeatured?: boolean;
        isNewArrival?: boolean;
        showInGallery?: boolean;
        images?: AdminImageInput[];
      }>(event);

      const id = body?.id?.trim();
      if (!id) {
        return jsonResponse(400, { error: 'Design document ID is required.' });
      }

      const existing = await client.fetch<{ _id: string; title?: string } | null>(
        `*[_type == "design" && _id == $id][0]{ _id, title }`,
        { id },
      );
      if (!existing) {
        return jsonResponse(404, { error: 'Design not found.' });
      }

      const patchSet: Record<string, unknown> = {};
      const unsetFields: string[] = [];

      const effectiveTitle = body?.title?.trim() || existing.title || 'Design';

      if (typeof body?.title === 'string' && body.title.trim().length >= 3) {
        patchSet.title = body.title.trim();
      }
      if (typeof body?.categoryId === 'string' && body.categoryId.trim()) {
        patchSet.category = { _type: 'reference', _ref: body.categoryId.trim() };
      }
      if (body?.priceType) {
        patchSet.priceType = body.priceType;
        if (body.priceType === 'enquiry') {
          unsetFields.push('priceAmount');
        }
      }
      if (
        body?.priceType !== 'enquiry' &&
        typeof body?.priceAmount === 'number' &&
        body.priceAmount > 0
      ) {
        patchSet.priceAmount = body.priceAmount;
      }
      if (typeof body?.craftingTime === 'string') {
        patchSet.craftingTime = body.craftingTime.trim() || '10–15 Days';
      }
      if (typeof body?.description === 'string') {
        patchSet.description = body.description.trim();
      }
      if (typeof body?.isFeatured === 'boolean') {
        patchSet.isFeatured = body.isFeatured;
      }
      if (typeof body?.isNewArrival === 'boolean') {
        patchSet.isNewArrival = body.isNewArrival;
      }
      if (typeof body?.showInGallery === 'boolean') {
        patchSet.showInGallery = body.showInGallery;
      }
      if (Array.isArray(body?.images) && body.images.length > 0) {
        patchSet.images = formatSanityImages(body.images, effectiveTitle);
      }

      let patchChain = client.patch(id).set(patchSet);
      if (unsetFields.length > 0) {
        patchChain = patchChain.unset(unsetFields);
      }
      await patchChain.commit();

      const updated = await client.fetch<RawDesignDoc | null>(
        `*[_type == "design" && _id == $id][0] {
          _id,
          designId,
          title,
          "slug": slug.current,
          category->{ _id, name, "slug": slug.current },
          images[] { _key, alt, caption, asset->{ _id, url } },
          priceType,
          priceAmount,
          craftingTime,
          description,
          customerFabricAvailable,
          boutiqueFabricAvailable,
          isFeatured,
          isNewArrival,
          showInGallery,
          displayOrder
        }`,
        { id },
      );

      return jsonResponse(200, {
        design: updated ? mapAdminDesign(updated) : null,
      });
    }

    if (method === 'DELETE') {
      const body = parseJsonBody<{ id?: string }>(event);
      const id = (event.queryStringParameters?.id || body?.id || '').trim();
      if (!id) {
        return jsonResponse(400, { error: 'Design ID is required for deletion.' });
      }

      await client.delete(id);
      try {
        await client.delete(`drafts.${id}`);
      } catch {
        // Ignore if no draft exists
      }

      return jsonResponse(200, { deletedId: id });
    }

    return jsonResponse(405, { error: 'Method not allowed.' });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : 'Unable to process design request.';
    return jsonResponse(500, { error: message });
  }
};
