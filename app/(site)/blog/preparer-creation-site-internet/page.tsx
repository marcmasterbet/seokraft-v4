import html from '../../../../content/site/pages/blog-preparer-creation-site-internet';
import SitePage, { pageMetadata } from '../../../../components/site/SitePage';

export const metadata = pageMetadata('blog-preparer-creation-site-internet');

export default function Page() {
  return <SitePage id="blog-preparer-creation-site-internet" html={html} />;
}
