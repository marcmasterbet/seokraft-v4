import html from '../../../content/site/pages/realisations-page';
import SitePage, { pageMetadata } from '../../../components/site/SitePage';

export const metadata = pageMetadata('realisations-page');

export default function Page() {
  return <SitePage id="realisations-page" html={html} />;
}
