
import { PROGRAMS, THEMES, COUNTRIES, METHODS, LEGACY } from './site-data.mjs';
import { icon, img, esc, mapSvg } from './layout.mjs';

const nf = new Intl.NumberFormat('fr-FR');

export function programExplorer() {
  const tabs = PROGRAMS.map((p, i) => {
    const t = THEMES[p.theme];
    return `<button class="program-tab" type="button" role="tab" id="tab-${p.id}" aria-controls="panel-${p.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? '0' : '-1'}" data-program-tab="${p.id}">
      <span class="program-tab__num">${p.num}</span>
      <span class="program-tab__name">${p.name}</span>
      <span class="program-tab__icon" aria-hidden="true">${icon(t.icon)}</span>
    </button>`;
  }).join('\n');
  const panels = PROGRAMS.map((p, i) => {
    const t = THEMES[p.theme];
    return `<article class="program-panel" role="tabpanel" id="panel-${p.id}" aria-labelledby="tab-${p.id}" data-program-panel="${p.id}" style="--accent:${t.accent};--accent-ink:${t.ink};--soft:${t.soft}" ${i === 0 ? '' : 'hidden'}>
      <figure class="program-panel__media">
        ${img(p.image, p.alt, 'style="object-position:' + p.imgPos + '"')}
      </figure>
      <div class="program-panel__body">
        <p class="program-panel__kicker">${p.num} · ${t.label}</p>
        <h3>${p.statement}</h3>
        <p class="program-panel__summary">${p.summary}</p>
        <ul class="program-list">
          ${p.outcomes.map(o => `<li>${icon('check')}<span>${o}</span></li>`).join('')}
        </ul>
        <div class="program-panel__actions">
          <a class="link-arrow" href="programmes.html#${p.id}">Explorer ce programme ${icon('arrow-right')}</a>
          <button class="btn btn--outline btn--sm" type="button" data-donate-open data-program="${p.id}">Soutenir ${icon('heart')}</button>
        </div>
      </div>
    </article>`;
  }).join('\n');
  return `<div class="program-explorer" data-program-tabs>
    <div class="program-tabs" role="tablist" aria-label="Nos six programmes" aria-orientation="vertical">
      ${tabs}
    </div>
    <div class="program-panels">
      ${panels}
    </div>
  </div>
  <noscript><style>.program-panel[hidden]{display:grid!important}.program-tabs{display:none!important}</style><p class="noscript-note">Tous nos programmes sont présentés ci-dessous.</p></noscript>`;
}

export function methodsGrid() {
  return `<ol class="method-grid">
    ${METHODS.map(m => `<li class="method-card" data-reveal>
      <div class="method-card__top"><span class="method-card__num">${m.num}</span><span class="method-card__icon" aria-hidden="true">${icon(m.icon)}</span></div>
      <p class="method-card__label">${m.label}</p>
      <h3>${m.title}</h3>
      <p>${m.text}</p>
    </li>`).join('\n')}
  </ol>`;
}

export function legacyGrid() {
  return `<div class="legacy-grid">
    ${LEGACY.map((l, i) => `<article class="legacy-card legacy-card--${i + 1}" data-reveal>
      <p class="legacy-card__value">${l.value}</p>
      <h3 class="legacy-card__label">${l.label}</h3>
      <p class="legacy-card__context">${l.context}</p>
      <p class="legacy-card__detail">${l.detail}</p>
    </article>`).join('\n')}
  </div>`;
}

export function quickGive() {
  const amounts = [5000, 15000, 30000, 50000];
  return `<form class="quick-give" id="quick-give" data-quick-give novalidate aria-labelledby="quick-give-title">
    <div class="quick-give__head">
      <div><p class="eyebrow">Simulateur de don</p><h3 id="quick-give-title">Je fais un don</h3></div>
      <span class="currency-pill">FCFA</span>
    </div>
    <fieldset class="qg-field">
      <legend class="sr-only">Fréquence du don</legend>
      <div class="segmented">
        <label class="seg"><input type="radio" name="quick-frequency" value="monthly" checked><span>Mensuel</span></label>
        <label class="seg"><input type="radio" name="quick-frequency" value="once"><span>Ponctuel</span></label>
      </div>
    </fieldset>
    <fieldset class="qg-field">
      <legend>Choisissez votre montant</legend>
      <div class="quick-amounts">
        ${amounts.map((n, i) => `<label class="quick-amount"><input type="radio" name="quick-amount" value="${n}" ${i === 1 ? 'checked' : ''}><span>${nf.format(n)}<small>FCFA</small></span></label>`).join('\n')}
      </div>
    </fieldset>
    <button class="btn btn--forest btn--lg btn--block" type="submit">Continuer ${icon('arrow-right')}</button>
    <p class="qg-note">Prototype : le parcours de paiement est simulé. Aucun montant ne sera prélevé.</p>
  </form>`;
}

export function homeBody() {
  const countryButtons = COUNTRIES.map((c, i) => `<button class="country-btn" type="button" data-country-pick="${c.code}" aria-pressed="${i === 0}"><span class="country-btn__num">${c.num}</span>${c.name}</button>`).join('\n');
  const countryPanels = COUNTRIES.map((c, i) => `<article class="country-panel" data-country-panel="${c.code}" ${i === 0 ? '' : 'hidden'}>
    <p class="country-panel__meta">${c.since ? 'Depuis ' + c.since : 'Présents'} · ${c.meta}</p>
    <h3>${c.name}</h3>
    <p>${c.summary}</p>
    <p class="country-panel__focus"><span>Priorités</span> ${c.focus.join(' · ')}</p>
  </article>`).join('\n');

  return `
<main id="contenu">
  <section class="hero" aria-labelledby="hero-title">
    <div class="container hero__inner">
    <div class="hero__copy">
      <p class="eyebrow eyebrow--light">Héritage Africare depuis 1970 · 7 pays</p>
      <h1 id="hero-title">Demain se construit <br><em>avec</em> ceux qui le vivent.</h1>
      <p class="hero__lede">PanAfricare accompagne les communautés africaines pour plus de santé, de sécurité alimentaire et de pouvoir d’agir. Pas à leur place : <strong>à leurs côtés.</strong></p>
      <div class="hero__actions">
        <a class="btn btn--sun btn--lg" href="agir.html#donner" data-donate-open>Je soutiens leur élan ${icon('arrow-right')}</a>
        <a class="btn btn--ghost btn--glass btn--lg" href="#approche">Découvrir notre approche ${icon('arrow-down')}</a>
      </div>
      <p class="hero__footnote"><span class="pulse-dot" aria-hidden="true"></span> Six programmes. Quatre leviers. Une seule boussole : les communautés.</p>
    </div>
    </div>
    <figure class="hero__media">
      <picture>
        <source media="(max-width: 720px)" srcset="assets/img/hero-portrait.webp">
        <img src="assets/img/hero.webp" width="1600" height="1067" alt="Une agricultrice laisse couler des grains de haricots entre ses mains au-dessus d’une aire de séchage." fetchpriority="high" decoding="async">
      </picture>
      <figcaption class="hero__credit">Photo d’illustration · médiathèque Panafricare</figcaption>
      <a class="hero__badge" href="#pays">
        <span><strong>7 pays</strong><small>4 sous-régions.<br>Une même exigence.</small></span>
        ${icon('arrow-down')}
      </a>
    </figure>
  </section>

  <section class="proof-band" aria-label="Quelques repères">
    <div class="container proof-band__grid">
      <div class="fact"><span class="fact__num">1970</span><p><strong>L’héritage Africare.</strong> Naissance d’une vocation africaine.</p></div>
      <div class="fact"><span class="fact__num">2020</span><p><strong>PanAfricare.</strong> Une nouvelle étape, ancrée à Dakar.</p></div>
      <div class="fact"><span class="fact__num">7</span><p><strong>pays d’intervention.</strong> De l’Atlantique à l’océan Indien.</p></div>
      <div class="fact"><span class="fact__num">100<small>%</small></span><p><strong>des équipes sont africaines.</strong> Le changement, de l’intérieur.</p></div>
    </div>
  </section>

  <section class="section manifesto" id="mission" aria-labelledby="mission-title">
    <div class="container">
      <div class="manifesto__head" data-reveal>
        <p class="eyebrow">01 — Notre conviction</p>
        <h2 class="h2" id="mission-title">Les solutions les plus <em>durables</em> commencent par celles et ceux qui les vivent.</h2>
      </div>
      <div class="manifesto__grid">
        <div class="manifesto__copy" data-reveal>
          <p class="lead">Depuis plus de cinquante ans, nous apprenons aux côtés des communautés africaines. Notre conviction est intacte : écouter, renforcer, accompagner — puis laisser le changement prendre racine.</p>
          <p>PanAfricare est née à Dakar en juillet 2020, dans la continuité d’Africare. Avec les habitants, les autorités et nos partenaires, nous travaillons à améliorer la santé, l’agriculture et les capacités des communautés, au bénéfice des générations présentes et futures.</p>
          <a class="link-arrow" href="a-propos.html#histoire">Découvrir notre histoire ${icon('arrow-right')}</a>
        </div>
        <aside class="mission-card" data-reveal aria-label="Notre mission et notre vision">
          <div class="mission-card__item">
            <span class="mission-card__label">${icon('compass')} Notre mission</span>
            <p>Améliorer la santé et l’agriculture et renforcer les capacités des communautés africaines, au bénéfice des générations présentes et futures.</p>
          </div>
          <div class="mission-card__item">
            <span class="mission-card__label">${icon('eye')} Notre vision</span>
            <p>Des communautés en meilleure santé, plus <em>productives</em> et plus <em>résilientes</em>.</p>
          </div>
          <div class="mission-card__foot"><span>Africare · 1970</span><span>PanAfricare · depuis 2020</span></div>
        </aside>
      </div>
    </div>
  </section>

  <section class="section programs" id="programmes" aria-labelledby="programs-title">
    <div class="container">
      <header class="section-head" data-reveal>
        <div>
          <p class="eyebrow">02 — Nos programmes</p>
          <h2 class="h2" id="programs-title">Six expertises. <em>Une action intégrée.</em></h2>
        </div>
        <div class="section-head__side">
          <p>Parce qu’une vie ne se construit pas en silo : nous relions la santé, la nutrition, l’eau, l’agriculture et les autonomisations.</p>
          <a class="link-arrow" href="programmes.html">Tous les programmes ${icon('arrow-up-right')}</a>
        </div>
      </header>
      <div data-reveal>${programExplorer()}</div>
    </div>
  </section>

  <section class="section where" id="pays" aria-labelledby="where-title">
    <div class="container">
      <div class="where__grid">
        <div class="where__intro" data-reveal>
          <p class="eyebrow eyebrow--light">03 — Nos géographies</p>
          <h2 class="h2" id="where-title">Sept pays. <em>Un ancrage profondément local.</em></h2>
          <p>D’un bureau à Dakar à des équipes au plus près des villages, nous travaillons en Afrique de l’Ouest, du Centre, de l’Est et australe. Nos priorités naissent du terrain, jamais d’un modèle importé.</p>
          <a class="link-arrow where__more" href="pays.html">Les portraits des sept pays ${icon('arrow-right')}</a>
        </div>
        <div class="where__map" data-reveal>
          <div class="where__map-tag"><span>Afrique</span><small>Carte indicative · Natural Earth</small></div>
          ${mapSvg()}
        </div>
        <div class="where__picker" data-reveal>
          <p class="where__label">Explorer les pays <span>Sélectionnez un pays dans la liste ou sur la carte.</span></p>
          <div class="country-list" role="group" aria-label="Choisir un pays">
            ${countryButtons}
          </div>
          <div class="country-detail" aria-live="polite" aria-atomic="true">
            ${countryPanels}
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section method" id="approche" aria-labelledby="method-title">
    <div class="container">
      <header class="section-head" data-reveal>
        <div>
          <p class="eyebrow">04 — Notre méthode</p>
          <h2 class="h2" id="method-title">Comment le changement <em>prend racine.</em></h2>
        </div>
        <div class="section-head__side">
          <p>Quatre leviers guident chaque programme, du premier diagnostic au dernier jour. Ce sont eux qui font durer l’impact.</p>
        </div>
      </header>
      ${methodsGrid()}
      <div class="creed" data-reveal>
        <p class="creed__text">La communauté n’est pas le public de nos projets. <em>Elle en est l’autrice.</em></p>
        <div class="creed__side">
          <span class="creed__label">Notre principe</span>
          <a class="link-arrow" href="a-propos.html#methode">Lire notre approche complète ${icon('arrow-right')}</a>
        </div>
      </div>
    </div>
  </section>

  <section class="section proof" id="impact" aria-labelledby="proof-title">
    <div class="container">
      <header class="section-head" data-reveal>
        <div>
          <p class="eyebrow">05 — Preuves & transparence</p>
          <h2 class="h2" id="proof-title">L’impact ne se proclame pas. <em>Il se documente.</em></h2>
        </div>
        <div class="section-head__side">
          <p>Nous rendons compte de ce qui a changé, de ce qui a marché — et de ce que nous apprenons pour faire mieux. Voici des repères issus de notre héritage, et les moyens par lesquels nous allons plus loin.</p>
        </div>
      </header>
      <div class="legacy-head" data-reveal>
        <p><span class="legacy-dot" aria-hidden="true"></span><strong>Héritage Africare</strong> · repères de terrain</p>
        <a class="link-arrow" href="impact.html">Explorer les preuves ${icon('arrow-up-right')}</a>
      </div>
      ${legacyGrid()}
      <p class="legacy-source">Chiffres issus de publications d’Africare et de PanAfricare. Ils racontent notre héritage ; le tableau de bord actuel est, dans cette maquette, un jeu de données de démonstration, étiqueté comme tel.</p>

      <div class="observatory" data-reveal>
        <div class="observatory__copy">
          <p class="eyebrow eyebrow--light">Observatoire de l’impact</p>
          <h3>La transparence, <em>par design.</em></h3>
          <p>Suivez les indicateurs qui comptent, comparez ce qui est réalisé à nos cibles et gardez une longueur d’avance. Un espace lisible, conçu pour les équipes comme pour vous.</p>
          <a class="btn btn--sun" href="impact.html">Ouvrir l’observatoire ${icon('arrow-right')}</a>
          <p class="observatory__note">Aperçu interactif — les chiffres affichés sont un jeu de démonstration.</p>
        </div>
        <ul class="observatory__features">
          <li><span>01</span><div><strong>Voir l’essentiel</strong><small>Valeurs, cibles et taux d’atteinte, en un regard.</small></div></li>
          <li><span>02</span><div><strong>Filtrer par domaine</strong><small>Santé, nutrition, eau, femmes, jeunes.</small></div></li>
          <li><span>03</span><div><strong>Exporter en CSV</strong><small>Les mêmes données, réutilisables hors ligne.</small></div></li>
          <li><span>04</span><div><strong>Comprendre la méthode</strong><small>Une note de lecture claire, accessible à tous.</small></div></li>
        </ul>
      </div>
    </div>
  </section>

  <section class="story" id="story" aria-labelledby="story-title">
    <figure class="story__bg">
      ${img('kids', 'Des enfants sourient, rassemblés devant un ciel lumineux.', '')}
      <figcaption>Photo d’illustration : Shelagh Murphy / Pexels, via la médiathèque Panafricare.</figcaption>
    </figure>
    <div class="story__shade" aria-hidden="true"></div>
    <div class="container story__content">
      <p class="eyebrow eyebrow--light">06 — Paroles du terrain</p>
      <blockquote id="story-title">« Vous faites désormais partie de nos vies. <em>Nous devons le célébrer.</em> »</blockquote>
      <p class="story__cite">Parole de participant·e, recueillie dans un projet Panafricare.</p>
      <a class="story__link" href="a-propos.html#histoire">Découvrir notre histoire ${icon('arrow-up-right')}</a>
    </div>
  </section>

  <section class="section give" id="donner" aria-labelledby="give-title">
    <div class="container">
      <div class="give__grid">
        <div class="give__copy" data-reveal>
          <p class="eyebrow">07 — Passer à l’action</p>
          <h2 class="h2" id="give-title">Investissez dans ce qui <em>dure.</em></h2>
          <p>Un don régulier nous permet de former, d’équiper et d’accompagner dans la durée — pas seulement d’intervenir. Un don ponctuel reste précieux : il nous donne de la marge là où le besoin est immédiat.</p>
          <ul class="give__points">
            <li>${icon('check')}<span>Vous choisissez la fréquence et l’affectation.</span></li>
            <li>${icon('check')}<span>Vous suivez les progrès de nos programmes.</span></li>
            <li>${icon('check')}<span>Vos données restent les vôtres. Toujours.</span></li>
          </ul>
        </div>
        <div data-reveal>
          ${quickGive()}
        </div>
      </div>
    </div>
  </section>
</main>`;
}
