import html from '../../../../content/site/pages/blog-refonte-site-internet';
import SitePage, { pageMetadata } from '../../../../components/site/SitePage';

export const metadata = pageMetadata('blog-refonte-site-internet');

export default function Page() {
  return <SitePage id="blog-refonte-site-internet" html={html} />;
}
