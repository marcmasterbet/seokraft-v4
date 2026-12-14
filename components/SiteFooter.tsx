import { FooterIdentity } from './SocialLinks';
import CookieSettingsButton from './CookieSettingsButton';
import { villes } from './villes';

export default function SiteFooter() {
 return <footer className="footer">
  <FooterIdentity/>
  <div className="footer-cols">
   <nav className="footer-col" aria-label="Prestations">
    <strong>Prestations</strong>
    <a href="/creation-site-internet/strasbourg">Création de site internet à Strasbourg</a>
    <a href="/seo/strasbourg">Référencement naturel à Strasbourg</a>
    <a href="/services">Tous les services</a>
    <a href="/tarifs">Tarifs</a>
    <a href="/audit-gratuit">Audit gratuit de votre site</a>
   </nav>
   <nav className="footer-col" aria-label="Zones d’intervention">
    <strong>Création de site internet</strong>
    <a href="/creation-site-internet/strasbourg">Strasbourg</a>
    {villes.map((v) => <a key={v.slug} href={`/creation-site-internet/${v.slug}`}>{v.nom}</a>)}
   </nav>
   <address className="footer-col footer-nap">
    <strong>SEOKRAFT</strong>
    <span>Marc Bretzner</span>
    <span>11 rue de la Vieille Ill</span>
    <span>67640 Fegersheim</span>
    <a href="mailto:contact@seokraft.fr">contact@seokraft.fr</a>
    <a href="/contact">Nous contacter</a>
   </address>
  </div>
  <div className="footer-bottom"><span>© {new Date().getFullYear()} SEOKRAFT — Marc Bretzner</span><nav className="footer-legal" aria-label="Liens utiles"><a href="/realisations">Réalisations</a><a href="/blog">Blog</a><a href="/mentions-legales">Mentions légales</a><a href="/politique-de-confidentialite">Confidentialité</a><a href="/cgv">CGV</a><CookieSettingsButton/></nav></div>
 </footer>;
}
