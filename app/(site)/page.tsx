import html from '../../content/site/pages/accueil-page';
import SitePage, { pageMetadata } from '../../components/site/SitePage';

export const metadata = pageMetadata('accueil-page');

export default function Page() {
  return <SitePage id="accueil-page" html={html} />;
}
