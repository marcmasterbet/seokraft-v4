import html from '../../../../content/site/pages/blog-emails-site-indesirables';
import SitePage, { pageMetadata } from '../../../../components/site/SitePage';

export const metadata = pageMetadata('blog-emails-site-indesirables');

export default function Page() {
  return <SitePage id="blog-emails-site-indesirables" html={html} />;
}
