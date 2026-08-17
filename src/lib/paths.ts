function normalizedBase(): string {
  const base = import.meta.env.BASE_URL || '/';
  return base.endsWith('/') ? base : `${base}/`;
}

/** Join a site path with Astro's base (works with or without trailing slash). */
export function withBase(path = '/'): string {
  const base = normalizedBase();
  if (path === '/' || path === '') return base;
  const clean = path.startsWith('/') ? path.slice(1) : path;
  return `${base}${clean}`;
}

/** Anchor link to a section of a site page, e.g. `/leistungen#erbrecht`. */
export function withBaseAnchor(path: string, id: string): string {
  return `${withBase(path)}#${id}`;
}

/** Strip Astro's base and any trailing slash from a URL pathname. */
export function toSitePath(pathname: string): string {
  const base = normalizedBase().replace(/\/$/, '');
  const path = pathname.replace(/\/$/, '') || '/';
  if (!base || !path.startsWith(base)) return path;
  return path.slice(base.length) || '/';
}

/** True when `href` is the current site path or one of its subpages. */
export function isCurrentPath(sitePath: string, href: string): boolean {
  if (href === '/') return sitePath === '/' || sitePath === '';
  return sitePath === href || sitePath.startsWith(`${href}/`);
}
