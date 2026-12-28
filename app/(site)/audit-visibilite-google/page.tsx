import html from '../../../content/site/pages/audit-visibilite';
import SitePage, { pageMetadata } from '../../../components/site/SitePage';

export const metadata = pageMetadata('audit-visibilite');

export default function Page() {
  return <SitePage id="audit-visibilite" html={html} />;
}
