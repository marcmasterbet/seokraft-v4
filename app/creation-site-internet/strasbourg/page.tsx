import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import SiteHeader from '../../../components/SiteHeader';
import SiteFooter from '../../../components/SiteFooter';
import Testimonials from '../../../components/Testimonials';
import { faqPratique } from '../../../components/faqPratique';
import { PricingTeaser, ProblemSection, FaqSection, Contact } from '../../../components/Home';
import Pg from '../../../components/Pg';

export const metadata: Metadata = {
 title: 'Création de site internet à Strasbourg | SEOKRAFT',
 description: 'Création de site internet sur mesure à Strasbourg et en Alsace : site vitrine, refonte, mobile et SEO. Dès 1 690 € TTC, livré en 2 semaines.',
 alternates: { canonical: '/creation-site-internet/strasbourg' },
 openGraph: { images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630, alt: 'SEOKRAFT, création de sites internet à Strasbourg' }], 
  type: 'website', locale: 'fr_FR', siteName: 'SEOKRAFT',
  url: 'https://www.seokraft.fr/creation-site-internet/strasbourg',
  title: 'Création de site internet à Strasbourg | SEOKRAFT',
  description: 'Un site internet professionnel et sur mesure pour les entreprises, indépendants et associations de Strasbourg et d’Alsace.'
 }
};


const faqs = faqPratique;

const guides = [
 ['/blog/prix-site-internet', 'Combien coûte un site internet ?', 'Les fourchettes de prix, les coûts annuels et les pièges à éviter.'],
 ['/blog/preparer-creation-site-internet', 'Préparer son projet', 'La check-list à remplir avant de demander un devis.'],
 ['/blog/site-vitrine-ou-e-commerce', 'Site vitrine ou e-commerce ?', 'Choisir le bon type de site selon votre activité.'],
 ['/blog/choisir-createur-site-internet-strasbourg', 'Choisir son créateur de site', 'Les critères et les questions à poser avant de vous engager.']
];

export default function CreationSiteStrasbourg() {
 return <Pg p="creation-site-internet-strasbourg" k="crea"><SiteHeader/><main>
  <section className="hero hero-text" id="accueil"><div className="hero-top"><span className="eyebrow"><span className="eyebrow-dot"/> CRÉATION DE SITE INTERNET · STRASBOURG · ALSACE</span><span className="hero-aside">CRÉATION DE SITES INTERNET<br/>SOLUTIONS WEB SUR MESURE</span></div><div className="hero-layout"><div className="hero-copy"><h1>Création de site internet <em>à Strasbourg</em><span className="olive-dot">.</span></h1><p className="hero-question">Vous êtes artisan, indépendant, association ou dirigeant de TPE à Strasbourg ou en Alsace, et vous avez besoin d’un site qui inspire confiance ?</p><p>SEOKRAFT conçoit des sites internet professionnels, modernes et sur mesure, qui présentent clairement votre activité et donnent envie à vos futurs clients de vous contacter.</p><div className="hero-actions"><a className="button button-olive" href="#contact">Parlons de votre projet <ArrowUpRight size={17}/></a><a className="hero-call-button" href="/rendez-vous">Réserver un appel <ArrowUpRight size={17}/></a></div></div></div><a href="#besoins" className="scroll-cue">DÉCOUVRIR NOTRE APPROCHE <span>↓</span></a></section>

  <ProblemSection/>

  <PricingTeaser/>



  <Testimonials/>

  <section className="expertise-section" id="guides"><div className="expertise-heading"><span className="eyebrow">GUIDES UTILES</span><h2>Préparer votre projet.<br/><em>En toute clarté.</em></h2><p>Prix, préparation, type de site, choix du prestataire : des réponses concrètes aux questions que vous vous posez avant de créer votre site.</p><a className="expertise-heading-link" href="/blog">Voir tous les articles <ArrowUpRight size={17}/></a></div><div className="expertise-lines">{guides.map(([href, t, d]) => <a href={href} className="expertise-item" key={href}><span>{t}</span><p>{d}</p><ArrowUpRight aria-hidden="true"/></a>)}</div></section>

  <section className="seo-scene" id="zone"><div className="seo-scene-inner"><span className="eyebrow light">ZONE D’INTERVENTION</span><h2>Strasbourg, l’Eurométropole<br/><em>et toute l’Alsace.</em></h2><p>J’accompagne les entreprises et associations de Strasbourg, Schiltigheim, Illkirch-Graffenstaden, Lingolsheim, Bischheim, Hœnheim, Ostwald, Eckbolsheim et Vendenheim, mais aussi de Haguenau, Molsheim, Obernai, Sélestat et Saverne. Grâce au travail à distance, je réalise aussi des sites pour des clients partout en France et en Belgique.</p><a href="/rendez-vous" className="seo-link">Réserver un appel gratuit de 20 minutes <ArrowUpRight size={18}/></a></div></section>

  <FaqSection items={faqs}/>
  <Contact/>
 </main><SiteFooter/></Pg>;
}
