import html from '../../../../content/site/pages/blog-seo-vs-geo';
import SitePage, { pageMetadata } from '../../../../components/site/SitePage';

export const metadata = pageMetadata('blog-seo-vs-geo');

export default function Page() {
  return <SitePage id="blog-seo-vs-geo" html={html} />;
}
