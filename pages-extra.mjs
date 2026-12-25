// PanAfricare — pages d’approfondissement (ressources, pays, contact)
// Contenus reformulés depuis les pages historiques publiées par PanAfricare / Africare.
import { COUNTRIES, THEMES } from './site-data.mjs';
import { icon, pageHero } from './layout.mjs';
import { ctaBand } from './pages-core.mjs';

function anchorBar(label, items) {
  return `<nav class="anchor-bar" aria-label="${label}">
    <div class="container anchor-bar__inner">
      <span class="anchor-bar__label">Accéder à</span>
      ${items.map(i => `<a href="#${i.href}">${i.label}</a>`).join('\n')}
    </div>
  </nav>`;
}

const mail = subject => `mailto:contact@panafricare.org?subject=${encodeURIComponent(subject)}`;

/* ------------------------------------------------------------------ */
/* Ressources                                                          */
/* ------------------------------------------------------------------ */

const GLOSSARY = [
  {
    icon: 'wheat', soft: THEMES.food.soft, ink: THEMES.food.ink,
    title: 'Nutrition',
    text: 'Les 1 000 premiers jours — de la grossesse aux deux ans — pèsent sur la santé, l’apprentissage et la productivité futurs. Jardins familiaux, démonstrations culinaires, suivi nutritionnel : nous agissons sur la qualité de l’alimentation, pas seulement sur sa quantité.',
    href: 'programmes.html#nutrition'
  },
  {
    icon: 'sprout', soft: THEMES.food.soft, ink: THEMES.food.ink,
    title: 'Agriculture & sécurité alimentaire',
    text: 'La sécurité alimentaire ne se résume pas à produire plus. Semences adaptées, gestion de l’eau et des sols, réduction des pertes après récolte, accès aux marchés : nous accompagnons les familles pour rendre les récoltes plus régulières et les revenus plus stables.',
    href: 'programmes.html#agriculture'
  },
  {
    icon: 'heart', soft: THEMES.health.soft, ink: THEMES.health.ink,
    title: 'Santé',
    text: 'La santé commence dans les villages. Les agents et réseaux communautaires conseillent, orientent, dépistent et réfèrent. Notre objectif : des soins proches et fiables, de la vaccination et de la santé maternelle à la lutte contre le paludisme, le VIH, la tuberculose et la polio.',
    href: 'programmes.html#health'
  },
  {
    icon: 'users', soft: THEMES.women.soft, ink: THEMES.women.ink,
    title: 'Autonomisation des femmes',
    text: 'Quand une femme décide, les revenus, la nutrition et la santé des enfants s’en ressentent. Leadership, alphabétisation, compétences de gestion, accès au crédit et aux marchés : nous renforçons le pouvoir économique et la voix des femmes dans leurs communautés.',
    href: 'programmes.html#women'
  },
  {
    icon: 'compass', soft: THEMES.youth.soft, ink: THEMES.youth.ink,
    title: 'Autonomisation des jeunes',
    text: 'Les jeunes sont déjà des acteurs du changement. Compétences agricoles et entrepreneuriales, mentorat, santé et engagement civique : nous ouvrons des espaces où les jeunes prennent la parole et construisent leurs solutions.',
    href: 'programmes.html#youth'
  },
  {
    icon: 'drop', soft: THEMES.wash.soft, ink: THEMES.wash.ink,
    title: 'Eau, hygiène et assainissement',
    text: 'L’eau potable sauve des vies — si elle reste accessible, si les mains se lavent, si l’installation dure. Réhabilitation des points d’eau, latrines, comités de gestion et promotion de l’hygiène : nous travaillons toute la chaîne.',
    href: 'programmes.html#wash'
  }
];

const CHARTE = [
  { icon: 'eye', title: 'Distinguer le résultat de l’activité.', text: 'Une formation donnée n’est pas encore un changement de pratique. Nous publions les deux, sans les confondre.' },
  { icon: 'pin', title: 'Dater, situer, sourcer.', text: 'Chaque chiffre doit pouvoir dire où, quand et selon quelle source il a été mesuré.' },
  { icon: 'heart', title: 'Nommer les personnes avec dignité.', text: 'Pas de misérabilisme, pas de héros providentiel. Les communautés sont autrices de leur changement.' },
  { icon: 'shield', title: 'Montrer aussi ce qui n’a pas marché.', text: 'Un écart n’est pas un échec à cacher : c’est une information pour mieux faire.' }
];

const EFFET = [
  { title: 'Un geste de départ.', text: 'Un don, une formation, une semence. Le point de départ est modeste — et précisément choisi avec la communauté.' },
  { title: 'Une compétence reste.', text: 'Les personnes formées transmettent à leur tour : agents de santé, enseignants, productrices et producteurs deviennent les ressources durables de leur territoire.' },
  { title: 'L’effet se propage.', text: 'Les résultats essaiment par le voisinage, les marchés et les réseaux locaux. Le projet finit ; les capacités, elles, continuent de faire.' }
];

export function ressourcesPage() {
  const hero = pageHero({
    eyebrow: 'Ressources & idées',
    title: 'Comprendre les enjeux.<br><em>Changer la conversation.</em>',
    lede: 'Six clés pour entrer dans le sujet, un récit pour comprendre ce qui fait durer le changement, quatre règles pour en parler avec justesse. À lire, à partager, à discuter.',
    pageName: 'Ressources',
    pagePath: '06'
  });

  const cards = GLOSSARY.map((c, i) => `<article class="resource-card" data-reveal style="--soft:${c.soft};--ink:${c.ink}">
      <div class="resource-card__top">
        <span class="resource-card__num" aria-hidden="true">0${i + 1}</span>
        <span class="resource-card__icon" aria-hidden="true">${icon(c.icon)}</span>
      </div>
      <h3>${c.title}</h3>
      <p>${c.text}</p>
      <a class="link-arrow" href="${c.href}">Approfondir ${icon('arrow-right')}</a>
    </article>`).join('\n');

  const loop = EFFET.map((s, i) => `<li class="effect-step">
      <span class="effect-step__num" aria-hidden="true">0${i + 1}</span>
      <div><h3>${s.title}</h3><p>${s.text}</p></div>
    </li>`).join('\n');

  const rules = CHARTE.map(r => `<article class="pillar-card" data-reveal>
      <span class="pillar-card__icon" aria-hidden="true">${icon(r.icon)}</span>
      <h3>${r.title}</h3>
      <p>${r.text}</p>
    </article>`).join('\n');

  const anchors = anchorBar('Accéder aux ressources', [
    { href: 'comprendre', label: 'Comprendre' },
    { href: 'effet', label: 'L’effet PanAfricare' },
    { href: 'regard', label: 'Parler avec justesse' },
    { href: 'presse', label: 'Presse' }
  ]);

  const body = `<main id="contenu">
  ${hero}
  ${anchors}

  <section class="section resources" id="comprendre" aria-labelledby="resources-title">
    <div class="container">
      <header class="section-head" data-reveal>
        <div><p class="eyebrow">Les clés</p><h2 class="h2" id="resources-title">Six enjeux. <em>Six entrées en matière.</em></h2></div>
        <div class="section-head__side"><p>Des fiches courtes pour comprendre ce que nous faisons — et pourquoi chaque programme touche aux autres.</p></div>
      </header>
      <div class="resource-grid">${cards}</div>
    </div>
  </section>

  <section class="section effect" id="effet" aria-labelledby="effect-title">
    <div class="container">
      <div class="effect__grid">
        <div class="effect__copy" data-reveal>
          <p class="eyebrow eyebrow--light">L’effet PanAfricare</p>
          <h2 class="h2" id="effect-title">Le battement d’aile est chaotique.<br><em>Notre effet, lui, est constructif.</em></h2>
          <p class="effect__lead">Une formation ne s’arrête pas à la fin du stage. Un don ne s’arrête pas à la première récolte. Ce que nous soutenons, ce sont des capacités qui se transmettent.</p>
          <p>Les participants deviennent formateurs, les voisins essaient à leur tour, les coopératives tiennent après le départ des équipes. C’est pour cela que nous travaillons en réseau : relier la santé, l’agriculture, l’eau et les personnes, comme les fils d’un même tissage.</p>
          <a class="link-arrow" href="impact.html#heritage">Voir ce que notre héritage a appris ${icon('arrow-right')}</a>
        </div>
        <ol class="effect-loop" aria-label="Le cercle de l’effet PanAfricare">${loop}</ol>
      </div>
    </div>
  </section>

  <section class="section regard" id="regard" aria-labelledby="regard-title">
    <div class="container">
      <header class="section-head" data-reveal>
        <div><p class="eyebrow">Notre charte de lecture</p><h2 class="h2" id="regard-title">Parler de l’Afrique. <em>Sans raccourcis.</em></h2></div>
        <div class="section-head__side"><p>Les chiffres et les récits ne disent jamais tout. Ces quatre règles sont notre garde-fou éditorial — à transformer en charte approuvée avant publication.</p></div>
      </header>
      <div class="principles-grid">${rules}</div>
    </div>
  </section>

  <section class="section press" id="presse" aria-labelledby="press-title">
    <div class="container">
      <div class="press-panel" data-reveal>
        <div>
          <p class="eyebrow">Presse & événements</p>
          <h2 class="h2" id="press-title">Vous préparez un article <em>ou un événement ?</em></h2>
          <p>Nous pouvons partager l’expertise de nos équipes, expliquer nos approches et mettre en perspective les enjeux de santé, de nutrition et de sécurité alimentaire.</p>
        </div>
        <div class="press-panel__side">
          <p class="press-panel__note"><strong>Transparence.</strong> Le site source ne contenait pas d’actualités datées ni de communiqués récents. Cette maquette n’en invente pas : cet espace accueillera les publications dès leur mise à disposition.</p>
          <a class="link-arrow" href="${mail('Demande presse — PanAfricare')}">Écrire au point de contact presse ${icon('arrow-up-right')}</a>
          <a class="link-arrow" href="impact.html#heritage">Voir les preuves de terrain ${icon('arrow-right')}</a>
        </div>
      </div>
    </div>
  </section>

  ${ctaBand({ eyebrow: 'Passer de la lecture à l’action', title: 'Une idée vous parle ? <em>Faisons-la grandir.</em>', text: 'Partagez cette ressource, posez-nous une question ou soutenez le programme qui vous tient à cœur.', href: 'agir.html', button: 'Agir avec nous' })}
</main>`;

  return {
    title: 'Ressources & idées — Comprendre nos programmes et notre approche',
    description: 'Six fiches pour comprendre la nutrition, l’agriculture, la santé, l’eau et l’autonomisation des femmes et des jeunes. Découvrez aussi l’effet PanAfricare et notre charte éditoriale.',
    body
  };
}

/* ------------------------------------------------------------------ */
/* Portraits des pays                                                  */
/* ------------------------------------------------------------------ */

const COUNTRY_SLUG = { SEN: 'senegal', BFA: 'burkina-faso', TCD: 'tchad', NGA: 'nigeria', KEN: 'kenya', AGO: 'angola', ZWE: 'zimbabwe' };

const COUNTRY_EXTRA = {
  SEN: {
    lead: 'Africare a commencé ses activités au Sénégal en 1976. Le siège de PanAfricare se trouve à Dakar, au plus près des équipes qui travaillent sur la santé communautaire, la nutrition, le paludisme, l’agriculture et l’inclusion financière.',
    facts: [
      { label: 'Paludisme & iCCM', text: 'Lutte contre le paludisme et prise en charge intégrée des maladies de l’enfant dans 6 districts de 3 régions. L’ancien site fait état de plus de 30 000 bénéficiaires de bons alimentaires.' },
      { label: 'Prix 2012', text: 'En juillet 2012, les journées d’information sur la santé reçoivent le 3e prix de l’Association des universités francophones de santé publique pour l’outil de promotion de la santé.' },
      { label: 'PME & mentorat', text: 'Plans d’affaires, accès au crédit et mentorat des femmes enceintes : l’ancien site met en avant des succès de petites entreprises.' },
      { label: 'Sécurité alimentaire', text: 'Des bons alimentaires et un appui nutritionnel pour les ménages vulnérables, les enfants et les femmes enceintes.' }
    ],
    archive: [
      { name: 'African Regional Rainfed Agriculture Project', funder: 'DFAT (Australie)', detail: 'Burkina Faso, Mali, Niger — gestion des eaux de pluie pour l’agriculture.' },
      { name: 'Casamance Youth Agricultural Project', funder: 'OSIWA, Serve Africa', detail: 'Ziguinchor — agriculture moderne et gestion d’entreprise pour les jeunes.' },
      { name: 'Collaborative Community Based Technology to Improve Maternal & Child Health', funder: 'USAID, Norvège, BMGF, Grand Challenges Canada, DfID', detail: 'Six régions — santé maternelle et néonatale.' },
      { name: 'Community Health Project', funder: 'USAID', detail: 'ChildFund, CRS, Plan International, Enda Health, World Vision — renforcer les cases de santé.' },
      { name: 'Plan for Accelerated Action against Tuberculosis', funder: 'Fonds mondial', detail: 'Plan International, CRS, World Vision — prise en charge de la tuberculose à domicile et en case de santé.' },
      { name: 'Program to Reinforce the Fight Against Malnutrition', funder: 'Banque mondiale', detail: 'Koumpentoum — revenus et activités génératrices pour les femmes chefs de ménage.' },
      { name: 'Stop Ebola Scourge', funder: 'OSIWA', detail: 'Kédougou, Kolda, Sédhiou, Tambacounda, Ziguinchor — éducation et surveillance communautaire.' }
    ]
  },
  BFA: {
    lead: 'Notre histoire au Burkina Faso commence en 1974. Les équipes travaillent la sécurité alimentaire, l’eau, l’hygiène et l’assainissement, la nutrition et la résilience dans plus de 28 provinces.',
    facts: [
      { label: 'Rassomdé', text: 'À la fin du projet en 2010 : 30 hectares irrigués et 617 dollars de revenu hors saison par ménage. L’alimentation est couverte toute l’année et la communauté a fait face à la crise de 2012, selon l’ancien site.' },
      { label: 'Moustiquaires', text: 'En 2012, l’utilisation correcte des moustiquaires imprégnées (LLIN) a quasiment doublé.' },
      { label: 'Urgence', text: 'Plus de 1 000 personnes bénéficiaires de la réponse d’urgence : transferts et intrants, élevage, emplois pour les femmes et les jeunes, distribution alimentaire.' },
      { label: 'Voix du terrain', text: 'Ouedraogo P. Macaire, représentant de l’Union des producteurs de Tougo, figure parmi les témoignages publiés par l’organisation.' },
      { label: 'Résilience au Sahel', text: 'Sécurité alimentaire, eau, hygiène et assainissement, nutrition et réponses aux crises climatiques et sécuritaires.' }
    ],
    archive: [
      { name: 'African Regional Rainfed Agriculture Project', funder: 'DFAT', detail: 'Yatenga — récupération et conservation de l’eau avec les groupes de producteurs Naam.' },
      { name: 'Promoting Small Scale Potato Production', funder: 'US Potato Board', detail: 'Test de semences de pomme de terre.' },
      { name: 'Rapid Assistance to Pastoralists in the Sahel Region', funder: 'USAID/OFDA', detail: 'Déou (Oudalan) — appui aux systèmes pastoraux.' }
    ]
  },
  TCD: {
    lead: 'Africare s’installe au Tchad en 1973 ; le bureau de N’Djamena ouvre en 1983. PanAfricare y poursuit un travail de longue haleine sur l’agriculture, la santé, l’eau et l’autonomisation des femmes, y compris par le compostage des déchets organiques.',
    facts: [
      { label: 'Onchocercose 1992–2003', text: '2 673 994 personnes traitées dans 6 régions du sud. La campagne a contribué aux efforts d’éradication ; l’ancien site mentionne une visite de Jimmy Carter à Doba.' },
      { label: 'IEEWEP', text: 'Plus de 1 000 femmes du sud du Tchad ont vu leurs revenus augmenter en moyenne de 70 % en trois ans. Le partenariat Shea Touch (2013) valorisait des produits cosmétiques ; l’ancien site évoque le dépassement du plafond de 2 $ par jour.' },
      { label: 'Voix du terrain', text: 'Halime Outman, participante au programme IEEWEP, figure parmi les témoignages publiés par l’organisation.' },
      { label: 'Eau', text: 'Retenues d’eau et forages — surnommés les « lacs dans le désert » — pour l’abreuvement, l’usage domestique et le maraîchage.' }
    ],
    archive: [
      { name: 'Batha and Ouaddaï Food Security Initiative', funder: 'USAID', detail: 'Batha et Ouaddaï — sécurité alimentaire, santé, moyens d’existence et résilience.' },
      { name: 'IEEWEP — Initiative for the Economic Empowerment of Women Entrepreneurs', funder: 'ExxonMobil Foundation', detail: 'Logone Oriental — compétences, alphabétisation, productivité et revenus des femmes.' }
    ]
  },
  NGA: {
    lead: 'PanAfricare est présente au Nigeria depuis 1978. Les programmes couvrent la santé, la nutrition, la protection de l’enfance, l’agriculture et l’autonomisation des jeunes, dont Power Forward qui mobilise le basket-ball comme levier de leadership.',
    facts: [
      { label: 'CUBS OVC · 2009–2014', text: 'Avec USAID, Management Sciences for Health et le ministère fédéral des Affaires des femmes : 11 États, 38 organisations de la société civile et 54 667 enfants accompagnés.' },
      { label: 'Femmes & jeunes', text: '1 081 femmes chefs de ménage formées, 511 bourses de démarrage et plus de 14 000 adolescentes et aidantes formées.' },
      { label: 'Power Forward', text: '42 semaines de cursus, 300 jeunes par an (150 filles, 150 garçons), 10 écoles, 600 pairs éducateurs et 20 écoles adoptées. Le pilote avait formé 289 élèves de 14 à 17 ans.' },
      { label: 'Paludisme', text: 'L’ancien site cite 301 025 moustiquaires LLIN, 35 500 doses d’ACT et, pour PIME II, plus d’un million de personnes traitées dont plus de 317 300 enfants de moins de 5 ans.' },
      { label: 'Voix du terrain', text: 'Ifeoma Chizoba, participante au projet CUBS OVC, figure parmi les témoignages publiés par l’organisation.' }
    ],
    archive: [
      { name: 'Malaria Control Interventions for Impact', funder: 'Fonds mondial', detail: 'National Malaria Elimination Program — Edo et Delta ; 301 025 moustiquaires LLIN.' },
      { name: 'Malaria Prevention in ExxonMobil Supplier Communities (MAPS-C)', funder: 'ExxonMobil Foundation', detail: 'Akwa Ibom et Rivers — 35 500 doses d’ACT.' },
      { name: 'Power Forward', funder: 'ExxonMobil Foundation, NBA', detail: '10 écoles d’Abuja ; pilote de 289 élèves — santé, leadership et compétences de vie.' },
      { name: 'Promoting Initiative for Malaria Eradication II', funder: 'Fonds mondial, Society for Family Health', detail: 'Six États — plus d’un million de personnes traitées, dont 317 300 enfants de moins de 5 ans.' }
    ]
  },
  KEN: {
    lead: 'Au Kenya, les équipes se concentrent sur la nutrition communautaire et la résilience des ménages, en particulier à Turkana et dans les zones arides et semi-arides. Le contenu source ne précise pas de date de démarrage pour ce pays.',
    facts: [
      { label: 'Turkana', text: 'Une approche communautaire de la nutrition, pour que les enfants grandissent en bonne santé.' },
      { label: 'Zones arides', text: 'Renforcer la résilience des familles face aux chocs climatiques et alimentaires.' },
      { label: 'Partenaire de terrain', text: 'Travailler avec les structures locales et les communautés.' }
    ]
  },
  AGO: {
    lead: 'Nous sommes présents en Angola depuis 1990. Nos équipes ont poursuivi leur travail pendant et après la guerre civile, autour de la santé, de la nutrition, du paludisme, de la polio et de l’accès à l’eau, à l’hygiène et à l’assainissement.',
    facts: [
      { label: 'Polio', text: 'La polio est réapparue en 2005 après une période sans cas depuis 2001. L’ancien site signale un pic de 33 cas en 2010 et une propagation vers le Congo, la RDC et la Namibie.' },
      { label: 'Riposte depuis 2000', text: 'Au sein d’un consortium, 3 650 volontaires formés dans 6 des 12 provinces : surveillance, transport des vaccins, immunisation et orientation.' },
      { label: 'Santé de proximité', text: '72 agents de santé communautaires dans 12 quartiers ; moustiquaires (LLIN), traitement préventif intermittent pendant la grossesse (IPTp) et prise en charge précoce du paludisme.' },
      { label: 'Eau & assainissement', text: 'Améliorer l’accès à l’eau, l’hygiène et l’assainissement.' }
    ],
    archive: [
      { name: 'CORE Group Malaria Initiative', funder: 'ExxonMobil Foundation', detail: 'World Vision, Salvation Army, Caritas, Twayavoka — Cunene, Namibe, Zaire, Luanda, Uige.' },
      { name: 'Polio Eradication Project', funder: 'BMGF, USAID', detail: 'World Vision, CRS, Salvation Army — renforcer les systèmes d’immunisation.' },
      { name: 'Prevention of Mother to Child HIV Transmission in Cazenga', funder: 'Charities Aid Foundation, Positive Action Child Fund', detail: 'Cazenga (Luanda) — observance du traitement chez les femmes enceintes vivant avec le VIH.' },
      { name: 'Quipungo Malaria Community Health Workers', funder: 'ExxonMobil Foundation', detail: 'Quipungo (Huíla) — enfants de moins de 5 ans et femmes.' }
    ]
  },
  ZWE: {
    lead: 'Notre présence au Zimbabwe date de 1981. Les équipes travaillent l’agriculture, la nutrition, l’eau et l’accès aux marchés, en soutenant des filières locales qui continuent de fonctionner après la fin des projets.',
    facts: [
      { label: 'Soja 2010', text: '5 000 ménages reliés à la filière, trois unités de transformation, la machine Vita Cow et des coopératives. Le projet reçoit le « Best Practice Award for Access to Markets, Nutrition and Value Chain Development » d’InterAction en 2010.' },
      { label: 'Après le projet', text: 'Trois unités de transformation étaient encore actives cinq ans après, selon l’ancien site.' },
      { label: 'Gokwe', text: 'Le programme WASH urbain visait 24 000 habitants de Gokwe, avec DFAT et l’UNICEF.' },
      { label: 'Man Enough to Care', text: 'Engager les hommes dans la prévention et les soins du VIH.' }
    ],
    archive: [
      { name: 'Amalima', funder: 'USAID, CNFA', detail: 'Résilience aux chocs alimentaires.' },
      { name: 'Gokwe Urban WASH Programme', funder: 'DFAT, UNICEF', detail: 'Gokwe Town Council — eau et maladies liées à l’eau pour 24 000 habitants.' },
      { name: 'Improving Water, Sanitation and Hygiene in Rural Areas of Zimbabwe', funder: 'UNICEF', detail: 'Gokwe Sud et Nord, Bikita, Mhondoro Ngezi — réduire la charge de collecte de l’eau des femmes et des filles.' }
    ]
  }
};

export function paysPage() {
  const hero = pageHero({
    eyebrow: 'Où nous agissons',
    title: 'Sept pays.<br><em>Sept histoires d’ancrage.</em>',
    lede: 'De l’Atlantique à l’océan Indien, un même principe : partir de ce que les communautés savent, renforcer ce qui tient, transmettre ce qui dure. Parcourez nos portraits pays.',
    pageName: 'Où nous agissons',
    pagePath: '07'
  });

  const anchors = anchorBar('Accéder aux portraits de pays', COUNTRIES.map(c => ({ href: COUNTRY_SLUG[c.code], label: c.name })));

  const profiles = COUNTRIES.map(c => {
    const d = COUNTRY_EXTRA[c.code];
    const eyebrow = (c.since ? 'Depuis ' + c.since : 'Portrait') + ' · ' + c.meta;
    const facts = d.facts.map(f => `<li><span class="country-fact__label">${f.label}</span><p>${f.text}</p></li>`).join('\n');
    const archive = d.archive ? `<details class="country-archive">
      <summary>Programmes et bailleurs <span>${d.archive.length} · archive</span></summary>
      <ol class="country-archive__list">${d.archive.map(a => `<li><strong>${a.name}</strong><span>${a.funder} — ${a.detail}</span></li>`).join('\n')}</ol>
    </details>` : '';
    return `<article class="country-profile" id="${COUNTRY_SLUG[c.code]}" aria-labelledby="country-title-${COUNTRY_SLUG[c.code]}">
      <div class="container country-profile__inner">
        <header class="country-profile__head" data-reveal>
          <span class="country-profile__num" aria-hidden="true">${c.num}</span>
          <p class="eyebrow">${eyebrow}</p>
          <h2 class="h2" id="country-title-${COUNTRY_SLUG[c.code]}">${c.name}</h2>
          <p class="country-profile__lead">${d.lead}</p>
          <div class="country-profile__tags">${c.focus.map(f => `<span>${f}</span>`).join('')}</div>
          <a class="link-arrow" href="index.html#pays">Voir sur la carte ${icon('pin')}</a>
        </header>
        <div class="country-profile__side" data-reveal>
          <p class="country-profile__label">Repères</p>
          <ul class="country-fact-list">${facts}</ul>
          ${archive}
        </div>
      </div>
    </article>`;
  }).join('\n');

  const body = `<main id="contenu">
  ${hero}
  ${anchors}
  <div class="country-profiles">${profiles}</div>
  <div class="container"><p class="country-profiles__note">Portraits et repères repris des pages pays publiées par PanAfricare et Africare (consultées les 23 et 25 décembre 2026). Les dates indiquent le début de la présence d’Africare. Les programmes, bailleurs, chiffres et fonctions cités en archive datent pour l’essentiel de 2015–2021 : ils doivent être confirmés avant publication.</p></div>
  ${ctaBand({ eyebrow: 'Tous les pays, une même boussole', title: 'Votre territoire. <em>Votre savoir-faire.</em>', text: 'Vous souhaitez imaginer un projet avec nos équipes, partager une expertise ou approfondir un enjeu local ? Écrivez-nous.', href: 'contact.html', button: 'Parlons-en' })}
</main>`;

  return {
    title: 'Où nous agissons — Portraits du Sénégal, Burkina, Tchad, Nigeria, Kenya, Angola, Zimbabwe',
    description: 'Découvrez l’ancrage de PanAfricare dans sept pays africains : dates, priorités, programmes et repères de terrain, depuis l’héritage d’Africare.',
    body
  };
}

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

export function contactPage() {
  const hero = pageHero({
    eyebrow: 'Contact',
    title: 'Parlons-en.<br><em>Vraiment.</em>',
    lede: 'Une question, une idée, un partenariat, une préoccupation ? Choisissez le bon chemin. Nous lisons chaque message qui nous parvient.',
    pageName: 'Contact',
    pagePath: '08'
  });

  const tiles = [
    { icon: 'mail', title: 'Écrire', text: 'Pour toute question ou demande d’information.', link: 'contact@panafricare.org', href: 'mailto:contact@panafricare.org' },
    { icon: 'phone', title: 'Téléphoner', text: 'Pour joindre l’équipe du siège.', link: '+221 33 869 74 01', href: 'tel:+221338697401' },
    { icon: 'pin', title: 'Venir au siège', text: 'Villa N°8280, Sicap Sacré Coeur 1, Rue SC155, Dakar, Sénégal.', link: 'Ouvrir la carte sur OpenStreetMap', href: 'https://www.openstreetmap.org/search?query=Rue%20SC155%20Dakar' }
  ].map(t => `<article class="contact-tile" data-reveal>
      <span class="contact-tile__icon" aria-hidden="true">${icon(t.icon)}</span>
      <h3>${t.title}</h3><p>${t.text}</p>
      <a class="link-arrow" href="${t.href}"${t.href.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${t.link} ${icon(t.href.startsWith('http') ? 'arrow-up-right' : 'arrow-right')}</a>
    </article>`).join('\n');

  const subjects = [
    { title: 'Questions & informations', text: 'Découvrir un programme, comprendre notre approche, demander un échange.', cta: 'Écrire au siège', href: mail('Question générale — PanAfricare') },
    { title: 'Partenariats', text: 'Entreprise, fondation, institution ou association : imaginons une alliance utile.', cta: 'Proposer un partenariat', href: mail('Proposition de partenariat — PanAfricare') },
    { title: 'Presse & médias', text: 'Un article, une interview, une donnée à mettre en contexte ? Parlons-en.', cta: 'Écrire au point presse', href: mail('Demande presse — PanAfricare') },
    { title: 'Signalement & sauvegarde', text: 'Pour une atteinte à la dignité ou à la sécurité d’une personne, consultez d’abord nos principes et le canal de signalement.', cta: 'Voir comment signaler', href: 'informations.html#signaler' }
  ].map(s => `<article class="contact-subject" data-reveal>
      <h3>${s.title}</h3><p>${s.text}</p>
      <a class="link-arrow" href="${s.href}">${s.cta} ${icon('arrow-up-right')}</a>
    </article>`).join('\n');

  const anchors = anchorBar('Accéder aux informations de contact', [
    { href: 'coordonnees', label: 'Coordonnées' },
    { href: 'sujets', label: 'Choisir son sujet' },
    { href: 'signaler', label: 'Signaler' }
  ]);

  const body = `<main id="contenu">
  ${hero}
  ${anchors}

  <section class="section contact-main" id="coordonnees" aria-labelledby="contact-main-title">
    <div class="container contact-main__grid">
      <div data-reveal>
        <p class="eyebrow">Nous joindre</p>
        <h2 class="h2" id="contact-main-title">Un message. <em>Une vraie réponse.</em></h2>
        <p class="lead">Le siège de PanAfricare est à Dakar. Les équipes travaillent dans sept pays, avec les communautés, les autorités et les partenaires locaux.</p>
        <p>Les liens de cette page ouvrent votre messagerie ou votre téléphone : cette maquette n’envoie aucun formulaire et ne stocke aucune donnée.</p>
        <p><a class="link-arrow" href="informations.html#sauvegarde">Lire nos principes de sauvegarde des personnes ${icon('arrow-right')}</a></p>
      </div>
      <div class="contact-tiles">${tiles}</div>
    </div>
  </section>

  <section class="section contact-subjects" id="sujets" aria-labelledby="subjects-title">
    <div class="container">
      <header class="section-head" data-reveal>
        <div><p class="eyebrow">Bien choisir son canal</p><h2 class="h2" id="subjects-title">À qui s’adresse <em>votre message ?</em></h2></div>
        <div class="section-head__side"><p>Le bon interlocuteur nous aide à vous répondre mieux et plus vite. Pas sûr ? Écrivez au siège, nous transmettrons.</p></div>
      </header>
      <div class="contact-subject-grid">${subjects}</div>
      <div class="contact-note" id="signaler" data-reveal>
        <h3>Un signalement sensible ?</h3>
        <p>Ne décrivez pas de données personnelles dans un premier e-mail. Consultez la page « Informations & confiance » pour connaître les principes et le canal à activer avec l’organisation.</p>
        <a class="link-arrow" href="informations.html#signaler">Ouvrir la page de signalement ${icon('arrow-right')}</a>
      </div>
    </div>
  </section>
</main>`;

  return {
    title: 'Contact — Parlons-en vraiment',
    description: 'Contactez PanAfricare : siège à Dakar, téléphone, e-mail, partenariats, presse et signalements. Une page contact claire pour trouver le bon interlocuteur.',
    body
  };
}
