import html from '../../../../content/site/pages/obernai';
import SitePage, { pageMetadata } from '../../../../components/site/SitePage';

export const metadata = pageMetadata('obernai');

export default function Page() {
  return <SitePage id="obernai" html={html} />;
}
