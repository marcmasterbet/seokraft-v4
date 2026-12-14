import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import SiteHeader from '../../../components/SiteHeader';
import SiteFooter from '../../../components/SiteFooter';
import Testimonials from '../../../components/Testimonials';
import { faqPratique } from '../../../components/faqPratique';
import { PricingTeaser, ProblemSection, FaqSection, Contact } from '../../../components/Home';
import Pg from '../../../components/Pg';
import { villes, villeBySlug } from '../../../components/villes';

export const dynamicParams = false;
export function generateStaticParams() {
 return villes.map((v) => ({ ville: v.slug }));
}

type Props = { params: Promise<{ ville: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
 const v = villeBySlug((await params).ville);
 if (!v) return {};
 const title = `Création de site internet ${v.a} | SEOKRAFT`;
 const path = `/creation-site-internet/${v.slug}`;
 return {
  title,
  description: v.description,
  alternates: { canonical: path },
  openGraph: {
   images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630, alt: `SEOKRAFT, création de sites internet ${v.a}` }],
   type: 'website', locale: 'fr_FR', siteName: 'SEOKRAFT',
   url: `https://www.seokraft.fr${path}`, title, description: v.description,
  },
 };
}

export default async function CreationSiteVille({ params }: Props) {
 const v = villeBySlug((await params).ville);
 if (!v) notFound();
 const autres = villes.filter((o) => o.slug !== v.slug);
 const breadcrumb = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
   { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://www.seokraft.fr/' },
   { '@type': 'ListItem', position: 2, name: `Création de site internet ${v.a}`, item: `https://www.seokraft.fr/creation-site-internet/${v.slug}` },
  ],
 };
 return <Pg p="creation-site-internet-ville" k="crea"><SiteHeader/><main>
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}/>
  <section className="hero hero-text" id="accueil"><div className="hero-top"><span className="eyebrow"><span className="eyebrow-dot"/> CRÉATION DE SITE INTERNET · {v.nom.toUpperCase()} · BAS-RHIN</span><span className="hero-aside">CRÉATEUR DE SITES INTERNET<br/>INSTALLÉ À FEGERSHEIM</span></div><div className="hero-layout"><div className="hero-copy"><h1>Création de site internet <em>{v.a}</em><span className="olive-dot">.</span></h1><p className="hero-question">{v.intro}</p><p>Site sur mesure, textes rédigés pour vos clients, référencement Google inclus, dès 1 690 € TTC et livré en deux semaines après réception de vos éléments.</p><div className="hero-actions"><a className="button button-olive" href="#contact">Parlons de votre projet <ArrowUpRight size={17}/></a><a className="hero-call-button" href="/rendez-vous">Réserver un appel <ArrowUpRight size={17}/></a></div></div></div><a href="#local" className="scroll-cue">VOTRE SITE {v.a.toUpperCase()} <span>↓</span></a></section>

  <section className="seo-scene" id="local"><div className="seo-scene-inner"><span className="eyebrow light">{v.nom.toUpperCase()} ET ALENTOURS</span><h2>Un site pensé pour<br/><em>vos clients {v.a}.</em></h2><p>{v.contexte}</p><a href="/rendez-vous" className="seo-link">Réserver un appel gratuit de 20 minutes <ArrowUpRight size={18}/></a></div></section>

  <section className="expertise-section" id="pour-qui"><div className="expertise-heading"><span className="eyebrow">POUR QUI</span><h2>Les entreprises<br/><em>que j’accompagne.</em></h2><p>{v.trajet === 'sur place' ? 'Installé sur place, je peux vous rencontrer facilement.' : `Depuis Fegersheim, je suis ${v.trajet} : on peut se rencontrer, ou avancer à distance si vous préférez.`} J’interviens aussi à {v.voisines.join(', ')}.</p><a className="expertise-heading-link" href="/realisations">Voir les réalisations <ArrowUpRight size={17}/></a></div><div className="expertise-lines">{v.publics.map(([t, d]) => <a href="#contact" className="expertise-item" key={t}><span>{t}</span><p>{d}</p><ArrowUpRight aria-hidden="true"/></a>)}</div></section>

  <ProblemSection/>
  <PricingTeaser/>
  <Testimonials/>

  <section className="expertise-section" id="autres-villes"><div className="expertise-heading"><span className="eyebrow">ZONE D’INTERVENTION</span><h2>Autour de Fegersheim<br/><em>et de Strasbourg.</em></h2><p>Je crée aussi des sites et accompagne le référencement des entreprises des communes voisines.</p></div><div className="expertise-lines">
   <a href="/creation-site-internet/strasbourg" className="expertise-item"><span>Création de site internet à Strasbourg</span><p>Sites vitrines et refontes pour l’Eurométropole.</p><ArrowUpRight aria-hidden="true"/></a>
   {autres.map((o) => <a href={`/creation-site-internet/${o.slug}`} className="expertise-item" key={o.slug}><span>Création de site internet {o.a}</span><p>{o.nom}, {o.voisines.slice(0, 3).join(', ')} et alentours.</p><ArrowUpRight aria-hidden="true"/></a>)}
   <a href="/seo/strasbourg" className="expertise-item"><span>Référencement naturel à Strasbourg</span><p>Améliorer la place de votre site actuel sur Google.</p><ArrowUpRight aria-hidden="true"/></a>
  </div></section>

  <FaqSection items={faqPratique}/>
  <Contact/>
 </main><SiteFooter/></Pg>;
}
