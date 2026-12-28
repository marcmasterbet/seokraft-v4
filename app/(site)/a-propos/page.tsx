import html from '../../../content/site/pages/apropos-page';
import SitePage, { pageMetadata } from '../../../components/site/SitePage';

export const metadata = pageMetadata('apropos-page');

export default function Page() {
  return <SitePage id="apropos-page" html={html} />;
}
