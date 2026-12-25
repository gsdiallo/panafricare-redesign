
import { PROGRAMS, THEMES, COUNTRIES, METHODS, INDICATORS, FAQ, LEGACY } from './site-data.mjs';
import { icon, img, esc, pageHero } from './layout.mjs';
import { boardHtml, capacityHtml, partnershipHtml } from './content-supplements.mjs';
import { methodsGrid, legacyGrid, quickGive } from './home.mjs';
import { ctaBand } from './pages-core.mjs';

const mail = (subject) => 'mailto:contact@panafricare.org?subject=' + encodeURIComponent(subject);

function anchorBar(label, items) {
  return `<nav class="anchor-bar" aria-label="${label}">
    <div class="container anchor-bar__inner">
      <span class="anchor-bar__label">Accéder à</span>
      ${items.map(it => `<a href="#${it.href}">${it.label}</a>`).join('\n')}
    </div>
  </nav>`;
}

const LEADERS = [
  { name: 'Gorgui Diallo', initials: 'GD', role: 'Président-directeur général (CEO)', bio: 'Plus de 25 ans d’expérience en développement en Afrique.', lead: true },
  { name: 'Boubou Niane', initials: 'BN', role: 'Directeur pays · Sénégal', bio: 'Plus de 15 ans à Africare, dont comme Chief of Party.' },
  { name: 'Hubert Badiel', initials: 'HB', role: 'Directeur pays · Burkina Faso', bio: '19 ans en développement économique et en réponses aux urgences.' },
  { name: 'Dr Patrick Adah', initials: 'PA', role: 'Directeur pays · Nigeria', bio: 'Plus de 25 ans dans les projets de développement, dont 20 ans sur le paludisme et les maladies infectieuses.' },
  { name: 'Dominic Godana', initials: 'DG', role: 'Représentant pays · Kenya', bio: 'Chief of Party du projet « Improved Approach to Community Based Nutrition in Turkana ».' },
  { name: 'Dr Peter Wirsiy', initials: 'PW', role: 'Directeur pays · Angola', bio: 'Auteur ou coauteur d’études sur la nutrition, l’eau, l’assainissement, la vaccination et l’onchocercose.' },
  { name: 'James Machikicho', initials: 'JM', role: 'Directeur pays · Zimbabwe', bio: 'Plus de 20 ans dans la recherche et le développement.' }
];

export function agirPage() {
  const hero = pageHero({
    eyebrow: 'Agir avec nous',
    title: 'Votre élan.<br><em>Notre terrain commun.</em>',
    lede: 'Donner, partager vos compétences, ouvrir votre réseau : il y a mille façons d’avancer avec les communautés. Choisissez celle qui vous ressemble — nous ferons le reste ensemble.',
    pageName: 'Agir avec nous',
    pagePath: '03'
  });

  const ways = [
    {
      id: 'partenariat', num: '01', icon: 'link', label: 'Entreprise · Fondation · Institution', title: 'Devenir partenaire',
      text: 'Vous partagez notre conviction que les solutions les plus solides naissent avec les communautés. Construisons une alliance qui produit des résultats mesurables, pas seulement une belle annonce.',
      points: ['Mécénat et cofinancement de programmes', 'Partage de compétences et d’expertises', 'Projets co-construits autour d’objectifs communs'],
      cta: 'Proposer un partenariat', subject: 'Proposition de partenariat — PanAfricare'
    },
    {
      id: 'benevolat', num: '02', icon: 'users', label: 'Temps · Compétences · Réseau', title: 'S’engager avec nous',
      text: 'Le changement a besoin de compétences et de temps. Partagez un savoir-faire, accompagnez un groupe, ouvrez votre réseau. Nous construirons une contribution utile, respectueuse et cadrée.',
      points: ['Mentorat et transmission de savoir-faire', 'Appui à la gestion ou à la communication', 'Mise en relation avec des partenaires'],
      cta: 'Proposer votre soutien', subject: 'Je souhaite m’engager avec PanAfricare'
    },
    {
      id: 'carrieres', num: '03', icon: 'spark', label: 'Équipes · Terrain · Dakar', title: 'Travailler avec nous',
      text: 'Vous cherchez à mettre vos talents au service des communautés ? Écrivez-nous : nous serons heureux de découvrir votre parcours. Cette maquette ne publie pas encore de liste de postes.',
      points: ['Santé, nutrition et sécurité alimentaire', 'Eau, hygiène et assainissement', 'Suivi-évaluation, partenariats et gestion de projet'],
      cta: 'Envoyer une candidature spontanée', subject: 'Candidature spontanée — PanAfricare'
    }
  ];

  const waysHtml = ways.map(w => `<article class="way-card" id="${w.id}" data-reveal>
    <div class="way-card__top"><span class="way-card__num">${w.num}</span><span class="way-card__icon" aria-hidden="true">${icon(w.icon)}</span></div>
    <p class="way-card__tag">${w.label}</p>
    <h3>${w.title}</h3>
    <p class="way-card__text">${w.text}</p>
    <ul class="way-card__list">${w.points.map(pt => `<li>${icon('check')}<span>${pt}</span></li>`).join('')}</ul>
    <a class="btn btn--outline btn--sm" href="${mail(w.subject)}">${w.cta} ${icon('arrow-up-right')}</a>
  </article>`).join('\n');

  const faqHtml = FAQ.map(f => `<details class="faq-item">
    <summary><span>${f.q}</span></summary>
    <div class="faq-item__answer"><p>${f.a}</p></div>
  </details>`).join('\n');

  const body = `<main id="contenu">
  ${hero}
  ${anchorBar('Accéder aux façons d’agir', [{ href: 'donner', label: 'Faire un don' }, { href: 'partenaires', label: 'Devenir partenaire' }, { href: 'benevolat', label: 'S’engager' }, { href: 'faq', label: 'FAQ' }])}

  <section class="section give" id="donner" aria-labelledby="give-title">
    <div class="container">
      <div class="give__grid">
        <div class="give__copy" data-reveal>
          <p class="eyebrow">Faire un don</p>
          <h2 class="h2" id="give-title">Un don régulier prolonge <em>un effort.</em></h2>
          <p>Il permet de former, d’équiper et d’accompagner dans la durée — pas seulement d’intervenir. Un don ponctuel reste précieux : il nous donne de la marge là où le besoin est immédiat.</p>
          <ul class="give__points">
            <li>${icon('check')}<span>Vous choisissez la fréquence et l’affectation de votre don.</span></li>
            <li>${icon('check')}<span>Vous pouvez vous concentrer sur un programme ou laisser l’équipe décider là où c’est le plus utile.</span></li>
            <li>${icon('check')}<span>Vos données restent les vôtres. Toujours.</span></li>
          </ul>
          <p class="give__fine">La déduction fiscale dépend de votre pays de résidence et du statut fiscal de l’organisation. Voir les questions fréquentes.</p>
        </div>
        <div data-reveal>${quickGive()}</div>
      </div>
    </div>
  </section>

  <section class="section ways" id="partenaires" aria-labelledby="ways-title">
    <div class="container">
      <header class="section-head" data-reveal>
        <div><p class="eyebrow">Aller plus loin</p><h2 class="h2" id="ways-title">D’autres façons <em>d’agir.</em></h2></div>
        <div class="section-head__side"><p>Vous n’avez pas à choisir entre le temps, les compétences et les ressources. Chaque contribution compte — à condition d’être bien accompagnée.</p></div>
      </header>
      <div class="ways-grid">${waysHtml}</div>
    </div>
  </section>

  <section class="section faq" id="faq" aria-labelledby="faq-title">
    <div class="container">
      <div class="faq__grid">
        <div class="faq__intro" data-reveal>
          <p class="eyebrow">Questions fréquentes</p>
          <h2 class="h2" id="faq-title">Vous vous demandez <em>quoi ?</em></h2>
          <p>Pas de jargon, pas de petites lignes cachées. Si votre question n’est pas ici, écrivez-nous : nous vous répondrons simplement.</p>
          <a class="link-arrow" href="${mail('Question sur les façons de soutenir PanAfricare')}">Poser une question ${icon('arrow-up-right')}</a>
        </div>
        <div class="faq__list" data-reveal>${faqHtml}</div>
      </div>
    </div>
  </section>

  <section class="contact-strip">
    <div class="container contact-strip__inner" data-reveal>
      <div>
        <p class="eyebrow eyebrow--light">Parlons-en</p>
        <h2>Une idée, une question,<br><em>une envie d’agir ?</em></h2>
      </div>
      <div class="contact-strip__details">
        <a href="mailto:contact@panafricare.org">${icon('mail')} contact@panafricare.org</a>
        <a href="tel:+221338697401">${icon('phone')} +221 33 869 74 01</a>
        <p>${icon('pin')} Villa N°8280, Sicap Sacré Coeur 1,<br>Rue SC155, Dakar, Sénégal</p>
      </div>
    </div>
  </section>
</main>`;
  return { title: 'Agir avec nous — Donner, devenir partenaire, s’engager', description: 'Soutenez PanAfricare : faites un don ponctuel ou mensuel, devenez partenaire ou engagez-vous avec nos équipes.', body };
}

export function aProposPage() {
  const hero = pageHero({
    eyebrow: 'Qui sommes-nous',
    title: 'Notre histoire est africaine.<br><em>Notre avenir, aussi.</em>',
    lede: 'Depuis plus de cinquante ans, une même conviction traverse nos équipes et nos partenaires : le changement naît de celles et ceux qui le vivent. Voici d’où nous venons — et ce qui nous fait avancer.',
    pageName: 'Qui sommes-nous',
    pagePath: '04'
  });

  const timeline = [
    { year: '1970', title: 'Africare voit le jour.', text: 'Une vocation : travailler aux côtés des communautés africaines. Cinquante ans plus tard, cet héritage représente près de 2 milliards de dollars investis dans 38 pays africains.' },
    { year: '1973 → 1990', title: 'L’ancrage s’élargit.', text: 'Tchad (1973), Burkina Faso (1974), Sénégal (1976), Nigeria (1978), Zimbabwe (1981) et Angola (1990) : six pays, des équipes et une expérience qui s’enracinent.' },
    { year: '2010', title: 'Le soja du Zimbabwe distingué.', text: 'Le projet de chaîne de valeur du soja reçoit le « Best Practice Award for Access to Markets, Nutrition and Value Chain Development » d’InterAction. Cinq ans plus tard, trois unités de transformation communautaires étaient encore actives.' },
    { year: '2020', title: 'PanAfricare, une nouvelle étape.', text: 'En juillet 2020, PanAfricare est créée à Dakar. La même année, Africare annonce l’arrêt planifié de ses opérations aux États-Unis et soutient la création de cette entité autonome. Friends of PanAfricare est constitué pour soutenir sa mission ; une grande partie des équipes vient d’Africare.' },
    { year: 'Aujourd’hui', title: 'Sept pays. Une même ambition.', text: 'Santé, nutrition, agriculture, eau, autonomisation des femmes et des jeunes : nos équipes agissent avec les communautés, pour des résultats qui durent.' }
  ];
  const timelineHtml = timeline.map(t => `<li class="timeline__item" data-reveal>
    <span class="timeline__year">${t.year}</span>
    <div class="timeline__content"><h3>${t.title}</h3><p>${t.text}</p></div>
  </li>`).join('\n');

  const countrySlugs = ['senegal','burkina-faso','tchad','nigeria','kenya','angola','zimbabwe'];
  const presence = COUNTRIES.map((c, i) => `<a class="presence-card" href="pays.html#${countrySlugs[i]}" aria-label="${c.name} : lire le portrait">
    <span class="presence-card__num">${c.num}</span>
    <span class="presence-card__name">${c.name}</span>
    <span class="presence-card__meta">${c.since ? 'Depuis ' + c.since : 'Présents'} · ${c.meta}</span>
  </a>`).join('\n');

  const body = `<main id="contenu">
  ${hero}
  ${anchorBar('Accéder aux sections de présentation', [{ href: 'histoire', label: 'Notre histoire' }, { href: 'mission', label: 'Mission' }, { href: 'effet', label: 'L’effet' }, { href: 'methode', label: 'Méthode' }, { href: 'presence', label: 'Présence' }, { href: 'gouvernance', label: 'Gouvernance' }, { href: 'direction', label: 'Direction' }])}

  <section class="section about-history" id="histoire" aria-labelledby="history-title">
    <div class="container">
      <div class="about-history__grid">
        <div class="about-history__copy" data-reveal>
          <p class="eyebrow">Notre histoire</p>
          <h2 class="h2" id="history-title">Nous ne partons pas de zéro. <em>Nous partons de chez nous.</em></h2>
          <p class="lead">PanAfricare est née en juillet 2020, à Dakar. Elle n’est pas partie d’une page blanche : elle s’est construite sur l’héritage d’Africare, fondée en 1970.</p>
          <p>Pendant un demi-siècle, Africare a travaillé dans 38 pays africains, investissant près de 2 milliards de dollars aux côtés des communautés. Aujourd’hui, PanAfricare poursuit cette expérience avec des équipes et une gouvernance africaines, en gardant la même idée directrice : les solutions les plus solides sont celles que les communautés s’approprient.</p>
          <p>Ce que nous transmettons n’est pas seulement un réseau ou une mémoire. C’est une manière de faire : écouter avant d’agir, renforcer au lieu de remplacer, et mesurer ce qui change réellement.</p>
        </div>
        <figure class="about-history__figure" data-reveal>
          ${img('swing', 'Un enfant assis sur une balançoire en bois rit, devant un mur en briques.', '')}
          <figcaption>Photo d’illustration : Git Stephen Gitau / Pexels, via la médiathèque Panafricare.</figcaption>
        </figure>
      </div>
      <blockquote class="about-quote" data-reveal>Notre héritage n’est pas un musée. <em>C’est une boîte à outils.</em></blockquote>
      <ol class="timeline" aria-label="Repères de notre histoire">${timelineHtml}</ol>
    </div>
  </section>

  <section class="section mission-manifesto" id="mission" aria-labelledby="about-mission-title">
    <div class="container">
      <header class="section-head" data-reveal>
        <div><p class="eyebrow">Ce qui nous guide</p><h2 class="h2" id="about-mission-title">Une mission claire. <em>Une vision commune.</em></h2></div>
      </header>
      <div class="about-guide">
        <article class="about-guide__card about-guide__card--wide" data-reveal>
          <p class="eyebrow">Notre mission</p>
          <p class="about-guide__statement">Améliorer la santé et l’agriculture et renforcer les capacités des communautés africaines, au bénéfice des générations présentes et futures.</p>
        </article>
        <article class="about-guide__card about-guide__card--sun" data-reveal>
          <p class="eyebrow">Notre vision</p>
          <p class="about-guide__statement">Des communautés en meilleure santé, plus productives et plus résilientes.</p>
        </article>
        <article class="about-guide__card about-guide__card--plain" data-reveal>
          <p class="eyebrow">Ce qui nous tient</p>
          <ul class="value-list">
            <li><strong>La dignité.</strong> Les personnes ne sont pas des bénéficiaires : elles sont parties prenantes.</li>
            <li><strong>L’équité.</strong> Une attention particulière aux femmes, aux jeunes et aux plus vulnérables.</li>
            <li><strong>La redevabilité.</strong> Documenter, apprendre, rendre compte — même quand c’est inconfortable.</li>
          </ul>
        </article>
      </div>
    </div>
  </section>

  <section class="section effect" id="effet" aria-labelledby="about-effect-title">
    <div class="container">
      <div class="effect__grid">
        <div class="effect__copy" data-reveal>
          <p class="eyebrow eyebrow--light">L’effet PanAfricare</p>
          <h2 class="h2" id="about-effect-title">Le battement d’aile est chaotique. <em>Notre effet, lui, est constructif.</em></h2>
          <p class="effect__lead">Notre travail ne commence pas par une solution toute faite. Il commence par une conversation, une écoute, un diagnostic partagé avec celles et ceux qui vivent le quotidien.</p>
          <p>Puis quelque chose circule : une compétence s’installe, une pratique se transmet, un voisin s’y met. Comme dans un tissage, chaque fil renforce l’autre. C’est ce que nous appelons l’effet PanAfricare : un changement qui se prolonge après le départ des équipes.</p>
          <a class="link-arrow" href="ressources.html#effet">Comprendre l’effet en trois étapes ${icon('arrow-right')}</a>
        </div>
        <ol class="effect-loop" aria-label="Les trois temps de l’effet PanAfricare">
          <li class="effect-step"><span class="effect-step__num" aria-hidden="true">01</span><div><h3>Écouter.</h3><p>Évaluations participatives, dialogue avec les habitants, les chefs coutumiers et religieux, les entreprises locales : nous partons des priorités partagées.</p></div></li>
          <li class="effect-step"><span class="effect-step__num" aria-hidden="true">02</span><div><h3>Renforcer.</h3><p>Formation, démonstration, apprentissage par les pairs : les connaissances restent dans les mains de celles et ceux qui les utiliseront demain.</p></div></li>
          <li class="effect-step"><span class="effect-step__num" aria-hidden="true">03</span><div><h3>Transmettre.</h3><p>Les personnes formées deviennent formateurs, les voisins adoptent les pratiques et les initiatives continuent de grandir après le projet.</p></div></li>
        </ol>
      </div>
    </div>
  </section>

  <section class="section about-method" id="methode" aria-labelledby="about-method-title">
    <div class="container">
      <header class="section-head" data-reveal>
        <div><p class="eyebrow">Notre méthode</p><h2 class="h2" id="about-method-title">La méthode avant <em>les slogans.</em></h2></div>
        <div class="section-head__side"><p>Quatre leviers traversent tous nos programmes. Ce ne sont pas des accessoires de communication : ce sont nos règles de travail.</p></div>
      </header>
      ${methodsGrid()}
      ${capacityHtml}
    </div>
  </section>

  ${partnershipHtml}

  <section class="section presence" id="presence" aria-labelledby="presence-title">
    <div class="container">
      <header class="section-head" data-reveal>
        <div><p class="eyebrow">Notre présence</p><h2 class="h2" id="presence-title">Sept pays. <em>Un ancrage africain.</em></h2></div>
        <div class="section-head__side"><p>De l’Atlantique à l’océan Indien, nos équipes construisent avec les communautés, les autorités et les partenaires locaux.</p><a class="link-arrow" href="index.html#pays">Explorer la carte ${icon('arrow-up-right')}</a> · <a class="link-arrow" href="pays.html">Lire les portraits ${icon('arrow-right')}</a></div>
      </header>
      <div class="presence-grid">${presence}</div>
      <p class="presence-note">Chaque carte ouvre le portrait détaillé du pays. Les dates indiquent le début de la présence d’Africare, selon les contenus publiés par l’organisation.</p>
    </div>
  </section>

  <section class="section governance" id="gouvernance" aria-labelledby="gov-title">
    <div class="container">
      <div class="governance__grid">
        <div data-reveal>
          <p class="eyebrow">Gouvernance</p>
          <h2 class="h2" id="gov-title">Une responsabilité <em>africaine.</em></h2>
          <p class="lead">PanAfricare est une organisation africaine indépendante. Son siège est à Dakar, au plus près des équipes et des communautés qu’elle accompagne.</p>
          <p>Un conseil d’administration et une direction exécutive assurent la stratégie, la gestion des ressources et la redevabilité. Les équipes nationales et locales portent la conception, la mise en œuvre et le suivi des programmes.</p>
          <a class="link-arrow" href="${mail('Question sur la gouvernance de PanAfricare')}">Écrire à l’équipe ${icon('arrow-up-right')}</a>
        </div>
        <div class="governance__facts" data-reveal>
          <div class="gov-fact"><span class="gov-fact__num">100<small>%</small></span><p>des équipes sont africaines, selon les contenus publiés par PanAfricare.</p></div>
          <div class="gov-fact"><span class="gov-fact__num">7</span><p>pays d’intervention, avec un siège basé à Dakar, Sénégal.</p></div>
          <div class="gov-fact"><span class="gov-fact__num">1970<small>→</small></span><p>l’année de naissance d’Africare, dont PanAfricare poursuit l’héritage depuis 2020.</p></div>
        </div>
      </div>
      ${boardHtml}
    </div>
  </section>

  <section class="section leadership" id="direction" aria-labelledby="direction-title">
    <div class="container">
      <header class="section-head" data-reveal>
        <div><p class="eyebrow">Direction</p><h2 class="h2" id="direction-title">Des parcours africains. <em>Une responsabilité partagée.</em></h2></div>
        <div class="section-head__side"><p>Une équipe de direction présente sur le terrain, avec des expériences complémentaires : santé publique, recherche, gestion de programmes, développement économique et urgences.</p></div>
      </header>
      <div class="leader-grid">
        ${LEADERS.map(l => `<article class="leader-card${l.lead ? ' leader-card--lead' : ''}" data-reveal>
          <span class="leader-card__mono" aria-hidden="true">${l.initials}</span>
          <p class="leader-card__role">${l.role}</p>
          <h3>${l.name}</h3>
          <p class="leader-card__bio">${l.bio}</p>
        </article>`).join('\n')}
      </div>
      <p class="leader-note">Profils issus de la page « Leadership » publiée par l’organisation (consultée le 23 décembre 2026). Fonctions et parcours à faire confirmer avant publication ; les portraits photographiques n’ont pas été repris.</p>
    </div>
  </section>

  ${ctaBand({ eyebrow: 'La suite s’écrit maintenant', title: 'Vous voulez faire partie <em>de cette histoire ?</em>', text: 'Donner, transmettre, s’engager ou ouvrir son réseau : chaque geste compte pour que le changement prenne racine.', href: 'agir.html', button: 'Agir avec nous' })}
</main>`;
  return { title: 'Qui sommes-nous — Histoire, mission, méthode et gouvernance', description: 'PanAfricare, héritière d’Africare : notre histoire depuis 1970, notre mission, notre méthode, notre présence dans sept pays et notre gouvernance africaine.', body };
}

export function informationsPage() {
  const hero = pageHero({
    eyebrow: 'Informations & confiance',
    title: 'Des engagements clairs. <em>Des limites assumées.</em>',
    lede: 'Accessibilité, confidentialité, sauvegarde : ce que cette maquette garantit, ce que PanAfricare doit publier avant sa mise en ligne, et comment nous faire part de vos questions ou préoccupations.',
    pageName: 'Informations & confiance',
    pagePath: '05'
  });

  const body = `<main id="contenu">
  ${hero}
  ${anchorBar('Accéder aux informations', [{ href: 'accessibilite', label: 'Accessibilité' }, { href: 'confidentialite', label: 'Confidentialité' }, { href: 'sauvegarde', label: 'Sauvegarde' }, { href: 'signaler', label: 'Signaler' }, { href: 'mentions', label: 'Mentions & crédits' }])}
  <div class="info-wrap">
    <div class="container info-layout">
      <aside class="info-aside" aria-hidden="true"><span>05</span><p>Informations<br>& confiance</p><small>Dernière révision : décembre 2026</small></aside>
      <div class="info-blocks">
        <section class="info-block" id="accessibilite" aria-labelledby="accessibilite-title">
          <p class="eyebrow">01 — Accessibilité</p>
          <h2 class="h3" id="accessibilite-title">Lisible, utilisable, <em>pour toutes et tous.</em></h2>
          <p>Ce site a été conçu pour être lu et utilisé confortablement. Il propose une navigation au clavier, des libellés explicites, un lien d’évitement vers le contenu, des textes alternatifs et des contrastes soignés. Les animations sont discrètes et respectent la préférence système de réduction du mouvement.</p>
          <p>Vous pouvez adapter l’affichage à tout moment avec les préférences de lecture : texte agrandi, contraste renforcé, animations réduites. Vos choix sont mémorisés sur cet appareil, sans compte.</p>
          <button class="btn btn--forest" type="button" data-prefs-open>${icon('sliders')} Ouvrir les préférences de lecture</button>
          <h3>Nos limites, tout de suite</h3>
          <p>Cette maquette n’a pas encore fait l’objet d’un audit formel WCAG 2.2 niveau AA ni d’une recette avec des personnes en situation de handicap. C’est une étape indispensable avant sa mise en ligne. Un plan de correction accessible doit être publié, avec une date et une personne de contact.</p>
          <div class="notice"><strong>À faire avant publication :</strong> audit d’accessibilité RGAA / WCAG, tests au lecteur d’écran, vérification du contraste de toutes les combinaisons de couleurs et publication d’une déclaration d’accessibilité.</div>
        </section>

        <section class="info-block" id="confidentialite" aria-labelledby="confidentialite-title">
          <p class="eyebrow">02 — Confidentialité</p>
          <h2 class="h3" id="confidentialite-title">Vos données vous appartiennent.</h2>
          <p><strong>Cette maquette ne collecte rien.</strong> Elle ne dépose pas de cookies, n’installe aucun outil de mesure d’audience et n’envoie les formulaires vers aucun serveur. Le simulateur de don et l’inscription à la lettre d’information sont des démonstrations de parcours : aucune information saisie n’est transmise ni conservée.</p>
          <p>La seule information enregistrée dans votre navigateur est votre préférence de lecture (clé <code>paf-prefs</code> dans le stockage local). Vous pouvez l’effacer avec le bouton « Réinitialiser » du panneau de préférences ou en vidant les données du site.</p>
          <ul class="standards-list">
            <li>${icon('check')}<span><strong>Aucun traceur publicitaire ou analytique</strong> n’est présenté dans la maquette.</span></li>
            <li>${icon('check')}<span><strong>Polices et images sont servies localement</strong> : aucune requête vers un tiers pour l’affichage.</span></li>
            <li>${icon('check')}<span><strong>Les liens de contact</strong> ouvrent votre messagerie ou votre téléphone. Leur usage dépend de votre outil.</span></li>
          </ul>
          <p>Avant la mise en ligne, il faudra publier une politique de confidentialité complète : responsable de traitement, bases légales, durées de conservation, prestataires, droits des personnes et coordonnées de la personne déléguée à la protection des données, le cas échéant.</p>
          <div class="notice"><strong>À faire avant publication :</strong> choisir un hébergeur conforme, documenter les éventuels outils d’analyse, organiser la conservation et les droits d’accès, de rectification et d’effacement.</div>
        </section>

        <section class="info-block" id="sauvegarde" aria-labelledby="sauvegarde-title">
          <p class="eyebrow">03 — Sauvegarde des personnes</p>
          <h2 class="h3" id="sauvegarde-title">Ne pas nuire. <em>Protéger d’abord.</em></h2>
          <p>La protection des personnes est une responsabilité centrale de toute organisation qui travaille avec des communautés. Nous nous engageons à placer la dignité, le consentement et l’intérêt supérieur de l’enfant au cœur de nos façons de faire.</p>
          <ul class="standards-list">
            <li>${icon('check')}<span><strong>Consentement éclairé :</strong> les images, récits et données personnelles ne doivent être utilisés qu’avec une autorisation compréhensible et révocable.</span></li>
            <li>${icon('check')}<span><strong>Protection de l’enfance :</strong> aucune photo identifiable d’enfant ne devrait être publiée pour illustrer une collecte sans procédure documentée.</span></li>
            <li>${icon('check')}<span><strong>Ne pas nuire :</strong> ne pas exposer les personnes à un risque, à une stigmatisation ou à une humiliation.</span></li>
            <li>${icon('check')}<span><strong>Droit de dire non :</strong> aucune personne ne doit être conditionnée à une aide pour paraître ou témoigner.</span></li>
          </ul>
          <p class="small-note">Cette page exprime des principes pour la maquette. Elle ne remplace pas une politique de sauvegarde approuvée. La politique de PanAfricare, ses procédures et la liste des personnes référentes doivent être publiées.</p>
          <div class="notice"><strong>À faire avant publication :</strong> publier la politique de sauvegarde, organiser un canal de signalement confidentiel, former les équipes et prévoir un mécanisme de retour d’expérience.</div>
        </section>

        <section class="info-block" id="signaler" aria-labelledby="signaler-title">
          <p class="eyebrow">04 — Signaler une préoccupation</p>
          <h2 class="h3" id="signaler-title">Votre voix compte. <em>Elle doit être entendue.</em></h2>
          <p>Pour toute question, préoccupation ou signalement concernant un programme, une personne ou l’usage d’une image, contactez-nous :</p>
          <div class="signal-box">
            <a href="${mail('Préoccupation — PanAfricare (site web)')}">${icon('mail')} contact@panafricare.org</a>
            <a href="tel:+221338697401">${icon('phone')} +221 33 869 74 01</a>
            <p>${icon('pin')} Villa N°8280, Sicap Sacré Coeur 1, Rue SC155, Dakar, Sénégal</p>
          </div>
          <p><strong>Ce canal n’est pas audité.</strong> Dans cette maquette, l’adresse e-mail et le téléphone sont des voies de contact générales publiées par PanAfricare. Elles ne constituent pas encore un dispositif de signalement confidentiel, indépendant et assorti de délais de réponse garantis. Un tel dispositif doit être mis en place et clairement expliqué avant l’ouverture au public.</p>
          <p class="small-note">Ne transmettez pas de détails sensibles dans un premier message. Demandez ensuite un canal sécurisé.</p>
        </section>

        <section class="info-block" id="mentions" aria-labelledby="mentions-title">
          <p class="eyebrow">05 — Mentions légales et crédits</p>
          <h2 class="h3" id="mentions-title">Qui parle, <em>et avec quoi.</em></h2>
          <p><strong>Éditeur :</strong> PanAfricare, Dakar, Sénégal — maquette de refonte du site de l’organisation. <strong>Statut :</strong> document de travail local, non publié. Les mentions légales complètes (forme juridique, immatriculation, directeur de publication, hébergeur) restent à ajouter avant mise en ligne.</p>
          <p><strong>Photographies :</strong> images de la médiathèque PanAfricare, dont crédits Pexels, Unsplash et Shutterstock. Elles sont utilisées ici comme visuels d’illustration pour une maquette ; les licences et consentements de diffusion doivent être vérifiés avant publication. Voir le fichier CREDITS.md du dossier de livraison pour le détail.</p>
          <p><strong>Typographies :</strong> Poppins, sous licence SIL Open Font License, auto-hébergée ; Georgia (police système) pour les accents éditoriaux. <strong>Logo :</strong> logo horizontal officiel de PanAfricare, recadré et décliné en encre et blanc pour cette maquette. <strong>Carte :</strong> Natural Earth 1:110m, domaine public. <strong>Motif :</strong> création originale pour cette maquette.</p>
          <p><strong>Contenus historiques :</strong> repères d’héritage Africare issus de publications de l’organisation. Les indicateurs du tableau de bord sont des données de démonstration, signalées comme telles, et ne doivent pas être présentés comme des résultats réels.</p>
          <p class="small-note">Cette maquette a été construite entièrement en local. Elle n’inclut aucun paiement, aucun envoi de formulaire et aucun outil d’analyse.</p>
        </section>
      </div>
    </div>
  </div>
</main>`;
  return { title: 'Informations & confiance — Accessibilité, confidentialité, sauvegarde', description: 'Accessibilité, confidentialité, sauvegarde des personnes, signalement et mentions légales de la maquette de refonte de PanAfricare.', body };
}
