import html from '../../../content/site/pages/tarifs-page';
import SitePage, { pageMetadata } from '../../../components/site/SitePage';

export const metadata = pageMetadata('tarifs-page');

export default function Page() {
  return <SitePage id="tarifs-page" html={html} />;
}
