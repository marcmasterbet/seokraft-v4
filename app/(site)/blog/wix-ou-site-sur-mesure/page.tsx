import html from '../../../../content/site/pages/blog-wix-ou-site-sur-mesure';
import SitePage, { pageMetadata } from '../../../../components/site/SitePage';

export const metadata = pageMetadata('blog-wix-ou-site-sur-mesure');

export default function Page() {
  return <SitePage id="blog-wix-ou-site-sur-mesure" html={html} />;
}
