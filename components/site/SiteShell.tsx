import Script from 'next/script';
import { top, footer, wrapStyle } from '../../content/site/chrome';

function toStyle(css: string): Record<string, string> {
  const o: Record<string, string> = {};
  for (const part of css.split(';')) {
    const i = part.indexOf(':');
    if (i < 0) continue;
    const k = part.slice(0, i).trim().replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
    o[k] = part.slice(i + 1).trim();
  }
  return o;
}

/** En-tête, menu, pied de page et scripts communs à toutes les pages publiques. */
export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div style={toStyle(wrapStyle)}>
      <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: top }} />
      {children}
      <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: footer }} />
      <Script src="/site.js" strategy="afterInteractive" />
    </div>
  );
}
