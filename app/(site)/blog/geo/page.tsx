import html from '../../../../content/site/pages/blog-geo';
import SitePage, { pageMetadata } from '../../../../components/site/SitePage';

export const metadata = pageMetadata('blog-geo');

export default function Page() {
  return <SitePage id="blog-geo" html={html} />;
}
