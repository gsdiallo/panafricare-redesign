# Crédits, provenance et droits

Maquette locale de refonte de [panafricare.org](https://panafricare.org/) — décembre 2026. Ce document est un inventaire de travail : il distingue ce qui est réutilisable, ce qui doit encore être autorisé et ce qui doit être remplacé avant publication.

## Photographies

Toutes les photos proviennent de la **médiathèque publique de Panafricare** (WordPress) ; les fichiers originaux téléchargés sont dans `assets/original/`. Les images ont été recadrées, redimensionnées et converties en WebP pour la maquette, sans supprimer les sources. **Aucune licence commerciale n’est fournie par ce dépôt.** La licence, la personne créditée et le consentement des personnes photographiées restent à vérifier avant toute mise en ligne réelle.

| Visuel final (`site/assets/img/`) | Fichier source (`assets/original/`) | Indice de crédit / statut |
|---|---|---|
| `hero.webp`, `hero-900.webp`, `hero-portrait.webp`, `og-panafricare.jpg` | `2228-shutterstock_1980269894-scaled.jpg` | fichier **Shutterstock** n° 1980269894 ; auteur non renseigné dans la médiathèque |
| `health.webp` | `2227-shutterstock_1789168913-scaled.jpg` | fichier **Shutterstock** n° 1789168913 ; auteur non renseigné |
| `nutrition.webp` | `2263-maza-104057.jpeg` | nom de fichier suggérant une image Pixabay (ID 104057) — **à confirmer** |
| `agriculture.webp` | `2225-ssa_agric-scaled.jpeg` | « ssa_agric », auteur non renseigné |
| `wash.webp` | `1858-photo-1520254553641-2eed4cf2ef26.jpeg` | identifiant de type **Unsplash** ; auteur non renseigné |
| `cooking.webp` | `1857-photo-1541704199033-f10724b07aef.jpeg` | identifiant de type **Unsplash** ; auteur non renseigné |
| `women.webp` | `2195-pexels-omotayo-tajudeen-3213283-scaled.jpg` | **Pexels** — Omotayo Tajudeen |
| `youth.webp` | `2204-pexels-tima-miroshnichenko-6509144-scaled.jpg` | **Pexels** — Tima Miroshnichenko |
| `kids.webp` | `2208-pexels-shelagh-murphy-2883380-scaled.jpg` | **Pexels** — Shelagh Murphy |
| `watermark-enfants.webp` | dérivé de `kids.webp` | **Pexels** — Shelagh Murphy ; filigrane décoratif, alpha calculé sur la luminance (encre sépia `41,36,31`, bords adoucis) — même vigilance consentement |
| `swing.webp` | `2207-pexels-git-stephen-gitau-1686467-1.jpg` | **Pexels** — Git Stephen Gitau |
| `favicon.png`, `apple-touch-icon.png` | recadrages de l’emblème PanAfricare | marque de l’organisation, usage de maquette |

Note : les légendes dans les pages citent parfois le crédit Pexels directement (photos enfants et swing). Les photos Pexels peuvent être utilisées selon leur licence, mais tout **visage identifiable** doit être utilisé avec respect, dans le consentement et sans suggérer une participation ou un témoignage qui n’est pas documenté. Plusieurs photographies (Shutterstock, Unsplash, maza) sont utilisées comme illustrations par l’organisation : vérifier la licence en cours de validité et, le cas échéant, la facture/l’abonnement de Panafricare.

Fichiers complémentaires téléchargés mais **non utilisés** dans le site : autres variantes de la médiathèque dans `assets/original/` (notamment `2199…`). Ils ne doivent pas être intégrés sans la même vérification.

## Marque et logo

- **Logo officiel horizontal** : `research/brand/logo-horizontal-official.png`, téléchargé depuis https://panafricare.org/wp-content/uploads/2021/01/logo-horizontal.png (555×221, alpha). Il est recadré à son contenu utile puis décliné en encre `#272420` (`site/assets/img/logo-official-ink.png`) et en blanc (`site/assets/img/logo-official-white.png`) pour les fonds sombres. Le logotype et le signe ® sont ceux de la source, pas une recomposition typographique.
- Les anciennes marques de la maquette forêt (emblème recoloré, wordmark en Fraunces) ont été retirées du site. Le logo reste une déclinaison de maquette : faire valider les usages et tailles auprès de PanAfricare avant publication.

## Typographies

- **Poppins** (Indian Type Foundry — Jonny Pinhorn) — SIL Open Font License 1.1. Texte : `site/assets/fonts/OFL-Poppins.txt`. La police est celle de la source Panafricare.
- **Georgia** — police système (Microsoft), utilisée en accent éditorial pour les mots en italique ; aucun fichier n’est redistribué.
- Fichiers Poppins WOFF2 auto-hébergés (`poppins-300/400/500/600/700-latin*.woff2`), CSS de chargement : `site/assets/fonts/fonts.css`. Aucun appel à Google Fonts au chargement. Les anciens fichiers Fraunces et DM Sans ont été retirés.

## Inspiration de navigation

La structure et les interactions du menu à trois niveaux (barre utilitaire, barre blanche sticky, panneaux à colonnes, accordéons et volet mobile) s’inspirent du site de la Fondation Thierno Ahmad Barro : https://gsdiallo.github.io/fondation-thierno-ahmad-barro/index.html. Les fichiers d’étude (HTML, CSS, JS) sont conservés dans `research/ftab/`. Aucun de ses visuels ou de sa charte n’est utilisé ; le code de `charte-nav.mjs`, `nav-charte.css` et `nav-charte.js` a été réécrit avec le préfixe `pcm-` pour PanAfricare.

## Carte

- Données : **Natural Earth**, `ne_110m_admin_0_countries.geojson` (domaine public), copie locale dans `research/ne_110m_countries.geojson` ; téléchargement initial via `download-geo.cjs`.
- Projection Mercator et tracé SVG générés localement dans `layout.mjs`. Les frontières sont indicatives et ne préjugent d’aucune position officielle.

## Contenus

Sources publiques de panafricare.org consultées les 23 et 25 décembre 2026 : pages et médias via l’API WordPress et les pages publiques. Copies : `research/pages-list.json`, `research/pages-content.json`, `research/media-list.json`.

- Récits et chiffres « héritage Africare » (Nigeria CUBS OVC 2009–2014 ; Zimbabwe, Best Practice Award for Access to Markets, Nutrition and Value Chain Development (2010) ; Tchad contre l’onchocercose 1992–2003 ; 1970 / 2020 ; 38 pays ; ~2 Md USD ; 7 pays ; 100 % des équipes africaines) : repris des contenus publiés par l’organisation, avec période indiquée. Ce ne sont pas des résultats d’évaluation produits par la maquette.
- Textes réécrits pour la maquette (manifeste, transitions, appels à l’action, microcopie, mise en récit des programmes, FAQ, glossaire, charte éditoriale, presse) : rédaction de maquette, **à faire valider par PanAfricare**.
- **Ajouts de contenu issus de la source** : développement économique inclusif (page « economic-development ») ; « effet Panafricare » et motif du tissage (page « what-we-do ») ; six clés du centre médias (page « media-center ») ; profils de direction, conseil d’administration et équipe du siège ; sept portraits pays avec archives programmatiques 2015–2021 ; **renforcement des capacités en pratique** ; **partenariats avec les entreprises** ; **chiffres de contexte** ; coordonnées (page « contact-us »). L’inventaire comparatif figure dans `research/content-gap-audit-draft.md`.
- Les chiffres de pays détaillés sont ceux publiés par l’organisation : Tchad onchocercose 1992–2003 = 2 673 994 personnes traitées, IEEWEP = +70 % de revenus en moyenne pour plus de 1 000 femmes du sud du Tchad en trois ans ; Burkina Faso Rassomdé = 30 ha irrigués et 617 USD de revenu hors-saison par ménage ; Nigeria CUBS OVC 2009–2014 = 54 667 enfants et 12 500 ménages ; Angola polio = 3 650 volontaires formés ; etc. Ils restent à faire valider et à actualiser avant publication.
- **Direction et gouvernance** : noms et fonctions repris des pages Leadership et History publiques du 23 décembre 2026 (Gorgui Diallo, Boubou Niane, Hubert Badiel, Dr Patrick Adah, Dominic Godana, Dr Peter Wirsiy, James Machikicho ; conseil d’administration : Mouhamadou Ndiaye, Chinonso Emehelu, Guy Eiferman, Stephen D. Cashin ; équipe du siège : Yves Clément Diagne, Ouleye Coumba Ba, Fatou K. Beye). Des monogrammes remplacent les portraits. Ces fonctions et parcours datent de la source et restent à confirmer avant publication.
- La **charte éditoriale** (« Parler de l’Afrique sans raccourcis ») et le **glossaire** sont des propositions rédactionnelles de la maquette, pas des politiques approuvées. La page presse signale l’absence d’actualités datées dans la source et n’en invente pas.
- La page contact utilise les coordonnées publiques de l’organisation (+221 33 869 74 01 ; contact@panafricare.org ; Villa N°8280, Sicap Sacré Coeur 1, Rue SC155, Dakar) et un lien volontaire vers une recherche OpenStreetMap ; aucun formulaire n’envoie de données.
- Témoignage affiché sur l’accueil : citation issue des contenus publics de l’organisation, traduite et adaptée.
- **Données du tableau de bord** : 15 indicateurs, cibles et valeurs entièrement fictifs, créés pour la démo et étiquetés DÉMO. Ils ne représentent aucun résultat publié par PanAfricare.
- Documents (rapport annuel, états financiers, évaluations, politique de sauvegarde) : **non fournis** ; les cartes « À publier » le disent explicitement.

## Éléments originaux de la maquette

- Motif de tissage : SVG original dessiné pour ce projet (`weave-light.svg`, `weave-dark.svg`, `weave-sun.svg`). Il ne reproduit pas un motif ethnique identifié.
- Jeu d’icônes SVG inline original ; grille, composants, styles et interactions : écrits pour ce projet.
- `assets/css/styles.css`, `assets/js/app.js`, modules `*.mjs`, `serve.cjs` et scripts de fabrication : aucune dépendance d’exécution ; Node et Python/Pillow n’ont servi qu’à l’assemblage et à l’optimisation locale.

## Vérification avant publication — minimum

1. Obtenir l’autorisation/licence de chaque photo et le consentement d’image des personnes reconnaissables (en particulier les enfants).
2. Remplacer ou supprimer les visuels dont la licence n’est pas confirmée.
3. Faire relire les contenus, chiffres historiques, rôles, gouvernance, politiques et mentions légales par PanAfricare.
4. Brancher des services réels (paiement, emailing, mesure d’impact) avec consentement, sécurité et conservation des données documentées.
5. Faire un audit d’accessibilité externe et tester avec des utilisateurs.

## Direction crème / gris foncé et langues

- Les tokens de la direction finale (crème `#f4efea`, papier `#fbf8f2`, charbon `#2b2a27`, encre `#242321`) et les surcharges sont dans `site/assets/css/charte.css` et `site/assets/css/nav-charte.css` ; le logo est recoloré en `#272420`.
- Le filigrane `watermark-enfants.webp` est dérivé de `kids.webp` (Pexels — Shelagh Murphy). C’est un usage décoratif de maquette ; il ne prouve aucune participation et doit être retiré si le consentement d’image n’est pas confirmé.
- Le CTA « Découvrir notre approche » (`btn--glass`) est une création CSS locale ; aucune bibliothèque tierce n’est chargée.
- Le sélecteur FR / EN / PT annonce les éditions anglaise et portugaise en préparation ; aucune traduction automatique n’est publiée. Les textes de ces versions restent à produire et à relire.
