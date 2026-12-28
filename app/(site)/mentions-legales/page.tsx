import html from '../../../content/site/pages/mentions-legales';
import SitePage, { pageMetadata } from '../../../components/site/SitePage';

export const metadata = pageMetadata('mentions-legales');

export default function Page() {
  return <SitePage id="mentions-legales" html={html} />;
}
