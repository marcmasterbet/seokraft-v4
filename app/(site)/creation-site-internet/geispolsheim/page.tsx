import html from '../../../../content/site/pages/geispolsheim';
import SitePage, { pageMetadata } from '../../../../components/site/SitePage';

export const metadata = pageMetadata('geispolsheim');

export default function Page() {
  return <SitePage id="geispolsheim" html={html} />;
}
