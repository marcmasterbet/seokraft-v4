import html from '../../../content/site/pages/artisan';
import SitePage, { pageMetadata } from '../../../components/site/SitePage';

export const metadata = pageMetadata('artisan');

export default function Page() {
  return <SitePage id="artisan" html={html} />;
}
