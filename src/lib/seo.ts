const DEFAULT_TITLE = 'HEMA BOUTIQUE — Handcrafted Maggam, Aari & Bridal Couture';
const DEFAULT_DESCRIPTION =
  'HEMA BOUTIQUE — Traditional Maggam work, Aari embroidery, bridal blouse designs, and bespoke custom embroidery crafted with timeless Indian luxury.';

export function setPageMeta(title?: string, description?: string): void {
  document.title = title ? `${title} | HEMA BOUTIQUE` : DEFAULT_TITLE;

  const metaDescription = document.querySelector<HTMLMetaElement>(
    'meta[name="description"]',
  );
  if (metaDescription) {
    metaDescription.content = description || DEFAULT_DESCRIPTION;
  }
}

export function resetPageMeta(): void {
  document.title = DEFAULT_TITLE;
  const metaDescription = document.querySelector<HTMLMetaElement>(
    'meta[name="description"]',
  );
  if (metaDescription) {
    metaDescription.content = DEFAULT_DESCRIPTION;
  }
}

export function setRobotsNoIndex(enabled: boolean): void {
  let metaRobots = document.querySelector<HTMLMetaElement>(
    'meta[name="robots"]',
  );

  if (!enabled) {
    if (metaRobots) {
      metaRobots.remove();
    }
    return;
  }

  if (!metaRobots) {
    metaRobots = document.createElement('meta');
    metaRobots.name = 'robots';
    document.head.appendChild(metaRobots);
  }
  metaRobots.content = 'noindex, nofollow';
}
