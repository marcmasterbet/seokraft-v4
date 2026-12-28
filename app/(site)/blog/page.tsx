import html from '../../../content/site/pages/blog-page';
import SitePage, { pageMetadata } from '../../../components/site/SitePage';

export const metadata = pageMetadata('blog-page');

export default function Page() {
  return <SitePage id="blog-page" html={html} />;
}
