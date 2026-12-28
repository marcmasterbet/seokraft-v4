import html from '../../../content/site/pages/test-seo';
import SitePage, { pageMetadata } from '../../../components/site/SitePage';

export const metadata = pageMetadata('test-seo');

export default function Page() {
  return <SitePage id="test-seo" html={html} />;
}
