import html from '../../../../content/site/pages/blog-site-internet-association';
import SitePage, { pageMetadata } from '../../../../components/site/SitePage';

export const metadata = pageMetadata('blog-site-internet-association');

export default function Page() {
  return <SitePage id="blog-site-internet-association" html={html} />;
}
