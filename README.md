# PanAfricare — « Demain se construit avec ceux qui le vivent »

> Maquette de refonte **statique** du site [panafricare.org](https://panafricare.org/), en français : **neuf pages**, autonomes et sans dépendance à l’exécution. Contenus issus du site public, complétés et réorganisés ; toutes les limites sont signalées.
>
> **Aperçu en ligne :** [gsdiallo.github.io/panafricare-redesign](https://gsdiallo.github.io/panafricare-redesign/) · [code source](https://github.com/gsdiallo/panafricare-redesign). Déploiement automatique à chaque push sur `main` via GitHub Actions (dossier `site/`).

![Accueil PanAfricare — héros pleine largeur, charte Panafricare](previews/01-accueil-desktop.jpg)

## Dernière direction : crème, gris foncé et enfants en filigrane

La refonte s’appuie sur la charte PanAfricare relevée le 25 décembre 2026, puis réorientée après retours : **moins de vert**, davantage de **crème #f4efea**, de **papier #fbf8f2** et de **gris foncé #2b2a27**. Les accents de marque restent présents avec parcimonie (orange/terre cuite, jaune doux, corail, bleu ciel) ; aucun grand aplat vert ne subsiste.

- **Identité** : logo horizontal officiel, blanc sur les fonds sombres et décliné en encre `#272420` pour le header. **Poppins** (auto-hébergée, SIL OFL) pour la structure et **Georgia** (police système) pour l’accent éditorial.
- **Héro plus clair** : photo de productrice pleine largeur, voile neutre allégé. Au-delà de 1300 px, dégradé latéral discret à droite (l’opacité monte à 0,64 au bord droit) ; à 1001–1300 px, dégradé latéral adapté à la colonne de texte ; sous 1000 px et 760 px, dégradés verticaux plus doux. Ombres portées légères sur le titre et le chapeau pour maintenir la lecture sans assombrir la photo.
- **Enfants en filigrane** : `assets/img/watermark-enfants.webp` (1200×800, dérivé de `kids.webp`, encre sépia, alpha calculé sur la luminance, bords adoucis). Il est posé sur les héros intérieurs, le manifeste d’accueil et la section don. C’est un élément d’ambiance, pas une preuve de programme.
- **« Découvrir notre approche » en liquid glass animé** : uniquement sur ce CTA du héro (`btn--glass`) — bord translucide, `backdrop-filter: blur(20px) saturate(1.35)`, reflets mouvants flous, balayage de lumière et ombres internes. Animation ralentie et désactivée par `prefers-reduced-motion` ou le réglage « Réduire les animations ».
- **Langues FR / EN / PT** : sélecteur dans la barre utilitaire et le volet mobile ; le dialogue « Une mission, trois langues. » indique que le français est disponible, que l’anglais et le portugais sont en préparation, et permet d’être informé. **Aucune traduction automatique n’est publiée** : ces boutons préparent les versions EN/PT, dont les contenus restent à traduire et relire.
- **Navigation à trois niveaux, inspirée de FTAB** — barre utilitaire noire, puis barre principale **blanche et sticky** ; six entrées, dont cinq à panneau (`Qui sommes-nous`, `Programmes`, `Où nous agissons`, `Impact`, `Agir`) et un lien simple `Contact`. Chaque panneau présente des colonnes thématiques, un lien-tête et des liens secondaires. Mêmes principes de survol, focus, clavier et `aria-current`.
- **Icônes de sous-menu** : chaque colonne des cinq panneaux porte une vignette thématique (livre, réglages, bouclier, épingle, cœur, épi, personnes, grille, globe, courbe, etc.) et chaque lien secondaire un petit chevron discret. Les 19 colonnes et leurs 54 liens restent lisibles au clavier et sur mobile ; les icônes sont décoratives (`aria-hidden`).
- **Mobile et tablette** : sous **1300 px**, la barre principale bascule sur `Soutenir` + `Menu`. Le volet plein écran reprend les groupes en accordéon ; `aria-expanded`, `inert`, piège de focus, fermeture avec Échap et retour du focus sont gérés. La navigation ne se coupe jamais sur deux lignes (vérifié à 1024, 1301 et 1440 px).
- **Complétude** : un audit de contenu (90 faits de la source comparés aux pages, 21 présents / 28 partiels / 41 absents) a conduit à ajouter le conseil d’administration et l’équipe du siège, le renforcement des capacités en pratique, les partenariats avec les entreprises, les chiffres de contexte et les archives pays. Les sept portraits pays sont enrichis de repères sourcés et datés.

![Méga-menu Qui sommes-nous : une icône thématique sur chaque colonne](previews/07-mega-menu-desktop.jpg)
![Menu mobile : accordéon Qui sommes-nous avec les icônes de sous-menu](previews/08-menu-mobile.jpg)
![Langues : le dialogue de préparation FR / EN / PT](previews/09-langue-dialog.jpg)

## Lancer le site

~~~powershell
cd panafricare-redesign
node serve.cjs
# http://127.0.0.1:4173/
~~~

Depuis la racine du workspace : `node panafricare-redesign/serve.cjs 4173`. Le serveur local n’a **aucune dépendance npm** et sert uniquement le dossier `site/`. Pour arrêter : Ctrl+C. Le site fonctionne aussi en ouvrant `site/index.html` directement, mais le serveur local est recommandé pour tester ancrages, dialogues et préférences.

![Programmes sur ordinateur](previews/02-programmes-desktop.jpg)
![Observatoire d’impact sur ordinateur](previews/03-impact-desktop.jpg)
![Accueil sur mobile](previews/04-accueil-mobile.jpg)
![Ressources sur ordinateur](previews/05-ressources-desktop.jpg)
![Direction sur ordinateur](previews/06-direction-desktop.jpg)

## Le parti pris éditorial

- **Raconter par les preuves** : héros pleine largeur sur une photo de productrice ; bande de preuves 1970 → 2020 ; cartes d’impact héritées d’Africare, datées et qualifiées comme telles. Un chiffre sans période identifiable n’est pas présenté comme un résultat actuel.
- **Une expérience de lecture guidée** : chapitres numérotés, grandes bandes d’ancres soulignées d’un ruban corail / or / bleu, typographie forte, photographies pleine ampleur. Le motif de tissage original ne reproduit pas un motif ethnique identifié ; il est utilisé avec parcimonie.
- **Une média de terrain, pas une vitrine** : programme en onglets accessible, carte Afrique à 7 pays (SVG Natural Earth + liste de boutons), lexique éditorial, ateliers, dossier « Informations & confiance ».
- **Rien d’inventé** : les chiffres de l’observatoire sont une **démo explicitement étiquetée**. Les seuls résultats réels sont les repères d’héritage Africare, sourcés et datés (voir plus bas).

## Les neuf pages

| Page | Rôle | Points clés |
|---|---|---|
| `site/index.html` | Accueil | héros plein cadre, bande de preuves 1970→2020, manifeste, explorateur des 6 programmes accessible, carte Afrique à 7 pays, 4 leviers, héritage, observatoire, citation, quick-give, newsletter. |
| `site/programmes.html` | Programmes | six fiches longues + **développement économique inclusif** (3 leviers) ; chiffres de contexte sourcés ; bande d’ancres ; appel au don. |
| `site/impact.html` | Impact & transparence | 15 indicateurs filtrables, statistiques recalculées, export CSV, héritage Africare, redevabilité en 4 piliers, documents « à publier ». |
| `site/agir.html` | Agir avec nous | don en plusieurs étapes, partenariat, bénévolat, carrières, FAQ accessible, coordonnées. |
| `site/a-propos.html` | Qui sommes-nous | récit, timeline 1970→aujourd’hui, mission/vision, effet PanAfricare, méthode, renforcement des capacités, partenariats, présence, **conseil d’administration**, direction et équipes pays. |
| `site/informations.html` | Informations & confiance | accessibilité, confidentialité, sauvegarde des personnes, signalement, mentions et crédits. |
| `site/ressources.html` | Ressources | six clés (nutrition, agriculture, santé, femmes, jeunes, eau) ; récit « effet PanAfricare » en 3 temps ; charte éditoriale ; espace presse. |
| `site/pays.html` | Où nous agissons | sept portraits complets : Sénégal, Burkina Faso, Tchad, Nigeria, Kenya, Angola, Zimbabwe ; repères datés, sourcés et archives programmatiques. |
| `site/contact.html` | Contact | bon canal selon le sujet, coordonnées du siège, note de signalement, lien vers les principes de sauvegarde. |

Les panneaux du menu pointent également vers les ancres utiles : `#contexte`, `#capacites`, `#partenariats`, `#gouvernance`, profils pays et pages thématiques.

## Les innovations majeures

1. **Parcours de don en 2 étapes (+ confirmation)** — fréquence, montant 5 000 / 15 000 / 30 000 / 50 000 FCFA ou montant libre, affectation, récapitulatif, coordonnées puis écran de succès. Dialogue natif `<dialog>`, Échap, erreurs annoncées. Le quick-give de l’accueil préremplit le choix.
2. **Observatoire d’impact** — 15 indicateurs filtrables par domaine ; trois grands chiffres recalculés ; export CSV côté client (BOM et `;`). Les données sont **fictives** et la qualification `DÉMO` est répétée. Sans JS, les cartes restent lisibles.
3. **Redevabilité by design** — séparation nette entre héritage sourcé et démonstration ; documents non validés marqués `À publier` ; limites de la maquette écrites noir sur blanc ; canal de signalement proposé.
4. **Confort de lecture** — texte agrandi, contraste renforcé, animations réduites, persistés dans `localStorage` (`paf-prefs`). Respecte aussi `prefers-reduced-motion`. Aucune préférence n’est envoyée ailleurs.
5. **Carte accessible** — l’Afrique est en SVG (Natural Earth, Mercator, 7 pays focus). Boutons pays et panneau descriptif synchronisés ; le SVG n’est pas un piège au clavier.
6. **100 % local, économe** — aucun script externe, cookie, tracker, CDN ou appel réseau automatique. CSS, JS, polices WOFF2 et images dans `site/assets/`. Environ **2,9 Mo**. Seule URL externe : un lien volontaire vers OpenStreetMap sur la page contact.

## Ce qui est branché — et ce qui ne l’est pas

| Élément | État dans la maquette | Avant mise en ligne |
|---|---|---|
| Paiement du don | **simulation** : aucun montant prélevé, aucune donnée envoyée | brancher un prestataire conforme (carte, mobile money, virement) + reçus |
| Newsletter | **simulation** : adresse jamais transmise ni conservée | outil d’emailing avec double opt-in |
| Tableau de bord | jeu de **15 indicateurs fictifs**, étiqueté DÉMO partout | connecter le suivi-évaluation ; source, période, cible, validation interne par ligne |
| Chiffres de résultats | héritage **Africare** uniquement, période indiquée | valider les libellés et ajouter les résultats PanAfricare plus récents |
| Documents, politiques | « À publier » | publier les versions approuvées par la gouvernance |
| Images | banque locale issue de la médiathèque Panafricare | vérifier licences et consentements (voir `CREDITS.md`) |
| Profils de direction | noms, rôles et notices issus des pages publiques | confirmer fonctions et parcours avant publication |
| Langues | sélecteur FR / EN / PT et dialogue de préparation | publier les versions EN/PT uniquement après traduction et relecture humaines |
| Contact | `mailto:`, `tel:` et lien OpenStreetMap | adresse surveillée et mentions légales validées |

## Structure du dossier

~~~text
panafricare-redesign/
├── site/                       # LE LIVRABLE, à héberger tel quel
│   ├── index.html · programmes.html · impact.html · agir.html · a-propos.html
│   ├── informations.html · ressources.html · pays.html · contact.html
│   └── assets/{css,js,img,fonts}
├── previews/                   # 9 captures : desktop, mobile, méga-menu, menu mobile et dialogue de langues
├── build-site.mjs               # assemble les 9 pages statiques
├── layout.mjs · site-data.mjs · home.mjs · pages-core.mjs · pages-more.mjs · pages-extra.mjs
├── mega-nav.mjs · charte-nav.mjs · content-supplements.mjs   # nav 3 niveaux + compléments éditoriaux
├── site/assets/css/charte.css   # surcouche charte (après styles.css)
├── site/assets/css/nav-charte.css · site/assets/js/nav-charte.js
├── serve.cjs                   # serveur local sans dépendance (4173 par défaut)
├── audit-links.cjs             # liens locaux, ancres, ids uniques, assets
├── research/                   # sources, audit de contenu, référence nav FTAB, charte relevée
├── image-manifest.json         # dimensions/poids des images générées
├── README.md · CREDITS.md
└── (scripts d’optimisation et de fabrication)
~~~

Le dossier `site/` est autoportant. Les chemins sont relatifs : copier son contenu sur Netlify, Cloudflare Pages, GitHub Pages ou un serveur classique.

### Reconstruire après édition

~~~powershell
node panafricare-redesign/build-site.mjs       # régénère les 9 pages HTML à partir des modules
node panafricare-redesign/audit-links.cjs      # vérifie liens locaux, ancres, ids, assets
~~~

`site-data.mjs` centralise programmes, pays, méthodes, héritage et 15 indicateurs démo. `layout.mjs` contient head, footer, dialogues, icônes et carte SVG ; `charte-nav.mjs` et `mega-nav.mjs` portent le header et ses 5 panneaux. `content-supplements.mjs` construit les ajouts d’audit (conseil, capacités, partenariats, contexte). `styles.css` reste la base, puis `charte.css` et `nav-charte.css` s’appliquent. `site/assets/js/app.js` et `nav-charte.js` ne chargent aucune dépendance.

## Qualité, accessibilité et vérifications faites

- **Desktop** : 1440×1000, 1301×300, 1024×300 ; **mobile** : 390×844, menu à 390×667. Vérifiés après la révision : tous les hauts de pages intérieures, héros, bandes d’ancres, 5 stats de contexte, conseil, capacités, partenariats, archives pays, direction, dashboard, héritage et don.
- **Parcours testés via navigateur automatisé** : ouverture du méga-menu `Programmes` au clic, menu mobile avec accordéon, onglets programme, sélection pays, dialogue de don (étape 1→2→3 succès), préférences, filtre impact + recalcul + CSV, FAQ. La fermeture avec Échap, les flèches, le survol et le piège de focus sont implémentés dans `nav-charte.js` ; ils restent à vérifier avec un lecteur d’écran réel.
- **Langues et CTA** : ouverture du dialogue « Une mission, trois langues. » par le bouton FR actif, du dialogue de don et des préférences de lecture depuis le header ; ligne Langues présente dans le volet mobile. Aucune erreur JavaScript lors de ces parcours. Les animations CSS du CTA en verre liquide sont neutralisées par le réglage « Réduire les animations » ; le mouvement n’a pas été mesuré image par image.
- **Liens** : 9 pages, **1 180 liens locaux**, **27 URLs CSS** contrôlés ; aucune ancre cassée, aucun `id` dupliqué, aucun asset externe. Tous les `img` ont un `alt`.
- **Contrastes** : sur les surfaces crème/papier, textes en encre `#242321`, textes secondaires `#665e54`, accents de texte terre cuite `#a53f1d` ; sur charbon `#2b2a27` et ses variantes, textes crème/blanc et italiques jaunes ou blancs. Le voile du héro a été allégé et vérifié à 1440, 1301, 1024, 900 et 390 px ; la lecture reste confortable sur la photo. Les cartes méthode gardent un accent charbon puis corail/or/ciel. Budget visuel AA travaillé sans revendiquer une certification.
- **Accessibilité** : `lang=fr`, titres hiérarchisés, skip link, focus visible, `aria-current`, `aria-expanded`, `aria-controls`, `aria-hidden`, `inert` sur le volet mobile, onglets WAI-ARIA avec flèches, `alt` sur toutes les images, `prefers-reduced-motion`, `scrollbar-gutter: stable`.
- **Non fait** : audit RGAA/WCAG externe, test avec lecteurs d’écran réels, tests utilisateurs, tests de performance réseau. Cette maquette ne doit pas être présentée comme « certifiée accessible ».

## Limites éditoriales et avant publication

1. Le contenu de base provient des pages publiques de panafricare.org, récupérées les 23 et 25 décembre 2026 (voir `research/`). Les formulations sont réécrites pour la maquette : elles ne sont pas validées par l’organisation.
2. **Ajouts issus de la source** : développement économique inclusif ; effet PanAfricare ; six clés du centre médias ; leadership, conseil d’administration et équipe du siège ; renforcement des capacités en pratique ; partenariats avec les entreprises ; chiffres de contexte ; portraits pays et archives 2015–2021. Les fonctions et attributions restent à confirmer.
3. Chiffres de l’héritage Africare : Nigeria CUBS OVC 2009–2014 (54 667 enfants), Zimbabwe soja (5 000 ménages, prix Best Practice Award for Access to Markets, Nutrition and Value Chain Development 2010), Tchad onchocercose 1992–2003 (2 673 994 personnes traitées), 38 pays et près de 2 Md USD (Africare, 1970–2020). **Ce sont des résultats historiques d’Africare, pas des résultats actuels de PanAfricare.**
4. **Ne pas confondre DÉMO et preuve** : tout chiffre issu de la base réelle doit être rattaché à une source, une période et une validation. Le bandeau et chaque badge `Démo` sont là pour l’empêcher.
5. Les documents (rapport annuel, états financiers, évaluations, politique de sauvegarde) ne sont pas fournis. Aucune mention légale complète ni numéro d’enregistrement n’est inventé. La charte éditoriale et la page presse sont des propositions de maquette.
6. Remplacer les liens de contact par une adresse surveillée ; vérifier les consentements pour toute photographie identifiable. Voir `CREDITS.md`.

## Sources et audit

Audit effectué à partir de la version publique du site (WordPress REST, 50 pages, 99 médias), de la feuille de style d’origine et de captures le 25 décembre 2026. L’audit de contenu complet est dans `research/content-gap-audit-draft.md` ; la référence de navigation et le CSS/JS FTAB analysés sont dans `research/ftab/` ; les captures de la charte sont dans `research/brand/` et `.qa/` (non versionné).

Crédits complets : [CREDITS.md](CREDITS.md).
