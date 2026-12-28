import html from '../../../../content/site/pages/erstein';
import SitePage, { pageMetadata } from '../../../../components/site/SitePage';

export const metadata = pageMetadata('erstein');

export default function Page() {
  return <SitePage id="erstein" html={html} />;
}
