// PanAfricare — données éditoriales de la maquette (contenu FR)
// Les chiffres « legacy » proviennent de contenus publiés sur panafricare.org.
// Les données du tableau de bord sont des DONNÉES DE DÉMONSTRATION (voir README).

export const THEMES = {
  health: { label: 'Santé', icon: 'heart', accent: '#B94C2C', soft: '#F8E4DB', ink: '#8A341B' },
  food: { label: 'Agriculture & nutrition', icon: 'sprout', accent: '#8B6712', soft: '#F4EACD', ink: '#68500C' },
  wash: { label: 'Eau & hygiène', icon: 'drop', accent: '#2B7387', soft: '#DEEDF1', ink: '#1D5768' },
  women: { label: 'Autonomisation des femmes', icon: 'users', accent: '#9A4566', soft: '#F4E1E9', ink: '#73364F' },
  youth: { label: 'Autonomisation des jeunes', icon: 'compass', accent: '#5A4F91', soft: '#E9E5F4', ink: '#443B72' }
};

export const NAV = [
  { label: 'Notre approche', href: 'index.html#approche', key: 'approche' },
  { label: 'Programmes', href: 'programmes.html', key: 'programmes' },
  { label: 'Où nous agissons', href: 'index.html#pays', key: 'pays' },
  { label: 'Impact & transparence', href: 'impact.html', key: 'impact' },
  { label: 'Ressources', href: 'ressources.html', key: 'ressources' },
  { label: 'Qui sommes-nous', href: 'a-propos.html', key: 'apropos' }
];

export const PROGRAMS = [
  {
    id: 'health', theme: 'health', num: '01', name: 'Santé', kicker: 'Des soins à portée de main',
    statement: 'La santé commence là où vivent les gens.',
    summary: 'Nous renforçons les soins de proximité, de la promotion de la santé à la prise en charge communautaire — pour que les familles n’aient plus à parcourir des kilomètres pour un soin essentiel.',
    paragraph: 'Notre action en santé s’appuie sur les agents et les réseaux communautaires : conseil, orientation, dépistage et référence vers les structures de soins. Nous travaillons avec les autorités sanitaires et les familles pour rendre chaque étape du parcours plus proche, plus fiable et plus équitable.',
    outcomes: ['Santé maternelle, néonatale et infantile', 'Prévention et prise en charge du paludisme', 'Vaccination et santé communautaire'],
    image: 'health', imgPos: '50% 45%',
    alt: 'Une soignante examine une enfant avec un stéthoscope dans une structure de santé.'
  },
  {
    id: 'nutrition', theme: 'food', num: '02', name: 'Nutrition', kicker: 'Bien grandir, bien manger',
    statement: 'Les 1 000 premiers jours construisent toute une vie.',
    summary: 'Nous agissons sur la qualité de l’alimentation des enfants, des femmes enceintes et allaitantes : jardins familiaux, savoir-faire culinaires, suivi de la croissance et conseils adaptés aux réalités locales.',
    paragraph: 'Nutrition et agriculture se répondent : ce qui pousse dans le jardin, ce qui arrive dans l’assiette et ce que l’on sait transmettre aux enfants. Nous combinons appui technique, démonstrations et changement de comportement pour des résultats qui se voient dans la durée.',
    outcomes: ['Jardins familiaux et diversité alimentaire', 'Démonstrations culinaires et éducation nutritionnelle', 'Suivi nutritionnel des enfants et des mères'],
    image: 'nutrition', imgPos: '50% 48%',
    alt: 'Cinq femmes récoltent ensemble des légumes verts dans un jardin communautaire.'
  },
  {
    id: 'agriculture', theme: 'food', num: '03', name: 'Agriculture & sécurité alimentaire', kicker: 'Nourrir et compter',
    statement: 'Des champs qui nourrissent, des revenus qui autonomisent.',
    summary: 'Avec les producteurs et productrices, nous améliorons les pratiques agricoles, la gestion de l’eau et l’accès aux intrants et aux marchés — pour une sécurité alimentaire solide, pas seulement saisonnière.',
    paragraph: 'Semences adaptées, techniques de production, gestion durable de l’eau et des sols, liens avec les marchés : nous accompagnons les exploitants familiaux dans une agriculture plus productive et plus résiliente. L’objectif n’est pas seulement de récolter davantage, mais de sécuriser les revenus et les stocks.',
    outcomes: ['Bonnes pratiques agricoles et semences adaptées', 'Gestion durable de l’eau et des sols', 'Accès aux intrants, au crédit et aux marchés'],
    image: 'agriculture', imgPos: '48% 45%',
    alt: 'Une agricultrice prépare la terre avec une houe dans un champ de légumineuses.'
  },
  {
    id: 'wash', theme: 'wash', num: '04', name: 'Eau, hygiène et assainissement', kicker: 'L’eau, la dignité, la santé',
    statement: 'Une eau accessible, propre et gérée par la communauté.',
    summary: 'Réhabiliter les points d’eau, promouvoir l’hygiène et l’assainissement, renforcer les comités de gestion : nous réduisons les maladies évitables en faisant de l’eau une réussite collective.',
    paragraph: 'Un forage qui tombe en panne, une latrine qui n’est plus utilisée, un robinet que personne ne surveille : l’accès ne suffit pas. Nous travaillons les compétences, les règles de gestion et les comportements autour de l’eau pour que le service dure et protège la santé.',
    outcomes: ['Réhabilitation et suivi des points d’eau', 'Hygiène et assainissement à l’école et au village', 'Comités de gestion et mobilisation communautaire'],
    image: 'wash', imgPos: '55% 42%',
    alt: 'Sept jeunes filles portent bidons et bassines, debout dans une plaine aride.'
  },
  {
    id: 'women', theme: 'women', num: '05', name: 'Autonomisation des femmes', kicker: 'Le pouvoir d’agir',
    statement: 'Quand les femmes avancent, toute la communauté progresse.',
    summary: 'Le leadership, l’alphabétisation, les compétences commerciales et l’accès aux marchés : nous renforçons le pouvoir économique et la voix des femmes dans leurs communautés.',
    paragraph: 'Nous partons de leurs savoir-faire et de leurs priorités. Groupes de femmes, espaces d’échange, alphabétisation fonctionnelle, gestion financière et accès aux marchés : chaque appui vise à transformer une activité en revenu stable et une voix en décision partagée.',
    outcomes: ['Leadership et participation aux décisions', 'Alphabétisation et compétences de gestion', 'Accès au crédit, aux marchés et aux opportunités'],
    image: 'women', imgPos: '50% 35%',
    alt: 'Une commerçante dispose des tomates fraîches sur un étal de marché.'
  },
  {
    id: 'youth', theme: 'youth', num: '06', name: 'Autonomisation des jeunes', kicker: 'La prochaine génération',
    statement: 'Les jeunes ne sont pas l’avenir. Ils en sont déjà les artisans.',
    summary: 'Compétences pour les systèmes agroalimentaires, mentorat, entrepreneuriat et engagement civique : nous appuyons la génération qui transforme déjà son territoire.',
    paragraph: 'Nous relions les jeunes aux formations, aux compétences et aux opportunités de leur filière. Mentors, pairs éducateurs, projets collectifs : l’accompagnement fait grandir leur indépendance économique et leur capacité à agir sur les décisions qui les concernent.',
    outcomes: ['Compétences vertes et employabilité', 'Mentorat et entrepreneuriat', 'Engagement civique, santé et leadership'],
    image: 'youth', imgPos: '50% 38%',
    alt: 'Une jeune femme en tablier de jardinage tient un pot dans une serre.'
  }
];

export const COUNTRIES = [
  { code: 'SEN', num: '01', name: 'Sénégal', since: '1976', meta: 'Siège · Dakar', lon: -14.6, lat: 14.5,
    summary: 'Notre siège est à Dakar. Nous renforçons le dépistage et le suivi communautaire du paludisme, la nutrition des enfants de 0 à 5 ans et des femmes enceintes, et l’accès alimentaire des ménages vulnérables.',
    focus: ['Paludisme', 'Nutrition', 'Bons alimentaires'] },
  { code: 'BFA', num: '02', name: 'Burkina Faso', since: '1974', meta: 'Sahel · résilience', lon: -1.7, lat: 12.4,
    summary: 'Présents dans plus de 28 provinces, nous travaillons la sécurité alimentaire, l’eau et l’assainissement, la nutrition et la résilience des communautés du Sahel.',
    focus: ['Sécurité alimentaire', 'Eau & assainissement', 'Résilience'] },
  { code: 'TCD', num: '03', name: 'Tchad', since: '1973', meta: 'Bureau à N’Djamena', lon: 18.6, lat: 15.5,
    summary: 'Le bureau de N’Djamena a ouvert en 1983. Nous appuyons l’agriculture, la santé, l’eau et l’autonomisation des femmes, notamment par la valorisation des déchets organiques en compost.',
    focus: ['Agriculture', 'Santé', 'Compost & déchets'] },
  { code: 'NGA', num: '04', name: 'Nigeria', since: '1978', meta: 'Le plus vaste réseau', lon: 8.9, lat: 9.1,
    summary: 'Présente au Nigeria depuis 1978, l’organisation y déploie la santé, la nutrition, la protection de l’enfance, l’agriculture et l’autonomisation des jeunes, dont Power Forward, qui mobilise le basket-ball comme levier de leadership.',
    focus: ['Santé & nutrition', 'Protection de l’enfance', 'Jeunes & sport'] },
  { code: 'KEN', num: '05', name: 'Kenya', since: '', meta: 'Nutrition & résilience', lon: 38.0, lat: 0.4,
    summary: 'Au Kenya, nous portons une approche communautaire de la nutrition, notamment à Turkana, et renforçons la résilience des ménages dans les zones arides et semi-arides.',
    focus: ['Nutrition', 'Résilience', 'Zones arides'] },
  { code: 'AGO', num: '06', name: 'Angola', since: '1990', meta: 'Santé de proximité', lon: 17.8, lat: -12.2,
    summary: 'Depuis 1990, nous renforçons la santé des familles, la nutrition, la lutte contre le paludisme et la polio, et l’accès à l’eau, à l’hygiène et à l’assainissement.',
    focus: ['Paludisme & polio', 'Nutrition', 'Eau & hygiène'] },
  { code: 'ZWE', num: '07', name: 'Zimbabwe', since: '1981', meta: 'Filières qui durent', lon: 29.9, lat: -18.9,
    summary: 'Agriculture, nutrition, eau et accès aux marchés : les filières locales que nous accompagnons continuent de fonctionner après la fin des projets, comme la chaîne de valeur du soja.',
    focus: ['Agriculture', 'Marchés', 'Nutrition'] }
];

export const METHODS = [
  { num: '01', icon: 'ear', label: 'Engagement communautaire', title: 'Écouter avant d’agir.',
    text: 'Diagnostics participatifs, dialogues avec les habitants et les autorités locales : ceux qui vivent les défis définissent les priorités et les solutions.' },
  { num: '02', icon: 'cap', label: 'Renforcement des capacités', title: 'Faire monter en compétences.',
    text: 'Savoir-faire, outils, organisation : nous renforçons les capacités pour que les résultats continuent de vivre quand le projet s’achève.' },
  { num: '03', icon: 'repeat', label: 'Changement porté localement', title: 'Partir de qui ils sont.',
    text: 'Langues, cultures et réalités locales guident nos approches pour installer des changements de comportement durables, jamais plaqués de l’extérieur.' },
  { num: '04', icon: 'link', label: 'Partenariats innovants', title: 'Allier pour démultiplier.',
    text: 'Secteur public, secteur privé, société civile : nous réunissons des alliances autour d’objectifs partagés et mesurables.' }
];

export const LEGACY = [
  { value: '54 667', label: 'enfants vulnérables accompagnés', context: 'Nigéria · projet CUBS OVC · 2009–2014',
    detail: '12 500 ménages soutenus, 1 081 femmes chefs de ménage formées et 511 bourses de démarrage.' },
  { value: '5 000', label: 'ménages reliés à la filière du soja', context: 'Zimbabwe · primé par InterAction en 2010',
    detail: 'Trois unités de transformation communautaires étaient encore actives cinq ans après la fin du projet.' },
  { value: '2 673 994', label: 'personnes traitées contre l’onchocercose', context: 'Tchad · campagne 1992–2003',
    detail: 'Une mobilisation de dix ans contre la cécité des rivières, portée avec les services de santé.' },
  { value: '38', label: 'pays traversés par l’héritage Africare', context: 'Africare · 1970–2020',
    detail: 'Près de 2 milliards de dollars investis en cinquante ans auprès des communautés africaines.' }
];

// DONNÉES DE DÉMONSTRATION : jeu fictif pour montrer le produit, PAS des résultats publiés.
export const INDICATORS = [
  { id: 'h1', theme: 'health', label: 'Agents de santé communautaire formés', value: 412, target: 500, unit: 'personnes' },
  { id: 'h2', theme: 'health', label: 'Ménages sensibilisés à la prévention du paludisme', value: 18400, target: 22000, unit: 'ménages' },
  { id: 'h3', theme: 'health', label: 'Femmes enceintes suivant leurs consultations prénatales', value: 3860, target: 5000, unit: 'femmes' },
  { id: 'f1', theme: 'food', label: 'Producteurs formés aux bonnes pratiques agricoles', value: 2960, target: 4000, unit: 'producteurs' },
  { id: 'f2', theme: 'food', label: 'Enfants bénéficiant d’un suivi nutritionnel', value: 6480, target: 7500, unit: 'enfants' },
  { id: 'f3', theme: 'food', label: 'Jardins familiaux fonctionnels', value: 845, target: 1000, unit: 'jardins' },
  { id: 'w1', theme: 'wash', label: 'Personnes avec accès à un point d’eau amélioré', value: 21300, target: 25000, unit: 'personnes' },
  { id: 'w2', theme: 'wash', label: 'Latrines fonctionnelles', value: 1180, target: 1500, unit: 'latrines' },
  { id: 'w3', theme: 'wash', label: 'Clubs scolaires d’hygiène actifs', value: 96, target: 120, unit: 'clubs' },
  { id: 'fe1', theme: 'women', label: 'Femmes formées au leadership et à la gestion', value: 1720, target: 2000, unit: 'femmes' },
  { id: 'fe2', theme: 'women', label: 'Groupes de femmes accompagnés', value: 168, target: 200, unit: 'groupes' },
  { id: 'fe3', theme: 'women', label: 'Femmes ayant accédé à un service financier', value: 1240, target: 1800, unit: 'femmes' },
  { id: 'j1', theme: 'youth', label: 'Jeunes formés à une activité génératrice de revenus', value: 890, target: 1200, unit: 'jeunes' },
  { id: 'j2', theme: 'youth', label: 'Jeunes accompagnés par un mentor', value: 650, target: 800, unit: 'jeunes' },
  { id: 'j3', theme: 'youth', label: 'Paires éducatrices et pairs éducateurs actifs', value: 540, target: 600, unit: 'jeunes' }
];

export const FAQ = [
  { q: 'Pourquoi parle-t-on d’héritage Africare ?', a: 'PanAfricare est née en juillet 2020, à Dakar, dans la continuité d’Africare. Fondée en 1970, Africare a investi près de 2 milliards de dollars dans 38 pays africains pendant cinquante ans. PanAfricare poursuit cette expérience avec des équipes et une gouvernance africaines.' },
  { q: 'À quoi sert mon don ?', a: 'Votre don soutient les programmes de santé, de nutrition, d’agriculture, d’eau et d’assainissement et d’autonomisation des femmes et des jeunes. Dans la maquette, le simulateur permet de choisir une affectation ; en production, ce choix devra être relié aux besoins validés par les équipes et à un système de suivi transparent.' },
  { q: 'Puis-je donner depuis l’étranger ?', a: 'Le site est conçu pour accueillir plusieurs devises et moyens de paiement internationaux. Cette maquette fonctionne en FCFA et ne traite aucun paiement réel : le parcours de don est une démonstration.' },
  { q: 'Mon don est-il déductible des impôts ?', a: 'La déductibilité dépend de votre pays de résidence et du statut fiscal de l’organisation. Avant la mise en ligne, Panafricare doit publier ici les mentions légales et les reçus applicables. Cette page ne donne pas de conseil fiscal.' },
  { q: 'Comment signaler une préoccupation ou une atteinte à la sauvegarde ?', a: 'Écrivez à contact@panafricare.org ou appelez le +221 33 869 74 01. Dans cette maquette, ce canal n’est pas encore un dispositif de signalement confidentiel audité : sa mise en place, avec des délais de réponse et une procédure documentée, doit être validée avant l’ouverture au public.' }
];
