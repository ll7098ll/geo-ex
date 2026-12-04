export function resolvePublicUrl(url: string): string {
  if (!url) return url;
  if (url.startsWith('/') && !url.startsWith('//')) {
    const base = import.meta.env.BASE_URL || '/';
    return `${base.endsWith('/') ? base : `${base}/`}${url.slice(1)}`;
  }
  return url;
}
