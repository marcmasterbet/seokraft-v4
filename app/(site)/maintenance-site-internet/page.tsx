import html from '../../../content/site/pages/maintenance';
import SitePage, { pageMetadata } from '../../../components/site/SitePage';

export const metadata = pageMetadata('maintenance');

export default function Page() {
  return <SitePage id="maintenance" html={html} />;
}
