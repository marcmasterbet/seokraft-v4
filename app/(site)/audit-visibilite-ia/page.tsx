import html from '../../../content/site/pages/audit-visibilite-ia';
import SitePage, { pageMetadata } from '../../../components/site/SitePage';

export const metadata = pageMetadata('audit-visibilite-ia');

export default function Page() {
  return <SitePage id="audit-visibilite-ia" html={html} />;
}
