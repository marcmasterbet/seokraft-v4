import html from '../../../../content/site/pages/illkirch-graffenstaden';
import SitePage, { pageMetadata } from '../../../../components/site/SitePage';

export const metadata = pageMetadata('illkirch-graffenstaden');

export default function Page() {
  return <SitePage id="illkirch-graffenstaden" html={html} />;
}
