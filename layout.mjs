
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { NAV, COUNTRIES, THEMES } from './site-data.mjs';
import { renderHeader } from './charte-nav.mjs';

const here = dirname(fileURLToPath(import.meta.url));

const ICON_PATHS = {
  'arrow-right': '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
  'arrow-up-right': '<path d="M7 17 17 7"/><path d="M7 7h10v10"/>',
  'arrow-down': '<path d="M12 5v14"/><path d="m5 12 7 7 7-7"/>',
  'chevron-down': '<path d="m6 9 6 6 6-6"/>',
  'check': '<path d="M20 6 9 17l-5-5"/>',
  'x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  'menu': '<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>',
  'sliders': '<path d="M4 21v-7"/><path d="M4 10V3"/><path d="M12 21v-9"/><path d="M12 8V3"/><path d="M20 21v-5"/><path d="M20 12V3"/><path d="M1 14h6"/><path d="M9 8h6"/><path d="M17 16h6"/>',
  'heart': '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 13H9l1.5-3 3 6 1.5-3h4.28"/>',
  'sprout': '<path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/>',
  'drop': '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>',
  'users': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  'compass': '<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36z"/>',
  'wheat': '<path d="M12 22V8"/><path d="M12 8c0-2.2 1.3-3.9 3.7-5C15.8 5.5 15 8 12 8Z"/><path d="M12 8c0-2.2-1.3-3.9-3.7-5C8.2 5.5 9 8 12 8Z"/><path d="M12 14c0-2.2 1.3-3.9 3.7-5C15.8 11.5 15 14 12 14Z"/><path d="M12 14c0-2.2-1.3-3.9-3.7-5C8.2 11.5 9 14 12 14Z"/><path d="M12 20c0-2.2 1.3-3.9 3.7-5C15.8 17.5 15 20 12 20Z"/><path d="M12 20c0-2.2-1.3-3.9-3.7-5C8.2 17.5 9 20 12 20Z"/>',
  'ear': '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8"/><path d="M8 13h5"/>',
  'cap': '<path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/><path d="M22 10v6"/>',
  'repeat': '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
  'link': '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  'download': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
  'pin': '<path d="M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  'phone': '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z"/>',
  'mail': '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  'shield': '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
  'eye': '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  'globe': '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 0 20 15.3 15.3 0 0 1 0-20Z"/>',
  'spark': '<path d="m12 3 2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4Z"/>',
  'leaf': '<path d="M11 20A7 7 0 0 1 4 13c0-5 4-9 16-10 0 12-5 17-10 17Z"/><path d="M4 21c3-7 8-10 12-12"/>',
  'book': '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  'chart': '<path d="M3 3v18h18"/><path d="m7 15 4-4 4 3 5-6"/>',
  'grid': '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'
};

export function icon(name, cls = '') {
  const body = ICON_PATHS[name] || ICON_PATHS['arrow-right'];
  return `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;
}

export const esc = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

export function img(name, alt, attrs = '') {
  const manifest = JSON.parse(readFileSync(join(here, 'image-manifest.json'), 'utf8'));
  const m = manifest[name];
  if (!m) throw new Error('Image inconnue : ' + name);
  return `<img src="assets/img/${m.src}" width="${m.width}" height="${m.height}" alt="${esc(alt)}" loading="lazy" decoding="async" ${attrs}>`;
}

export function brand(theme = 'ink') {
  const variant = theme === 'light' ? 'white' : 'ink';
  return `<a class="brand brand--${variant}" href="index.html" aria-label="PanAfricare — Accueil"><img class="brand__logo" src="assets/img/logo-official-${variant}.png" width="548" height="211" alt=""></a>`;
}

const EARLY_SCRIPT = `<script>(function(){var d=document.documentElement;d.classList.add('js');try{var p=JSON.parse(localStorage.getItem('paf-prefs')||'{}');if(p.large)d.classList.add('pref-large');if(p.contrast)d.classList.add('pref-contrast');if(p.reduce)d.classList.add('pref-reduce');}catch(e){}})();</script>`;

export function head({ title, description, page, image = 'assets/img/og-panafricare.jpg' }) {
  const fullTitle = title.includes('PanAfricare') ? title : title + ' — PanAfricare';
  return `<!doctype html>
<html lang="fr" class="no-js">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="theme-color" content="#2b2a27">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="fr_FR">
  <meta property="og:site_name" content="PanAfricare">
  <meta property="og:title" content="${esc(fullTitle)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${image}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" type="image/png" href="assets/img/favicon.png">
  <link rel="apple-touch-icon" href="assets/img/apple-touch-icon.png">
  <link rel="preload" as="font" type="font/woff2" href="assets/fonts/poppins-400-latin.woff2" crossorigin>
  <link rel="stylesheet" href="assets/css/styles.css">
  <link rel="stylesheet" href="assets/css/charte.css">
  <link rel="stylesheet" href="assets/css/nav-charte.css">
  ${EARLY_SCRIPT}
  <script src="assets/js/app.js" defer></script>
  <script src="assets/js/nav-charte.js" defer></script>
</head>
<body class="page-${page}">
<a class="skip-link" href="#contenu">Aller au contenu principal</a>
`;
}

export function header(page) {
  return renderHeader(page, { icon, esc, brand });
}

export function footer() {
  return `
<footer class="site-footer">
  <div class="container">
    <div class="footer__lead">
      <div>
        <p class="eyebrow eyebrow--light">Restons en lien</p>
        <h2>La suite s’écrit <em>ensemble.</em></h2>
      </div>
      <form class="newsletter" data-newsletter novalidate>
        <label for="newsletter-email">Recevez les récits et les avancées de nos programmes. Sans bruit.</label>
        <div class="newsletter__row">
          <input id="newsletter-email" name="email" type="email" placeholder="vous@exemple.org" autocomplete="email" required aria-describedby="newsletter-msg">
          <button class="btn btn--sun" type="submit">Je m’inscris ${icon('arrow-right')}</button>
        </div>
        <p class="newsletter__msg" id="newsletter-msg" role="status">Démonstration : aucune adresse n’est envoyée ni enregistrée.</p>
      </form>
    </div>
    <div class="footer__grid">
      <div class="footer__about">
        ${brand('light')}
        <p>Organisation africaine indépendante, enracinée dans l’héritage d’Africare. Santé, nutrition, agriculture, eau et autonomisation des communautés.</p>
        <address>Villa N°8280, Sicap Sacré Coeur 1,<br>Rue SC155, Dakar, Sénégal</address>
        <p class="footer__contact"><a href="tel:+221338697401">+221 33 869 74 01</a><br><a href="mailto:contact@panafricare.org">contact@panafricare.org</a></p>
      </div>
      <div class="footer__col">
        <h3>Explorer</h3>
        <a href="index.html#approche">Notre approche</a>
        <a href="programmes.html">Programmes</a>
        <a href="index.html#pays">Où nous agissons</a>
        <a href="pays.html">Nos pays en détail</a>
        <a href="impact.html">Impact & transparence</a>
        <a href="ressources.html">Ressources</a>
      </div>
      <div class="footer__col">
        <h3>Agir</h3>
        <a href="agir.html#donner" data-donate-open>Faire un don</a>
        <a href="agir.html#partenaires">Devenir partenaire</a>
        <a href="agir.html#benevolat">S’engager avec nous</a>
        <a href="agir.html#faq">Questions fréquentes</a>
        <a href="contact.html">Contact & bureaux</a>
      </div>
      <div class="footer__col">
        <h3>Confiance</h3>
        <a href="impact.html#redevabilite">Notre redevabilité</a>
        <a href="informations.html#sauvegarde">Sauvegarde des personnes</a>
        <a href="informations.html#confidentialite">Confidentialité</a>
        <a href="informations.html#signaler">Signaler une préoccupation</a>
      </div>
    </div>
    <div class="footer__bottom">
      <p>© 2026 PanAfricare. Tous droits réservés.</p>
      <p class="footer__demo">Maquette de refonte locale — contenus et données de démonstration à valider avant publication.</p>
      <a href="#contenu">Retour en haut ↑</a>
    </div>
  </div>
</footer>
`;
}

export function prefsDialog() {
  return `
<dialog class="dialog prefs" id="prefs-dialog" aria-labelledby="prefs-title">
  <div class="dialog__inner">
    <button class="dialog-close dialog-close--dark" type="button" data-close-dialog aria-label="Fermer les préférences">${icon('x')}</button>
    <p class="eyebrow">Confort de lecture</p>
    <h2 id="prefs-title">Adaptez le site à votre rythme.</h2>
    <p class="dialog__lede">Vos préférences sont enregistrées sur cet appareil uniquement.</p>
    <div class="pref-list">
      <label class="pref-row"><span><strong>Texte plus grand</strong><small>Un corps de texte plus généreux pour faciliter la lecture.</small></span><input type="checkbox" data-pref="large"></label>
      <label class="pref-row"><span><strong>Contraste renforcé</strong><small>Des textes et des bordures plus contrastés.</small></span><input type="checkbox" data-pref="contrast"></label>
      <label class="pref-row"><span><strong>Réduire les animations</strong><small>Supprime les mouvements et les transitions.</small></span><input type="checkbox" data-pref="reduce"></label>
    </div>
    <div class="dialog__actions">
      <button class="btn btn--outline btn--sm" type="button" data-prefs-reset>Réinitialiser</button>
      <span class="pref-status" data-prefs-status role="status"></span>
    </div>
    <p class="dialog__fine">Le site respecte aussi le réglage « réduire les animations » de votre système.</p>
  </div>
</dialog>
`;
}

const amtFmt = new Intl.NumberFormat('fr-FR');

export function donateDialog() {
  const amounts = [5000, 15000, 30000, 50000];
  const amountInputs = amounts.map((n, i) => `<label class="amount-option"><input type="radio" name="donate-amount" value="${n}" ${i === 1 ? 'checked' : ''}><span>${amtFmt.format(n)} <small>FCFA</small></span></label>`).join('\n');
  return `
<dialog class="dialog donate" id="donate-dialog" aria-labelledby="donate-title">
  <div class="donate-shell">
    <aside class="donate-aside">
      <div class="donate-aside__brand">${brand('light')}</div>
      <p class="eyebrow eyebrow--light">Votre don, en confiance</p>
      <h2>Ce qui <em>compte</em>, c’est ce qui reste.</h2>
      <ul class="donate-aside__points">
        <li>${icon('check')} Un parcours clair, sans jargon.</li>
        <li>${icon('check')} Une affectation que vous choisissez.</li>
        <li>${icon('check')} Un impact suivi et documenté.</li>
      </ul>
      <p class="donate-aside__fine">Maquette : aucun paiement réel n’est effectué et aucune donnée n’est envoyée.</p>
    </aside>
    <div class="donate-main">
      <button class="dialog-close dialog-close--dark" type="button" data-close-dialog aria-label="Fermer la fenêtre de don">${icon('x')}</button>
      <form class="donate-form" id="donate-form" novalidate>
        <div>
          <p class="eyebrow" data-donate-eyebrow>Faire un don</p>
          <h2 id="donate-title">Soutenir ce qui dure.</h2>
          <ol class="donate-progress" aria-label="Étapes du don">
            <li class="is-current" data-progress="1"><span>1</span> Votre don</li>
            <li data-progress="2"><span>2</span> Vos coordonnées</li>
          </ol>
        </div>
        <section class="donate-step" data-donate-step="1" aria-label="Montant et affectation">
          <fieldset class="form-field">
            <legend>Je donne</legend>
            <div class="segmented" role="radiogroup" aria-label="Fréquence du don">
              <label class="seg"><input type="radio" name="donate-frequency" id="df-monthly" value="monthly" checked><span>Mensuel</span></label>
              <label class="seg"><input type="radio" name="donate-frequency" id="df-once" value="once"><span>Ponctuel</span></label>
            </div>
          </fieldset>
          <fieldset class="form-field">
            <legend>Montant</legend>
            <div class="amount-grid" aria-label="Montant du don en FCFA">
              ${amountInputs}
            </div>
            <div class="custom-amount">
              <label for="donate-custom">Un autre montant <span>(FCFA)</span></label>
              <input id="donate-custom" name="donate-custom" type="number" inputmode="numeric" min="1000" step="500" placeholder="Ex. 25 000" autocomplete="off">
            </div>
            <p class="field-error" id="amount-error" role="alert"></p>
          </fieldset>
          <div class="form-field">
            <label for="donate-allocation">Affecter mon don</label>
            <div class="select-wrap"><select id="donate-allocation" name="donate-allocation">
              <option value="urgent">Là où les besoins sont les plus urgents</option>
              <option value="health">Santé</option>
              <option value="nutrition">Nutrition</option>
              <option value="agriculture">Agriculture & sécurité alimentaire</option>
              <option value="wash">Eau, hygiène et assainissement</option>
              <option value="women">Autonomisation des femmes</option>
              <option value="youth">Autonomisation des jeunes</option>
            </select></div>
          </div>
          <div class="donate-summary" aria-live="polite">
            <span>Votre promesse</span>
            <strong data-donate-summary>15 000 FCFA / mois</strong>
          </div>
          <button class="btn btn--forest btn--block btn--lg" type="button" data-donate-next>Continuer ${icon('arrow-right')}</button>
          <p class="form-note">Simulation : aucun paiement réel n’est effectué.</p>
        </section>
        <section class="donate-step" data-donate-step="2" aria-label="Vos coordonnées" hidden>
          <div class="form-row">
            <div class="form-field"><label for="donate-first">Prénom</label><input id="donate-first" name="firstname" type="text" autocomplete="given-name" required></div>
            <div class="form-field"><label for="donate-last">Nom</label><input id="donate-last" name="lastname" type="text" autocomplete="family-name" required></div>
          </div>
          <div class="form-field"><label for="donate-email">Adresse e-mail</label><input id="donate-email" name="email" type="email" autocomplete="email" required placeholder="vous@exemple.org"></div>
          <label class="check-line"><input type="checkbox" name="donate-news"> Je souhaite recevoir des nouvelles de nos programmes.</label>
          <p class="field-error" id="donate-fields-error" role="alert"></p>
          <div class="donate-summary" aria-live="polite"><span>Votre promesse</span><strong data-donate-summary>15 000 FCFA / mois</strong></div>
          <div class="dialog__actions">
            <button class="btn btn--outline btn--sm" type="button" data-donate-back>← Modifier</button>
            <button class="btn btn--forest btn--lg" type="submit">Valider mon don ${icon('arrow-right')}</button>
          </div>
          <p class="form-note">Démonstration : aucune coordonnée n’est envoyée ni enregistrée.</p>
        </section>
        <section class="donate-step donate-success" data-donate-step="3" aria-label="Confirmation" hidden>
          <div class="success-mark" aria-hidden="true">${icon('check')}</div>
          <p class="eyebrow">Merci</p>
          <h3>Votre élan compte.</h3>
          <p class="donate-success__copy">Dans un site en production, vous seriez maintenant invitée à finaliser votre paiement de façon sécurisée.</p>
          <p class="donate-success__copy"><strong>Ceci est une démonstration :</strong> aucun paiement n’a été réalisé et aucune donnée n’a été envoyée.</p>
          <div class="donate-summary"><span>Récapitulatif</span><strong data-donate-recap>15 000 FCFA / mois</strong></div>
          <button class="btn btn--forest btn--block btn--lg" type="button" data-close-dialog>Fermer</button>
        </section>
      </form>
    </div>
  </div>
</dialog>
`;
}


export function langDialog() {
  return `
<dialog class="dialog lang-dialog" id="lang-dialog" aria-labelledby="lang-title">
  <div class="dialog__inner">
    <button class="dialog-close dialog-close--dark" type="button" data-close-dialog aria-label="Fermer le choix de langue">${icon('x')}</button>
    <p class="eyebrow">Langues · Languages · Idiomas</p>
    <h2 id="lang-title">Une mission, trois langues.</h2>
    <p class="dialog__lede">Le site est publié en français. Les versions anglaise et portugaise sont en préparation : les boutons de langue sont déjà en place pour les annoncer et recueillir vos besoins.</p>
    <ul class="lang-list">
      <li class="lang-option lang-option--current">
        <span class="lang-option__code">FR</span>
        <span class="lang-option__copy"><strong>Français</strong><small>La version complète, disponible maintenant</small></span>
        <span class="lang-option__state">Disponible</span>
      </li>
      <li class="lang-option">
        <span class="lang-option__code">EN</span>
        <span class="lang-option__copy"><strong lang="en">English</strong><small lang="en">The English edition is in preparation.</small></span>
        <a class="lang-option__link" href="mailto:contact@panafricare.org?subject=English%20edition%20of%20panafricare.org" lang="en">Be informed ${icon('arrow-up-right')}</a>
      </li>
      <li class="lang-option">
        <span class="lang-option__code">PT</span>
        <span class="lang-option__copy"><strong lang="pt">Português</strong><small lang="pt">A edição em português está em preparação.</small></span>
        <a class="lang-option__link" href="mailto:contact@panafricare.org?subject=Edi%C3%A7%C3%A3o%20portuguesa%20de%20panafricare.org" lang="pt">Ser informado(a) ${icon('arrow-up-right')}</a>
      </li>
    </ul>
    <p class="dialog__fine">Aucune traduction automatique n’est publiée. Écrivez-nous pour être prévenu·e de la mise en ligne ou pour aider à relire les versions anglaises et portugaises.</p>
  </div>
</dialog>
`;
}

export function pageHero({ eyebrow, title, lede, pageName, pagePath }) {
  return `
<section class="page-hero">
  <div class="container">
    <nav class="breadcrumb" aria-label="Fil d’Ariane">
      <a href="index.html">Accueil</a><span aria-hidden="true">/</span><span aria-current="page">${pageName}</span>
    </nav>
    <div class="page-hero__grid">
      <div>
        <p class="eyebrow eyebrow--light">${eyebrow}</p>
        <h1>${title}</h1>
        <p class="page-hero__lede">${lede}</p>
      </div>
      <span class="page-hero__path" aria-hidden="true">${pagePath}</span>
    </div>
  </div>
</section>
`;
}

// ---------- Geo map (Natural Earth 1:110m, lokal) ----------
function projectedPoint(lon, lat) {
  // Mercator y is in radians: convert it back to degrees to match longitude.
  return [lon, -(180 / Math.PI) * Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360))];
}
function collectCoords(geom, out) {
  if (!geom) return;
  if (geom.type === 'Polygon') for (const ring of geom.coordinates) out.push(...ring);
  else if (geom.type === 'MultiPolygon') for (const poly of geom.coordinates) for (const ring of poly) out.push(...ring);
}
function mercatorPath(geometry, transform) {
  if (!geometry) return '';
  if (geometry.type === 'Polygon') return geometry.coordinates.map(ring => 'M' + ring.map(pt => transform(pt).join(',')).join('L') + 'Z').join(' ');
  if (geometry.type === 'MultiPolygon') return geometry.coordinates.map(poly => poly.map(ring => 'M' + ring.map(pt => transform(pt).join(',')).join('L') + 'Z').join(' ')).join(' ');
  return '';
}

export function mapSvg() {
  const geo = JSON.parse(readFileSync(join(here, 'research', 'ne_110m_countries.geojson'), 'utf8'));
  const africa = geo.features.filter(f => f.properties.CONTINENT === 'Africa' && f.geometry);
  const pts = [];
  for (const f of africa) collectCoords(f.geometry, pts);
  const proj = pts.map(([lon, lat]) => projectedPoint(lon, lat));
  const xs = proj.map(p => p[0]), ys = proj.map(p => p[1]);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const PAD = 16, W = 620;
  const s = (W - PAD * 2) / (maxX - minX);
  const H = Math.ceil((maxY - minY) * s + PAD * 2);
  const transform = ([lon, lat]) => {
    const p = projectedPoint(lon, lat);
    return [+(PAD + (p[0] - minX) * s).toFixed(1), +(PAD + (p[1] - minY) * s).toFixed(1)];
  };
  const focus = new Set(COUNTRIES.map(c => c.code));
  const others = [], active = [];
  for (const f of africa) {
    const code = f.properties.ISO_A3 || f.properties.ADM0_A3;
    const d = mercatorPath(f.geometry, transform);
    if (focus.has(code)) active.push(`<path class="map-shape map-shape--focus" d="${d}" data-country="${code}" role="button" tabindex="0" aria-label="Afficher le ${esc(f.properties.ADMIN)}"><title>${esc(f.properties.ADMIN)}</title></path>`);
  }
  for (const f of africa) {
    const code = f.properties.ISO_A3 || f.properties.ADM0_A3;
    if (focus.has(code)) continue;
    others.push(`<path d="${mercatorPath(f.geometry, transform)}"/>`);
  }
  const markers = COUNTRIES.map(c => {
    const [x, y] = transform([c.lon, c.lat]);
    return `<g class="map-marker" data-country="${c.code}"><circle cx="${x}" cy="${y}" r="11"/><text x="${x}" y="${y + 3.8}" text-anchor="middle">${c.num}</text></g>`;
  }).join('\n');
  return `<svg class="map" viewBox="0 0 ${W} ${H}" role="group" aria-labelledby="map-title">
  <title id="map-title">Carte interactive des sept pays d’intervention de PanAfricare</title>
  <g class="map-others" aria-hidden="true">${others.join('')}</g>
  <g class="map-focus">${active.join('')}</g>
  <g class="map-markers" aria-hidden="true">${markers}</g>
</svg>`;
}

export const iconNames = Object.keys(ICON_PATHS);
