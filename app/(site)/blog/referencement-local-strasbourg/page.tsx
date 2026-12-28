import html from '../../../../content/site/pages/blog-referencement-local-strasbourg';
import SitePage, { pageMetadata } from '../../../../components/site/SitePage';

export const metadata = pageMetadata('blog-referencement-local-strasbourg');

export default function Page() {
  return <SitePage id="blog-referencement-local-strasbourg" html={html} />;
}
