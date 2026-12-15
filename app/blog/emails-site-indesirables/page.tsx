import type { Metadata } from 'next';
import BlogArticle from '../../../components/BlogArticle';

const title = 'Pourquoi les e-mails de votre site arrivent-ils dans les indésirables ?';
const seoTitle = 'E-mails en indésirables : SPF, DKIM et DMARC expliqués';
const description = 'Demandes de devis perdues, e-mails en spam : comprendre SPF, DKIM et DMARC, vérifier votre domaine en 5 minutes et corriger les réglages.';

export const metadata: Metadata = { title: `${seoTitle} | SEOKRAFT`, description, alternates: { canonical: '/blog/emails-site-indesirables' }, robots: { index: true, follow: true }, openGraph: { images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630, alt: 'SEOKRAFT, création de sites internet à Strasbourg' }], title, description, url: 'https://www.seokraft.fr/blog/emails-site-indesirables', type: 'article' } };

const article = {
 title,
 slug: 'emails-site-indesirables',
 eyebrow: 'E-mails · Formulaire · Délivrabilité',
 date: '2026-12-15',
 intro: 'Un client vous dit qu’il vous a écrit via votre site, mais vous n’avez rien reçu. Vos devis envoyés par e-mail restent sans réponse. Souvent, le site et la messagerie fonctionnent : ce sont les e-mails qui finissent dans les indésirables, chez vous ou chez vos clients. La cause la plus fréquente tient en trois sigles, SPF, DKIM et DMARC. Voici ce qu’ils veulent dire, et comment vérifier votre domaine en cinq minutes.',
 sections: [
  { heading: 'Le vrai problème : prouver que l’e-mail vient bien de vous', paragraphs: [
   'N’importe qui peut envoyer un e-mail en affichant l’adresse contact@votre-entreprise.fr comme expéditeur. C’est ce qu’utilisent les escrocs pour l’hameçonnage. Pour s’en protéger, les messageries comme Gmail, Outlook ou Yahoo vérifient que l’e-mail a bien été envoyé avec l’autorisation du domaine.',
   'Si votre domaine ne fournit pas ces preuves, vos e-mails ressemblent à ceux d’un imposteur. Ils sont alors classés en indésirables, voire refusés. Cela concerne les e-mails que vous écrivez, mais aussi ceux envoyés automatiquement par le formulaire de contact de votre site.',
   'Depuis 2024, Gmail et Yahoo exigent ces réglages pour les expéditeurs qui envoient beaucoup d’e-mails, et en tiennent compte pour tous les autres. Ce qui était une bonne pratique est devenu une condition pour que vos messages arrivent.'
  ]},
  { heading: 'SPF, DKIM et DMARC en une image', paragraphs: [
   'Imaginez une lettre officielle. Le SPF est la liste des facteurs autorisés à livrer le courrier de votre entreprise : votre domaine déclare quels serveurs ont le droit d’envoyer des e-mails en son nom, par exemple ceux de votre messagerie et de votre formulaire de contact.',
   'Le DKIM est le cachet de cire sur l’enveloppe. Chaque e-mail porte une signature qui prouve qu’il vient bien de votre domaine et qu’il n’a pas été modifié en route.',
   'Le DMARC est la consigne donnée au destinataire : « si un e-mail à mon nom ne passe pas les contrôles, mets-le de côté ou rejette-le, et envoie-moi un rapport ». Il relie les deux premiers et vous informe des envois frauduleux.'
  ]},
  { heading: 'Vérifier votre domaine en 5 minutes', paragraphs: [
   'Le test le plus simple est gratuit : rendez-vous sur mail-tester.com, envoyez un e-mail depuis votre adresse professionnelle à l’adresse affichée, puis consultez le résultat. Vous obtenez une note sur 10 et la liste de ce qui manque.',
   'Faites le même test avec votre formulaire de contact : remplissez-le comme un client et vérifiez où arrive l’e-mail, dans la boîte de réception ou dans les indésirables. Répétez-le avec une adresse Gmail et une adresse Outlook, qui ne réagissent pas toujours de la même façon.',
   'Une note inférieure à 8 ou un e-mail de formulaire classé en indésirables signifie qu’un réglage manque presque à coup sûr.'
  ]},
  { heading: 'Comment corriger les réglages', paragraphs: [
   'SPF, DKIM et DMARC sont trois lignes de texte, appelées enregistrements TXT, à ajouter dans la zone DNS de votre nom de domaine, chez votre registrar comme OVH, Ionos ou Gandi. Il ne faut pas inventer leurs valeurs : c’est votre fournisseur de messagerie qui vous les donne, par exemple Google Workspace, Microsoft 365 ou l’hébergeur de vos e-mails.',
   'Si votre formulaire de contact passe par un service d’envoi, ce service doit lui aussi être autorisé dans votre SPF et disposer de sa propre signature DKIM. C’est l’oubli le plus courant, et la raison pour laquelle les demandes de devis se perdent.',
   'Pour le DMARC, commencez par une consigne souple qui ne bloque rien et sert seulement à recevoir des rapports, puis durcissez-la quand tout fonctionne. Attention : il ne doit exister qu’un seul enregistrement SPF par domaine. En ajouter un deuxième au lieu de compléter le premier casse les deux.'
  ]},
  { heading: 'Les autres causes à vérifier', paragraphs: [
   'Une adresse d’expéditeur gratuite : envoyer vos devis depuis une adresse Gmail ou Hotmail personnelle inspire moins confiance qu’une adresse à votre nom de domaine, et vous expose davantage aux filtres.',
   'Un formulaire sans protection : un formulaire de contact attaqué par des robots peut envoyer des centaines de faux messages depuis votre domaine et dégrader sa réputation. Une protection anti-robots discrète évite ce problème sans gêner vos visiteurs.',
   'Des e-mails trop chargés : un message composé uniquement d’une grande image, avec beaucoup de liens ou une pièce jointe lourde, est plus souvent classé en indésirables. Un texte simple avec un seul lien passe mieux.'
  ]},
  { heading: 'À vérifier lors de la création ou de la refonte de votre site', paragraphs: [
   'Ces réglages sont souvent oubliés au moment de la mise en ligne, parce qu’ils ne se voient pas sur le site. Lors d’une [refonte](/blog/refonte-site-internet) ou d’une création, demandez à votre prestataire de tester le formulaire en conditions réelles et de vérifier SPF, DKIM et DMARC avant la livraison.',
   'C’est aussi une question à poser avant de signer : notre article sur le [choix d’un créateur de site à Strasbourg](/blog/choisir-createur-site-internet-strasbourg) rassemble les autres points à vérifier.'
  ]}
 ],
 conclusion: 'Un site qui ne transmet pas ses demandes de contact vous fait perdre des clients sans que vous le sachiez. Testez votre domaine et votre formulaire sur mail-tester.com, faites ajouter SPF, DKIM et DMARC si besoin, puis refaites le test : quelques minutes suffisent pour savoir si vos e-mails arrivent.'
};

export default function Page() { return <BlogArticle article={article} />; }
