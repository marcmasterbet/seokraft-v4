import html from '../../../content/site/pages/confidentialite';
import SitePage, { pageMetadata } from '../../../components/site/SitePage';

export const metadata = pageMetadata('confidentialite');

export default function Page() {
  return <SitePage id="confidentialite" html={html} />;
}
