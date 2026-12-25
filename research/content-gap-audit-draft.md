# Audit de couverture des contenus — ancien panafricare.org → refonte FR

**Brouillon de travail — 25 décembre 2026.** Aucun fichier du site n'a été modifié.

## 1. Méthode, périmètre et conventions

- **Ancien corpus** : *research/pages-content.json* (contenu rendu des pages archivées ; 31 slugs) et *research/pages-list.json* (50 pages listées). Les citations et faits sont issus du contenu HTML rendu, balises retirées.
- **Nouveau corpus** : texte visible des 9 pages de *site/* (index, programmes, impact, agir, a-propos, informations, ressources, pays, contact), après retrait des scripts, styles et balises. Les textes répétés (menu, pied de page, modales) n'ont pas valeur de preuve de couverture à eux seuls.
- **Statuts** : *Présent* = fait retrouvé, y compris traduit ou reformulé ; *Partiel* = thème repris mais un élément précis du fait manque ; *Absent* = aucune occurrence du fait, du chiffre ou de ses variantes dans le texte visible des 9 pages. « Absent » ne signifie pas que l'information est fausse ou que l'organisation ne la porte plus : elle n'est pas reprise dans la refonte.
- **Recherche** : texte normalisé, recherches littérales sur chiffres et mots-clés (ex. « 80 % », « 600 millions », « Shea Touch », « IETC », « Vita Cow », « 30 000 », « Jimmy Carter », « vitamine », « chômage », « minier »). Les traductions françaises ne sont jamais comptées comme des lacunes.
- **Ce qui est hors audit** : pages vides (*kenya* et *gouvernance-compliance* sont nulles dans le JSON ; *panafricare-in-the-news-events* est vide), *technical-areas-of-expertise* (seulement « UNDER CONSTRUCTION »), *donate-now* et *become-a-volunteer* (lorem ipsum), boutique/compte, gabarits WordPress. Absents du JSON de contenu, donc non comparables : *senior-staff*, *cross-cutting-theme*, *highlight-of-technical-approaches*, *home*, *contact* (variante). *Kenya* n'a donc pas de page ancienne à comparer.
- **Prudence** : les pages archivées datent d'environ 2015–2021. Les noms, fonctions, numéros et portefeuilles doivent être confirmés par l'organisation avant toute republication ; les suggestions ci-dessous sont des emplacements éditoriaux, pas des validations.
- **Repères** : 90 lignes de faits documentées dans 5 tableaux — 21 présents, 28 partiels, 41 absents.

## 2. Socle institutionnel, histoire, gouvernance

| Ancien fait (slug source) | Statut | Où c'est dans le nouveau site / suggestion d'intégration |
|---|---|---|
| ONG indépendante à but non lucratif, créée en juillet 2020, siège à Dakar (*who-we-are*, *history*) | Présent | a-propos (« Notre histoire »), accueil, FAQ d'agir. |
| Héritage d'Africare (fondée en 1970) ; environ 2 milliards de dollars investis en 50 ans dans 38 pays africains (*history*) | Présent | a-propos (chronologie), accueil, impact. |
| En 2020, Africare annonce l'arrêt de ses opérations aux États-Unis et soutient la création de PanAfricare, entité autonome basée au Sénégal (*history*) | Absent | À ajouter dans la chronologie 2020 de a-propos : explique la genèse. |
| Personnel et cadres issus d'Africare, professionnels de haut niveau (*history*) | Partiel | « Dans la continuité » est dit ; préciser la provenance des équipes. |
| Friends of PanAfricare, entité caritative américaine créée pour soutenir PanAfricare (*history*) | Absent | Gouvernance ou partenaires, si toujours active (à confirmer). |
| Conseil d'administration : Mouhamadou Ndiaye (président), Chinonso Emehelu (trésorier), Guy Eiferman (secrétaire), Stephen D. Cashin (membre) (*history*) | Absent | Créer un bloc « Conseil d'administration » dans a-propos. Bios détaillées ci-dessous. |
| Autres cadres : Yves Clément Diagne (directeur financier), Ouleye Coumba Ba (programmes internationaux), Fatou K. Beye (assistante RH) (*history*) | Absent | Compléter la section « Direction » ; statuts à confirmer. |
| Boubou Niane, directeur pays Sénégal (*history*) | Présent | a-propos, « Direction ». |
| Mission/vision : santé, agriculture, renforcement des capacités, générations présentes et futures (*mission-vision*, *who-we-are*) | Présent | Accueil (Notre mission / notre vision), a-propos. |
| Ressource « 10 Things to know about PanAfricare » (*mission-vision*) | Absent | Lien ou ressource sans équivalent dans les 9 pages. |
| 100 % du personnel est africain ; relations avec les leaders locaux, traditionnels et religieux, jusqu'aux présidents et Premiers ministres (*who-we-are*) | Partiel | a-propos : 100 % et chefs coutumiers/religieux ; la mention présidents/Premiers ministres manque. |
| Thèmes transversaux : développement économique, santé communautaire (nutrition, VIH, TB, COVID-19, santé maternelle), femmes, jeunes (*what-we-do*) | Partiel | Économie inclusive et les 6 programmes couvrent l'essentiel ; COVID-19 absent ; VIH et TB seulement dans la fiche Ressources « Santé ». |
| « Effet papillon » / « effet PanAfricare » constructif ; métaphore du tissage (*what-we-do*) | Présent | a-propos (« L'effet PanAfricare »), ressources. |
| Quatre expertises héritées d'Africare : engagement communautaire, renforcement des capacités, changement de comportement porté localement, partenariats public-privé innovants (*what-we-do*) | Présent | Les « quatre leviers / Notre méthode » de l'accueil, d'a-propos et de programmes. |
| Subventions, dons individuels et investissements d'entreprise transformés en impacts durables (*what-we-do*) | Partiel | L'idée est reprise ; la phrase sur les sources de financement n'apparaît pas. |
| Présence dans toutes les régions d'Afrique subsaharienne ; organisation africaine établie et dirigée par des Africains (*history*) | Partiel | Nouveau : 4 sous-régions, 7 pays, équipes africaines ; la formulation « toutes les régions » manque. |

**Bios du conseil d'administration (ancien *history* — à confirmer)** : Mouhamadou Ndiaye, président, professeur de chirurgie cardiovasculaire et thoracique, chef de département à l'Université Cheikh Anta Diop (ret.) ; Chinonso Emehelu, trésorier, directeur Afrique subsaharienne, relations gouvernementales internationales, ExxonMobil ; Guy Eiferman, secrétaire, directeur Healthcare Services & Solutions, Merck & Co (ret.) ; Stephen D. Cashin, membre, fondateur et CEO de Pan African Capital Group.

**Bios de direction (ancien *leadership*) — présentes dans a-propos** : Gorgui Diallo (plus de 25 ans, conception, mise en œuvre et gestion de projets), Boubou Niane (plus de 15 ans à Africare, Chief of Party), Hubert Badiel (19 ans, développement économique et urgences), Dr Patrick Adah (plus de 25 ans, dont 20 en paludisme et maladies infectieuses), Dominic Godana (représentant pays Kenya, Chief of Party du projet nutrition communautaire de Turkana), Dr Peter Wirsiy (études sur nutrition, eau, assainissement, vaccination, onchocercose), James Machikicho (plus de 20 ans en recherche et développement). Détails perdus : Université du Zimbabwe (Machikicho), ancien représentant pays d'Africare (Godana), études épidémiologiques et cartographie rapide de l'onchocercose (Wirsiy), liens « CONTACT ME ».

## 3. Approches et méthode

| Ancien fait (slug source) | Statut | Où c'est dans le nouveau site / suggestion d'intégration |
|---|---|---|
| Engagement communautaire : chaque projet est un partenariat ; citation « You have become part of our lives, so we must celebrate that » (*community-engagement*) | Présent | Accueil (« paroles du terrain ») ; a-propos « 01 Écouter ». |
| Diagnostics participatifs, consultation des leaders nationaux, d'entreprise, traditionnels et religieux, retours en continu, personnel souvent issu des communautés (*community-engagement*) | Partiel | a-propos cite évaluations, chefs coutumiers/religieux, entreprises locales ; le reste manque. |
| Sous-traitance aux entreprises locales (ex. bibliothèque communautaire) pour créer expérience et revenu (*community-engagement*) | Absent | Encadré « Ce que le partenariat change » dans a-propos. |
| Renforcement des capacités : formations directes, démonstrations, appui technique aux agents publics, OCB, individus (*capacity-building*) | Partiel | Le levier « Renforcement des capacités » est générique ; préciser les publics et modalités. |
| Exemples concrets : vulgarisateurs agricoles et parcelles de démonstration ; maçons et latrines ; agents de santé communautaire (sensibilisation, suivi, référence) ; appui aux campagnes de vaccination ; leaders et entrepreneuriat ; formation professionnelle locale (*capacity-building*) | Absent | Section « Le renforcement des capacités en pratique » sur a-propos ou programmes. |
| « Knowledge transfer » et « sustainability » inscrits dans tous les plans de projet (*capacity-building*) | Absent | Un paragraphe « Dans chaque projet » sous le levier 02. |
| Changement porté localement : 100 % personnel africain, tradition et innovation, confiance héritée de cinq décennies (*locally-driven-behavior-change*) | Présent | a-propos (100 %, réserve) ; accueil (« plus de cinquante ans ») ; levier 03. |
| « PanAfricare ne décide pas à la place de la communauté ; ni les ONG ni les bailleurs n'en ont le droit. » (*locally-driven-behavior-change*) | Absent | Ajouter comme citation forte dans le levier 03. |
| Apports privés : ressources humaines qualifiées, financement, outils et services (*innovative-public-private-partnership*) | Partiel | agir (« Devenir partenaire ») : mécénat, cofinancement, compétences ; outils/services manquent. |
| Partenariats avec les industries extractives ; contributions emploi, compétences, santé, éducation, infrastructures ; RSE durable, mutuellement bénéfique, mesurable (*innovative-public-private-partnership*) | Absent | Nouvelle section « Partenariats avec le secteur privé » (ou « Industries extractives »). |
| Développement économique : inclusion financière, formation, intrants, pompes solaires, services vétérinaires (*economic-development*) | Présent | programmes, « Économie inclusive » (points 01–02). |
| Mentorat gradué : étude de marché, formateurs locaux, coopératives, business literacy, pairs par étapes (*economic-development*) | Présent | programmes, « Économie inclusive » (point 03). |
| Question « donner un poisson ou apprendre à pêcher ? » ; le savoir ne périme pas (*capacity-building*) | Absent | Accroche possible du levier Renforcement des capacités (contenu éditorial). |

## 4. Programmes thématiques : chiffres et mécanismes

| Ancien fait (slug source) | Statut | Où c'est dans le nouveau site / suggestion d'intégration |
|---|---|---|
| Agriculture : environ 80 % des exploitations africaines sont de petites parcelles rurales ; avec savoirs et intrants (semences améliorées), elles peuvent maximiser leurs rendements (*agriculture-and-food-security*) | Absent | Encadré « Le saviez-vous ? » de la page Agriculture ou fiche Ressources. |
| Agriculture : sols déficitaires, pluies erratiques, technologie rare, crédit limité, marchés hors d'atteinte (*agriculture-and-food-security*) | Partiel | Gestion de l'eau/sols et marchés évoqués ; le diagnostic manque. |
| Nutrition : près de 40 % des enfants africains de moins de 5 ans sont malnutris (*nutrition*) | Absent | Encadré chiffre clé dans la fiche Nutrition. |
| Nutrition : 1 000 premiers jours = de la grossesse au deuxième anniversaire (*nutrition*) | Présent | Accueil/programmes ; ressources (« de la grossesse aux deux ans »). |
| Nutrition : jardins familiaux de consommation immédiate, démonstrations de jardinage et de cuisine, changement social et comportemental (*nutrition*) | Présent | Programme Nutrition ; ressources. |
| Nutrition : supplémentation en vitamine A ; mobiliser le recours aux services de santé ; bouche-à-oreille (*nutrition*) | Absent | Ajouter dans la fiche Nutrition et/ou le programme. |
| Santé : champs d'action VIH/sida, tuberculose, polio, santé maternelle et infantile, santé reproductive, orphelins et enfants vulnérables, paludisme (*health*) | Partiel | La fiche Ressources « Santé » cite paludisme, VIH, tuberculose, polio, santé maternelle ; OVC seulement via « protection de l'enfance » au Nigeria ; santé reproductive et COVID-19 absents. |
| WASH : plus faible couverture d'assainissement au monde ; ~70 % de la population, ~600 millions de personnes, sans assainissement amélioré ; défécation à l'air libre ; maladies hydriques (*water-sanitation-and-hygiene*) | Absent | Encadré chiffres clés de la fiche Eau & assainissement. |
| WASH — cas Zambie/Luapula : 10 % d'accès à l'eau potable ; clôture mai 2010 ; 48 écoles ; 155 villages ; 1 240 bénévoles ; 65 968 enfants et adultes formés ; 62 villages sans défécation à l'air libre ; 100 % des ménages avec latrines (*water-sanitation-and-hygiene*) | Absent | Étude de cas « Héritage — Zambie, Luapula » ; la Zambie est hors des 7 pays actuels. |
| Femmes : seulement 15 % des propriétaires fonciers de la région sont des femmes ; exposition à l'exploitation sexuelle, l'analphabétisme, la maladie (*womens-empowerment*) | Absent | Contexte de la fiche Autonomisation des femmes. |
| Femmes : leadership (comités, coaching), alphabétisation, formation commerciale, mobilisation, accès aux marchés internationaux (*womens-empowerment*) | Partiel | Leadership, alphabétisation, gestion, crédit, marchés présents ; comités de parties prenantes et dimension internationale manquent. |
| Jeunesse : les jeunes représentent 60 % des chômeurs d'Afrique (Banque mondiale) ; 15–20 millions de jeunes atteignent l'âge actif par an sur les trois prochaines décennies (*youth-empowerment*) | Absent | Encadré « Pourquoi c'est important » de la fiche Jeunesse. |
| Jeunesse : population subsaharienne doublée entre 2015 et 2050 ; ~60 % de la population africaine a moins de 25 ans ; la jeunesse rurale croît encore après 2050 ; migrations rural-rural ; facteurs push/pull (*youth-empowerment*) | Absent | Même encadré contextuel, à actualiser. |
| Jeunesse : compétences pour les systèmes agroalimentaires émergents (*youth-empowerment*) | Présent | Programme Autonomisation des jeunes et fiche Ressources. |

## 5. Pays : faits de contexte, succès et portefeuilles

Le tableau reprend les faits précis des 7 pages pays et de *where-we-work*. Les portefeuilles de programmes sont détaillés en annexe A.

| Ancien fait (slug source) | Statut | Où c'est dans le nouveau site / suggestion d'intégration |
|---|---|---|
| **Sénégal** — début en 1976 (*senegal*) | Présent | pays et chronologie a-propos. |
| Sénégal — dix domaines historiques : agriculture, santé, éducation, gouvernance, VIH, microentreprise, microfinance/crédit, tuberculose, WASH, femmes (*senegal*) | Partiel | Nouveau : santé communautaire, nutrition, paludisme, agriculture, inclusion financière. |
| Sénégal — succès PME (plans d'affaires, crédit), mentorat de femmes enceintes, journées d'information santé, 3e prix de l'Association des universités francophones de santé publique (juillet 2012) pour l'outil (*senegal*) | Partiel | Le nouveau ne cite que « 3e prix en juillet 2012 », sans association ni outil. |
| Sénégal — CLM, iCCM, paludisme dans 6 districts et 3 régions, plus de 30 000 bénéficiaires de bons alimentaires (*where-we-work*) | Partiel | À détailler dans le portrait pays ou les programmes Santé/Nutrition. |
| Sénégal — portefeuille de 7 programmes et leurs bailleurs (*senegal*) | Absent | Voir annexe A ; à ne reprendre qu'après validation. |
| Sénégal — ligne directe +221 33 869 7409 et gdiallo@panafricare.org (*senegal*) | Absent | À confirmer ; le nouveau site n'affiche que le +221 33 869 74 01. |
| **Burkina Faso** — début en 1974 ; plus de 28 provinces (*burkina-faso*) | Présent | pays et chronologie a-propos. |
| Burkina — 12 champs d'intervention (société civile, éducation, genre, gouvernance, santé/VIH, urgences, ressources naturelles, secteur privé, eau, femmes...) ; cible femmes, plus pauvres, moins de 5 ans, femmes enceintes/allaitantes (*burkina-faso*) | Partiel | Nouveau : sécurité alimentaire, eau, nutrition, résilience. |
| Burkina — Rassomdé : fin du projet en 2010 ; résistance à la crise de 2012 ; 30 ha irrigués ; 617 $/ménage en hors-saison ; alimentation toute l'année ; quasi-doublement de l'utilisation correcte des LLIN en 2012 (*burkina-faso*) | Partiel | 30 ha, 617 $ et canaux présents ; ajouter 2010/2012, sécurité alimentaire et LLIN. |
| Burkina — plus de 1 000 bénéficiaires de la réponse d'urgence (transferts/intrants, élevage, emplois femmes/jeunes, distribution alimentaire) (*where-we-work*) | Absent | Ajouter dans le portrait Burkina. |
| Burkina — portefeuille de 3 programmes (*burkina-faso*) | Absent | Voir annexe A. |
| Burkina — témoignage d'Ouedraogo P. Macaire, représentant de l'Union des producteurs de Tougo (*burkina-faso*) | Absent | Citation à ajouter (ou version courte). |
| Burkina — coordonnées pays : B.P. 608 Ouagadougou, 226-503-69371, hbadiel@africare.org (*burkina-faso*) | Absent | À vérifier avant reprise (e-mails @africare.org anciens). |
| **Tchad** — début 1973 ; bureau de N'Djamena 1983 (*chad*) | Présent | pays et chronologie a-propos. |
| Tchad — champs d'action historiques (agriculture, capacités, crédit, santé/VIH, urgences, ressources naturelles, nutrition, secteur privé, eaux de surface, WASH, femmes) (*chad*) | Partiel | Nouveau : agriculture, santé, eau, autonomisation des femmes, compost. |
| Tchad — onchocercose : 6 régions du sud, 1992–2003, 2 673 994 personnes traitées ; contribution à l'éradication ; visite de Jimmy Carter à Doba (*chad*) | Partiel | Date et chiffre présents ; ajouter les 6 régions, l'éradication et la visite de Jimmy Carter. |
| Tchad — retenues d'eau (barrages, puits pastoraux, domestiques, maraîchers), surnommées « lacs dans le désert » (*chad*) | Partiel | Nouveau : « retenues d'eau et forages » ; citation manquante. |
| Tchad — IEEWEP : plus de 1 000 femmes, +70 % en moyenne sur trois ans dans le sud ; partenariat Shea Touch (2013) ; dépassement du plafond de 2 $/jour (*chad*) | Partiel | Le chiffre est repris mais « en moyenne » et « sud » ont été retirés ; Shea Touch et 2 $/jour absents. |
| Tchad — portefeuille de 2 programmes (Batha-Ouaddaï, IEEWEP) (*chad*) | Absent | Voir annexe A. |
| Tchad — témoignage de Halime Outman, participante IEEWEP (*chad*) | Absent | Citation à ajouter. |
| Tchad — contact : Immeuble CNPS, Doba ; 235-6303-7306 (*chad*) | Absent | À vérifier avant reprise. |
| **Angola** — 1990 ; actif pendant et après la guerre civile (*angola*) | Présent | pays et chronologie a-propos. |
| Angola — champs d'action : agriculture, capacités publiques, santé/VIH, urgences, paludisme, nutrition, polio, WASH, femmes (*angola*) | Partiel | Nouveau : santé, nutrition, paludisme, polio, WASH. |
| Angola — polio : retour en 2005 après 2001 sans polio ; pic de 33 cas en 2010 ; export vers Congo, RDC, Namibie (*angola*) | Absent | Ajouter dans le portrait Angola. |
| Angola — riposte polio depuis 2000 : 3 650 volontaires, 6 des 12 provinces ; surveillance, transport de vaccins, immunisation, référence (*angola*) | Partiel | Nouveau : depuis 2000 et « plus de » 3 650 ; ajouter 6/12 et les tâches. |
| Angola — 72 agents de santé communautaires dans 12 quartiers ; LLIN, IPTp, prise en charge précoce (*where-we-work*) | Absent | Ajouter dans le portrait Angola (ou programme Santé). |
| Angola — portefeuille de 4 programmes (*angola*) | Absent | Voir annexe A. |
| Angola — contact : C.P. 16194 Luanda, +244-923-304810 (*angola*) | Absent | À vérifier avant reprise. |
| **Zimbabwe** — 1981, un an après l'indépendance, parmi les ONG les plus expérimentées (*zimbabwe*) | Partiel | Date présente ; ajouter le contexte. |
| Zimbabwe — champs d'action : agriculture, entreprise, santé/VIH, nutrition, WASH, femmes (*zimbabwe*) | Partiel | Nouveau : agriculture, nutrition, eau, marchés. |
| Zimbabwe — soja : prix InterAction 2010 (intitulé exact « Best Practice Award for Access to Markets, Nutrition and Value Chain Development »), 5 000 ménages, IETC, 3 huileries + machine Vita Cow, coopératives, actives 5 ans après (*zimbabwe*) | Partiel | Le nouveau renomme à tort le prix « prix InterAction de l'innovation » ; IETC, huileries, Vita Cow, coopératives manquent. |
| Zimbabwe — « Man Enough to Care » : engager les hommes dans la prévention et les soins du VIH (*zimbabwe*) | Présent | pays Zimbabwe. |
| Zimbabwe — portefeuille de 3 programmes (Amalima ; Gokwe Urban WASH, 24 000 habitants ; Rural WASH) (*zimbabwe*) | Absent | Voir annexe A. |
| Zimbabwe — contact : P.O. Box 308 Harare, +263 4 443 199 (*zimbabwe*) | Absent | À vérifier avant reprise. |
| **Nigeria** — début 1978 (*nigeria*) | Présent | pays et chronologie a-propos. |
| Nigeria — champs d'action : agriculture, VIH, planning familial, alphabétisation, paludisme, santé maternelle et infantile, nutrition, OVC, santé reproductive, cécité des rivières, WASH, femmes, jeunes (*nigeria*) | Partiel | Nouveau : santé, nutrition, protection de l'enfance, agriculture, jeunes. |
| Nigeria — CUBS OVC : USAID 2009–2014, Management Sciences for Health et Federal Ministry of Women Affairs, 11 États, 38 OSC, 54 667 enfants/12 500 ménages, 1 081 femmes, 511 bourses, plus de 14 000 adolescentes/aidantes (*nigeria*) | Partiel | Chiffres présents ; ajouter 11 États, 38 OSC, partenaires, thèmes de formation. |
| Nigeria — témoignage d'Ifeoma Chizoba, participante CUBS OVC (*nigeria*) | Absent | Citation à ajouter. |
| Nigeria — 4 programmes avec résultats : 301 025 LLIN ; 35 500 doses ACT ; Power Forward (10 écoles, 289 élèves) ; PIME II (plus d'un million traités, plus de 317 300 enfants de moins de 5 ans) (*nigeria*) | Absent | Voir annexe A ; ajouter les résultats phares sur la page pays ou les programmes. |
| Nigeria — Power Forward : 6e année, 300 jeunes/an (150 garçons/150 filles), 10 écoles, 600 pairs éducateurs, 20 écoles adoptées, 14–17 ans, 42 semaines de cursus (*where-we-work*) | Absent | Ajouter un encadré « Power Forward en chiffres ». |
| Nigeria — contact : 54b Fatai Idowu Arobieke Street, Lekki Phase 1, Lagos ; +234 1 454 4213 ; odoherty@africare.org (*nigeria*) | Absent | À vérifier avant reprise ; voir aussi le conflit de direction en section 7. |

**Kenya** : page ancienne nulle dans le JSON ; le nouveau portrait (nutrition/résilience, Turkana) s'appuie sur la page *leadership* et ne peut pas être comparé à un contenu ancien.

## 6. Contacts, médias, autres

| Ancien fait (slug source) | Statut | Où c'est dans le nouveau site / suggestion d'intégration |
|---|---|---|
| Standard téléphonique +221 33 869 74 01 ; siège Dakar ; 100 % équipes africaines (*contact-us*) | Présent | Contact, pied de page, accueil ; a-propos pour le 100 %. |
| Adresse Villa N°8280, Sicap Sacré Coeur 1, Rue SC155, Dakar (*senegal*, pied de page) | Présent | Contact et pied de page. |
| Coordonnées des bureaux pays — Burkina, Tchad, Angola, Zimbabwe, Nigeria (*pages pays*) | Absent | Aucune reprise ; à vérifier avant publication (anciens e-mails @africare.org). |
| Contacts individuels des dirigeants et boutons « CONTACT ME » (*leadership*) | Absent | Optionnel ; uniquement si les coordonnées sont actuelles. |
| Détails biographiques des dirigeants (Université du Zimbabwe, ancien représentant pays Africare, études épidémiologiques, cartographie rapide de l'onchocercose) (*leadership*) | Partiel | Les 7 profils sont présents ; ces détails sont absents. |
| Media center : six accroches « Read More » (nutrition, agriculture, santé, jeunesse, femmes, WASH) (*media-center*) | Absent | Pas d'équivalent ; Ressources propose six fiches nouvelles. Faible priorité, ne pas confondre avec des articles datés. |

## 7. Incohérences, risques éditoriaux et anglicismes

1. **« Depuis 1970 » appliqué à PanAfricare** (accroche du menu, métadonnées, « Depuis plus de cinquante ans ») alors que PanAfricare est née en juillet 2020. L'a-propos explique que 1970 est la naissance d'Africare ; l'accroche seule peut laisser croire que PanAfricare existe depuis 1970. Proposition : « Héritage Africare depuis 1970 ».
2. **« Notre présence la plus ancienne en Afrique de l'Ouest » à propos du Nigeria** (accueil, section pays) contredit les dates du site : Burkina 1974 et Sénégal 1976 précèdent Nigeria 1978. Supprimer ou reformuler. « Le plus vaste réseau » n'est pas sourcé par l'ancien site.
3. **Prix InterAction mal nommé** : le nouveau dit « prix InterAction de l'innovation » ; l'ancien intitulé est « InterAction's Best Practice Award for Access to Markets, Nutrition and Value Chain Development » (projet Zimbabwe Soybean Market Linkage). Rétablir l'intitulé exact, confirmé par l'organisation.
4. **« Plus de 3 650 volontaires »** (Angola) alors que l'ancien dit « 3,650 to date ». Ne pas ajouter « plus de » sans source.
5. **« Plus de 1 000 femmes ont augmenté leurs revenus de 70 % en trois ans »** (Tchad) : l'ancien précise « en moyenne » et « au sud du Tchad ». Rétablir « en moyenne » pour éviter une généralisation.
6. **Direction Nigeria : conflit ancien non arbitré** — la page Nigeria donne Dr Orode Doherty comme Country Director ; la page Leadership donne Dr Patrick Adah pour le Nigeria. La refonte a repris Patrick Adah. Faire confirmer par l'organisation.
7. **Téléphones divergents dans l'ancien** : contact général +221 33 869 74 01 ; page Sénégal +221 33 869 7409. Le nouveau n'utilise que le premier. Confirmer avant tout ajout.
8. **Casse incohérente** : « L'effet PanAfricain » (a-propos) contre « L'effet Panafricare » (ressources) ; « Panafricare » et « PanAfricare » alternent. Harmoniser.
9. **Libellés de carte en anglais** : les titres SVG et aria-labels de la carte d'accueil utilisent les données Natural Earth (« Afficher le Chad », title Chad, etc.). À franciser et vérifier avec un lecteur d'écran.
10. **Anglicismes résiduels** : « leadership » (12 occurrences), « Chief of Party » (2), « CEO » (1), « WASH » (4, notamment en étiquettes de priorités pays), « basket » (3), plus les noms propres « Power Forward », « Man Enough to Care », « CUBS OVC ». Propositions : développer « WASH » à la première occurrence ; « chef de mission » pour Chief of Party ; « pouvoir d'agir » ou « direction » selon le contexte pour leadership ; « basket-ball ».
11. **Indicateurs de démonstration** : les 15 indicateurs sont clairement étiquetés comme fictifs — pas une incohérence, mais ne pas les reprendre comme preuves. Les pages signalent elles-mêmes que les chiffres historiques restent à confirmer.
12. **Vision reformulée** : la nouvelle vision « des communautés en meilleure santé, plus productives et plus résilientes » n'est pas l'ancienne formulation (santé, agriculture, capacités, générations présentes et futures) ; l'ancienne est absorbée dans la mission. À assumer ou rétablir.

## 8. Liste priorisée des ajouts concrets (5–15)

1. **a-propos → « Conseil d'administration » et « Équipe »** — Ajouter les 4 administrateurs et leurs rôles (Ndiaye, Emehelu, Eiferman, Cashin, avec les bios ci-dessus) et les 3 cadres absents (Yves Clément Diagne, Ouleye Coumba Ba, Fatou K. Beye). Faire confirmer les mandats et fonctions actuels.
2. **a-propos → « 2020 : la transition depuis Africare »** — Ajouter qu'Africare a annoncé l'arrêt de ses opérations aux États-Unis et a soutenu la création de PanAfricare, entité autonome basée au Sénégal ; mentionner Friends of PanAfricare et la provenance des équipes.
3. **Programmes → « Pourquoi c'est important : les chiffres clés »** — 80 % des fermes africaines sont de petites parcelles rurales ; ~40 % des enfants de moins de 5 ans malnutris ; ~70 % de la population subsaharienne (600 millions) sans assainissement amélioré ; 15 % des propriétaires fonciers sont des femmes ; 60 % des chômeurs africains sont jeunes, 15–20 millions de nouveaux actifs par an, population doublée d'ici 2050, ~60 % ont moins de 25 ans.
4. **a-propos → « Le renforcement des capacités en pratique »** — Ajouter les exemples concrets : vulgarisateurs agricoles sur parcelles de démonstration, maçons formés aux latrines, agents de santé communautaire (sensibilisation, suivi, référence), appui aux campagnes de vaccination, leaders formés à l'entrepreneuriat, institutions locales de formation professionnelle.
5. **a-propos → « Partenariats avec le secteur privé et les industries extractives »** — Ajouter l'ancien développement minier : ressources humaines qualifiées, financement, outils et services ; emplois, compétences, santé, éducation, infrastructures ; RSE durable, mutuellement bénéfique, à retours mesurables.
6. **Nigeria → « CUBS OVC, l'héritage en chiffres »** — Ajouter 11 États, 38 OSC renforcées, les partenaires MSH et Federal Ministry of Women Affairs, 2009–2014, les thèmes de formation et le témoignage d'Ifeoma Chizoba. Ajouter un encadré **« Power Forward en chiffres »** : 42 semaines, 300 jeunes/an (150/150), 10 écoles, 600 pairs éducateurs, 20 écoles adoptées, 14–17 ans, 289 élèves pour le pilote.
7. **Pays → « Nos programmes et bailleurs (archive) »** — Rendre visibles les portefeuilles de l'annexe A : USAID, Fonds mondial, ExxonMobil, UNICEF/DFAT, Banque mondiale, OSIWA, BMGF, etc. Attention : ne reprendre qu'après validation, plusieurs programmes sont anciens.
8. **Angola → « Polio : revenir d'une épidémie » et « Paludisme au plus près »** — Ajouter le retour de la polio en 2005 (après une période sans polio depuis 2001), le pic de 33 cas en 2010, l'export vers Congo/RDC/Namibie, 6 des 12 provinces, les 3 650 volontaires et leurs tâches ; les 72 agents de santé communautaires dans 12 quartiers, LLIN et IPTp.
9. **Tchad → « IEEWEP : quand les revenus changent »** — Ajouter Shea Touch (2013), les ingrédients cosmétiques, le dépassement du plafond de 2 $/jour, rétablir « en moyenne » et « sud du Tchad » ; ajouter la citation de Halime Outman ; compléter l'onchocercose par les 6 régions et la visite de Jimmy Carter à Doba.
10. **Sénégal → « Nutrition, paludisme : le détail »** — Ajouter CLM, iCCM, 6 districts et 3 régions, plus de 30 000 bénéficiaires de bons alimentaires ; restituer l'Association des universités francophones de santé publique, l'outil de journée d'information et le 3e prix de juillet 2012, ainsi que les succès PME et mentorat.
11. **Burkina Faso → « Rassomdé, la preuve par la résilience »** — Ajouter fin du projet en 2010, résistance à la crise de 2012, alimentation toute l'année, quasi-doublement de l'usage correct des LLIN en 2012 ; plus de 1 000 bénéficiaires de la réponse d'urgence ; le témoignage d'Ouedraogo P. Macaire.
12. **Eau & assainissement → « Héritage : Zambie, Luapula »** — Ajouter les chiffres : 10 % d'accès à l'eau potable, 48 écoles, 155 villages, 1 240 bénévoles, 65 968 personnes formées, 62 villages sans défécation à l'air libre, 100 % des ménages avec latrines, clôture en mai 2010.
13. **Zimbabwe → « La filière soja »** — Corriger l'intitulé du prix InterAction, ajouter IETC, les 3 huileries, la machine Vita Cow, les coopératives, le caractère « trop complexe pour les petits exploitants » et les 24 000 habitants de Gokwe ; « Man Enough to Care » est déjà présent.
14. **a-propos → « Ce que le partenariat change »** — Ajouter la citation « PanAfricare ne décide pas à la place de la communauté… », le fait que le personnel est souvent issu des communautés, la consultation des leaders nationaux et d'entreprise, et l'exemple de la bibliothèque communautaire construite par une entreprise locale.
15. **Ressources → « Comprendre l'héritage »** — Restituer le lien « 10 Things to know about PanAfricare » et, si l'organisation le souhaite, les six accroches du Media Center ; ajouter supplémentation en vitamine A, santé reproductive, COVID-19.

---

## Annexe A — Portefeuilles pays archivés (absents du nouveau site)

Ces éléments sont issus des pages pays de l'ancien site (2015–2021). À valider avant publication : plusieurs programmes, zones et partenariats peuvent avoir pris fin.

### Sénégal (*senegal*) — 7 programmes

- **African Regional Rainfed Agriculture Project** — bailleur DFAT (Australie) ; Burkina Faso, Mali, Niger ; adopter des technologies de gestion des eaux de pluie.
- **Casamance Youth Agricultural Project** — OSIWA ; Serve Africa ; Ziguinchor ; former les jeunes à l'agriculture moderne et à la gestion d'entreprise.
- **Collaborative Community Based Technology to Improve Maternal & Child Health** — Saving Lives at Birth (USAID), ministère norvégien des Affaires étrangères, BMGF, Grand Challenges Canada, DfID ; Amref Health Africa, Dimagi ; Kaffrine, Kedougou, Saint-Louis, Sédhiou, Tambacounda, Ziguinchor ; santé maternelle et néonatale.
- **Community Health Project** — USAID ; ChildFund, CRS, Plan International, Enda Health, World Vision ; Ziguinchor, Sédhiou, Tambacounda, Kédougou, Kaffrine, Saint-Louis (Podor) ; renforcer les cases de santé.
- **Plan for Accelerated Action against Tuberculosis** — Fonds mondial ; Plan International, CRS, World Vision ; Sédhiou, Kaffrine, Tambacounda ; traitement TB à domicile et en case de santé.
- **Program to Reinforce the Fight Against Malnutrition** — Banque mondiale ; Fight Against Malnutrition ; Koumpentoum (Tambacounda) ; aide économique et activités génératrices de revenus pour femmes chefs de ménage.
- **Stop Ebola Scourge** — OSIWA ; Kédougou, Kolda, Sédhiou, Tambacounda, Ziguinchor ; éducation et surveillance communautaire.

### Burkina Faso (*burkina-faso*) — 3 programmes

- **African Regional Rainfed Agriculture Project** — DFAT ; ministères de l'Agriculture, de la Recherche, Fédération nationale des groupes de producteurs Naam ; Yatenga ; récupération et conservation de l'eau.
- **Promoting Small Scale Potato Production** — US Potato Board ; test de semences de pomme de terre américaines.
- **Rapid Assistance to Pastoralists in the Sahel Region** — USAID/OFDA ; ministère des Ressources animales ; Déou (Oudalan) ; systèmes pastoraux.

Témoignage : Ouedraogo P. Macaire, représentant du département de l'Union des producteurs de Tougo (« Africare comforts the poor man… »).

### Tchad (*chad*) — 2 programmes

- **Batha and Ouaddaï Food Security Initiative** — USAID ; Batha et Ouaddaï ; risques alimentaires, santé, moyens d'existence et résilience.
- **IEEWEP** (Initiative for the Economic Empowerment of Women Entrepreneurs) — ExxonMobil Foundation ; Logone Oriental ; compétences, productivité, stabilité socio-économique, alphabétisation et revenus des femmes.

Citation : Halime Outman, participante IEEWEP.

### Angola (*angola*) — 4 programmes

- **CORE Group Malaria Initiative** — ExxonMobil Foundation ; World Vision, Salvation Army, Caritas, Twayavoka ; Cunene, Namibe, Zaire, Luanda, Uige ; enfants de moins de 5 ans et femmes.
- **Polio Eradication Project** — BMGF, USAID ; World Vision, CRS, Salvation Army ; mêmes provinces ; systèmes d'immunisation.
- **Prevention of Mother to Child HIV Transmission in Cazenga** — Charities Aid Foundation, Positive Action Child Fund ; Cazenga (Luanda) ; observance du traitement chez les femmes enceintes VIH+.
- **Quipungo Malaria Community Health Workers** — ExxonMobil Foundation ; Quipungo (Huíla) ; enfants de moins de 5 ans et femmes.

### Zimbabwe (*zimbabwe*) — 3 programmes

- **Amalima** — USAID ; CNFA ; résilience aux chocs alimentaires.
- **Gokwe Urban WASH Programme** — DFAT, UNICEF ; Gokwe Town Council ; Gokwe town ; 24 000 habitants ; maladies liées à l'eau.
- **Improving Water, Sanitation and Hygiene in Rural Areas of Zimbabwe** — UNICEF ; Gokwe Sud et Nord (Midlands), Bikita, Mhondoro Ngezi ; charge de collecte d'eau des femmes et filles ; OMD 2015.

### Nigeria (*nigeria*) — 4 programmes

- **Malaria Control Interventions for Impact** — Fonds mondial ; National Malaria Elimination Program ; Edo et Delta ; renforcement des formations sanitaires ; **301 025 moustiquaires LLIN**.
- **Malaria Prevention in ExxonMobil Supplier Communities (MAPS-C)** — ExxonMobil Foundation ; Akwa Ibom et Rivers ; **35 500 doses d'ACT**.
- **Power Forward** — ExxonMobil Foundation ; NBA ; 10 lycées publics et privés d'Abuja ; pilote : **289 élèves** formés ; santé, leadership, compétences de vie.
- **Promoting Initiative for Malaria Eradication II** — Fonds mondial ; Society for Family Health ; Akwa Ibom, Bayelsa, Cross Rivers, Delta, Edo, Rivers ; vendeurs de médicaments patentés ; **plus d'un million de personnes traitées, dont plus de 317 300 enfants de moins de 5 ans**.

Coordonnées pays archivées (toutes absentes du nouveau site) : voir section 6 pour les pays ; téléphones, P.O. Box et e-mails @africare.org ne doivent pas être republiés sans vérification.

---

### Note de contrôle

- 9 pages FR parcourues : index, programmes, impact, agir, a-propos, informations, ressources, pays, contact.
- Aucun fichier de *site/* ni *.mjs* modifié.
- Fichier de travail temporaire d'extraction supprimé après rédaction.
