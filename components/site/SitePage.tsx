import type { Metadata } from 'next';
import meta from '../../content/site/meta.json';

type PageMeta = { path: string | null; title: string; description: string; noindex: boolean; article: boolean; ld: unknown };
const M = meta as Record<string, PageMeta>;
const BASE = 'https://www.seokraft.fr';

/** Métadonnées d'une page : title, description, canonique, robots et Open Graph, dans le HTML initial. */
export function pageMetadata(id: string): Metadata {
  const m = M[id];
  const url = m.path ? BASE + (m.path === '/' ? '' : m.path) : undefined;
  return {
    title: { absolute: m.title },
    description: m.description,
    alternates: m.path ? { canonical: m.path } : undefined,
    robots: m.noindex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      type: m.article ? 'article' : 'website',
      locale: 'fr_FR',
      siteName: 'SEOKRAFT',
      title: m.title,
      description: m.description,
      url,
      images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630, alt: 'SEOKRAFT, création de sites internet à Strasbourg' }],
    },
  };
}

/** Contenu d'une page de la maquette, rendu côté serveur, avec ses données structurées. */
export default function SitePage({ id, html }: { id: string; html: string }) {
  const ld = M[id]?.ld;
  return (
    <>
      {ld ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} /> : null}
      <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: html }} />
    </>
  );
}
