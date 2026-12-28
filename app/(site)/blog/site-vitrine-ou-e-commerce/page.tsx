import html from '../../../../content/site/pages/blog-site-vitrine-ou-e-commerce';
import SitePage, { pageMetadata } from '../../../../components/site/SitePage';

export const metadata = pageMetadata('blog-site-vitrine-ou-e-commerce');

export default function Page() {
  return <SitePage id="blog-site-vitrine-ou-e-commerce" html={html} />;
}
