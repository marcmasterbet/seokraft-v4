import html from '../../../content/site/pages/audit-gratuit';
import SitePage, { pageMetadata } from '../../../components/site/SitePage';

export const metadata = pageMetadata('audit-gratuit');

export default function Page() {
  return <SitePage id="audit-gratuit" html={html} />;
}
