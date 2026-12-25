import { MEGA_NAV } from './mega-nav.mjs';

export function renderHeader(page, { icon, esc, brand }) {
  const top = MEGA_NAV.map(m => {
    const isCurrent = m.pages.includes(page);
    const current = isCurrent ? ' aria-current="' + (m.href === page ? 'page' : 'true') + '"' : '';
    const cols = m.cols.map(c => {
      const links = c.links.map(l => '<li><a href="' + l[1] + '"><span>' + esc(l[0]) + '</span>' + icon('arrow-right', 'pcm-col__link-icon') + '</a></li>').join('');
      return '<div class="pcm-col">' +
        '<a class="pcm-col__head" href="' + c.href + '"><span class="pcm-col__title"><span class="pcm-col__badge" aria-hidden="true">' + icon(c.icon || 'compass') + '</span><span>' + esc(c.label) + '</span></span>' + icon('arrow-up-right') + '</a>' +
        '<p class="pcm-col__desc">' + esc(c.desc) + '</p>' +
        '<ul class="pcm-col__links">' + links + '</ul>' +
        '</div>';
    }).join('');
    const panel = '<div class="pcm-panel" id="pcm-panel-' + m.key + '" aria-hidden="true" inert>' +
      '<div class="pcm-panel__inner"><div class="pcm-cols">' + cols + '</div></div>' +
      '</div>';
    return '<li class="pcm-nav__item pcm-nav__item--has-panel" data-pcm-item>' +
      '<a class="pcm-nav__link" href="' + m.href + '"' + current + '>' + esc(m.label) + '</a>' +
      '<button class="pcm-nav__expander" type="button" aria-expanded="false" aria-controls="pcm-panel-' + m.key + '" aria-label="Ouvrir le sous-menu : ' + esc(m.label) + '">' + icon('arrow-down') + '</button>' +
      panel +
      '</li>';
  }).join('');
  const contact = '<li class="pcm-nav__item"><a class="pcm-nav__link" href="contact.html"' + (page === 'contact.html' ? ' aria-current="page"' : '') + '>Contact</a></li>';
  return '<div class="pcm-util"><div class="pcm-shell pcm-util__inner">' +
      '<span class="pcm-util__place">' + icon('pin') + ' Dakar, Sénégal</span>' +
      '<a class="pcm-util__tel" href="tel:+221338697401">' + icon('phone') + ' +221 33 869 74 01</a>' +
      '<a class="pcm-util__mail" href="mailto:contact@panafricare.org">' + icon('mail') + ' contact@panafricare.org</a>' +
      '<span class="pcm-util__grow"></span>' +
      '<span class="pcm-lang" role="group" aria-label="Langue du site">' +
        '<button class="pcm-lang__btn is-current" type="button" data-lang-open aria-haspopup="dialog" aria-controls="lang-dialog" aria-current="true" aria-label="Français — langue actuelle">FR</button>' +
        '<button class="pcm-lang__btn" type="button" data-lang-open aria-haspopup="dialog" aria-controls="lang-dialog" aria-label="English — version en préparation">EN</button>' +
        '<button class="pcm-lang__btn" type="button" data-lang-open aria-haspopup="dialog" aria-controls="lang-dialog" aria-label="Português — versão em preparação">PT</button>' +
      '</span>' +
      '<span class="pcm-util__note">Héritage Africare depuis 1970</span>' +
      '<a class="pcm-util__link" href="contact.html">Contact</a>' +
      '<button class="pcm-util__btn" type="button" data-prefs-open>' + icon('sliders') + ' Confort de lecture</button>' +
      '<a class="pcm-util__link" href="informations.html#accessibilite">Accessibilité</a>' +
      '</div></div>' +
    '<header class="pcm-head" data-header><div class="pcm-bar"><div class="pcm-shell pcm-bar__inner">' +
      brand('ink') +
      '<nav class="pcm-nav" id="pcm-main-nav" aria-label="Navigation principale">' +
        '<div class="pcm-mtop">' + brand('ink') +
          '<button class="pcm-close" type="button" data-pcm-close aria-label="Fermer le menu">' + icon('x') + '</button>' +
        '</div>' +
        '<ul class="pcm-mutils">' +
          '<li><a href="index.html">Accueil</a></li>' +
          '<li><a href="informations.html#accessibilite">Accessibilité</a></li>' +
          '<li><button type="button" data-prefs-open>' + icon('sliders') + ' Confort de lecture</button></li>' +
          '<li><button type="button" data-lang-open aria-haspopup="dialog" aria-controls="lang-dialog">' + icon('globe') + ' Langues · FR / EN / PT</button></li>' +
        '</ul>' +
        '<ul class="pcm-nav__list">' + top + contact + '</ul>' +
        '<div class="pcm-mfoot">' +
          '<a class="pcm-mcta" href="agir.html#donner" data-donate-open>Faire un don ' + icon('arrow-right') + '</a>' +
          '<p class="pcm-mnote">Héritage Africare depuis 1970 · PanAfricare depuis 2020</p>' +
          '<p class="pcm-mcontact"><a href="tel:+221338697401">+221 33 869 74 01</a><br><a href="mailto:contact@panafricare.org">contact@panafricare.org</a></p>' +
        '</div>' +
      '</nav>' +
      '<div class="pcm-actions">' +
        '<a class="pcm-cta" href="agir.html#donner" data-donate-open>Soutenir ' + icon('arrow-right') + '</a>' +
        '<button class="pcm-burger" type="button" data-pcm-burger aria-controls="pcm-main-nav" aria-expanded="false" aria-label="Ouvrir le menu"><span class="pcm-burger__lines" aria-hidden="true"></span><span class="pcm-burger__text">Menu</span></button>' +
      '</div>' +
    '</div></div></header>';
}
