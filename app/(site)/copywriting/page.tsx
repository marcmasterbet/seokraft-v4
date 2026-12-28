import html from '../../../content/site/pages/copywriting';
import SitePage, { pageMetadata } from '../../../components/site/SitePage';

export const metadata = pageMetadata('copywriting');

export default function Page() {
  return <SitePage id="copywriting" html={html} />;
}
