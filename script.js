// =========================================================================
// 1. DONNÉES : LES 5 SCÉNARIOS RÉALISTES DES ANNÉES À VENIR
// =========================================================================
const REALISTIC_SCENARIOS = [
  {
    id: "power-grid",
    horizon: "HORIZON : COURT / MOYEN TERME",
    probability: "NOTRE ESTIMATION : ÉLEVÉE (LOCALEMENT)",
    title: "1. Grande coupure électrique (Black-out de plusieurs jours)",
    whatHappens:
      "Suite à une vague de froid extrême, une canicule ou une panne sur le réseau haute tension, l'électricité est coupée pendant 3 à 10 jours. Conséquence immédiate : plus de lumière, plus de chauffage électrique, plus de frigo, plus d'ascenseurs, et les pompes qui envoient l'eau dans les immeubles s'arrêtent au bout de quelques heures.",
    whyRealistic:
      "Le réseau électrique est de plus en plus sollicité (climatisation, véhicules électriques, centres de données IA) alors que certaines centrales vieillissent.",
    immediateActions: [
      "Dès la première heure : remplir la baignoire, les casseroles et toutes les bouteilles vides avant que la pression d'eau ne baisse.",
      "Débrancher les appareils sensibles (ordinateur, box, télé) pour éviter qu'ils ne grillent au retour brusque du courant.",
      "N'ouvrir le frigo et le congélateur qu'en cas d'absolue nécessité : un congélateur plein fermé garde le froid environ 48 heures.",
      "Regrouper toute la famille dans une seule pièce fermée pour conserver la chaleur corporelle en hiver."
    ]
  },
  {
    id: "digital-outage",
    horizon: "HORIZON : IMMÉDIAT / 1 À 5 ANS",
    probability: "NOTRE ESTIMATION : ÉLEVÉE",
    title: "2. Panne géante d'Internet, des paiements et des systèmes IA",
    whatHappens:
      "Une cyberattaque majeure, une erreur de mise à jour mondiale ou une saturation des systèmes automatisés bloque les réseaux téléphoniques, les terminaux de carte bleue, les distributeurs de billets et la gestion informatisée des hôpitaux ou des stations-service.",
    whyRealistic:
      "On l'a déjà vu à petite échelle (pannes Cloud mondialement médiatisées) : toute notre société dépend désormais de quelques serveurs et algorithmes centraux.",
    immediateActions: [
      "Toujours garder chez soi entre 150 € et 300 € en petites coupures (billets de 5 €, 10 € et 20 €) : sans terminal carte bleue, seul le liquide fonctionne.",
      "Noter les numéros de téléphone importants et les adresses médicales sur un vrai carnet papier (si le téléphone est vide ou le réseau coupé, tu as tout sous la main).",
      "Utiliser des talkies-walkies simples (PMR446 sans licence) ou des balises radio LoRa pour rester en contact avec ses proches dans le quartier.",
      "Avoir les ordonnances médicales imprimées sur papier et une petite avance de médicaments courants."
    ]
  },
  {
    id: "supply-shock",
    horizon: "HORIZON : 1 À 10 ANS",
    probability: "NOTRE ESTIMATION : ÉLEVÉE",
    title: "3. Blocage des transports et rayons vides en supermarché",
    whatHappens:
      "Les supermarchés fonctionnent en « flux tendu » : ils n'ont en général que quelques jours de stock en réserve. Si les camions sont bloqués (grève longue, pénurie de carburant, inondations coupant les routes ou crise économique), les rayons de produits frais et d'hygiène se vident en 48 heures.",
    whyRealistic:
      "L'approvisionnement des villes repose très largement sur le transport routier. La grève des raffineries d'octobre 2022 a montré qu'un seul maillon bloqué (le carburant) suffit à désorganiser les stations-service de tout un pays.",
    immediateActions: [
      "Constituer progressivement un « garde-manger tournant » : acheter un peu plus de ce que tu manges déjà (riz, pâtes, lentilles, conserves de légumes/poissons, huile, sel) et consommer les plus anciens en premier.",
      "Ne jamais se ruer dans les magasins le jour de la panique : celui qui a déjà 2 semaines d'avance reste tranquillement chez lui.",
      "Connaître les producteurs, fermes, maraîchers ou moulins situés à moins de 30 km de chez soi.",
      "Apprendre à cuisiner des produits bruts secs (légumes secs, farine) qui se conservent des années sans frigo."
    ]
  },
  {
    id: "climate-water",
    horizon: "HORIZON : DÉJÀ EN COURS",
    probability: "DÉJÀ OBSERVÉE CHAQUE ÉTÉ",
    title: "4. Canicule extrême, sécheresse et coupures d'eau potable",
    whatHappens:
      "Pendant l'été, les nappes phréatiques tombent trop bas ou l'eau du robinet devient impropre à la consommation (pollution après orage violent ou baisse de pression). La température intérieure des logements dépasse 35 °C plusieurs nuits de suite.",
    whyRealistic:
      "Les épisodes de sécheresse et de restrictions d'eau touchent déjà des centaines de communes françaises chaque été.",
    immediateActions: [
      "Stocker au minimum 3 litres d'eau par personne et par jour pour 7 jours dans un endroit frais et à l'abri de la lumière.",
      "S'équiper d'un filtre à eau par gravité (type filtre céramique ou charbon actif) capable de rendre potable de l'eau de pluie ou de rivière.",
      "Installer un récupérateur d'eau de pluie sur une gouttière (même sur un balcon avec un petit bac) pour les toilettes et le lavage.",
      "Isoler une pièce fraîche : fermer volets et rideaux dès le matin, créer des courants d'air uniquement la nuit et utiliser un linge humide pour rafraîchir."
    ]
  },
  {
    id: "long-scarcity",
    horizon: "HORIZON : 5 À 25 ANS",
    probability: "NOTRE ESTIMATION : MOYENNE À ÉLEVÉE",
    title: "5. Vie chère durable, pénurie de pièces et sobriété forcée",
    whatHappens:
      "L'énergie et les matières premières deviennent très chères ou rares. Remplacer un appareil électroménager, faire réparer une voiture ou chauffer un grand logement coûte une fortune. On entre dans une société où il faut faire durer ce que l'on possède.",
    whyRealistic:
      "L'épisode de 2022-2023 l'a montré : une flambée de l'énergie et des difficultés d'approvisionnement ont fait grimper les prix alimentaires de plus de 10 % sur un an en France.",
    immediateActions: [
      "Privilégier les outils simples, mécaniques et réparables (low-tech) plutôt que les appareils tout-électroniques irréparables.",
      "S'équiper d'un petit kit solaire autonome (panneau pliable + batterie LiFePO4) pour recharger gratuitement lampes, radios et petits appareils.",
      "Développer l'entraide locale : partager les gros outils entre voisins plutôt que chacun achète le sien.",
      "Cultiver même une petite surface (balcon, jardin partagé, potager) avec des graines reproductibles."
    ]
  }
];

// =========================================================================
// 2. DONNÉES : 12 GUIDES PRATIQUES EXPLIQUÉS EN FRANÇAIS ULTRA-SIMPLE
// =========================================================================
const SIMPLE_GUIDES = [
  // --- EAU & HYGIÈNE ---
  {
    category: "eau",
    catLabel: "EAU & HYGIÈNE",
    code: "GUIDE-01",
    title: "Comment rendre potable de l'eau de pluie ou de rivière",
    plainWhy:
      "Si le robinet est coupé, boire de l'eau de pluie ou de rivière non traitée peut rendre très malade (bactéries, parasites). Il faut d'abord la nettoyer, puis la désinfecter.",
    steps: [
      "Étape 1 (Décanter) : laisse reposer l'eau trouble dans un seau pendant 2 heures pour que la boue tombe au fond, puis verse doucement l'eau claire dans un autre récipient à travers un tissu propre ou un filtre à café.",
      "Étape 2 (Filtrer) : passe cette eau dans un filtre à gravité (cartouche céramique + charbon actif) ou un filtre maison composé de couches de gravier, sable fin et charbon de bois.",
      "Étape 3 (Sécuriser) : en cas de doute, fais bouillir l'eau à gros bouillons pendant 1 minute (ou ajoute de la Javel sans parfum ni additif : environ 2 gouttes par litre si elle est à 5 % de chlore actif, 4 gouttes à 2,6 %, puis attends 30 minutes ; vérifie toujours l'étiquette)."
    ],
    budget: "Coût estimé : 0 € (ébullition) à 60 € (filtre portable longue durée)."
  },
  {
    category: "eau",
    catLabel: "EAU & HYGIÈNE",
    code: "GUIDE-02",
    title: "Stocker l'eau chez soi sans qu'elle tourne",
    plainWhy:
      "L'eau en bouteille plastique achetée en magasin se garde des années, mais l'eau du robinet mise en bidon doit être renouvelée régulièrement.",
    steps: [
      "Utilise uniquement des bidons alimentaires propres (avec le symbole verre + fourchette) ou des packs d'eau minérale.",
      "Range-les au frais et dans le noir (placard, cave, sous un lit) : la lumière du soleil fait pousser des algues vertes.",
      "Tous les 6 mois, arrose tes plantes avec l'eau des bidons et remplis-les à nouveau avec de l'eau fraîche du robinet."
    ],
    budget: "Coût estimé : 10 € à 25 € pour 40 litres d'avance."
  },
  {
    category: "eau",
    catLabel: "EAU & HYGIÈNE",
    code: "GUIDE-03",
    title: "Toilettes sèches d'urgence (quand il n'y a plus d'eau)",
    plainWhy:
      "Sans eau au robinet, la chasse d'eau ne fonctionne plus après un seul passage. Utiliser des toilettes sans eau évite les mauvaises odeurs et les maladies.",
    steps: [
      "Prends un seau solide de 15 à 20 litres et glisse un sac poubelle résistant à l'intérieur.",
      "Mets 5 cm de sciure de bois, de copeaux, de litière végétale pour chat ou de feuilles sèches broyées au fond du seau.",
      "Après chaque passage, recouvre complètement avec deux poignées de sciure ou de litière : cela bloque immédiatement les odeurs en absorbant l'humidité."
    ],
    budget: "Coût estimé : moins de 15 € (un seau + un sac de litière végétale)."
  },

  // --- ÉLECTRICITÉ & CHALEUR ---
  {
    category: "energie",
    catLabel: "ÉLECTRICITÉ & CHALEUR",
    code: "GUIDE-04",
    title: "Le petit kit solaire autonome (comprendre sans jargon)",
    plainWhy:
      "Un panneau solaire seul ne sert presque à rien quand un nuage passe. Il faut le relier à une batterie qui garde l'électricité pour le soir.",
    steps: [
      "Le panneau solaire (100 W à 200 W) transforme la lumière du soleil en électricité.",
      "La batterie portable (type LiFePO4, beaucoup plus sûre et durable que les batteries classiques) stocke cette énergie.",
      "Avec une petite station de 300 Wh à 500 Wh, tu peux recharger 25 fois ton téléphone, éclairer une pièce pendant 40 heures avec une lampe LED et faire tourner une radio."
    ],
    budget: "Coût estimé : 200 € à 350 € (le panneau dure plus de 25 ans)."
  },
  {
    category: "energie",
    catLabel: "ÉLECTRICITÉ & CHALEUR",
    code: "GUIDE-05",
    title: "Chauffer une pièce sans électricité ni gaz de ville",
    plainWhy:
      "En hiver, un appartement moderne refroidit en 24 heures sans chauffage. L'objectif n'est pas de chauffer tout le logement, mais une seule pièce refuge.",
    steps: [
      "Choisis la plus petite pièce (souvent une chambre) et ferme toutes les autres portes en glissant une serviette roulée au bas de la porte.",
      "Installe une tente de camping à l'intérieur du salon ou de la chambre : la chaleur du corps humain réchauffe vite l'intérieur de la tente.",
      "Pour cuisiner ou faire chauffer de l'eau, utilise un petit réchaud à cartouche de gaz près d'une fenêtre entrouverte (jamais dans une pièce totalement fermée pour éviter le monoxyde de carbone)."
    ],
    budget: "Coût estimé : 25 € pour un réchaud portable + 3 cartouches de gaz."
  },
  {
    category: "energie",
    catLabel: "ÉLECTRICITÉ & CHALEUR",
    code: "GUIDE-06",
    title: "Le poêle fusée (Rocket Stove) : cuisiner avec trois brindilles",
    plainWhy:
      "Un feu de camp classique gaspille 90 % de sa chaleur dans l'air. Un poêle fusée concentre la flamme dans une cheminée isolée : quelques branches sèches suffisent pour faire bouillir une marmite.",
    steps: [
      "Le principe : un tube en forme de « L » (en briques ou en métal). On glisse les brindilles par le bas, l'air est aspiré naturellement et crée une flamme très chaude qui monte tout droit sous la casserole.",
      "Comme le bois brûle à très haute température, il ne fait presque pas de fumée.",
      "Tu peux en construire un gratuitement en 10 minutes en empilant 12 briques sans ciment dans un jardin ou une cour.",
      "Sécurité : uniquement à l'extérieur, loin de tout matériau inflammable, avec un seau d'eau ou un extincteur à portée. Jamais à l'intérieur : la fumée et le monoxyde de carbone tuent."
    ],
    budget: "Coût estimé : 0 € à 20 € (briques de récupération)."
  },

  // --- NOURRITURE & JARDIN ---
  {
    category: "nourriture",
    catLabel: "NOURRITURE & JARDIN",
    code: "GUIDE-07",
    title: "Le garde-manger tournant de 15 jours (zéro gaspillage)",
    plainWhy:
      "Inutile d'acheter des rations militaires chères et immangeables. Il suffit d'avoir d'avance les aliments normaux que tu aimes déjà cuisiner.",
    steps: [
      "Fais la liste de ce que tu manges sur une semaine (pâtes, riz, lentilles, pois chiches, boîtes de sardines/thon, sauce tomate, haricots verts, huile, café, biscuits).",
      "Achète ces produits en double ou triple lors de tes courses habituelles.",
      "Règle d'or : range les nouveaux paquets au fond du placard et mange toujours ceux de devant. Ton stock reste ainsi toujours frais."
    ],
    budget: "Coût estimé : 40 € à 70 € répartis sur plusieurs semaines de courses."
  },
  {
    category: "nourriture",
    catLabel: "NOURRITURE & JARDIN",
    code: "GUIDE-08",
    title: "Conserver les légumes sans frigo (la lacto-fermentation)",
    plainWhy:
      "Si le courant saute, le frigo s'arrête. La lacto-fermentation est la méthode ancestrale (comme pour la choucroute) qui garde les légumes croquants et pleins de vitamines pendant des mois à température ambiante.",
    steps: [
      "Râpe ou coupe finement des carottes, du chou ou des navets.",
      "Mélange-les dans un saladier avec 2 % de sel fin non traité (soit 20 grammes de sel pour 1 kilo de légumes) et malaxe 5 minutes jusqu'à ce que les légumes rendent leur jus.",
      "Tasse très fort dans un bocal en verre à joint caoutchouc (type Le Parfait) pour que le jus recouvre totalement les légumes, ferme et laisse reposer 3 semaines dans la cuisine."
    ],
    budget: "Coût estimé : 3 € le bocal réutilisable."
  },
  {
    category: "nourriture",
    catLabel: "NOURRITURE & JARDIN",
    code: "GUIDE-09",
    title: "Cultiver sans engrais ni motoculteur (le sol couvert)",
    plainWhy:
      "Dans la nature, personne ne retourne la forêt et pourtant tout pousse. En couvrant la terre de feuilles mortes, de paille ou d'herbe coupée, les vers de terre travaillent à ta place et la terre garde l'eau.",
    steps: [
      "Ne laisse jamais la terre à nu sous le soleil : recouvre-la toujours d'une couche de 10 cm de paille, de feuilles mortes ou de tonte de gazon séchée.",
      "Plante des haricots, pois ou trèfle à côté des autres légumes : leurs racines captent naturellement l'engrais (l'azote) présent dans l'air pour nourrir le sol.",
      "Garde les graines des plantes les plus résistantes (tomates, courges, haricots) pour les ressemer l'année suivante."
    ],
    budget: "Coût estimé : 0 € à 15 € pour quelques sachets de graines reproductibles."
  },

  // --- COMMUNICATION SANS INTERNET ---
  {
    category: "radio",
    catLabel: "COMMUNICATION SANS INTERNET",
    code: "GUIDE-10",
    title: "La radio LoRa : envoyer des SMS sans réseau téléphonique ni Internet",
    plainWhy:
      "Quand les antennes 4G/5G ou Internet tombent en panne, ton téléphone ne capte plus rien. La technologie LoRa utilise de petites ondes radio libres qui permettent d'envoyer des messages texte sur plusieurs kilomètres sans aucun abonnement.",
    steps: [
      "Un petit boîtier LoRa (comme ceux compatibles avec l'application gratuite Meshtastic) coûte environ 30 € à 45 € et tient dans la poche.",
      "Tu le relies en Bluetooth à ton téléphone : tu écris un message dans l'application, et le boîtier l'envoie par ondes radio au boîtier d'un proche.",
      "Encore mieux : chaque boîtier sert de relais automatique. Plus il y a de voisins équipés, plus les messages voyagent loin de maison en maison."
    ],
    budget: "Coût estimé : 35 € par boîtier radio."
  },
  {
    category: "radio",
    catLabel: "COMMUNICATION SANS INTERNET",
    code: "GUIDE-11",
    title: "Le talkie-walkie sans licence (PMR446) pour la famille",
    plainWhy:
      "C'est le moyen le plus simple et immédiat pour parler à sa famille dans le même quartier ou sur la route, même si les téléphones sont HS.",
    steps: [
      "Choisis une paire de talkies-walkies à la norme européenne PMR446 (autorisés partout sans déclaration ni licence).",
      "Définis à l'avance avec ta famille un canal de rendez-vous (par exemple : Canal 4, sous-canal 12) et une heure fixe d'écoute (ex : toutes les heures piles pendant 5 minutes) pour économiser les piles.",
      "Privilégie des modèles qui acceptent des piles rechargeables standards (format AA ou AAA) plutôt qu'une batterie spéciale introuvable."
    ],
    budget: "Coût estimé : 30 € à 50 € la paire."
  },
  {
    category: "radio",
    catLabel: "COMMUNICATION SANS INTERNET",
    code: "GUIDE-12",
    title: "La radio FM / ondes courtes à manivelle (recevoir les infos officielles)",
    plainWhy:
      "En cas de crise majeure, les autorités diffusent les consignes d'urgence (points d'eau, soins, routes coupées) sur les ondes radio FM classiques, qui continuent d'émettre grâce à des groupes électrogènes.",
    steps: [
      "Garde une petite radio capable de fonctionner sur piles ou avec une dynamo à manivelle.",
      "Note sur un bout de papier collé au dos de la radio les fréquences locales de France Inter, France Info et de la radio locale.",
      "Une radio à manivelle intègre souvent une lampe LED et une prise USB pour dépanner un téléphone."
    ],
    budget: "Coût estimé : 20 € à 35 €."
  },
  {
    category: "energie",
    catLabel: "ÉLECTRICITÉ & CHALEUR",
    code: "GUIDE-13",
    title: "Monoxyde de carbone : le danger n°1 des pannes d'hiver",
    plainWhy:
      "Chaque hiver, des coupures de courant provoquent des intoxications : barbecue, brasero, groupe électrogène ou réchaud utilisés dans une pièce fermée. Le monoxyde de carbone (CO) est invisible et sans odeur.",
    steps: [
      "Ne jamais faire fonctionner à l'intérieur (ni dans un garage ou une cave) un barbecue, un brasero, un groupe électrogène, un chauffage d'appoint à combustion ou un moteur.",
      "Ventile une pièce où brûle un réchaud, même brièvement, et installe un détecteur de CO à piles (norme NF EN 50291).",
      "Maux de tête, nausées, vertiges ou somnolence en groupe : sors à l'air libre, aère, appelle le 15, le 18 ou le 112, et ne retourne pas dans la pièce."
    ],
    budget: "Coût estimé : 15 € à 30 € pour un détecteur de CO."
  }
];


// =========================================================================
// 3. DONNÉES : CHECKLIST DU KIT DE BASE (SAUVEGARDÉE EN LOCALSTORAGE)
// =========================================================================
const CHECKLIST_GROUPS = [
  {
    title: "1. EAU & HYGIÈNE (PRIORITÉ N°1)",
    items: [
      { id: "c-water-pack", text: "Au moins 15 à 20 litres d'eau en bouteille par personne" },
      { id: "c-water-filter", text: "Un filtre à eau portable ou à gravité" },
      { id: "c-hygiene", text: "Savon, lingettes, sacs poubelle solides et litière végétale (toilettes d'urgence)" }
    ]
  },
  {
    title: "2. LUMIÈRE & ÉNERGIE",
    items: [
      { id: "c-flashlight", text: "Deux lampes torches ou frontales LED + piles de rechange" },
      { id: "c-powerbank", text: "Batterie externe (Powerbank) chargée ou petite station solaire" },
      { id: "c-stove", text: "Réchaud portable à gaz + 2 ou 3 cartouches + briquet / allumettes" }
    ]
  },
  {
    title: "3. NOURRITURE & SANTÉ",
    items: [
      { id: "c-food-stock", text: "10 à 15 jours de nourriture qui se garde sans frigo (pâtes, riz, conserves)" },
      { id: "c-can-opener", text: "Un ouvre-boîte manuel (indispensable si les boîtes n'ont pas d'anneau)" },
      { id: "c-first-aid", text: "Trousse de premiers secours + médicaments personnels + ordonnances papier" }
    ]
  },
  {
    title: "4. COMMUNICATION & PAPIERS",
    items: [
      { id: "c-radio", text: "Petite radio FM à piles ou à manivelle" },
      { id: "c-cash", text: "150 € à 300 € en petites coupures (billets de 5 €, 10 €, 20 €)" },
      { id: "c-notebook", text: "Carnet papier avec numéros de famille, médecin et photocopies de papiers d'identité" }
    ]
  },
  {
    title: "5. SÉCURITÉ & FOYER",
    items: [
      { id: "c-co", text: "Détecteur de monoxyde de carbone et détecteur de fumée à piles" },
      { id: "c-extinguisher", text: "Un extincteur ou une couverture anti-feu à portée de main" },
      { id: "c-pets", text: "Nourriture et eau pour les animaux, médicaments des proches fragiles" },
      { id: "c-meeting", text: "Point de rendez-vous familial convenu à l'avance (quartier et plan B)" }
    ]
  }
];


// =========================================================================
// 3 bis. PREUVES, CONSÉQUENCES EN CASCADE ET « POURQUOI ÇA MARCHE »
// Chiffres vérifiés auprès des sources citées (consultées en décembre 2026).
// =========================================================================
const SCENARIO_EXTRA = {
  "power-grid": {
    evidence: [
      { t: "28 avril 2025, 12 h 33 : une panne généralisée a privé d'électricité l'Espagne et le Portugal, soit près de 55 millions de personnes, pendant environ 10 heures dans la plupart des zones, parfois 10 à 20 heures selon les foyers.", s: "ENTSO-E et presse (AFP)", u: "https://www.entsoe.eu/news/2025/04/28/grid-incident-in-the-power-systems-of-spain-and-portugal/" },
      { t: "Pendant la panne : plus d'internet, plus de réseau mobile, feux de signalisation éteints, trains et avions perturbés, hôpitaux en difficulté. La remise en service complète du réseau de transport a pris jusqu'à 4 h du matin en Espagne.", s: "AFP / Techniques de l'ingénieur", u: "https://www.techniques-ingenieur.fr/actualite/articles/le-deroule-du-black-out-iberique-se-confirme-151195/" },
      { t: "Cause établie par le rapport final (mars 2026) : un enchaînement de surtensions non maîtrisées, ni sabotage ni cyberattaque. Les experts le qualifient d'incident le plus grave en Europe depuis 20 ans. En France, les conséquences ont été limitées et de très courte durée.", s: "RTE (foire aux questions mise à jour en mars 2026)", u: "https://assets.rte-france.com/prod/public/2026-03/20251104-FAQ-BO-ESPAGNE-MAJ25032026.pdf" }
    ],
    timeline: [
      ["Première minute", "Lumière, ascenseurs, feux tricolores, box et télévision s'arrêtent. Des personnes restent bloquées en ascenseur ou dans le métro."],
      ["Premières heures", "Les réseaux mobiles et internet se dégradent (observé en Ibérie). Le frigo ne refroidit plus ; dans les immeubles, les pompes à eau peuvent s'arrêter (ordre de grandeur courant)."],
      ["10 à 20 heures", "Dans l'exemple espagnol, c'est le délai de retour du courant pour beaucoup de foyers. Le téléphone est souvent vide avant."],
      ["Environ 2 jours", "Un congélateur plein et fermé garde le froid environ 48 h. Au-delà, il faut trier et cuisiner en priorité les produits qui dégèlent."]
    ],
    why: [
      "La baignoire et les récipients pleins vous donnent de l'eau pour la toilette et la vaisselle, donc vos bouteilles potables restent pour boire.",
      "Au retour du courant, la tension peut fluctuer. Un appareil débranché ne subit pas ces à-coups, et vous gardez la prise utile pour la reprise.",
      "Chaque ouverture de porte fait entrer de l'air chaud. Un congélateur rempli et fermé conserve le froid bien plus longtemps qu'un congélateur à moitié vide.",
      "La chaleur corporelle est la seule source de chaleur gratuite. Une seule petite pièce à chauffer demande beaucoup moins d'énergie que tout un logement."
    ]
  },
  "digital-outage": {
    evidence: [
      { t: "19 juillet 2024 : une seule mise à jour défectueuse d'un logiciel de sécurité (CrowdStrike) a bloqué 8,5 millions d'ordinateurs Windows, soit moins de 1 % des machines Windows dans le monde, selon Microsoft.", s: "Microsoft, relayé par Le Monde Informatique", u: "https://www.lemondeinformatique.fr/actualites/lireamp-pourquoi-crowdstrike-a-plante-8-5-millions-de-terminaux-windows-94343.html" },
      { t: "Conséquences : environ 4 % des vols mondiaux annulés ce jour-là, hôpitaux perturbés en Europe, services d'urgence indisponibles dans trois États américains. Ce n'était pas une cyberattaque mais une erreur de mise à jour.", s: "Blog du Modérateur", u: "https://www.blogdumoderateur.com/panne-mondiale-pourquoi-ordinateurs-microsoft-plante/" },
      { t: "Un responsable de l'Ordre des médecins autrichien en a tiré la leçon que les hôpitaux doivent disposer de sauvegardes sur papier pour protéger les soins.", s: "La Presse canadienne / Noovo", u: "https://www.noovo.info/nouvelle/crowdstrike-8-5-millions-dappareils-exploites-par-windows-ont-ete-touches-par-la-panne.html" }
    ],
    timeline: [
      ["Heure 0", "Terminaux de paiement, enregistrement des vols, bornes et logiciels d'entreprise ne répondent plus. Les gens se tournent vers le liquide et le papier."],
      ["Premières heures", "Les entreprises touchées passent en mode dégradé (listes papier, appels). En France, les services touchés ont retrouvé une activité normale dans l'après-midi du même jour."],
      ["Jours suivants", "Chaque machine devait être remise en état, parfois à la main. Le retour à la normale complet a pris plusieurs jours pour les organisations les plus touchées."]
    ],
    why: [
      "Une panne de paiement rend le liquide indispensable. Les petites coupures évitent de ne pas avoir la monnaie, car les commerçants ne rendent pas toujours.",
      "Votre téléphone contient vos contacts : s'il est vide, perdu ou hors réseau, un carnet papier reste lisible sans électricité.",
      "Le PMR446 et LoRa ne dépendent d'aucun opérateur ni d'aucun serveur : ils marchent même quand Internet et la 4G sont HS.",
      "Une ordonnance papier est utilisable immédiatement par un pharmacien, même si les dossiers informatiques sont inaccessibles."
    ]
  },
  "supply-shock": {
    evidence: [
      { t: "Grève dans les raffineries de TotalEnergies à partir du 27 septembre 2022 : le 17 octobre, seules 53 % des stations françaises vendaient à la fois de l'essence et du gazole, contre 92 % avant la grève.", s: "Analyse AFP de données officielles", u: "https://www.connaissancedesenergies.org/afp/carburants-pres-dune-station-service-sur-trois-en-france-navait-rien-vendre-au-pire-de-la-penurie-selon-une-analyse-afp-221021" },
      { t: "Jusqu'à 31 % des stations n'avaient ni essence ni gazole au niveau national à la mi-octobre, et près de la moitié dans les Hauts-de-France (49 % le 11 octobre) et en Île-de-France (47 % le 10 octobre).", s: "Analyse AFP", u: "https://www.connaissancedesenergies.org/afp/carburants-pres-dune-station-service-sur-trois-en-france-navait-rien-vendre-au-pire-de-la-penurie-selon-une-analyse-afp-221021" },
      { t: "Les préfectures ont constaté que la peur de manquer avait aggravé la situation (afflux aux stations, surconsommation) et ont interdit la vente de carburant en jerricanes dans certains départements.", s: "Préfecture de la Drôme, 10 octobre 2022", u: "https://www.drome.gouv.fr/contenu/telechargement/20995/135923/file/20221010_-_essence_jerricanes_.pdf" }
    ],
    timeline: [
      ["Jours 1 à 3", "Les premières stations manquent de carburant, la rumeur se répand, les files d'attente se forment : la ruée crée une pénurie plus grande que la cause initiale."],
      ["Semaines 1 à 3", "Un quart à un tiers des stations restent en difficulté. Les trajets domicile-travail, les livraisons et les soins à domicile sont touchés."],
      ["Retour à la normale", "Il a fallu plus de trois semaines après le début du mouvement pour voir la situation s'améliorer nettement."]
    ],
    why: [
      "Le garde-manger tournant ne coûte presque rien en plus (vous achetez ce que vous mangez déjà) et vous permet de ne pas aller faire la queue au pire moment.",
      "Quand la panique arrive, ne pas courir au magasin évite à la fois la foule, la perte de temps et le risque de rater ce qui reste.",
      "Un producteur proche peut continuer de vendre quand les circuits longs sont perturbés, car il n'a pas besoin de camions pour livrer.",
      "Pâtes, riz et légumes secs se gardent des années, ne demandent pas de frigo et se cuisinent sans équipement spécial."
    ]
  },
  "climate-water": {
    evidence: [
      { t: "Été 2022 : plus de 1 000 communes françaises ont dû mettre en place des mesures exceptionnelles pour alimenter leurs habitants ; 343 ont fait venir de l'eau par camion, 196 ont distribué des bouteilles. Plus de 1 200 cours d'eau étaient à sec le 1er août.", s: "Rapport d'inspection sur la sécheresse 2022 (Banque des Territoires)", u: "https://www.banquedesterritoires.fr/gestion-de-leau-quelles-lecons-tirer-de-la-secheresse-2022" },
      { t: "Été 2022 : 10 420 décès en excès toutes causes (+6,1 %) estimés en France métropolitaine entre le 1er juin et le 15 septembre ; 2 816 pendant les canicules, dont 2 272 chez les 75 ans et plus.", s: "Santé publique France", u: "https://www.santepubliquefrance.fr/determinants-de-sante/climat/fortes-chaleurs-canicule/documents/bulletin-national/bulletin-de-sante-publique-canicule.-bilan-ete-2022" },
      { t: "Été 2025 : plus de 5 700 décès attribuables à l'exposition à la chaleur en France hexagonale. La canicule de 2003 est restée dans les mémoires avec environ 15 000 décès.", s: "Santé publique France (bilan de l'été 2025, publié en février 2026)", u: "https://www.santepubliquefrance.fr/content/download/799268/4987421?version=1" }
    ],
    timeline: [
      ["Printemps", "Peu de pluie : les nappes se rechargent mal, des restrictions d'eau commencent (93 départements concernés l'été 2022)."],
      ["Été", "Les nuits restent chaudes, le logement ne se refroidit plus. Dans certaines communes, les robinets se vident et l'eau arrive par camion ou en bouteilles."],
      ["Pendant les vagues de chaleur", "Les personnes âgées, les bébés, les malades chroniques et les travailleurs en extérieur sont les plus exposés."]
    ],
    why: [
      "3 litres par jour couvrent la boisson, la cuisson et un minimum d'hygiène pour une personne. Pour 7 jours et plusieurs personnes, cela représente un volume que seul un stockage anticipé peut fournir.",
      "Un filtre protège contre les bactéries et parasites quand les camions-citernes ou les réseaux ne suffisent plus ; il permet aussi de boire de l'eau de pluie traitée.",
      "L'eau de pluie récupérée sert aux toilettes et à l'entretien, ce qui économise l'eau potable pour la boisson.",
      "Tenir les volets fermés le jour et ventiler la nuit réduit fortement la température intérieure sans électricité. C'est la mesure la plus efficace pour protéger les personnes fragiles."
    ]
  },
  "long-scarcity": {
    evidence: [
      { t: "Janvier et février 2023 : les prix de l'alimentation ont augmenté de 13,3 % puis de 14,8 % sur un an en France.", s: "Insee, indices des prix à la consommation", u: "https://www.insee.fr/fr/statistiques/fichier/version-html/6966536/63_IPCdef_fev23.pdf" },
      { t: "L'inflation générale a atteint 5,2 % en moyenne en 2022 et 4,9 % en 2023, avec un pic à 6,3 % sur un an en février 2023, selon l'Insee. Elle s'explique par les difficultés d'approvisionnement après le Covid puis la flambée de l'énergie liée à la guerre en Ukraine.", s: "Insee, relayé par Europe 1", u: "https://www.europe1.fr/node/5778" },
      { t: "Fin 2023, les prix alimentaires augmentaient encore de 7,2 % sur un an, après les fortes hausses précédentes.", s: "Insee, décembre 2023", u: "https://www.insee.fr/fr/statistiques/7749434" }
    ],
    timeline: [
      ["Mois 1 à 6", "Les prix de l'énergie et de l'alimentation montent. Les foyers modestes réduisent d'abord les quantités et la qualité de ce qu'ils achètent."],
      ["Année 1 à 2", "Les prix ne retombent pas aussitôt : en France, la hausse alimentaire reste élevée plus d'un an après son début."],
      ["Durablement", "Réparer, partager et produire une partie de ce que l'on consomme devient une vraie économie, pas un loisir."]
    ],
    why: [
      "Un outil mécanique ou réparable continue de fonctionner quand une pièce électronique n'est plus disponible ou devient trop chère.",
      "Un petit kit solaire produit de l'énergie gratuite pendant des années : lampes, radio et téléphone sont alimentés sans dépendre du réseau.",
      "Partager les gros outils divise le coût par le nombre d'utilisateurs, et crée des liens de voisinage qui servent aussi en crise.",
      "Un potager, même petit, produit des légumes frais, réduit la dépense alimentaire et vous apprend à produire. Les graines reproductibles vous évitent d'en racheter chaque année."
    ]
  }
};

const GUIDE_WHY = {
  "GUIDE-01": "La décantation retire les particules sur lesquelles les microbes se fixent, le filtre en retire une grande partie, et l'ébullition d'une minute détruit bactéries, virus et parasites. Faire les trois étapes dans cet ordre rend la désinfection plus sûre qu'une seule étape.",
  "GUIDE-02": "L'obscurité empêche les algues de se développer, et le renouvellement tous les 6 mois évite que l'eau stagne et se contamine. Vous gardez ainsi une réserve réellement buvable au moment où vous en avez besoin.",
  "GUIDE-03": "Les excréments non évacués sont la première cause de maladies diarrhéiques en cas de coupure d'eau. La sciure absorbe l'humidité et coupe les odeurs, et le sac fermé permet une évacuation propre.",
  "GUIDE-04": "Le panneau seul fournit du courant seulement quand il y a du soleil. La batterie stocke pour la nuit, ce qui rend l'ensemble utile 24 h sur 24. La technologie LiFePO4 supporte bien plus de cycles et chauffe moins que d'autres batteries au lithium.",
  "GUIDE-05": "La chaleur du corps suffit à tenir dans un petit volume. En réduisant l'espace à réchauffer (une pièce, une tente intérieure), vous perdez beaucoup moins de chaleur. La fenêtre entrouverte évite l'accumulation de monoxyde de carbone.",
  "GUIDE-06": "La cheminée interne crée un tirage qui amène beaucoup d'air et donne une combustion plus complète. Résultat : plus de chaleur avec moins de bois, moins de fumée, donc moins de ressource à trouver et moins de risques.",
  "GUIDE-07": "Consommer d'abord les plus anciens produits (premier entré, premier sorti) renouvelle le stock sans gaspillage. Vous gardez ainsi une réserve de produits que vous aimez, ce qui facilite le fait de tenir sur la durée.",
  "GUIDE-08": "Le sel favorise des bactéries lactiques qui acidifient le milieu et empêchent le développement des germes nuisibles. Cette conservation ne demande ni froid ni énergie et améliore souvent la digestibilité des légumes.",
  "GUIDE-09": "Le paillis protège le sol du soleil, limite l'évaporation de l'eau, nourrit la vie du sol en se décomposant et freine les mauvaises herbes. Vous arrosez moins, un enjeu direct en période de restrictions d'eau.",
  "GUIDE-10": "LoRa porte à plusieurs kilomètres avec très peu d'énergie et chaque boîtier relaie les messages des autres. Le réseau se renforce à mesure que des voisins s'équipent, sans abonnement ni opérateur.",
  "GUIDE-11": "Le PMR446 ne demande ni licence ni infrastructure. Écouter à heures fixes économise les piles et garantit qu'un message sera entendu, car tout le monde écoute au même moment.",
  "GUIDE-12": "Une radio à piles ou à manivelle reçoit les consignes des autorités même quand Internet et le réseau mobile sont HS. C'est le seul canal d'information qui ne dépend pas de votre abonnement ni du réseau.",
  "GUIDE-13": "Le CO prend la place de l'oxygène dans le sang sans que vous le sentiez. Un détecteur vous alerte avant les symptômes, et connaître les règles (ne jamais brûler à l'intérieur) supprime la cause de la plupart des accidents."
};

// =========================================================================
// 4. UTILITAIRES & PRÉFÉRENCES (mémorisées dans le navigateur)
// =========================================================================
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const store = {
  get(k, d = null) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* stockage bloqué */ } }
};
const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; };
const normalize = (t) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

function initShell() {
  const clock = $("#pip-clock");
  const tick = () => { clock.textContent = "HEURE LOCALE " + new Date().toLocaleTimeString("fr-FR"); };
  tick();
  setInterval(() => { if (!document.hidden) tick(); }, 1000);

  // Thème : préférence enregistrée
  const themeBtn = $("#theme-toggle-btn");
  const applyTheme = (amber) => {
    document.body.classList.toggle("theme-amber", amber);
    document.body.classList.toggle("theme-green", !amber);
    themeBtn.textContent = amber ? "ÉCRAN : AMBRE" : "ÉCRAN : VERT PHOSPHORE";
    $('meta[name="theme-color"]').content = amber ? "#0d0802" : "#040b06";
  };
  applyTheme(store.get("pip_amber", false));
  themeBtn.addEventListener("click", () => { const a = !document.body.classList.contains("theme-amber"); applyTheme(a); store.set("pip_amber", a); });

  // CRT : désactivé par défaut si l'appareil demande moins d'animations
  const crtBtn = $("#crt-toggle-btn");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const applyCrt = (on) => {
    document.body.classList.toggle("crt-disabled", !on);
    crtBtn.textContent = on ? "CRT : ON" : "CRT : OFF";
    crtBtn.setAttribute("aria-pressed", String(on));
  };
  applyCrt(store.get("pip_crt", !reduce));
  crtBtn.addEventListener("click", () => { const on = document.body.classList.contains("crt-disabled"); applyCrt(on); store.set("pip_crt", on); });

  $("#print-btn").addEventListener("click", () => window.print());
  initTabs();
}

// Onglets accessibles : clavier (flèches, Début, Fin), URL (#survie) et mémoire du dernier onglet
function initTabs() {
  const tabs = $$(".pip-tab");
  const show = (tab, focus = false) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.classList.toggle("active", on);
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      $("#tab-" + t.dataset.tab).classList.toggle("active", on);
    });
    if (focus) tab.focus();
    store.set("pip_tab", tab.dataset.tab);
    if (location.hash !== "#" + tab.dataset.tab) history.replaceState(null, "", "#" + tab.dataset.tab);
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => show(t));
    t.addEventListener("keydown", (e) => {
      const map = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 };
      if (!(e.key in map)) return;
      e.preventDefault();
      show(tabs[(map[e.key] + tabs.length) % tabs.length], true);
    });
  });
  const fromHash = tabs.find((t) => "#" + t.dataset.tab === location.hash);
  show(fromHash || tabs.find((t) => t.dataset.tab === store.get("pip_tab")) || tabs[0]);
  addEventListener("hashchange", () => { const t = tabs.find((x) => "#" + x.dataset.tab === location.hash); if (t) show(t); });
}

// =========================================================================
// 5. SCÉNARIOS (onglet 1)
// =========================================================================
let selectedScenarioId = REALISTIC_SCENARIOS[0].id;

function renderScenarios() {
  const list = $("#scenario-list"), box = $("#scenario-detail-box");
  list.replaceChildren();
  REALISTIC_SCENARIOS.forEach((sc) => {
    const btn = el("button", "scenario-item-btn" + (sc.id === selectedScenarioId ? " active" : ""));
    btn.type = "button";
    btn.setAttribute("aria-pressed", String(sc.id === selectedScenarioId));
    btn.append(el("span", "sc-meta", sc.horizon), el("span", "sc-title", sc.title));
    btn.addEventListener("click", () => {
      selectedScenarioId = sc.id; store.set("pip_scenario", sc.id);
      renderScenarios();
      if (matchMedia("(max-width: 820px)").matches) box.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    list.append(btn);
  });
  const c = REALISTIC_SCENARIOS.find((s) => s.id === selectedScenarioId) || REALISTIC_SCENARIOS[0];
  const head = el("div", "sc-header-row");
  head.append(el("h3", "", c.title), el("span", "sc-prob-badge", c.probability));
  const block = (title, text) => { const b = el("div", "sc-block"); b.append(el("h4", "", title), el("p", "", text)); return b; };
  const ex = SCENARIO_EXTRA[c.id] || { evidence: [], timeline: [], why: [] };
  const evid = el("div", "sc-block"), eul = el("ul", "evidence-list");
  ex.evidence.forEach((e) => {
    const li = el("li"); li.append(document.createTextNode(e.t + " "));
    const a = el("a", "", "Source : " + e.s); a.href = e.u; a.target = "_blank"; a.rel = "noopener noreferrer";
    li.append(a); eul.append(li);
  });
  evid.append(el("h4", "", "LES FAITS (SOURCES VÉRIFIABLES) :"), eul);
  const tl = el("div", "sc-block"), tol = el("ol", "timeline");
  ex.timeline.forEach(([when, what]) => { const li = el("li"); li.append(el("strong", "", when + " : "), document.createTextNode(what)); tol.append(li); });
  tl.append(el("h4", "", "LES CONSÉQUENCES, ÉTAPE PAR ÉTAPE :"), tol);
  const steps = el("div", "sc-block"), ul = el("ul", "sc-steps-list");
  c.immediateActions.forEach((a, i) => {
    const li = el("li"); li.append(el("span", "", a));
    if (ex.why[i]) li.append(el("span", "why", "Pourquoi : " + ex.why[i]));
    ul.append(li);
  });
  steps.append(el("h4", "", "LES BONS RÉFLEXES, ET POURQUOI ILS FONCTIONNENT :"), ul);
  const jump = el("button", "pip-btn pip-btn-small", "VOIR LES FICHES PRATIQUES");
  jump.type = "button";
  jump.addEventListener("click", () => { location.hash = "#survie"; });
  box.replaceChildren(head, block("CE QUI SE PASSE CONCRÈTEMENT :", c.whatHappens), evid, tl, block("POURQUOI C'EST RÉALISTE :", c.whyRealistic), steps, jump);
}

// =========================================================================
// 6. GUIDES (onglet 2) : filtres, recherche sans accents, fiches repliables
// =========================================================================
let activeCat = "all", searchText = "";

function renderGuides() {
  const grid = $("#guides-grid"), q = normalize(searchText.trim());
  const found = SIMPLE_GUIDES.filter((g) =>
    (activeCat === "all" || g.category === activeCat) &&
    (!q || normalize(`${g.title} ${g.catLabel} ${g.plainWhy} ${g.steps.join(" ")} ${GUIDE_WHY[g.code] || ""}`).includes(q)));
  $("#result-count").textContent = `${found.length} fiche${found.length > 1 ? "s" : ""} affichée${found.length > 1 ? "s" : ""}`;
  grid.replaceChildren();
  if (!found.length) {
    grid.append(el("p", "empty", "> Aucune fiche pour « " + searchText + " ». Essaie : eau, solaire, radio, frigo, jardin, CO."));
    return;
  }
  found.forEach((g) => {
    const card = el("details", "guide-card");
    card.open = found.length <= 3 || Boolean(q);
    const sum = el("summary", "guide-summary");
    const top = el("span", "guide-top");
    top.append(el("span", "guide-cat", g.catLabel), el("span", "", g.code));
    sum.append(top, el("span", "guide-title", g.title));
    const why = el("div", "guide-section");
    why.append(el("strong", "", "POURQUOI C'EST UTILE :"), document.createTextNode(g.plainWhy));
    const ol = el("ol", "guide-steps");
    g.steps.forEach((t) => ol.append(el("li", "", t)));
    const eff = el("div", "guide-section guide-effect"); eff.append(el("strong", "", "POURQUOI C'EST EFFICACE :"), document.createTextNode(GUIDE_WHY[g.code] || ""));
    card.append(sum, why, el("strong", "", "COMMENT FAIRE :"), ol, eff, el("div", "guide-budget", g.budget));
    grid.append(card);
  });
}

function initGuideControls() {
  $("#guide-count").textContent = SIMPLE_GUIDES.length;
  $$(".pip-filter").forEach((btn) => btn.addEventListener("click", () => {
    activeCat = btn.dataset.cat;
    $$(".pip-filter").forEach((b) => { b.classList.toggle("active", b === btn); b.setAttribute("aria-pressed", String(b === btn)); });
    renderGuides();
  }));
  let t;
  $("#guide-search").addEventListener("input", (e) => { clearTimeout(t); t = setTimeout(() => { searchText = e.target.value; renderGuides(); }, 120); });
}

// =========================================================================
// 7. SIMULATEUR : chaque crise pèse différemment les 4 piliers
// =========================================================================
const PILLARS = { w: "eau", p: "énergie & chaleur", f: "nourriture", c: "communication" };
const CRISES = {
  blackout: { name: "COUPURE ÉLECTRIQUE DE 5 JOURS", weights: { w: .3, p: .4, f: .15, c: .15 }, tip: "Priorité : eau stockée, éclairage LED, réchaud et détecteur de CO." },
  cyber: { name: "PANNE INTERNET & CARTES BANCAIRES (4 JOURS)", weights: { w: .1, p: .2, f: .25, c: .45 }, tip: "Priorité : liquide en petites coupures, carnet papier, radio à piles." },
  heatwave: { name: "CANICULE & RESTRICTION D'EAU (7 JOURS)", weights: { w: .55, p: .2, f: .1, c: .15 }, tip: "Priorité : 4 litres par personne et par jour, filtre, pièce fraîche." },
  supply: { name: "BLOCAGE DES CAMIONS & RAYONS VIDES (10 JOURS)", weights: { w: .2, p: .15, f: .55, c: .1 }, tip: "Priorité : garde-manger tournant de 2 semaines et ouvre-boîte manuel." }
};
const DEFAULTS = { w: 40, p: 35, f: 50, c: 30 };

function levelOf(score) {
  return score >= 70 ? ["AUTONOME", "Tu peux tenir plus de 10 jours sans aide extérieure ni magasin ouvert."]
    : score >= 45 ? ["INTERMÉDIAIRE", "Tu tiens 3 à 5 jours correctement ; une crise plus longue deviendra difficile."]
    : ["VULNÉRABLE", "Au-delà de 48 h sans eau ou sans courant, ton foyer dépendrait des secours."];
}

function initSimulator() {
  const sl = { w: $("#sim-water"), p: $("#sim-power"), f: $("#sim-food"), c: $("#sim-comm") };
  const lab = { w: $("#val-water"), p: $("#val-power"), f: $("#val-food"), c: $("#val-comm") };
  const saved = store.get("pip_sim", DEFAULTS);
  Object.keys(sl).forEach((k) => { sl[k].value = saved[k] ?? DEFAULTS[k]; });
  const values = () => Object.fromEntries(Object.keys(sl).map((k) => [k, Number(sl[k].value)]));
  const weakest = (v) => Object.keys(v).sort((a, b) => v[a] - v[b])[0];

  function refresh() {
    const v = values();
    Object.keys(v).forEach((k) => { lab[k].textContent = v[k] + "%"; });
    store.set("pip_sim", v);
    const score = Math.round(v.w * .35 + v.f * .3 + v.p * .2 + v.c * .15);
    $("#sim-score-badge").textContent = `SCORE : ${score} / 100`;
    $("#sim-meter-fill").style.width = score + "%";
    const [lvl, msg] = levelOf(score);
    $("#sim-verdict").textContent = `NIVEAU ${lvl} : ${msg} Maillon faible : ${PILLARS[weakest(v)]}.`;
    $("#mascot").setAttribute("class", "mascot " + (score >= 70 ? "mood-good" : score >= 45 ? "mood-mid" : "mood-bad"));
    $("#global-status-text").textContent = score >= 70 ? "AUTONOMIE ÉLEVÉE" : score >= 45 ? "PRÉPARATION MOYENNE" : "ALERTE VULNÉRABILITÉ";
  }
  Object.values(sl).forEach((s) => s.addEventListener("input", refresh));

  $$("[data-crisis]").forEach((btn) => btn.addEventListener("click", () => {
    const cr = CRISES[btn.dataset.crisis], v = values();
    const score = Math.round(Object.keys(cr.weights).reduce((a, k) => a + v[k] * cr.weights[k], 0));
    const [lvl] = levelOf(score);
    const gaps = Object.keys(cr.weights).filter((k) => cr.weights[k] >= .25 && v[k] < 60).map((k) => PILLARS[k]);
    const e = el("div", "sim-log-entry");
    e.append(el("strong", "", `> ${cr.name} : ${score}/100 (${lvl})`), document.createElement("br"),
      document.createTextNode(gaps.length ? `Points faibles : ${gaps.join(", ")}. ${cr.tip}` : "Tes réserves couvrent les besoins clés de cette crise. Continue de renouveler tes stocks."));
    $("#sim-log").prepend(e);
  }));

  $("#sim-reset-btn").addEventListener("click", () => {
    Object.keys(sl).forEach((k) => { sl[k].value = DEFAULTS[k]; });
    $("#sim-log").replaceChildren(); refresh();
  });
  refresh();
}

// =========================================================================
// 8. CHECKLIST : sans re-rendu complet (le focus clavier est conservé)
// =========================================================================
const KEY = "pipboy_survival_checks_v1";

function updateProgress() {
  const all = $$("#checklist-grid input"), n = all.filter((i) => i.checked).length;
  const pct = all.length ? Math.round(n / all.length * 100) : 0;
  $("#check-percent").textContent = `${pct}% (${n}/${all.length})`;
  $("#check-meter").style.width = pct + "%";
}

function renderChecklist() {
  const grid = $("#checklist-grid"), saved = store.get(KEY, {});
  grid.replaceChildren();
  CHECKLIST_GROUPS.forEach((g) => {
    const box = el("fieldset", "check-group");
    box.append(el("legend", "", g.title));
    g.items.forEach((it) => {
      const lab = el("label", "check-item"), cb = el("input");
      cb.type = "checkbox"; cb.id = it.id; cb.checked = Boolean(saved[it.id]);
      lab.classList.toggle("checked", cb.checked);
      cb.addEventListener("change", () => {
        const cur = store.get(KEY, {}); cur[it.id] = cb.checked; store.set(KEY, cur);
        lab.classList.toggle("checked", cb.checked); updateProgress();
      });
      lab.append(cb, el("span", "", it.text)); box.append(lab);
    });
    grid.append(box);
  });
  updateProgress();
}

function initChecklistControls() {
  $("#clear-checks-btn").addEventListener("click", () => {
    if (confirm("Tout décocher ? Cette action efface ta progression.")) { store.set(KEY, {}); renderChecklist(); }
  });
  // Calculateur de stock (OMS/Protection civile : 3 L d'eau/jour, ~2 000 kcal/jour)
  const p = $("#calc-persons"), d = $("#calc-days"), out = $("#calc-result");
  const calc = () => {
    const np = Math.min(20, Math.max(1, Number(p.value) || 1)), nd = Math.min(60, Math.max(1, Number(d.value) || 1));
    store.set("pip_calc", { np, nd });
    const water = np * nd * 3, kcal = np * nd * 2000, rice = Math.round(kcal / 3600 * 10) / 10;
    out.textContent = `Pour ${np} personne(s) pendant ${nd} jour(s) : ${water} L d'eau (3 L/pers./jour, 4 L en canicule) et environ ${kcal.toLocaleString("fr-FR")} kcal, soit l'équivalent de ${rice} kg de riz ou de pâtes secs, à compléter par des conserves variées.`;
  };
  const s = store.get("pip_calc", { np: 2, nd: 10 }); p.value = s.np; d.value = s.nd;
  [p, d].forEach((i) => i.addEventListener("input", calc)); calc();
}

// =========================================================================
// 9. LANCEMENT
// =========================================================================
document.addEventListener("DOMContentLoaded", () => {
  const sc = store.get("pip_scenario"); if (REALISTIC_SCENARIOS.some((s) => s.id === sc)) selectedScenarioId = sc;
  initShell(); renderScenarios(); renderGuides(); initGuideControls();
  initSimulator(); renderChecklist(); initChecklistControls();
});

// =========================================================================
// 10. URGENCE : gestes immédiats (onglet 5)
// =========================================================================
const URGENCES = [
  { t: "Coupure de courant en cours", now: [
      "Remplis tout de suite baignoire, casseroles et bouteilles : les pompes d'immeuble s'arrêtent vite.",
      "Ouvre le moins possible frigo et congélateur (un congélateur plein fermé garde le froid environ 48 h).",
      "Débranche les appareils sensibles pour éviter une surtension au retour du courant ; laisse une lampe allumée pour voir le retour.",
      "Mets le téléphone en économie d'énergie, baisse la luminosité, ne l'utilise que pour l'essentiel.",
      "Prends des nouvelles des voisins âgés, malades ou avec des appareils médicaux (oxygène, lit médicalisé) : prévenir le 15 s'ils n'ont plus de solution."],
    never: ["Ne fais jamais fonctionner un groupe électrogène, un barbecue ou un brasero à l'intérieur ou dans un garage.", "Ne prends pas l'ascenseur ; n'utilise pas de bougies près de rideaux ou d'enfants sans surveillance."] },
  { t: "Plus d'eau potable ou eau suspecte", now: [
      "Utilise d'abord tes réserves, à 3 litres par personne et par jour (4 en canicule).",
      "Ferme l'arrivée d'eau générale. Le ballon d'eau chaude contient 150 à 300 litres : coupe son alimentation électrique, puis vidange-le par le robinet du bas (eau à filtrer ou à faire bouillir).",
      "Eau douteuse : laisse décanter, filtre à travers un tissu propre, puis fais bouillir 1 minute à gros bouillons (3 minutes en altitude), ou utilise un filtre adapté.",
      "Écoute la radio et la mairie : points de distribution d'eau et consignes sanitaires."],
    never: ["Ne bois pas l'eau d'une piscine, d'un radiateur ou d'un chauffe-eau non vidangé correctement.", "Ne donne pas d'eau non traitée à un nourrisson : utilise une eau en bouteille ou bouillie."] },
  { t: "Canicule ou coup de chaleur", now: [
      "Mets la personne au frais, à l'ombre, allongée ; retire les vêtements en trop.",
      "Refroidis : linges ou serviettes mouillés, ventilation, brumisation. Si elle est consciente, fais-la boire par petites gorgées.",
      "Température au-dessus de 40 °C, confusion, malaise, peau chaude et sèche : appelle le 15 sans attendre.",
      "Garde la maison fraîche : volets fermés le jour, courants d'air la nuit ; passe quelques heures dans un lieu climatisé ou frais si c'est possible."],
    never: ["Ne laisse jamais un enfant ou un animal dans une voiture, même quelques minutes.", "Évite l'effort physique aux heures chaudes ; pas d'alcool."] },
  { t: "Grand froid, chauffage coupé", now: [
      "Installe-toi dans la plus petite pièce, ferme les autres portes, bouche le bas des portes avec une serviette.",
      "Superpose les couches (laine, polaire), isole-toi du sol, couvre la tête, réchauffez-vous à plusieurs.",
      "Bois chaud et sucré, mange régulièrement : le corps produit de la chaleur en brûlant des calories.",
      "Frissons intenses, parole difficile, somnolence, peau glacée : hypothermie possible, appelle le 15, couvre, ne frotte pas la peau."],
    never: ["Ne chauffe jamais avec un réchaud, un barbecue ou une cuisinière à gaz dans une pièce fermée : risque de monoxyde de carbone.", "Pas d'alcool pour se réchauffer."] },
  { t: "Suspicion de monoxyde de carbone (maux de tête, nausées, vertiges)", now: [
      "Sors immédiatement à l'air libre avec tout le monde, ouvre portes et fenêtres si tu peux le faire sans rester dans la pièce.",
      "Arrête la source (appareil à combustion) si c'est possible sans t'exposer.",
      "Appelle le 18 ou le 112 (ou le 15) depuis l'extérieur.",
      "Ne rentre qu'après l'avis des secours, même si tu te sens mieux."],
    never: ["Ne reste pas pour « finir de t'habiller » ou chercher des affaires.", "Ne te recouche pas : la somnolence est un signe d'intoxication grave."] },
  { t: "Inondation, montée des eaux", now: [
      "Monte à l'étage ou sur un point haut, emporte eau, lampe, radio, médicaments, papiers.",
      "Si c'est possible sans risque, coupe l'électricité et le gaz avant que l'eau n'arrive.",
      "Appelle les secours (18 ou 112) seulement en cas de danger vital, pour ne pas saturer les lignes.",
      "Suis les consignes de la mairie ; n'évacue que sur ordre ou si l'eau menace, en emportant le kit de base."],
    never: ["Ne marche pas et ne roule pas dans l'eau : environ 15 cm suffisent à te faire chuter et 30 cm à emporter une voiture.", "N'aille pas chercher les enfants à l'école : ils y sont pris en charge."] },
  { t: "Saignement important", call: true, now: [
      "Appelle le 15 ou le 112 (haut-parleur, tu gardes les mains libres).",
      "Appuie fortement et en continu sur la plaie avec la paume ou les doigts, de préférence à travers un tissu propre, sans relâcher.",
      "Allonge la personne et rassure-la ; couvre-la pour éviter qu'elle ait froid.",
      "Si la pression directe ne suffit pas sur un membre et que les secours tardent, un garrot posé entre la plaie et le cœur peut être utilisé en dernier recours ; note l'heure."],
    never: ["Ne retire pas un objet planté dans la plaie.", "Ne relâche pas la pression pour « regarder »."] },
  { t: "Brûlure", now: [
      "Refroidis tout de suite à l'eau tempérée (environ 15 à 25 °C, pas glacée) pendant au moins 10 minutes.",
      "Retire les bijoux et vêtements non collés avant que ça gonfle.",
      "Couvre d'un linge propre et humide, sans appuyer.",
      "Appelle le 15 si la brûlure est étendue, au visage, aux mains, aux parties génitales, ou concerne un enfant, ou si la peau est blanche, noire ou cloquée."],
    never: ["Ne mets ni beurre, ni dentifrice, ni huile, ni glace.", "Ne perce pas les cloques."] },
  { t: "Arrêt cardiaque (inconscient, ne respire pas ou respire anormalement)", call: true, now: [
      "Appelle le 15 ou le 112 en mettant le haut-parleur ; demande qu'on aille chercher un défibrillateur (DAE).",
      "Allonge la personne sur le dos sur un sol dur. Place les mains au centre de la poitrine.",
      "Appuie fort et vite : environ 5 à 6 cm de profondeur, 100 à 120 fois par minute, sans t'arrêter.",
      "Dès que le défibrillateur arrive, allume-le et suis ses instructions vocales ; il peut être utilisé par tout le monde.",
      "Continue jusqu'à l'arrivée des secours ou la reprise de la respiration."],
    never: ["Ne t'arrête pas pour vérifier le pouls.", "N'aie pas peur de faire mal : ne rien faire est pire."] },
  { t: "Étouffement (ne peut plus parler ni tousser)", now: [
      "Adulte ou enfant conscient : donne jusqu'à 5 claques fortes dans le dos, entre les omoplates, penché en avant.",
      "Sans résultat : jusqu'à 5 compressions abdominales (Heimlich) : poing au-dessus du nombril, tirer vers toi et vers le haut. Alterne claques et compressions.",
      "Nourrisson : alterne 5 claques dans le dos et 5 compressions thoraciques à deux doigts, sans compressions abdominales.",
      "Appelle le 15 ou le 112 si l'objet ne sort pas ; si la personne devient inconsciente, commence le massage cardiaque."],
    never: ["N'essaie pas de retirer l'objet avec les doigts à l'aveugle."] },
  { t: "Plus de réseau, d'Internet ou de cartes bancaires", now: [
      "Essaie le 112 : il peut passer par n'importe quel réseau disponible, même sans ta carte SIM ou ton opérateur.",
      "Utilise ton liquide en petites coupures et ton carnet papier de numéros ; cherche d'abord à rejoindre tes proches à pied.",
      "Allume la radio FM à piles pour les consignes officielles ; la mairie et les pompiers sont des points d'information.",
      "Rends-toi au point de rendez-vous familial prévu, ou utilise ton talkie-walkie (PMR446) aux heures d'écoute convenues."],
    never: ["Ne fais pas de grosses réserves de carburant dans des récipients non homologués.", "Ne partage pas de rumeurs : vérifie auprès de sources officielles."] }
];

function renderUrgences() {
  const list = $("#urg-list");
  URGENCES.forEach((u, i) => {
    const d = el("details", "urg-card");
    d.append(el("summary", "", u.t));
    const b = el("div", "urg-body");
    if (u.call) b.append(el("p", "urg-call", "APPELLE LE 15 OU LE 112 EN PREMIER."));
    const g = el("div"); g.append(el("h4", "", "À FAIRE, DANS L'ORDRE :"));
    const ol = el("ol"); u.now.forEach((s) => ol.append(el("li", "", s))); g.append(ol);
    const n = el("div", "never"); n.append(el("h4", "", "À NE PAS FAIRE :"));
    const ul = el("ul"); u.never.forEach((s) => ul.append(el("li", "", s))); n.append(ul);
    b.append(g, n); d.append(b); list.append(d);
  });
}

// =========================================================================
// 11. MON PLAN : fiche foyer + inventaire daté (stockage local uniquement)
// =========================================================================
const PLAN_FIELDS = [
  ["foyer", "Personnes du foyer (prénoms, âges)", "area"],
  ["sante", "Allergies, maladies, traitements (nom et dose)", "area"],
  ["sang", "Groupes sanguins connus", "text"],
  ["medecin", "Médecin / pharmacie (nom, téléphone)", "text"],
  ["horsZone", "Personne de contact hors de ta région (nom, téléphone)", "text"],
  ["rdv1", "Point de rendez-vous 1 (proche du domicile)", "text"],
  ["rdv2", "Point de rendez-vous 2 (dans le quartier / la ville)", "text"],
  ["radio", "Canal talkie-walkie et heures d'écoute (ex : canal 4, toutes les heures pile, 5 min)", "text"],
  ["eau", "Où sont : coupure eau, électricité, gaz ; extincteur ; kit", "area"],
  ["notes", "Voisins à aider ou sur qui compter ; autres informations", "area"]
];
const PLAN_KEY = "pip_plan_v1", INV_KEY = "pip_inv_v1";

function initPlan() {
  const box = $("#plan-fields"), data = store.get(PLAN_KEY, {});
  PLAN_FIELDS.forEach(([k, label, type]) => {
    const l = el("label"), inp = el(type === "area" ? "textarea" : "input", "pip-input");
    if (type === "area") inp.rows = 2; else inp.type = "text";
    inp.maxLength = 300; inp.value = data[k] || "";
    inp.addEventListener("input", () => { const d = store.get(PLAN_KEY, {}); d[k] = inp.value; store.set(PLAN_KEY, d); });
    l.append(document.createTextNode(label), inp); box.append(l);
  });
  $("#plan-print-btn").addEventListener("click", () => {
    document.body.classList.add("print-plan");
    window.print();
  });
  addEventListener("afterprint", () => document.body.classList.remove("print-plan"));
  $("#plan-clear-btn").addEventListener("click", () => {
    if (confirm("Effacer toute la fiche foyer ?")) { store.set(PLAN_KEY, {}); $$("#plan-fields .pip-input").forEach((i) => { i.value = ""; }); }
  });

  // Inventaire
  const days = (iso) => Math.ceil((new Date(iso + "T23:59:59") - new Date()) / 864e5);
  const draw = () => {
    const inv = store.get(INV_KEY, []).sort((a, b) => (a.d || "9999").localeCompare(b.d || "9999"));
    const list = $("#inv-list"); list.replaceChildren();
    let soon = 0, exp = 0;
    inv.forEach((it, idx) => {
      const li = el("li"), left = el("span");
      let cls = "", note = "";
      if (it.d) { const n = days(it.d); if (n < 0) { cls = "expired"; exp++; note = " (périmé)"; } else if (n <= 30) { cls = "soon"; soon++; note = ` (dans ${n} j)`; } }
      li.className = cls;
      left.textContent = `${it.q} × ${it.n}${it.d ? " — avant le " + new Date(it.d).toLocaleDateString("fr-FR") : ""}${note}`;
      const del = el("button", "pip-btn pip-btn-small inv-del", "RETIRER");
      del.type = "button"; del.setAttribute("aria-label", "Retirer " + it.n);
      del.addEventListener("click", () => { const a = store.get(INV_KEY, []); a.splice(a.indexOf(a.find((x) => x.id === it.id)), 1); store.set(INV_KEY, a); draw(); });
      li.append(left, del); list.append(li);
    });
    $("#inv-summary").textContent = inv.length ? `${inv.length} produit(s) : ${exp} périmé(s), ${soon} à consommer sous 30 jours. Consomme d'abord les plus proches.` : "Aucun produit. Ajoute tes conserves, médicaments, piles et eau avec leur date limite.";
  };
  $("#inv-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const a = store.get(INV_KEY, []);
    a.push({ id: Date.now() + Math.random(), n: $("#inv-name").value.trim(), q: Math.max(1, Number($("#inv-qty").value) || 1), d: $("#inv-date").value });
    store.set(INV_KEY, a); $("#inv-name").value = ""; $("#inv-date").value = ""; $("#inv-qty").value = 1; draw(); $("#inv-name").focus();
  });
  $("#inv-export-btn").addEventListener("click", async () => {
    const t = store.get(INV_KEY, []).map((i) => `${i.q} x ${i.n}${i.d ? " (avant le " + i.d + ")" : ""}`).join("\n");
    try { await navigator.clipboard.writeText(t || "Inventaire vide"); $("#inv-summary").textContent = "Liste copiée."; } catch { $("#inv-summary").textContent = "Copie impossible sur cet appareil."; }
  });
  draw();
}

// =========================================================================
// 12. MODE URGENCE + HORS-LIGNE
// =========================================================================
function initCrisisAndOffline() {
  const btn = $("#crisis-btn");
  const set = (on, go) => {
    document.body.classList.toggle("crisis-mode", on);
    btn.setAttribute("aria-pressed", String(on));
    btn.textContent = "MODE URGENCE : " + (on ? "ON" : "OFF");
    store.set("pip_crisis", on);
    if (on && go) location.hash = "#urgence";
  };
  set(store.get("pip_crisis", false), false);
  btn.addEventListener("click", () => set(!document.body.classList.contains("crisis-mode"), true));

  const st = $("#sw-status");
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register("sw.js").then(() => navigator.serviceWorker.ready).then(() => { st.textContent = "HORS-LIGNE PRÊT"; }).catch(() => { st.textContent = "HORS-LIGNE NON ACTIVÉ"; });
  } else {
    st.textContent = "Ouvert en local : tout fonctionne, installation hors-ligne indisponible";
  }
  addEventListener("offline", () => { $("#global-status-text").textContent = "HORS-LIGNE (SITE DISPONIBLE)"; });
}

document.addEventListener("DOMContentLoaded", () => { renderUrgences(); initPlan(); initCrisisAndOffline(); });
