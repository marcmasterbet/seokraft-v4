import html from '../../../../content/site/pages/blog-site-invisible-google';
import SitePage, { pageMetadata } from '../../../../components/site/SitePage';

export const metadata = pageMetadata('blog-site-invisible-google');

export default function Page() {
  return <SitePage id="blog-site-invisible-google" html={html} />;
}
