# PanAfricare — « Demain se construit avec ceux qui le vivent »

> Maquette de refonte **statique** du site [panafricare.org](https://panafricare.org/), en français : **neuf pages statiques**, autonomes et sans dépendance à l’exécution. Contenus issus du site public, complétés et réorganisés ; toutes les limites sont signalées.
>
> **Aperçu en ligne :** [gsdiallo.github.io/panafricare-redesign](https://gsdiallo.github.io/panafricare-redesign/) · [code source](https://github.com/gsdiallo/panafricare-redesign). Déploiement automatique à chaque push sur `main` via GitHub Actions (dossier `site/`).

![Accueil PanAfricare après refonte — héros pleine largeur](previews/01-accueil-desktop.jpg)

## Lancer le site

~~~powershell
cd panafricare-redesign
node serve.cjs
# http://127.0.0.1:4173/
~~~

Depuis la racine du workspace : `node panafricare-redesign/serve.cjs 4173`. Le serveur n’a **aucune dépendance npm** et sert uniquement le dossier `site/`. Pour arrêter : Ctrl+C. Le site fonctionne aussi en ouvrant `site/index.html` directement, mais le serveur local est recommandé pour tester ancrages, dialogues et préférences.

![Programmes sur ordinateur](previews/02-programmes-desktop.jpg)
![Observatoire d’impact sur ordinateur](previews/03-impact-desktop.jpg)
![Accueil sur mobile](previews/04-accueil-mobile.jpg)
![Ressources sur ordinateur](previews/05-ressources-desktop.jpg)
![Direction sur ordinateur](previews/06-direction-desktop.jpg)

## Le parti pris

**Une ONG africaine n’a pas besoin de parler comme une ONG. Elle peut parler comme un acteur de confiance.** La refonte transforme la vitrine en un média de terrain clair, chaleureux et vérifiable.

- **Héros pleine largeur** : la photo de la productrice occupe toute la largeur ; un voile en dégradé vert forêt monte de la gauche vers la droite pour porter le titre sans le poser « à côté » de l’image. Sur mobile, le cadrage vertical réutilise `hero-portrait.webp` et le dégradé devient vertical. Badge « 7 pays » en pastille soleil, crédit photo discret.
- **Identité ancrée** : forêt profonde `#0c372b`, papier `#fffdf8`, crème, soleil `#f4c553`, terre cuite. L’emblème historique PanAfricare (Afrique, épis, liens) est repris et recoloré ; le logotype est recomposé en Fraunces + DM Sans.
- **Direction typographique** : Fraunces en titres (italiques comme voix éditoriale), DM Sans pour le corps. Polices variables auto-hébergées en WOFF2, licences OFL dans `site/assets/fonts/`.
- **Photographie** : images pleine ampleur, WebP, object-position adaptée, légendes et alternatives rédigées. La dignité des personnes représentées prime sur l’effet de manche.
- **Rythme** : héros, bande de preuves, manifeste, programmes en onglets, carte exploratoire, méthode, preuves, citation, appel au don dans la page. Les pages intérieures sont scandées par une **grande bande d’ancres numérotées** (Santé / Nutrition / … ; Mission / Méthode / …), scrollable horizontalement sur mobile.
- **Matière** : motif de tissage original (`weave-*.svg`), pensé comme fil de lien entre les sections, utilisé avec parcimonie pour préserver la lisibilité.
- **Pas d’invention** : les chiffres du tableau de bord sont **une démo explicitement étiquetée**. Les seuls résultats réels sont les repères d’héritage Africare, sourcés et datés (voir plus bas).

## Les neuf pages

| Page | Rôle | Points clés |
|---|---|---|
| `site/index.html` | Accueil | héros plein cadre, bande de preuves 1970→2020, manifeste, explorateur des 6 programmes accessible, carte Afrique à 7 pays, 4 leviers, héritage, observatoire, citation, quick-give, newsletter. Lien vers les portraits pays. |
| `site/programmes.html` | Programmes | six fiches longues (enjeu, réponse, priorités terrain) + **développement économique inclusif** (3 leviers) ; bande d’ancres à 7 entrées ; méthode et appel au don. |
| `site/impact.html` | Impact & transparence | 15 indicateurs filtrables, statistiques recalculées, export CSV, héritage Africare, redevabilité en 4 piliers, documents « à publier ». |
| `site/agir.html` | Agir avec nous | don en plusieurs étapes, partenariat, bénévolat, carrières, FAQ accessible, coordonnées. |
| `site/a-propos.html` | Qui sommes-nous | récit, timeline 1970→aujourd’hui, mission/vision, **effet PanAfricare**, méthode, présence (liens vers les portraits), gouvernance, **direction et équipes pays**. |
| `site/informations.html` | Informations & confiance | accessibilité, confidentialité, sauvegarde des personnes, signalement, mentions et crédits. |
| `site/ressources.html` | Ressources | six clés (nutrition, agriculture, santé, femmes, jeunes, eau) ; récit « effet PanAfricare » en 3 temps ; charte éditoriale ; espace presse. |
| `site/pays.html` | Où nous agissons | sept portraits complets : Sénégal, Burkina Faso, Tchad, Nigeria, Kenya, Angola, Zimbabwe ; repères datés et sourcés. |
| `site/contact.html` | Contact | bon canal selon le sujet, coordonnées du siège, note de signalement, lien vers les principes de sauvegarde. |

Navigation : `Notre approche` · `Programmes` · `Où nous agissons` · `Impact & transparence` · `Ressources` · `Qui sommes-nous` ; `Contact` et `Accessibilité` dans la barre utilitaire. Le bouton `Faire un don` ouvre le dialogue depuis n’importe quelle page. Les libellés de navigation et du bouton de don ne se coupent jamais sur deux lignes ; sous **1300 px**, la navigation complète cède la place au menu compact (`dialog` plein écran) ; le lien `Contact` reste accessible dans le menu.

## Les innovations majeures

1. **Parcours de don en 2 étapes (+ confirmation)** — fréquence (mensuel / ponctuel), montant 5 000 / 15 000 / 30 000 / 50 000 FCFA ou montant libre, affectation (urgent ou programme), récapitulatif vivant, coordonnées, puis écran de succès. Dialogue natif `<dialog>`, fermeture Échap, retour arrière, erreurs annoncées. Le quick-give de l’accueil préremplit la fréquence et le montant choisis.
2. **Observatoire d’impact** — 15 indicateurs filtrables par domaine. Les trois grands chiffres (nombre, taux moyen, nombre ≥ 80 %) sont recalculés selon le filtre. Export CSV côté client, avec BOM et séparateur `;`. Sans JS, les cartes restent lisibles ; les filtres et l’export nécessitent JS. Les données sont **fictives** et la qualification `DÉMO` est répétée.
3. **Redevabilité by design** — séparation nette entre héritage sourcé et démonstration. Documents non validés marqués `À publier` ; limites de la maquette (accessibilité, politique de sauvegarde, protection des données) écrites noir sur blanc. Canal de signalement proposé.
4. **Confort de lecture** — panneau de préférences : texte agrandi, contraste renforcé, animations réduites. Choix persistés dans `localStorage` (`paf-prefs`) et annoncés. Respecte aussi `prefers-reduced-motion`. Aucune préférence n’est envoyée ailleurs.
5. **Carte accessible** — l’Afrique est dessinée en SVG (Natural Earth, Mercator, 7 pays focus). Interactions synchronisées entre carte, boutons pays et panneau descriptif. La liste de boutons est l’alternative clavier/lecteur d’écran ; le SVG n’est pas un piège au clavier.
6. **100 % local, économe** — aucun script externe, cookie, tracker, CDN ou appel réseau automatique. CSS, JS, polices WOFF2 et images sont dans `site/assets/`. Environ 3,0 Mo au total. Seule URL externe : un lien volontaire vers OpenStreetMap sur la page contact.

## Ce qui est branché — et ce qui ne l’est pas

| Élément | État dans la maquette | Avant mise en ligne |
|---|---|---|
| Paiement du don | **simulation** : aucun montant prélevé, aucune donnée envoyée | brancher un prestataire conforme (carte, mobile money, virement) + reçus |
| Newsletter | **simulation** : adresse jamais transmise ni conservée, message explicite | connecter un outil d’emailing avec double opt-in |
| Tableau de bord | jeu de **15 indicateurs fictifs**, étiqueté DÉMO partout | connecter la base suivi-évaluation ; source, période, cible, validation interne par ligne |
| Chiffres de résultats | héritage **Africare** uniquement, période indiquée | valider les libellés et ajouter les résultats PanAfricare plus récents |
| Documents, politiques | « À publier » | publier les versions approuvées par la gouvernance |
| Images | banque locale issue de la médiathèque Panafricare | vérifier licences et consentements (voir `CREDITS.md`) |
| Profils de direction | noms, rôles et notices issus de la page Leadership publique | confirmer fonctions et parcours avec PanAfricare avant publication |
| Contact | `mailto:`, `tel:` et lien OpenStreetMap | brancher une adresse surveillée et valider les mentions légales |

## Structure du dossier

~~~text
panafricare-redesign/
├── site/                       # LE LIVRABLE, à héberger tel quel
│   ├── index.html · programmes.html · impact.html · agir.html · a-propos.html
│   ├── informations.html · ressources.html · pays.html · contact.html
│   └── assets/{css,js,img,fonts}
├── previews/                   # 6 captures (desktop + mobile + nouvelles pages)
├── build-site.mjs              # assemble les 9 pages statiques
├── site-data.mjs · layout.mjs · home.mjs · pages-core.mjs · pages-more.mjs · pages-extra.mjs
├── serve.cjs                   # serveur local sans dépendance (4173 par défaut)
├── audit-links.cjs             # liens locaux, ancres, ids uniques
├── research/                   # contenus source et métadonnées
├── image-manifest.json         # dimensions/poids des images générées
├── README.md · CREDITS.md
└── (scripts d’optimisation et de fabrication)
~~~

Le dossier `site/` est autoportant : pour héberger la maquette sur Netlify, Cloudflare Pages, GitHub Pages ou un serveur classique, copier son contenu. Les routes sont relatives par fichier `.html`.

### Reconstruire après édition

~~~powershell
node panafricare-redesign/build-site.mjs       # régénère les 9 pages HTML à partir des modules
node panafricare-redesign/audit-links.cjs      # vérifie liens locaux, ancres, ids, alternatifs
~~~

`site-data.mjs` centralise programmes, pays, méthodes, héritage et 15 indicateurs démo. `layout.mjs` contient `head`/navigation/footer, dialogues, icônes et carte SVG. `home.mjs`, `pages-core.mjs`, `pages-more.mjs` et `pages-extra.mjs` portent les sections. La feuille `site/assets/css/styles.css` est organisée par composants, puis responsive et impression. `site/assets/js/app.js` (598 lignes) ne s’exécute que localement.

## Qualité, accessibilité et vérifications faites

- **Desktop** testé à 1440×1000, 1301×300 (navigation complète sur une ligne), 1024×300 (menu compact) et 1180×850 ; **mobile** à 390×844, menu mobile à 390×667 ; aucune erreur console ou page. Vérifié après les derniers ajouts : héros, bandes d’ancres, nouvelles grilles, charte, presse, direction, économie incluse, pays, contact.
- **Parcours testés via navigateur automatisé** : onglet programme, sélection pays, dialogue de don (étape 1→2→3 succès, Échap), panneau de préférences, filtre impact + recalcul des stats + export CSV, menu mobile + fermeture Échap. Tous les étapes `completed`. Le menu mobile étendu (Ressources inclus) tient à 667 px de haut.
- **Liens** : 9 pages, **532 liens locaux**, **25 URLs CSS** contrôlés ; aucune ancre cassée, aucun `id` dupliqué, aucun asset externe. Tous les `img` ont un `alt`.
- **Contrastes** : les accents de texte sur papier/crème/sable utilisent `--terracotta-ink:#a13d19` (6,46 / 5,78 / 5,08:1) au lieu du terre cuite décoratif ; sur fond forêt, les italiques éditoriales passent en soleil (`#f4c553`). Budget visuel AA travaillé sans revendiquer une certification.
- **Accessibilité intégrée** : `lang=fr`, titres hiérarchisés, skip link, focus visible (3 px), `aria-current`, `aria-pressed`, onglets WAI-ARIA avec flèches, `aria-expanded` pour menu/FAQ, `alt` sur toutes les images, cibles généreuses, `prefers-reduced-motion`, `scrollbar-gutter: stable`.
- **Non fait** : audit RGAA/WCAG externe, test avec lecteurs d’écran réels, tests utilisateurs, tests de performance réseau. Cette maquette ne doit pas être présentée comme « certifiée accessible ».

## Limites éditoriales et avant publication

1. Le contenu de base provient des pages publiques de panafricare.org, récupérées le 23 décembre 2026 (voir `research/`). Les formulations sont réécrites pour la maquette : elles ne sont pas validées par l’organisation.
2. **Ajouts issus de la source** : développement économique inclusif (accès aux intrants et services, inclusion financière, mentorat gradué), récit de « l’effet PanAfricare », les six clés du centre médias, leadership et directions pays, portraits des sept pays et coordonnées. Les dates et chiffres sont présentés comme publiés dans la source ; les fonctions et attributions restent à confirmer.
3. Chiffres de l’héritage Africare : Nigeria CUBS OVC 2009–2014 (54 667 enfants accompagnés), Zimbabwe soja (5 000 ménages, projet primé InterAction 2010), Tchad onchocercose 1992–2003 (2 673 994 personnes traitées), 38 pays et près de 2 Md USD (Africare, 1970–2020). Ils décrivent l’héritage, pas les résultats actuels de PanAfricare.
4. **Ne pas confondre DÉMO et preuve** : dès qu’un chiffre sort de la base réelle, il doit être rattaché à une source, une période et une validation. Le bandeau et chaque badge `Démo` sont là pour l’empêcher.
5. Les documents (rapport annuel, états financiers, évaluations, politique de sauvegarde) ne sont pas fournis. Aucune mention légale complète, aucun numéro d’enregistrement ni dirigeant actuel n’a été inventé. La « charte éditoriale » et la « presse » sont des propositions de maquette, pas des documents approuvés.
6. Remplacer les liens de contact par une adresse surveillée ; vérifier les consentements pour toute photographie identifiable. Voir `CREDITS.md`.

## Source de l’idée de refonte

Audit effectué à partir de la version publique du site (WordPress REST, 50 pages, 99 médias). La proposition conserve : l’héritage 1970/2020, la mission/vision, les six programmes, les sept pays, les quatre approches transversales, la célébration du leadership africain et les faits datés d’Africare. Elle ajoute une architecture éditoriale, un langage visuel contemporain et des services numériques responsables (don simulé, observatoire, transparence, confort de lecture, ressources).

Crédits complets : [CREDITS.md](CREDITS.md).
