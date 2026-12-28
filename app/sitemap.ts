import type { MetadataRoute } from 'next';
import meta from '../content/site/meta.json';

/** Pages publiques indexées. La page d'audit LinkedIn et la page 404 (noindex) n'y figurent pas. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.seokraft.fr';
  const pages = Object.values(meta as Record<string, { path: string | null; noindex: boolean }>)
    .filter((m) => m.path && !m.noindex)
    .map((m) => m.path as string);
  return pages.map((path) => ({
    url: base + (path === '/' ? '' : path),
    changeFrequency: 'monthly' as const,
    priority: path === '/' ? 1 : path.startsWith('/blog/') ? 0.7 : 0.8,
  }));
}
