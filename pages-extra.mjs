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
      { label: '2012', text: 'Les journées d’information santé communautaire sont distinguées par un 3e prix en juillet 2012, selon le contenu publié.' },
      { label: 'Paludisme', text: 'Renforcer le dépistage et le suivi communautaire, en lien avec les services de santé.' },
      { label: 'Sécurité alimentaire', text: 'Bons alimentaires pour les ménages vulnérables, avec un appui à la nutrition des enfants et des femmes enceintes.' }
    ]
  },
  BFA: {
    lead: 'Notre histoire au Burkina Faso commence en 1974. Les équipes travaillent la sécurité alimentaire, l’eau, l’hygiène et l’assainissement, la nutrition et la résilience dans plus de 28 provinces.',
    facts: [
      { label: 'Rassomdé', text: 'Des canaux d’irrigation ont permis de développer 30 hectares de cultures ; le revenu hors saison atteint 617 dollars par ménage selon le témoignage source.' },
      { label: 'Plus de 28 provinces', text: 'Un ancrage territorial large, en lien avec les communautés, les services techniques et les autorités locales.' },
      { label: 'Résilience au Sahel', text: 'Sécurité alimentaire, WASH, nutrition et réponses aux crises climatiques et sécuritaires.' }
    ]
  },
  TCD: {
    lead: 'Africare s’installe au Tchad en 1973 ; le bureau de N’Djamena ouvre en 1983. PanAfricare y poursuit un travail de longue haleine sur l’agriculture, la santé, l’eau et l’autonomisation des femmes, y compris par le compostage des déchets organiques.',
    facts: [
      { label: '1992–2003', text: 'Campagne contre l’onchocercose : 2 673 994 personnes traitées, selon les contenus publiés.' },
      { label: 'IEEWEP', text: 'Plus de 1 000 femmes ont augmenté leurs revenus de 70 % en trois ans.' },
      { label: 'Eau', text: 'Retenues d’eau et forages pour améliorer l’accès et l’usage de l’eau.' }
    ]
  },
  NGA: {
    lead: 'PanAfricare est présente au Nigeria depuis 1978. Les programmes couvrent la santé, la nutrition, la protection de l’enfance, l’agriculture et l’autonomisation des jeunes, dont Power Forward qui mobilise le basket comme levier de leadership.',
    facts: [
      { label: '2009–2014', text: 'Le projet CUBS OVC, financé par USAID, a accompagné 54 667 enfants et 12 500 ménages.' },
      { label: 'Femmes & jeunes', text: '1 081 femmes chefs de ménage formées, 511 bourses de démarrage et plus de 14 000 adolescentes et aidantes formées.' },
      { label: 'Power Forward', text: 'Le basket comme école de leadership, de santé et de réussite pour les jeunes.' }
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
      { label: 'Depuis 2000', text: 'Au sein d’un consortium avec le ministère de la Santé, plus de 3 650 volontaires locaux ont été formés pour la surveillance et la lutte contre la polio.' },
      { label: 'Santé de proximité', text: 'Paludisme, nutrition, santé des mères et des enfants : agir au plus près des familles.' },
      { label: 'WASH', text: 'Améliorer l’accès à l’eau, l’hygiène et l’assainissement.' }
    ]
  },
  ZWE: {
    lead: 'Notre présence au Zimbabwe date de 1981. Les équipes travaillent l’agriculture, la nutrition, l’eau et l’accès aux marchés, en soutenant des filières locales qui continuent de fonctionner après la fin des projets.',
    facts: [
      { label: 'Soja 2010', text: '5 000 ménages reliés à la filière ; le projet reçoit le prix InterAction de l’innovation. Trois unités de transformation étaient encore actives cinq ans après.' },
      { label: 'Man Enough to Care', text: 'Une approche qui engage les hommes dans la santé et les soins aux enfants.' },
      { label: 'Après le projet', text: 'Les compétences et les outils restent entre les mains des acteurs locaux.' }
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
        </div>
      </div>
    </article>`;
  }).join('\n');

  const body = `<main id="contenu">
  ${hero}
  ${anchors}
  <div class="country-profiles">${profiles}</div>
  <div class="container"><p class="country-profiles__note">Portraits reformulés depuis les pages pays publiées par PanAfricare et Africare (consultées le 23 décembre 2026). Les dates indiquent le début de la présence d’Africare dans chaque pays lorsqu’elle est documentée. Ces chiffres historiques doivent être confirmés par l’organisation avant publication.</p></div>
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
