
import { PROGRAMS, THEMES, COUNTRIES, METHODS, LEGACY, INDICATORS, FAQ } from './site-data.mjs';
import { icon, img, esc, pageHero } from './layout.mjs';
import { contextHtml } from './content-supplements.mjs';
import { methodsGrid, legacyGrid, quickGive, programExplorer } from './home.mjs';

const nf = new Intl.NumberFormat('fr-FR');
const pctOf = i => Math.round((i.value / i.target) * 100);

export function ctaBand({ eyebrow = 'Passer à l’action', title, text, button = 'Agir avec nous', href = 'agir.html', donate = false }) {
  return `<section class="cta-band">
    <div class="container cta-band__inner" data-reveal>
      <div>
        <p class="eyebrow eyebrow--light">${eyebrow}</p>
        <h2 class="h2">${title}</h2>
        <p>${text}</p>
      </div>
      <a class="btn btn--sun btn--lg" href="${href}" ${donate ? 'data-donate-open' : ''}>${button} ${icon('arrow-right')}</a>
    </div>
  </section>`;
}

export function programmesPage() {
  const hero = pageHero({
    eyebrow: 'Programmes',
    title: 'Six programmes. <em>Une action intégrée.</em>',
    lede: 'De la santé communautaire à la sécurité alimentaire, nous renforçons les capacités qui permettent aux communautés de décider de leur avenir. Découvrez ce que nous faisons — et comment chaque programme rejoint les autres.',
    pageName: 'Programmes',
    pagePath: '01'
  });
  const anchors = `<nav class="anchor-bar" aria-label="Accéder aux programmes">
    <div class="container anchor-bar__inner">
      <span class="anchor-bar__label">Accéder à</span>
      ${PROGRAMS.map(p => `<a href="#${p.id}">${p.name}</a>`).join('\n')}
      <a href="#economie">Économie inclusive</a>
    </div>
  </nav>`;
  const details = PROGRAMS.map((p, i) => {
    const t = THEMES[p.theme];
    return `<article class="program-detail ${i % 2 ? 'program-detail--flip' : ''}" id="${p.id}" data-reveal style="--accent:${t.accent};--accent-ink:${t.ink};--soft:${t.soft}">
      <figure class="program-detail__media">
        ${img(p.image, p.alt, 'style="object-position:' + p.imgPos + '"')}
        <span class="program-detail__num" aria-hidden="true">${p.num}</span>
      </figure>
      <div class="program-detail__body">
        <p class="eyebrow program-detail__eyebrow"><span class="program-detail__dot" aria-hidden="true"></span>${p.num} — ${p.name}</p>
        <h2 class="h2">${p.statement}</h2>
        <p class="program-detail__kicker">${p.kicker}</p>
        <p class="program-detail__lead">${p.paragraph}</p>
        <div class="program-detail__cols">
          <div><h3>Notre réponse</h3><p>${p.summary}</p></div>
          <div><h3>Sur le terrain</h3><ul class="program-list">${p.outcomes.map(o => `<li>${icon('check')}<span>${o}</span></li>`).join('')}</ul></div>
        </div>
        <div class="program-detail__actions">
          <button class="btn btn--forest btn--sm" type="button" data-donate-open data-program="${p.id}">Soutenir ce programme ${icon('arrow-right')}</button>
          <a class="link-arrow" href="#${(PROGRAMS[i + 1] || PROGRAMS[0]).id}">Programme suivant ${icon('arrow-down')}</a>
        </div>
      </div>
    </article>`;
  }).join('\n');


  const economy = `<section class="section economy" id="economie" aria-labelledby="economy-title">
    <div class="container">
      <header class="section-head" data-reveal>
        <div><p class="eyebrow">Un levier transversal</p><h2 class="h2" id="economy-title">Le développement économique inclusif, <em>du champ au marché.</em></h2></div>
        <div class="section-head__side"><p>Ce n’est pas un septième programme : c’est un fil qui traverse nos six spécialités. Donner aux communautés les moyens de gagner leur vie de façon digne et durable change toute l’équation.</p></div>
      </header>
      <div class="economy-grid">
        <article class="economy-card" data-reveal>
          <span class="economy-card__num" aria-hidden="true">01</span>
          <span class="economy-card__icon" aria-hidden="true">${icon('sprout')}</span>
          <h3>Accès aux intrants et aux services</h3>
          <p>Des intrants agricoles performants et abordables, des pompes solaires pour l’irrigation, des services vétérinaires : nous rapprochons les producteurs des solutions qui augmentent leurs rendements.</p>
        </article>
        <article class="economy-card" data-reveal>
          <span class="economy-card__num" aria-hidden="true">02</span>
          <span class="economy-card__icon" aria-hidden="true">${icon('wheat')}</span>
          <h3>Inclusion financière</h3>
          <p>Épargne, crédit, assurance, paiement mobile : nous relions les producteurs aux services financiers et les formons à leur usage, pour qu’ils investissent dans leur activité avec confiance.</p>
        </article>
        <article class="economy-card" data-reveal>
          <span class="economy-card__num" aria-hidden="true">03</span>
          <span class="economy-card__icon" aria-hidden="true">${icon('users')}</span>
          <h3>Mentorat gradué et compétences</h3>
          <p>De l’évaluation de marché aux formateurs locaux, en passant par les coopératives et les compétences de gestion : un accompagnement qui progresse au rythme des personnes et s’appuie sur les pairs.</p>
        </article>
      </div>
      <div class="economy-band" data-reveal>
        <p>Un objectif simple : <em>que la croissance venue du terrain reste au terrain.</em></p>
        <a class="link-arrow" href="impact.html#heritage">Des résultats qui durent ${icon('arrow-right')}</a>
      </div>
    </div>
  </section>`;

  const body = `<main id="contenu">
  ${hero}
  ${anchors}
  ${contextHtml}
  <section class="section programs-detail" aria-label="Présentation détaillée des programmes">
    <div class="container">
      <div class="program-detail-list">${details}</div>
    </div>
  </section>
  ${economy}
  <section class="section crosscut" aria-labelledby="crosscut-title">
    <div class="container">
      <header class="section-head" data-reveal>
        <div><p class="eyebrow">Notre colonne vertébrale</p><h2 class="h2" id="crosscut-title">Une méthode qui relie <em>les programmes.</em></h2></div>
        <div class="section-head__side"><p>Les mêmes quatre leviers guident notre travail, du premier diagnostic à la dernière revue. Ils sont notre garantie de cohérence — et de durabilité.</p></div>
      </header>
      ${methodsGrid()}
      <div class="creed" data-reveal>
        <p class="creed__text">Un programme n’est pas une liste d’activités. <em>C’est une capacité laissée derrière soi.</em></p>
        <div class="creed__side"><a class="link-arrow" href="a-propos.html#methode">Notre approche en détail ${icon('arrow-right')}</a></div>
      </div>
    </div>
  </section>
  ${ctaBand({ title: 'Ce programme vous parle ? <em>Faites-le grandir.</em>', text: 'Votre soutien finance la formation, l’équipement et l’accompagnement de longue durée. Vous choisissez le programme que vous souhaitez renforcer.', href: 'agir.html#donner', donate: true, button: 'Je soutiens un programme' })}
</main>`;
  return { title: 'Programmes — Santé, nutrition, agriculture, eau, autonomisation', description: 'Découvrez les six programmes de PanAfricare : santé, nutrition, agriculture et sécurité alimentaire, eau et assainissement, autonomisation des femmes et des jeunes.', body };
}

export function impactPage() {
  const avg = Math.round(INDICATORS.reduce((sum, i) => sum + (i.value / i.target) * 100, 0) / INDICATORS.length);
  const at80 = INDICATORS.filter(i => i.value / i.target >= 0.8).length;
  const themeOrder = ['health', 'food', 'wash', 'women', 'youth'];
  const filters = [{ id: 'all', label: 'Tous les domaines', count: INDICATORS.length }, ...themeOrder.map(id => ({ id, label: THEMES[id].label, count: INDICATORS.filter(i => i.theme === id).length }))];
  const filterButtons = filters.map((f, i) => `<button class="filter-btn" type="button" data-dashboard-filter="${f.id}" aria-pressed="${i === 0}">${f.label} <span>${f.count}</span></button>`).join('\n');

  const cards = INDICATORS.map(i => {
    const t = THEMES[i.theme];
    const p = pctOf(i);
    return `<article class="indicator-card" data-indicator data-theme="${i.theme}" data-demo="true" data-value="${i.value}" data-target="${i.target}" data-unit="${esc(i.unit)}" data-label="${esc(i.label)}" data-id="${i.id}" data-pct="${p}" style="--accent:${t.accent};--accent-ink:${t.ink};--soft:${t.soft}">
      <div class="indicator-card__top"><span class="indicator-card__tag">${icon(t.icon)} ${t.label}</span><span class="indicator-card__id">${i.id.toUpperCase()}</span></div>
      <p class="indicator-card__label">${i.label}</p>
      <div class="indicator-card__values"><strong>${nf.format(i.value)}</strong><span>/ ${nf.format(i.target)} ${i.unit}</span></div>
      <div class="indicator-progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p}" aria-label="${esc(i.label)} : ${p} % de la cible"><span style="width:${p}%"></span></div>
      <div class="indicator-card__meta"><span><strong>${p} %</strong> de la cible</span><span class="demo-tag">Démo</span></div>
    </article>`;
  }).join('\n');

  const hero = pageHero({
    eyebrow: 'Impact & transparence',
    title: 'L’impact, <em>en clair.</em>',
    lede: 'Des résultats mesurés, une méthode publiée, des décisions traçables. Notre engagement : rendre des comptes sur ce que chaque franc CFA et chaque euro rendent possible.',
    pageName: 'Impact & transparence',
    pagePath: '02'
  });

  const pillars = [
    { icon: 'eye', title: 'Mesurer ce qui change.', text: 'Chaque programme définit ses indicateurs avec les communautés et les partenaires. Nous suivons les résultats, pas seulement les activités.' },
    { icon: 'repeat', title: 'Apprendre en continu.', text: 'Les revues régulières transforment les constats en décisions. Chaque leçon apprise nourrit le programme suivant.' },
    { icon: 'shield', title: 'Protéger les personnes.', text: 'Dignité, consentement et sauvegarde sont au cœur de notre façon de travailler avec les communautés.' },
    { icon: 'ear', title: 'Faire place au retour.', text: 'Les personnes concernées doivent pouvoir s’exprimer, donner un avis ou signaler une préoccupation. Nous devons organiser ce droit à la parole.' }
  ];
  const pillarsHtml = pillars.map(p => `<article class="pillar-card" data-reveal>
    <span class="pillar-card__icon" aria-hidden="true">${icon(p.icon)}</span>
    <h3>${p.title}</h3><p>${p.text}</p>
  </article>`).join('\n');

  const body = `<main id="contenu">
  ${hero}
  <section class="section dashboard" id="tableau-de-bord" aria-labelledby="dashboard-title">
    <div class="container">
      <header class="section-head" data-reveal>
        <div><p class="eyebrow">Observatoire de l’impact</p><h2 class="h2" id="dashboard-title">Voir les progrès, <em>sans filtre.</em></h2></div>
        <div class="section-head__side"><p>Un tableau de bord pour suivre les indicateurs, comprendre ce qui compte et garder le cap. Filtrez par domaine, lisez chaque cible, puis emportez les données avec vous.</p></div>
      </header>

      <div class="demo-banner" role="note" data-reveal>
        <span class="demo-badge">Données de démonstration</span>
        <p><strong>Ce tableau de bord est une démonstration d’interface.</strong> Les 15 indicateurs ci-dessous sont un jeu de données fictif, créé pour tester les filtres, les calculs et l’export. Ils ne représentent <strong>aucun résultat publié</strong> de PanAfricare. Avant une mise en ligne, chaque ligne devra être rattachée à une source, une période et une validation internes.</p>
      </div>

      <div class="dashboard__stats" data-reveal>
        <div class="stat-card"><span class="stat-card__value">${INDICATORS.length}</span><span class="stat-card__label">indicateurs suivis</span><small>Répartis sur 5 domaines</small></div>
        <div class="stat-card"><span class="stat-card__value">${avg}<small>%</small></span><span class="stat-card__label">taux d’atteinte moyen</span><small>Moyenne simple des cibles de démo</small></div>
        <div class="stat-card"><span class="stat-card__value">${at80}<small>/${INDICATORS.length}</small></span><span class="stat-card__label">indicateurs à 80 % ou plus</span><small>Calculés sur le jeu de démonstration</small></div>
      </div>

      <div class="dashboard__toolbar" data-reveal>
        <div class="filter-bar" role="group" aria-label="Filtrer les indicateurs par domaine">${filterButtons}</div>
        <button class="btn btn--outline btn--sm" type="button" id="dashboard-export" data-dashboard-export>${icon('download')} Exporter en CSV</button>
      </div>
      <p class="dashboard__count" id="dashboard-count" role="status" aria-live="polite">${INDICATORS.length} indicateurs affichés</p>

      <div class="indicator-grid" id="indicator-grid">${cards}</div>

      <div class="dashboard__foot">
        <details class="method-note">
          <summary>Comment lire ce tableau de bord ? ${icon('arrow-down')}</summary>
          <div class="method-note__body">
            <p><strong>Valeur réalisée :</strong> le résultat cumulé à la date de mise à jour. <strong>Cible :</strong> l’objectif que le programme s’est fixé pour la période. <strong>Taux d’atteinte :</strong> valeur réalisée divisée par la cible.</p>
            <p>Les taux sont arrondis à l’entier le plus proche. Un taux élevé raconte une dynamique ; il ne dit pas à lui seul la qualité du résultat. C’est pourquoi un tableau de bord doit toujours être lu avec ses définitions et ses commentaires de programme.</p>
            <p><strong>Dans cette maquette :</strong> toutes les valeurs sont fictives et servent uniquement à démontrer le fonctionnement de l’observatoire.</p>
          </div>
        </details>
        <p class="dashboard__foot-note">${icon('shield')} Données, définitions et sources : à documenter avant publication.</p>
      </div>
    </div>
  </section>

  <section class="section proof heritage" id="heritage" aria-labelledby="heritage-title">
    <div class="container">
      <header class="section-head" data-reveal>
        <div><p class="eyebrow">Héritage Africare</p><h2 class="h2" id="heritage-title">Ce que nous avons appris à faire <em>durer.</em></h2></div>
        <div class="section-head__side"><p>Depuis 1970, Africare a investi près de 2 milliards de dollars dans 38 pays africains. Derrière chaque chiffre, des gestes, des savoir-faire et des personnes. Quelques repères publiés.</p></div>
      </header>
      ${legacyGrid()}
      <p class="legacy-source">Héritage Africare — chiffres issus de contenus publiés par Africare / PanAfricare. Ils ne constituent pas une évaluation indépendante de PanAfricare aujourd’hui.</p>
    </div>
  </section>

  <section class="section accountability" id="redevabilite" aria-labelledby="redevabilite-title">
    <div class="container">
      <header class="section-head" data-reveal>
        <div><p class="eyebrow">Redevabilité en action</p><h2 class="h2" id="redevabilite-title">Rendre des comptes, <em>à chaque étape.</em></h2></div>
        <div class="section-head__side"><p>La confiance ne vient pas d’une promesse. Elle vient d’une pratique. Voici les quatre gestes que nous voulons rendre ordinaires — et vérifiables.</p></div>
      </header>
      <div class="pillars">${pillarsHtml}</div>
      <div class="accountability__grid">
        <div class="docs-card" data-reveal>
          <p class="eyebrow">Espace documents</p>
          <h3>La preuve, <em>en accès libre.</em></h3>
          <p>Avant publication, cet espace accueillera les rapports et états financiers validés par la gouvernance.</p>
          <ul class="doc-list">
            <li><span>Rapport annuel</span><span class="pill pill--pending">À publier</span></li>
            <li><span>États financiers</span><span class="pill pill--pending">À publier</span></li>
            <li><span>Évaluations de programmes</span><span class="pill pill--pending">À publier</span></li>
            <li><span>Politique de sauvegarde</span><span class="pill pill--pending">À publier</span></li>
          </ul>
          <p class="small-note">Cette maquette ne contient aucun rapport officiel et n’invente aucun chiffre financier. Les documents devront être publiés dans leur version approuvée.</p>
        </div>
        <div class="pledge-card" data-reveal>
          <p class="eyebrow eyebrow--light">Notre promesse</p>
          <h3>Une information lisible, <em>même quand elle ne nous flatte pas.</em></h3>
          <p>La redevabilité n’est pas une vitrine. C’est accepter de montrer une cible, une définition, une source, une période — et parfois un écart.</p>
          <ul>
            <li>${icon('check')} Distinguer les résultats vérifiés des illustrations.</li>
            <li>${icon('check')} Publier les indicateurs avec leur source et leur période.</li>
            <li>${icon('check')} Dire ce que nous ne savons pas encore.</li>
            <li>${icon('check')} Donner aux communautés un droit de regard sur l’usage des données.</li>
          </ul>
          <a class="link-arrow" href="informations.html#signaler">Comment nous signaler une préoccupation ${icon('arrow-right')}</a>
        </div>
      </div>
      <p class="accountability__foot">Les composantes de données de cette page sont signalées comme fictives. Pour une mise en production, relier l’observatoire à une base de suivi-évaluation validée, avec règles de publication et journal des versions.</p>
    </div>
  </section>

  ${ctaBand({ eyebrow: 'La confiance se bâtit ensemble', title: 'Un impact vérifiable <em>se construit avec vous.</em>', text: 'Soutenir nos programmes, c’est financer des équipes, des données et les moyens de rendre compte de ce qui marche.', href: 'agir.html#donner', donate: true, button: 'Je choisis de soutenir' })}
</main>`;
  return { title: 'Impact & transparence — Observatoire de l’impact', description: 'Le tableau de bord d’impact de PanAfricare : indicateurs de démonstration filtrables, export CSV, héritage Africare et engagements de redevabilité.', body };
}
