import html from '../../../../content/site/pages/fegersheim';
import SitePage, { pageMetadata } from '../../../../components/site/SitePage';

export const metadata = pageMetadata('fegersheim');

export default function Page() {
  return <SitePage id="fegersheim" html={html} />;
}
