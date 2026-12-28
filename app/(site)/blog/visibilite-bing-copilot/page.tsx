import html from '../../../../content/site/pages/blog-visibilite-bing-copilot';
import SitePage, { pageMetadata } from '../../../../components/site/SitePage';

export const metadata = pageMetadata('blog-visibilite-bing-copilot');

export default function Page() {
  return <SitePage id="blog-visibilite-bing-copilot" html={html} />;
}
