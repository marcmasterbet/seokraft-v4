import html from '../../../../content/site/pages/seo';
import SitePage, { pageMetadata } from '../../../../components/site/SitePage';

export const metadata = pageMetadata('seo');

export default function Page() {
  return <SitePage id="seo" html={html} />;
}
