import html from '../../../content/site/pages/cgv';
import SitePage, { pageMetadata } from '../../../components/site/SitePage';

export const metadata = pageMetadata('cgv');

export default function Page() {
  return <SitePage id="cgv" html={html} />;
}
