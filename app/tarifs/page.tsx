import type { Metadata } from 'next';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import { PricingSection, HomeFaq, Contact } from '../../components/Home';
import { faqTarifs } from '../../components/faqPratique';
import Pg from '../../components/Pg';

const description = 'Création de site internet à partir de 1 690 € TTC, copywriting et SEO inclus, hébergement et maintenance à 60 € TTC/mois (maintenance seule : 50 €). Estimez le prix de votre site selon le nombre de pages.';
export const metadata: Metadata = {
 title: 'Tarifs création de site internet à Strasbourg | SEOKRAFT',
 description,
 alternates: { canonical: '/tarifs' },
 openGraph: { images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630, alt: 'SEOKRAFT, création de sites internet à Strasbourg' }], title: 'Tarifs création de site internet | SEOKRAFT', description, url: 'https://www.seokraft.fr/tarifs' }
};

export default function TarifsPage(){return <Pg p="tarifs"><SiteHeader/><main><PricingSection page/><HomeFaq extra={faqTarifs}/><Contact/></main><SiteFooter/></Pg>}
