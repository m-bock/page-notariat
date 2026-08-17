/** Join a site path with Astro's base (works with or without trailing slash). */
export function withBase(path = '/'): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  if (path === '/' || path === '') return normalizedBase;
  const clean = path.startsWith('/') ? path.slice(1) : path;
  return `${normalizedBase}${clean}`;
}

/** Turn a request pathname into a base-free, trailing-slash-free site path. */
export function toSitePath(pathname: string): string {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  const raw = pathname.replace(/\/$/, '') || '/';
  if (base && raw.startsWith(base)) return raw.slice(base.length) || '/';
  return raw;
}
