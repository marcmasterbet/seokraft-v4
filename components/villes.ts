/**
 * Pages locales « Création de site internet à [ville] ».
 * Chaque ville a son propre texte (contexte local réel, entreprises visées, villes voisines) :
 * jamais un même texte où seul le nom change.
 */
export type Ville = {
 slug: string;
 nom: string;
 /** « à Obernai », « à Illkirch-Graffenstaden » */
 a: string;
 /** temps de trajet depuis Fegersheim, pour la phrase de proximité */
 trajet: string;
 description: string;
 intro: string;
 contexte: string;
 publics: [string, string][];
 voisines: string[];
};

export const villes: Ville[] = [
 {
  slug: 'fegersheim',
  nom: 'Fegersheim',
  a: 'à Fegersheim',
  trajet: 'sur place',
  description: 'Création de site internet à Fegersheim et Ohnheim par un créateur installé dans la commune : site vitrine sur mesure, textes et référencement Google inclus.',
  intro: 'SEOKRAFT est installé à Fegersheim, rue de la Vieille Ill. Si votre entreprise est à Fegersheim, à Ohnheim ou dans les villages voisins, on peut se voir en vrai, chez vous ou autour d’un café, pour parler de votre site.',
  contexte: 'Entre Strasbourg et Erstein, Fegersheim compte de nombreux artisans, commerces et indépendants qui travaillent surtout avec une clientèle locale. Pour eux, l’enjeu n’est pas d’être vu partout en France, mais d’apparaître quand un habitant du secteur cherche leur métier sur Google. C’est exactement ce sur quoi je construis chaque site : une page claire par service, le nom de votre commune là où Google le lit, et un moyen de vous contacter en un geste depuis un téléphone.',
  publics: [
   ['Artisans du bâtiment', 'Plombiers, électriciens, menuisiers, couvreurs : un site qui montre vos chantiers et donne votre numéro tout de suite.'],
   ['Commerces de proximité', 'Horaires, accès, produits : les informations que vos clients cherchent avant de se déplacer.'],
   ['Indépendants et professions libérales', 'Un site sobre qui inspire confiance et permet de prendre rendez-vous.'],
  ],
  voisines: ['Ohnheim', 'Lipsheim', 'Eschau', 'Plobsheim', 'Geispolsheim', 'Illkirch-Graffenstaden'],
 },
 {
  slug: 'illkirch-graffenstaden',
  nom: 'Illkirch-Graffenstaden',
  a: 'à Illkirch-Graffenstaden',
  trajet: 'à une dizaine de minutes',
  description: 'Création de site internet à Illkirch-Graffenstaden pour TPE, indépendants et entreprises du Parc d’innovation : site sur mesure, textes et SEO inclus.',
  intro: 'Je suis basé à Fegersheim, à une dizaine de minutes d’Illkirch-Graffenstaden. Je crée des sites internet pour les entreprises, les indépendants et les associations de la commune, avec un seul interlocuteur du premier rendez-vous à la mise en ligne.',
  contexte: 'Illkirch-Graffenstaden réunit des profils très différents : commerces et artisans du centre et de Graffenstaden, et entreprises de services ou de technologie autour du Parc d’innovation. Les uns ont besoin d’être trouvés par les habitants du sud de l’Eurométropole, les autres de rassurer des clients professionnels qui comparent plusieurs prestataires. Dans les deux cas, le site doit dire en quelques secondes ce que vous faites, pour qui, et comment vous joindre.',
  publics: [
   ['Entreprises de services et start-up', 'Un site qui explique clairement votre offre à des clients professionnels exigeants.'],
   ['Artisans et commerçants', 'Être trouvé par les habitants d’Illkirch, d’Ostwald et de Geispolsheim qui cherchent votre métier.'],
   ['Associations', 'Présenter vos activités, vos horaires et faciliter les inscriptions.'],
  ],
  voisines: ['Ostwald', 'Geispolsheim', 'Lingolsheim', 'Eschau', 'Fegersheim', 'Strasbourg Neudorf'],
 },
 {
  slug: 'erstein',
  nom: 'Erstein',
  a: 'à Erstein',
  trajet: 'à environ un quart d’heure',
  description: 'Création de site internet à Erstein et dans le Ried : site vitrine sur mesure pour artisans, commerces et indépendants, textes et référencement Google inclus.',
  intro: 'Depuis Fegersheim, je suis à environ un quart d’heure d’Erstein. J’accompagne les artisans, commerçants et indépendants d’Erstein et du Ried qui veulent un site professionnel, simple à comprendre et bien placé sur Google.',
  contexte: 'Autour d’Erstein, beaucoup d’entreprises vivent du bouche-à-oreille et n’ont jamais eu de site, ou un site fait il y a des années qui ne s’affiche pas bien sur téléphone. Or vos futurs clients, eux, vérifient sur Google avant d’appeler. Un site récent, rapide et qui cite les communes où vous intervenez (Erstein, Benfeld, Gerstheim…) vous fait apparaître au bon moment, face à des concurrents souvent moins bien présentés.',
  publics: [
   ['Artisans qui interviennent dans le secteur', 'Une page par service et la liste des communes couvertes, pour être trouvé dans tout le Ried.'],
   ['Commerces et restaurants', 'Horaires, menu ou produits, accès : l’essentiel visible tout de suite.'],
   ['Entreprises qui refont leur site', 'Moderniser un site daté sans perdre la place déjà acquise sur Google.'],
  ],
  voisines: ['Benfeld', 'Gerstheim', 'Hindisheim', 'Nordhouse', 'Osthouse', 'Fegersheim'],
 },
 {
  slug: 'obernai',
  nom: 'Obernai',
  a: 'à Obernai',
  trajet: 'à une vingtaine de minutes',
  description: 'Création de site internet à Obernai pour gîtes, restaurants, viticulteurs, commerces et artisans : site sur mesure, textes et référencement Google inclus.',
  intro: 'Basé à Fegersheim, à une vingtaine de minutes d’Obernai, je crée des sites internet pour les professionnels d’Obernai et du piémont des Vosges, avec des textes rédigés pour vos clients et pour Google.',
  contexte: 'Obernai attire toute l’année des visiteurs venus de France et d’ailleurs, sur la route des vins d’Alsace. Pour un gîte, un restaurant, un viticulteur ou une boutique, le site est souvent le premier contact avec un client qui ne connaît pas encore la ville. Il doit donner envie, rassurer et permettre de réserver ou d’appeler sans chercher, sur téléphone d’abord. Pour les artisans et les entreprises locales, l’enjeu est différent : être trouvé par les habitants d’Obernai, de Rosheim ou de Barr.',
  publics: [
   ['Hébergements et gîtes', 'Photos, équipements, accès et réservation directe, pour dépendre moins des plateformes.'],
   ['Restaurants, viticulteurs et boutiques', 'Un site qui donne envie de venir et répond aux questions avant la visite.'],
   ['Artisans et entreprises locales', 'Apparaître quand on cherche votre métier à Obernai et alentour.'],
  ],
  voisines: ['Rosheim', 'Barr', 'Bernardswiller', 'Krautergersheim', 'Bischoffsheim', 'Niedernai'],
 },
 {
  slug: 'molsheim',
  nom: 'Molsheim',
  a: 'à Molsheim',
  trajet: 'à une vingtaine de minutes',
  description: 'Création de site internet à Molsheim et à l’entrée de la vallée de la Bruche : site vitrine sur mesure, textes et référencement Google inclus.',
  intro: 'Je suis installé à Fegersheim, à une vingtaine de minutes de Molsheim. Je réalise des sites internet pour les entreprises, artisans et commerçants de Molsheim, de Mutzig et de l’entrée de la vallée de la Bruche.',
  contexte: 'Molsheim est un bassin d’activité à part entière, avec ses industries, ses sous-traitants, ses artisans et ses commerces du centre historique. Beaucoup d’entreprises du secteur travaillent avec des clients qui les comparent en ligne avant de demander un devis. Un site qui présente clairement vos savoir-faire, vos réalisations et votre zone d’intervention vous permet d’être choisi plutôt que d’être simplement trouvé.',
  publics: [
   ['PME et sous-traitants', 'Présenter vos métiers et vos références à des clients professionnels.'],
   ['Artisans du bâtiment', 'Montrer vos chantiers et couvrir Molsheim, Mutzig, Dorlisheim et la vallée.'],
   ['Commerces du centre', 'Horaires, produits, accès : ce que vos clients vérifient avant de venir.'],
  ],
  voisines: ['Mutzig', 'Dorlisheim', 'Dachstein', 'Ernolsheim-Bruche', 'Avolsheim', 'Rosheim'],
 },
];

export const villeBySlug = (slug: string) => villes.find((v) => v.slug === slug);
