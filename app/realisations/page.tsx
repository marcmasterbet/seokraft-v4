import type { Metadata } from 'next';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import { WorkSection } from '../../components/Home';
import Pg from '../../components/Pg';

const description = 'Les sites réalisés par SEOKRAFT à Strasbourg : LOCADIRECT, REMUS SYSTEMS, Jeff Bond et d’autres. Le besoin, la solution et les points clés.';
export const metadata: Metadata = {
 title: 'Réalisations : sites internet sur mesure | SEOKRAFT',
 description,
 alternates: { canonical: '/realisations' },
 openGraph: { images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630, alt: 'SEOKRAFT, création de sites internet à Strasbourg' }], title: 'Réalisations | SEOKRAFT', description, url: 'https://www.seokraft.fr/realisations' }
};

export default function RealisationsPage(){return <Pg p="realisations"><SiteHeader/><main><WorkSection page/></main><SiteFooter/></Pg>}
