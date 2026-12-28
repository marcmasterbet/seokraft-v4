import html from '../../../../content/site/pages/blog-prix-site-internet';
import SitePage, { pageMetadata } from '../../../../components/site/SitePage';

export const metadata = pageMetadata('blog-prix-site-internet');

export default function Page() {
  return <SitePage id="blog-prix-site-internet" html={html} />;
}
