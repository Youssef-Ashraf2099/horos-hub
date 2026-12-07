const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');
const SITE_ORIGIN = (import.meta.env.SITE || 'https://horos-hub.vercel.app').replace(/\/+$/, '');

/**
 * Prefix an internal path with Astro's configured BASE_URL
 * and ensure extensionless page routes carry a canonical trailing slash.
 */
export function withBase(path: string): string {
  if (!path) return `${BASE}/`;
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('mailto:') || path.startsWith('#')) {
    return path;
  }
  const [rawPath, hashPart] = path.split('#');
  const [pathname, queryPart] = rawPath.split('?');
  let normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const lastSegment = normalized.split('/').pop() ?? '';
  const isFile = lastSegment.includes('.');
  if (!isFile && !normalized.endsWith('/')) {
    normalized = `${normalized}/`;
  }
  const query = queryPart ? `?${queryPart}` : '';
  const hash = hashPart ? `#${hashPart}` : '';
  return `${BASE}${normalized}${query}${hash}`;
}

export function absoluteUrl(path: string): string {
  const rel = withBase(path);
  return `${SITE_ORIGIN}${rel}`;
}
