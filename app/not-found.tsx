import './(site)/site.css';
import html from '../content/site/pages/page-404';
import SiteShell from '../components/site/SiteShell';
import SitePage, { pageMetadata } from '../components/site/SitePage';

export const metadata = pageMetadata('page-404');

export default function NotFound() {
  return (
    <SiteShell>
      <SitePage id="page-404" html={html} />
    </SiteShell>
  );
}
