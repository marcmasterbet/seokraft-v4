import html from '../../../../content/site/pages/creation';
import SitePage, { pageMetadata } from '../../../../components/site/SitePage';

export const metadata = pageMetadata('creation');

export default function Page() {
  return <SitePage id="creation" html={html} />;
}
