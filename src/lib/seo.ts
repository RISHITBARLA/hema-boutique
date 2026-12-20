const DEFAULT_SITE_URL = 'https://hemaasboutique.com';
const DEFAULT_TITLE =
  'HEMA BOUTIQUE — Traditional Maggam Work, Aari & Bridal Embroidery';
const DEFAULT_DESCRIPTION =
  'HEMA BOUTIQUE specializes in traditional Maggam work, intricate Aari embroidery, bridal blouse designs, and bespoke custom hand embroidery in Hyderabad. Order directly on WhatsApp.';
const DEFAULT_OG_IMAGE_PATH = '/og-default.png';

export interface PageMetaOptions {
  title?: string;
  description?: string;
  canonicalPath?: string;
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'product' | 'article';
  noIndex?: boolean;
}

export function getSiteUrl(): string {
  const configured = (import.meta.env.VITE_SITE_URL || '').trim().replace(/\/+$/, '');
  if (configured) {
    return configured;
  }
  if (typeof window !== 'undefined' && window.location.origin) {
    return window.location.origin.replace(/\/+$/, '');
  }
  return DEFAULT_SITE_URL;
}

export function toAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) {
    return pathOrUrl;
  }
  const normalizedPath = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${getSiteUrl()}${normalizedPath}`;
}

export function buildCanonicalUrl(pathname?: string): string {
  const rawPath =
    pathname ??
    (typeof window !== 'undefined' ? window.location.pathname : '/');
  const cleanPath = rawPath.split('?')[0].split('#')[0] || '/';
  const normalized =
    cleanPath === '/' ? '/' : cleanPath.replace(/\/+$/, '') || '/';
  return `${getSiteUrl()}${normalized}`;
}

function isSocialFriendlyImageUrl(url: string | undefined): url is string {
  if (!url) return false;
  const withoutQuery = url.split('?')[0].toLowerCase();
  return !withoutQuery.endsWith('.svg');
}

function upsertMetaTag(
  selectorAttr: 'name' | 'property',
  attrValue: string,
  content: string,
): void {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${selectorAttr}="${attrValue}"]`,
  );
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(selectorAttr, attrValue);
    document.head.appendChild(element);
  }
  element.content = content;
}

function upsertCanonicalLink(href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = href;
}

export function setPageMeta(
  titleOrOptions?: string | PageMetaOptions,
  legacyDescription?: string,
): void {
  if (typeof document === 'undefined') {
    return;
  }

  const options: PageMetaOptions =
    typeof titleOrOptions === 'object' && titleOrOptions !== null
      ? titleOrOptions
      : { title: titleOrOptions, description: legacyDescription };

  const fullTitle = options.title
    ? options.title.includes('HEMA BOUTIQUE')
      ? options.title
      : `${options.title} | HEMA BOUTIQUE`
    : DEFAULT_TITLE;

  const description = (options.description || DEFAULT_DESCRIPTION).trim();
  const canonicalUrl = buildCanonicalUrl(options.canonicalPath);
  const resolvedImage = isSocialFriendlyImageUrl(options.image)
    ? toAbsoluteUrl(options.image)
    : toAbsoluteUrl(DEFAULT_OG_IMAGE_PATH);
  const imageAlt =
    options.imageAlt?.trim() ||
    'HEMA BOUTIQUE — Royal Indian Bridal Embroidery & Bespoke Maggam Work';
  const ogType = options.type || 'website';
  const robotsValue = options.noIndex ? 'noindex, nofollow' : 'index, follow';

  document.title = fullTitle;

  upsertMetaTag('name', 'description', description);
  upsertMetaTag('name', 'robots', robotsValue);
  upsertCanonicalLink(canonicalUrl);

  upsertMetaTag('property', 'og:type', ogType);
  upsertMetaTag('property', 'og:site_name', 'HEMA BOUTIQUE');
  upsertMetaTag('property', 'og:title', fullTitle);
  upsertMetaTag('property', 'og:description', description);
  upsertMetaTag('property', 'og:url', canonicalUrl);
  upsertMetaTag('property', 'og:image', resolvedImage);
  upsertMetaTag('property', 'og:image:alt', imageAlt);

  upsertMetaTag('name', 'twitter:card', 'summary_large_image');
  upsertMetaTag('name', 'twitter:title', fullTitle);
  upsertMetaTag('name', 'twitter:description', description);
  upsertMetaTag('name', 'twitter:image', resolvedImage);
}

export function resetPageMeta(): void {
  setPageMeta({
    canonicalPath: '/',
    noIndex: false,
  });
}

export function setRobotsNoIndex(enabled: boolean): void {
  if (typeof document === 'undefined') {
    return;
  }
  upsertMetaTag('name', 'robots', enabled ? 'noindex, nofollow' : 'index, follow');
}
