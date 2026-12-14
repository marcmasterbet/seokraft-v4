import type { Metadata, Viewport } from 'next';
import './fonts.css';
import './globals.css';
import './refonte.css';
import BackToTop from '../components/BackToTop';
import AnalyticsConsent from '../components/AnalyticsConsent';
import NoelBand from '../components/NoelBand';
export const metadata: Metadata = {
 metadataBase: new URL('https://www.seokraft.fr'),
 title: 'Création de sites internet à Strasbourg, refonte & SEO | SEOKRAFT',
 description: 'SEOKRAFT, création de sites internet à Strasbourg : refonte, développement sur mesure, copywriting et SEO. Parlons de votre projet.',
 alternates: { canonical: '/' },
 openGraph: { type:'website', locale:'fr_FR', url:'https://www.seokraft.fr', siteName:'SEOKRAFT', title:'Création de sites internet à Strasbourg, refonte & SEO | SEOKRAFT', description:'SEOKRAFT, création de sites internet à Strasbourg : refonte, développement sur mesure, copywriting et SEO. Parlons de votre projet.' },
 robots: { index: true, follow: true },
};
const schema = {
 '@context': 'https://schema.org',
 '@graph': [
  {
   '@type': 'ProfessionalService',
   '@id': 'https://www.seokraft.fr/#business',
   name: 'SEOKRAFT',
   url: 'https://www.seokraft.fr',
   image: 'https://www.seokraft.fr/images/marc-portrait-rond.webp',
   description: 'Création et refonte de sites internet sur mesure, solutions web et référencement SEO à Strasbourg et en Alsace.',
   priceRange: '€€',
   email: 'contact@seokraft.fr',
   address: { '@type': 'PostalAddress', streetAddress: '11 rue de la Vieille Ill', postalCode: '67640', addressLocality: 'Fegersheim', addressRegion: 'Grand Est', addressCountry: 'FR' },
   founder: { '@id': 'https://www.seokraft.fr/#marc' },
   areaServed: [
    { '@type': 'City', name: 'Strasbourg' },
    { '@type': 'City', name: 'Fegersheim' },
    { '@type': 'City', name: 'Illkirch-Graffenstaden' },
    { '@type': 'City', name: 'Erstein' },
    { '@type': 'City', name: 'Obernai' },
    { '@type': 'City', name: 'Molsheim' },
    { '@type': 'AdministrativeArea', name: 'Eurométropole de Strasbourg' },
    { '@type': 'AdministrativeArea', name: 'Bas-Rhin' },
    { '@type': 'AdministrativeArea', name: 'Alsace' },
    { '@type': 'Country', name: 'France' }
   ],
   knowsAbout: ['Création de site internet', 'Refonte de site internet', 'Développement web', 'Référencement SEO', 'Référencement local'],
   sameAs: ['https://www.linkedin.com/in/marc-bretzner-d%C3%A9veloppeur-web']
  },
  {
   '@type': 'Person',
   '@id': 'https://www.seokraft.fr/#marc',
   name: 'Marc Bretzner',
   jobTitle: 'Créateur de sites internet',
   worksFor: { '@id': 'https://www.seokraft.fr/#business' },
   sameAs: ['https://www.linkedin.com/in/marc-bretzner-d%C3%A9veloppeur-web']
  }
 ]
};
export const viewport: Viewport = { width:'device-width', initialScale:1, themeColor:'#f4f0e8' };
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="fr"><head><link rel="preload" href="/fonts/playfair-display-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/><link rel="preload" href="/fonts/playfair-display-latin-400-italic.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/><link rel="preload" href="/fonts/dm-sans-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/></head><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}}/><NoelBand/>{children}<BackToTop/><AnalyticsConsent/></body></html>}
