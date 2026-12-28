import html from '../../../../content/site/pages/blog-etre-visible-chatgpt';
import SitePage, { pageMetadata } from '../../../../components/site/SitePage';

export const metadata = pageMetadata('blog-etre-visible-chatgpt');

export default function Page() {
  return <SitePage id="blog-etre-visible-chatgpt" html={html} />;
}
