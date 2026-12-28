import html from '../../../../content/site/pages/blog-futur-recherche-ia';
import SitePage, { pageMetadata } from '../../../../components/site/SitePage';

export const metadata = pageMetadata('blog-futur-recherche-ia');

export default function Page() {
  return <SitePage id="blog-futur-recherche-ia" html={html} />;
}
