// Navigation à trois niveaux : entrée principale → panneau (colonnes) → liens.
// Le contenu est organisé pour être repris par header() dans layout.mjs.
export const MEGA_NAV = [
  {
    "key": "about",
    "label": "Qui sommes-nous",
    "href": "a-propos.html",
    "pages": [
      "a-propos.html"
    ],
    "cols": [
      {
        "label": "Notre histoire",
        "icon": "book",
        "href": "a-propos.html#histoire",
        "desc": "D’Africare en 1970 à PanAfricare : une même conviction, faire avec les communautés.",
        "links": [
          [
            "Histoire & mission",
            "a-propos.html#histoire"
          ],
          [
            "L’héritage Africare",
            "impact.html#heritage"
          ],
          [
            "Notre mission",
            "a-propos.html#mission"
          ]
        ]
      },
      {
        "label": "Notre méthode",
        "icon": "sliders",
        "href": "a-propos.html#methode",
        "desc": "Quatre leviers qui se renforcent, au plus près du terrain.",
        "links": [
          [
            "Les quatre leviers",
            "a-propos.html#methode"
          ],
          [
            "L’effet PanAfricare",
            "ressources.html#effet"
          ],
          [
            "Développement économique inclusif",
            "programmes.html#economie"
          ],
          [
            "Renforcement des capacités en pratique",
            "a-propos.html#capacites"
          ]
        ]
      },
      {
        "label": "Gouvernance",
        "icon": "shield",
        "href": "a-propos.html#gouvernance",
        "desc": "Une direction africaine et des engagements clairs.",
        "links": [
          [
            "Conseil d’administration",
            "a-propos.html#gouvernance"
          ],
          [
            "Conseil & direction",
            "a-propos.html#direction"
          ],
          [
            "Notre redevabilité",
            "impact.html#redevabilite"
          ],
          [
            "Informations & confiance",
            "informations.html"
          ]
        ]
      },
      {
        "label": "Présence",
        "icon": "pin",
        "href": "pays.html",
        "desc": "Sept pays, quatre sous-régions, des équipes au plus près des besoins.",
        "links": [
          [
            "Les sept pays en détail",
            "pays.html"
          ],
          [
            "Carte des interventions",
            "index.html#pays"
          ],
          [
            "Bureaux & contact",
            "contact.html"
          ]
        ]
      }
    ]
  },
  {
    "key": "programmes",
    "label": "Programmes",
    "href": "programmes.html",
    "pages": [
      "programmes.html"
    ],
    "cols": [
      {
        "label": "Santé",
        "icon": "heart",
        "href": "programmes.html#health",
        "desc": "Des soins de proximité pour les familles et les communautés.",
        "links": [
          [
            "Nutrition",
            "programmes.html#nutrition"
          ],
          [
            "Eau, hygiène & assainissement",
            "programmes.html#wash"
          ]
        ]
      },
      {
        "label": "Agriculture & sécurité alimentaire",
        "icon": "wheat",
        "href": "programmes.html#agriculture",
        "desc": "Produire mieux, stabiliser les revenus et nourrir durablement.",
        "links": [
          [
            "Développement économique inclusif",
            "programmes.html#economie"
          ],
          [
            "Les quatre leviers",
            "a-propos.html#methode"
          ]
        ]
      },
      {
        "label": "Autonomisation des femmes",
        "icon": "users",
        "href": "programmes.html#women",
        "desc": "Des revenus, du leadership et une voix qui compte.",
        "links": [
          [
            "Autonomisation des jeunes",
            "programmes.html#youth"
          ],
          [
            "L’effet PanAfricare",
            "ressources.html#effet"
          ]
        ]
      },
      {
        "label": "Tous nos programmes",
        "icon": "grid",
        "href": "programmes.html",
        "desc": "Une approche intégrée, six expertises complémentaires.",
        "links": [
          [
            "Contexte : les chiffres clés",
            "programmes.html#contexte"
          ],
          [
            "Vue d’ensemble",
            "programmes.html"
          ],
          [
            "Questions fréquentes",
            "agir.html#faq"
          ]
        ]
      }
    ]
  },
  {
    "key": "pays",
    "label": "Où nous agissons",
    "href": "pays.html",
    "pages": [
      "pays.html"
    ],
    "cols": [
      {
        "label": "Afrique de l’Ouest",
        "icon": "globe",
        "href": "pays.html#senegal",
        "desc": "Sénégal · Burkina Faso · Nigeria",
        "links": [
          [
            "Sénégal",
            "pays.html#senegal"
          ],
          [
            "Burkina Faso",
            "pays.html#burkina-faso"
          ],
          [
            "Nigeria",
            "pays.html#nigeria"
          ]
        ]
      },
      {
        "label": "Afrique centrale",
        "icon": "globe",
        "href": "pays.html#tchad",
        "desc": "Tchad : un ancrage depuis 1973.",
        "links": [
          [
            "Tchad",
            "pays.html#tchad"
          ],
          [
            "Carte des interventions",
            "index.html#pays"
          ],
          [
            "Bureaux & contact",
            "contact.html"
          ]
        ]
      },
      {
        "label": "Afrique australe",
        "icon": "globe",
        "href": "pays.html#angola",
        "desc": "Angola · Zimbabwe",
        "links": [
          [
            "Angola",
            "pays.html#angola"
          ],
          [
            "Zimbabwe",
            "pays.html#zimbabwe"
          ]
        ]
      },
      {
        "label": "Afrique de l’Est",
        "icon": "globe",
        "href": "pays.html#kenya",
        "desc": "Kenya : nutrition communautaire à Turkana.",
        "links": [
          [
            "Kenya",
            "pays.html#kenya"
          ],
          [
            "Tous nos pays",
            "pays.html"
          ]
        ]
      }
    ]
  },
  {
    "key": "impact",
    "label": "Impact",
    "href": "impact.html",
    "pages": [
      "impact.html",
      "ressources.html"
    ],
    "cols": [
      {
        "label": "Observer",
        "icon": "chart",
        "href": "impact.html#tableau-de-bord",
        "desc": "Un tableau de bord ouvert pour suivre ce qui compte.",
        "links": [
          [
            "Indicateurs & objectifs",
            "impact.html#tableau-de-bord"
          ],
          [
            "Méthode & limites",
            "impact.html#redevabilite"
          ]
        ]
      },
      {
        "label": "Nos preuves",
        "icon": "check",
        "href": "impact.html#heritage",
        "desc": "Des résultats documentés, dans le temps long.",
        "links": [
          [
            "Héritage Africare",
            "impact.html#heritage"
          ],
          [
            "Notre histoire",
            "a-propos.html#histoire"
          ],
          [
            "Les pays en détail",
            "pays.html"
          ]
        ]
      },
      {
        "label": "Transparence",
        "icon": "eye",
        "href": "impact.html#redevabilite",
        "desc": "Nos engagements de redevabilité et de sauvegarde.",
        "links": [
          [
            "Notre redevabilité",
            "impact.html#redevabilite"
          ],
          [
            "Sauvegarde des personnes",
            "informations.html#sauvegarde"
          ],
          [
            "Signaler une préoccupation",
            "informations.html#signaler"
          ]
        ]
      },
      {
        "label": "Ressources",
        "icon": "ear",
        "href": "ressources.html",
        "desc": "Comprendre, partager, écrire juste.",
        "links": [
          [
            "Comprendre les enjeux",
            "ressources.html#comprendre"
          ],
          [
            "L’effet PanAfricare",
            "ressources.html#effet"
          ],
          [
            "Charte éditoriale",
            "ressources.html#regard"
          ],
          [
            "Presse & événements",
            "ressources.html#presse"
          ]
        ]
      }
    ]
  },
  {
    "key": "agir",
    "label": "Agir",
    "href": "agir.html",
    "pages": [
      "agir.html"
    ],
    "cols": [
      {
        "label": "Soutenir",
        "icon": "heart",
        "href": "agir.html#donner",
        "desc": "Choisissez le montant et l’affectation qui vous ressemblent.",
        "links": [
          [
            "Faire un don",
            "agir.html#donner"
          ],
          [
            "Devenir partenaire",
            "agir.html#partenaires"
          ],
          [
            "Partenariats avec les entreprises",
            "a-propos.html#partenariats"
          ]
        ]
      },
      {
        "label": "S’engager",
        "icon": "users",
        "href": "agir.html#benevolat",
        "desc": "Du bénévolat à la carrière, plusieurs façons d’agir.",
        "links": [
          [
            "Bénévolat",
            "agir.html#benevolat"
          ],
          [
            "Carrières",
            "agir.html#carrieres"
          ],
          [
            "Questions fréquentes",
            "agir.html#faq"
          ]
        ]
      },
      {
        "label": "Aller plus loin",
        "icon": "compass",
        "href": "informations.html",
        "desc": "Comprendre nos engagements, partager un signalement.",
        "links": [
          [
            "Informations & confiance",
            "informations.html"
          ],
          [
            "Sauvegarde des personnes",
            "informations.html#sauvegarde"
          ],
          [
            "Contact & bureaux",
            "contact.html"
          ]
        ]
      }
    ]
  }
];
