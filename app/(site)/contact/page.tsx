import html from '../../../content/site/pages/contact-page';
import SitePage, { pageMetadata } from '../../../components/site/SitePage';

export const metadata = pageMetadata('contact-page');

export default function Page() {
  return <SitePage id="contact-page" html={html} />;
}
