/* ============================================================================
   SUSHIBALL ALGER — DONNÉES COMPLÈTES DU MENU
   Transcrit fidèlement depuis les 8 pages du menu officiel fourni.
   Tous les prix sont exprimés en Dinars Algériens (Da).
   ============================================================================ */

const SUSHIBALL_CONFIG = {
  brandName: "SUSHIBALL",
  arabicName: "سوشي بال",
  city: "Alger",
  tagline: "Le goût du Japon à Alger",
  phoneDisplay: "+213 (0) 550 00 00 00",
  whatsappNumber: "213550000000",
  email: "contact@sushiball-alger.dz",
  instagram: "@sushiball.alger",
  hours: "Ouvert 7j/7 · 12h00 – 23h30",
  deliveryFee: 300,
  freeDeliveryFrom: 6000,
  restaurants: [
    {
      id: "alger-centre",
      name: "SushiBall — Alger Centre",
      badge: "Maison mère",
      address: "Quartier Grande Poste, Alger Centre, Alger",
      hours: "Tous les jours · 12h00 – 23h30",
      features: ["Comptoir à sushi", "Salle climatisée", "Grab & Go", "Livraison"],
      phone: "+213 (0) 550 00 00 00",
      image: "assets/images/restaurant-interior.jpg",
      note: "Adresse exacte et numéro configurables dans menu-data.js."
    },
    {
      id: "hydra",
      name: "SushiBall — Comptoir Événements & Traiteur",
      badge: "Sur demande",
      address: "Service traiteur, buffets sushi & coffrets signatures à Alger",
      hours: "Lun – Dim · Sur réservation 48h",
      features: ["Buffet en direct", "Box Signatures", "Événements privés", "Entreprises"],
      phone: "+213 (0) 550 00 00 00",
      image: "assets/images/comptoir-sashimi.jpeg",
      note: "Préparation minute devant vos convives avec nos chefs sushi."
    }
  ]
};

const SIGNATURE_HIGHLIGHTS = [
  {
    id: "sig-highlight-1",
    menuItemId: "sig-nassau",
    title: "Nassau Roll",
    categoryLabel: "Signature · 8 pcs",
    description: "Saumon fondant et avocat frais, coiffés de dorade snakée et d’une délicate touche ponzu.",
    price: 2650,
    image: "assets/images/signature-salmon-roll.jpg",
    tag: "Coup de cœur"
  },
  {
    id: "sig-highlight-2",
    menuItemId: "crispy-rice-house",
    title: "Crispy Rice Saumon & Caviar",
    categoryLabel: "Création du Chef",
    description: "Riz croustillant doré minute, tartare de saumon frais, crème délicate, caviar et feuille d’or.",
    price: 2550,
    image: "assets/images/crispy-rice-caviar.jpeg",
    tag: "Atelier"
  },
  {
    id: "sig-highlight-3",
    menuItemId: "chirashi-saumon",
    title: "Chirashi Saumon",
    categoryLabel: "Bol Marin",
    description: "Nid de riz vinaigré, éventail de saumon ultra-frais, fleur d’avocat, edamame et sauce chirashi.",
    price: 2400,
    image: "assets/images/chirashi-poke.jpg",
    tag: "Frais"
  },
  {
    id: "sig-highlight-4",
    menuItemId: "box-sig-24",
    title: "Box Signature 24 pcs",
    categoryLabel: "Sélection du Chef",
    description: "L’assortiment emblématique de nos créations phares pour un partage raffiné à deux ou en famille.",
    price: 6500,
    image: "assets/images/sushi-box-premium.jpg",
    tag: "À partager"
  },
  {
    id: "sig-highlight-5",
    menuItemId: "ent-dynamite",
    title: "Dynamite Shrimp & Grab & Go",
    categoryLabel: "Nouveauté · Street Luxe",
    description: "Crevettes crunchy épicées et sauce dynamite maison, pensées pour savourer SushiBall partout à Alger.",
    price: 1900,
    image: "assets/images/grab-and-go-alger.jpeg",
    tag: "Grab & Go"
  },
  {
    id: "sig-highlight-6",
    menuItemId: "dessert-mochi",
    title: "Mochi SushiBall",
    categoryLabel: "Douceur Japonaise",
    description: "Délicates perles de riz gluant garnies et fruits frais, servies avec notre infusion maison.",
    price: 900,
    image: "assets/images/sushiball-mochi.jpeg",
    tag: "Dessert"
  }
];

const MENU_CATEGORIES = [
  { id: "signatures", label: "Nos Signatures", subtitle: "Créations originales 8 pcs" },
  { id: "chef-crunchy", label: "Rouleaux du Chef", subtitle: "Chef & Crunchy Rolls" },
  { id: "california-maki", label: "California & Maki", subtitle: "California & Futo-Maki" },
  { id: "cru-bowls", label: "Sashimi & Bowls", subtitle: "Hosomaki, Nigiri, Chirashi, Poke" },
  { id: "box", label: "Box & Plateaux", subtitle: "Box Signatures & Mix Box" },
  { id: "entrees", label: "Entrées & Soupes", subtitle: "Soupes, Nems, Gyozas, Salades" },
  { id: "chauds", label: "Wok, Ramen & Plats", subtitle: "Grillades, Nouilles, Pad-Thaï" },
  { id: "snack-mochi", label: "Snack & Mochi", subtitle: "Petites faims, Bao, Burger & Douceurs" }
];

const MENU_DATA = [
  /* -------------------------------------------------------------------------
     1. NOS SIGNATURES (8 pcs)
     ------------------------------------------------------------------------- */
  {
    id: "sig-snack-roll",
    category: "signatures",
    subgroup: "Nos Signatures — 08 Pcs",
    name: "Snack Roll",
    description: "In : crevette, avocat / Top : saumon snaké",
    tags: ["signature"],
    variants: [{ label: "08 pcs", price: 2550 }]
  },
  {
    id: "sig-mexico",
    category: "signatures",
    subgroup: "Nos Signatures — 08 Pcs",
    name: "Mexico",
    description: "Saumon mariné, guacamole et boules de crevettes",
    tags: ["signature"],
    variants: [{ label: "08 pcs", price: 2650 }]
  },
  {
    id: "sig-nassau",
    category: "signatures",
    subgroup: "Nos Signatures — 08 Pcs",
    name: "Nassau",
    description: "In : saumon, avocat / Top : dorade snakée",
    tags: ["signature"],
    variants: [{ label: "08 pcs", price: 2650 }]
  },
  {
    id: "sig-le-trio",
    category: "signatures",
    subgroup: "Nos Signatures — 08 Pcs",
    name: "Le Trio",
    description: "In : trio poisson / Top : mangue fraîche",
    tags: ["signature"],
    variants: [{ label: "08 pcs", price: 2550 }]
  },
  {
    id: "sig-tataki",
    category: "signatures",
    subgroup: "Nos Signatures — 08 Pcs",
    name: "Tataki Roll",
    description: "In : haricot vert, poivron rouge et vert, avocat / Top : bœuf",
    tags: ["signature"],
    variants: [{ label: "08 pcs", price: 2450 }]
  },
  {
    id: "sig-fresh-ebi",
    category: "signatures",
    subgroup: "Nos Signatures — 08 Pcs",
    name: "Fresh Ebi",
    description: "In : crevette marinée, avocat / Top : avocat",
    tags: ["signature"],
    variants: [{ label: "08 pcs", price: 2450 }]
  },
  {
    id: "sig-eldorado",
    category: "signatures",
    subgroup: "Nos Signatures — 08 Pcs",
    name: "Eldorado",
    description: "In : saumon mariné, avocat / Top : mangue et dorade",
    tags: ["signature"],
    variants: [{ label: "08 pcs", price: 2650 }]
  },
  {
    id: "crispy-rice-house",
    category: "signatures",
    subgroup: "Création Événementielle / Atelier",
    name: "Crispy Rice Saumon & Caviar",
    description: "Bouchées de riz croustillant doré, tartare de saumon frais, sauce signature et perles de caviar",
    tags: ["signature"],
    variants: [{ label: "Suggestion", price: 2550 }]
  },

  /* -------------------------------------------------------------------------
     2. ROULEAUX DU CHEF & CRUNCHY ROLL
     ------------------------------------------------------------------------- */
  {
    id: "chef-manga",
    category: "chef-crunchy",
    subgroup: "Les Rouleaux du Chef",
    name: "Manga",
    description: "In : saumon, avocat, cheese couvert de mangue",
    tags: [],
    variants: [
      { label: "04 pcs", price: 1150 },
      { label: "08 pcs", price: 2300 }
    ]
  },
  {
    id: "chef-dragon",
    category: "chef-crunchy",
    subgroup: "Les Rouleaux du Chef",
    name: "Dragon Roll",
    description: "Crevette tempura, concombre, cheese couvert d’avocat",
    tags: ["cuit"],
    variants: [
      { label: "04 pcs", price: 1150 },
      { label: "08 pcs", price: 2300 }
    ]
  },
  {
    id: "chef-green",
    category: "chef-crunchy",
    subgroup: "Les Rouleaux du Chef",
    name: "Green Roll",
    description: "In : crabe pané / Top : avocat",
    tags: [],
    variants: [
      { label: "04 pcs", price: 1050 },
      { label: "08 pcs", price: 2100 }
    ]
  },
  {
    id: "chef-rainbow",
    category: "chef-crunchy",
    subgroup: "Les Rouleaux du Chef",
    name: "Rainbow",
    description: "Crabe couvert d’avocat, dorade et saumon",
    tags: ["signature"],
    variants: [
      { label: "04 pcs", price: 1150 },
      { label: "08 pcs", price: 2300 }
    ]
  },
  {
    id: "chef-spring",
    category: "chef-crunchy",
    subgroup: "Les Rouleaux du Chef",
    name: "Spring Roll",
    description: "Galette de riz, laitue, avocat, saumon, cheese",
    tags: [],
    variants: [
      { label: "04 pcs", price: 1150 },
      { label: "08 pcs", price: 2300 }
    ]
  },
  {
    id: "chef-gravlax",
    category: "chef-crunchy",
    subgroup: "Les Rouleaux du Chef",
    name: "Gravlax",
    description: "In : avocat, fromage / Top : saumon gravlax",
    tags: ["signature"],
    variants: [
      { label: "04 pcs", price: 1150 },
      { label: "08 pcs", price: 2300 }
    ]
  },
  {
    id: "chef-crunchy-futomaki",
    category: "chef-crunchy",
    subgroup: "Les Rouleaux du Chef",
    name: "Crunchy Futomaki",
    description: "Crabe, avocat, saumon, mayo épicée",
    tags: ["epice", "crispy"],
    variants: [
      { label: "05 pcs", price: 1150 },
      { label: "10 pcs", price: 2300 }
    ]
  },
  {
    id: "crunch-chili",
    category: "chef-crunchy",
    subgroup: "Crunchy Roll",
    name: "Chili Crunchy",
    description: "Crabe, avocat, sauce chili, oignon frit",
    tags: ["epice", "crispy"],
    variants: [
      { label: "04 pcs", price: 850 },
      { label: "08 pcs", price: 1350 }
    ]
  },
  {
    id: "crunch-chicken",
    category: "chef-crunchy",
    subgroup: "Crunchy Roll",
    name: "Chicken Crunchy",
    description: "Poulet, avocat, oignon frit",
    tags: ["cuit", "crispy"],
    variants: [
      { label: "04 pcs", price: 850 },
      { label: "08 pcs", price: 1350 }
    ]
  },
  {
    id: "crunch-poulpe",
    category: "chef-crunchy",
    subgroup: "Crunchy Roll",
    name: "Crunchy Poulpe",
    description: "Poulpe, avocat, mayo épicée, oignon frit",
    tags: ["epice", "crispy"],
    variants: [
      { label: "04 pcs", price: 850 },
      { label: "08 pcs", price: 1600 }
    ]
  },
  {
    id: "crunch-thon",
    category: "chef-crunchy",
    subgroup: "Crunchy Roll",
    name: "Crunchy Thon",
    description: "Thon, avocat, mayo épicée, oignon frit",
    tags: ["epice", "crispy"],
    variants: [
      { label: "04 pcs", price: 950 },
      { label: "08 pcs", price: 1900 }
    ]
  },
  {
    id: "crunch-royal-tempura",
    category: "chef-crunchy",
    subgroup: "Crunchy Roll",
    name: "Royal Tempura",
    description: "Crevette, avocat, mayo épicée, oignon frit",
    tags: ["epice", "crispy"],
    variants: [
      { label: "04 pcs", price: 1000 },
      { label: "08 pcs", price: 2000 }
    ]
  },
  {
    id: "crunch-crispy",
    category: "chef-crunchy",
    subgroup: "Crunchy Roll",
    name: "Crispy Saumon",
    description: "Saumon, avocat, mayo épicée, oignon frit",
    tags: ["epice", "crispy"],
    variants: [
      { label: "04 pcs", price: 1150 },
      { label: "08 pcs", price: 2100 }
    ]
  },
  {
    id: "crunch-dorade",
    category: "chef-crunchy",
    subgroup: "Crunchy Roll",
    name: "Crunchy Dorade",
    description: "In : dorade, avocat / Top : mayo épicée, oignon frit",
    tags: ["epice", "crispy"],
    variants: [
      { label: "04 pcs", price: 1050 },
      { label: "08 pcs", price: 2100 }
    ]
  },

  /* -------------------------------------------------------------------------
     3. CALIFORNIA & MAKI / FUTO-MAKI
     ------------------------------------------------------------------------- */
  {
    id: "cal-poulet",
    category: "california-maki",
    subgroup: "California",
    name: "California Poulet",
    description: "In : poulet, avocat / Top : sésame",
    tags: ["cuit"],
    variants: [
      { label: "04 pcs", price: 850 },
      { label: "08 pcs", price: 1350 }
    ]
  },
  {
    id: "cal-poulpe",
    category: "california-maki",
    subgroup: "California",
    name: "California Poulpe",
    description: "Poulpe mariné, légume sauté, avocat / Top : sésame",
    tags: [],
    variants: [
      { label: "04 pcs", price: 950 },
      { label: "08 pcs", price: 1500 }
    ]
  },
  {
    id: "cal-hot-salmon",
    category: "california-maki",
    subgroup: "California",
    name: "Hot Salmon",
    description: "In : saumon tempura, avocat / Top : sésame, fromage",
    tags: ["cuit"],
    variants: [
      { label: "04 pcs", price: 1150 },
      { label: "08 pcs", price: 2100 }
    ]
  },
  {
    id: "cal-fresh-salmon",
    category: "california-maki",
    subgroup: "California",
    name: "Fresh Salmon",
    description: "Saumon, avocat, fromage",
    tags: [],
    variants: [
      { label: "04 pcs", price: 1100 },
      { label: "08 pcs", price: 2000 }
    ]
  },
  {
    id: "cal-salmon-cheese",
    category: "california-maki",
    subgroup: "California",
    name: "Salmon Cheese",
    description: "Saumon, cheese fondant",
    tags: [],
    variants: [
      { label: "04 pcs", price: 1100 },
      { label: "08 pcs", price: 1950 }
    ]
  },
  {
    id: "cal-tiger",
    category: "california-maki",
    subgroup: "California",
    name: "Tiger Roll",
    description: "Crevette tempura, avocat, laitue, oignon séché, sésame",
    tags: ["cuit"],
    variants: [
      { label: "04 pcs", price: 1000 },
      { label: "08 pcs", price: 1900 }
    ]
  },
  {
    id: "cal-tuna",
    category: "california-maki",
    subgroup: "California",
    name: "Tuna Roll",
    description: "Thon, avocat, laitue, oignon séché, sésame",
    tags: [],
    variants: [
      { label: "04 pcs", price: 1100 },
      { label: "08 pcs", price: 1900 }
    ]
  },
  {
    id: "cal-avocado",
    category: "california-maki",
    subgroup: "California",
    name: "Avocado",
    description: "In : avocat, fromage / Top : fromage, sésame",
    tags: ["vege"],
    variants: [
      { label: "04 pcs", price: 1000 },
      { label: "08 pcs", price: 1600 }
    ]
  },
  {
    id: "maki-vege",
    category: "california-maki",
    subgroup: "Maki — Futo-Maki",
    name: "Maki Végé.",
    description: "Avocat, concombre, chou rouge, carotte",
    tags: ["vege"],
    variants: [
      { label: "05 pcs", price: 800 },
      { label: "10 pcs", price: 1400 }
    ]
  },
  {
    id: "maki-chicken",
    category: "california-maki",
    subgroup: "Maki — Futo-Maki",
    name: "Maki Chicken",
    description: "Avocat, poulet, fromage",
    tags: ["cuit"],
    variants: [
      { label: "05 pcs", price: 900 },
      { label: "10 pcs", price: 1500 }
    ]
  },
  {
    id: "maki-poulpe",
    category: "california-maki",
    subgroup: "Maki — Futo-Maki",
    name: "Maki Poulpe",
    description: "Avocat, poulpe, fromage",
    tags: ["cuit"],
    variants: [
      { label: "05 pcs", price: 1000 },
      { label: "10 pcs", price: 1800 }
    ]
  },
  {
    id: "maki-thon",
    category: "california-maki",
    subgroup: "Maki — Futo-Maki",
    name: "Maki Thon",
    description: "Avocat, thon, fromage",
    tags: ["cuit"],
    variants: [
      { label: "05 pcs", price: 1050 },
      { label: "10 pcs", price: 1900 }
    ]
  },
  {
    id: "maki-fuji",
    category: "california-maki",
    subgroup: "Maki — Futo-Maki",
    name: "Fuji Maki",
    description: "Dorade tempura, avocat, mayo épicée",
    tags: ["epice"],
    variants: [
      { label: "05 pcs", price: 1050 },
      { label: "10 pcs", price: 1900 }
    ]
  },
  {
    id: "maki-ebi",
    category: "california-maki",
    subgroup: "Maki — Futo-Maki",
    name: "Ebi Maki",
    description: "Crevette tempura, avocat, laitue",
    tags: ["cuit"],
    variants: [
      { label: "05 pcs", price: 1100 },
      { label: "10 pcs", price: 2000 }
    ]
  },
  {
    id: "maki-geisha",
    category: "california-maki",
    subgroup: "Maki — Futo-Maki",
    name: "Geisha",
    description: "Saumon, avocat, cheese",
    tags: [],
    variants: [
      { label: "05 pcs", price: 1100 },
      { label: "10 pcs", price: 2100 }
    ]
  },

  /* -------------------------------------------------------------------------
     4. HOSOMAKI, NIGIRI, SASHIMI, CHIRASHI & POKE BOWL
     ------------------------------------------------------------------------- */
  {
    id: "hoso-6-avocat",
    category: "cru-bowls",
    subgroup: "Hosomaki — 06 Pcs",
    name: "Hosomaki Avocat",
    description: "Avocat frais, riz vinaigré et feuille de nori",
    tags: ["vege"],
    variants: [
      { label: "Classique", price: 850 },
      { label: "Crispy", price: 1000 }
    ]
  },
  {
    id: "hoso-6-thon",
    category: "cru-bowls",
    subgroup: "Hosomaki — 06 Pcs",
    name: "Hosomaki Thon",
    description: "Thon frais, riz vinaigré et feuille de nori",
    tags: [],
    variants: [
      { label: "Classique", price: 950 },
      { label: "Crispy", price: 1100 }
    ]
  },
  {
    id: "hoso-6-dorade",
    category: "cru-bowls",
    subgroup: "Hosomaki — 06 Pcs",
    name: "Hosomaki Dorade",
    description: "Dorade fraîche, riz vinaigré et feuille de nori",
    tags: [],
    variants: [
      { label: "Classique", price: 950 },
      { label: "Crispy", price: 1100 }
    ]
  },
  {
    id: "hoso-6-saumon",
    category: "cru-bowls",
    subgroup: "Hosomaki — 06 Pcs",
    name: "Hosomaki Saumon",
    description: "Saumon frais, riz vinaigré et feuille de nori",
    tags: [],
    variants: [
      { label: "Classique", price: 950 },
      { label: "Crispy", price: 1100 }
    ]
  },
  {
    id: "hoso-12-avocat",
    category: "cru-bowls",
    subgroup: "Hosomaki — 12 Pcs",
    name: "Hosomaki Avocat (12 pcs)",
    description: "Assortiment 12 pièces avocat",
    tags: ["vege"],
    variants: [
      { label: "Classique", price: 1600 },
      { label: "Crispy", price: 1750 }
    ]
  },
  {
    id: "hoso-12-saumon-thon",
    category: "cru-bowls",
    subgroup: "Hosomaki — 12 Pcs",
    name: "Hosomaki Saumon Thon",
    description: "Duo 12 pièces saumon et thon",
    tags: [],
    variants: [
      { label: "Classique", price: 1800 },
      { label: "Crispy", price: 1950 }
    ]
  },
  {
    id: "hoso-12-saumon-dorade",
    category: "cru-bowls",
    subgroup: "Hosomaki — 12 Pcs",
    name: "Hosomaki Saumon Dorade",
    description: "Duo 12 pièces saumon et dorade",
    tags: [],
    variants: [
      { label: "Classique", price: 1800 },
      { label: "Crispy", price: 1950 }
    ]
  },
  {
    id: "hoso-12-saumon-avocat",
    category: "cru-bowls",
    subgroup: "Hosomaki — 12 Pcs",
    name: "Hosomaki Saumon Avocat",
    description: "Duo 12 pièces saumon et avocat",
    tags: [],
    variants: [
      { label: "Classique", price: 1800 },
      { label: "Crispy", price: 1950 }
    ]
  },
  {
    id: "nigiri-saumon",
    category: "cru-bowls",
    subgroup: "Nigiri — 02 Pcs",
    name: "Nigiri Saumon",
    description: "Fine tranche de saumon frais sur riz vinaigré",
    tags: [],
    variants: [{ label: "02 pcs", price: 600 }]
  },
  {
    id: "nigiri-dorade",
    category: "cru-bowls",
    subgroup: "Nigiri — 02 Pcs",
    name: "Nigiri Dorade",
    description: "Fine tranche de dorade fraîche sur riz vinaigré",
    tags: [],
    variants: [{ label: "02 pcs", price: 500 }]
  },
  {
    id: "nigiri-thon",
    category: "cru-bowls",
    subgroup: "Nigiri — 02 Pcs",
    name: "Nigiri Thon",
    description: "Fine tranche de thon frais sur riz vinaigré",
    tags: [],
    variants: [{ label: "02 pcs", price: 500 }]
  },
  {
    id: "nigiri-poulpe",
    category: "cru-bowls",
    subgroup: "Nigiri — 02 Pcs",
    name: "Nigiri Poulpe",
    description: "Poulpe délicatement tranché sur riz vinaigré",
    tags: [],
    variants: [{ label: "02 pcs", price: 500 }]
  },
  {
    id: "nigiri-avocat",
    category: "cru-bowls",
    subgroup: "Nigiri — 02 Pcs",
    name: "Nigiri Avocat",
    description: "Avocat fondant sur riz vinaigré",
    tags: ["vege"],
    variants: [{ label: "02 pcs", price: 500 }]
  },
  {
    id: "sashimi-saumon",
    category: "cru-bowls",
    subgroup: "Sashimi — 120 Gr",
    name: "Sashimi Saumon",
    description: "Tranches épaisses de saumon frais sélectionné",
    tags: [],
    variants: [{ label: "120 g", price: 2300 }]
  },
  {
    id: "sashimi-dorade",
    category: "cru-bowls",
    subgroup: "Sashimi — 120 Gr",
    name: "Sashimi Dorade",
    description: "Tranches de dorade fraîche selon arrivage",
    tags: [],
    variants: [{ label: "120 g", price: 2200 }]
  },
  {
    id: "sashimi-thon",
    category: "cru-bowls",
    subgroup: "Sashimi — 120 Gr",
    name: "Sashimi Thon",
    description: "Tranches de thon frais",
    tags: [],
    variants: [{ label: "120 g", price: 1800 }]
  },
  {
    id: "sashimi-mix",
    category: "cru-bowls",
    subgroup: "Sashimi — 120 Gr",
    name: "Sashimi Mix",
    description: "Sélection du chef : saumon, dorade et thon",
    tags: ["signature"],
    variants: [{ label: "120 g", price: 2500 }]
  },
  {
    id: "chirashi-saumon",
    category: "cru-bowls",
    subgroup: "Chirashi — Nid de riz, fleur d’avocat, poisson & sauce Chirashi",
    name: "Chirashi Saumon",
    description: "Nid de riz vinaigré, fleur d’avocat, saumon frais et sauce chirashi",
    tags: ["signature"],
    variants: [{ label: "Bol", price: 2400 }]
  },
  {
    id: "chirashi-dorade",
    category: "cru-bowls",
    subgroup: "Chirashi — Nid de riz, fleur d’avocat, poisson & sauce Chirashi",
    name: "Chirashi Dorade",
    description: "Nid de riz vinaigré, fleur d’avocat, dorade fraîche et sauce chirashi",
    tags: [],
    variants: [{ label: "Bol", price: 2100 }]
  },
  {
    id: "chirashi-thon",
    category: "cru-bowls",
    subgroup: "Chirashi — Nid de riz, fleur d’avocat, poisson & sauce Chirashi",
    name: "Chirashi Thon",
    description: "Nid de riz vinaigré, fleur d’avocat, thon frais et sauce chirashi",
    tags: [],
    variants: [{ label: "Bol", price: 1800 }]
  },
  {
    id: "chirashi-mix",
    category: "cru-bowls",
    subgroup: "Chirashi — Nid de riz, fleur d’avocat, poisson & sauce Chirashi",
    name: "Chirashi Mix",
    description: "Trio de poissons frais sur riz vinaigré, fleur d’avocat et sauce chirashi",
    tags: ["signature"],
    variants: [{ label: "Bol", price: 2500 }]
  },
  {
    id: "poke-vege",
    category: "cru-bowls",
    subgroup: "Poke Bowl — Riz, légumes, avocats & sauce POKE",
    name: "Poke Végé.",
    description: "Riz, légumes croquants, avocat et sauce poke",
    tags: ["vege"],
    variants: [{ label: "Bol", price: 1200 }]
  },
  {
    id: "poke-poulet",
    category: "cru-bowls",
    subgroup: "Poke Bowl — Riz, légumes, avocats & sauce POKE",
    name: "Poke Poulet",
    description: "Riz, poulet, légumes, avocat et sauce poke",
    tags: ["cuit"],
    variants: [{ label: "Bol", price: 1300 }]
  },
  {
    id: "poke-thon",
    category: "cru-bowls",
    subgroup: "Poke Bowl — Riz, légumes, avocats & sauce POKE",
    name: "Poke Thon",
    description: "Riz, thon frais, légumes, avocat et sauce poke",
    tags: [],
    variants: [{ label: "Bol", price: 1700 }]
  },
  {
    id: "poke-crevette",
    category: "cru-bowls",
    subgroup: "Poke Bowl — Riz, légumes, avocats & sauce POKE",
    name: "Poke Crevette",
    description: "Riz, crevettes, légumes, avocat et sauce poke",
    tags: [],
    variants: [{ label: "Bol", price: 1800 }]
  },
  {
    id: "poke-saumon",
    category: "cru-bowls",
    subgroup: "Poke Bowl — Riz, légumes, avocats & sauce POKE",
    name: "Poke Saumon",
    description: "Riz, saumon frais, légumes, avocat et sauce poke",
    tags: ["signature"],
    variants: [{ label: "Bol", price: 2000 }]
  },

  /* -------------------------------------------------------------------------
     5. BOX SIGNATURES & MIX BOX
     ------------------------------------------------------------------------- */
  {
    id: "box-sig-24",
    category: "box",
    subgroup: "Nos Box Signatures — Sélection du Chef",
    name: "Signature 24 pcs",
    description: "Sélection raffinée de nos créations signatures préparées par le chef",
    tags: ["signature"],
    variants: [{ label: "24 pcs", price: 6500 }]
  },
  {
    id: "box-sig-40",
    category: "box",
    subgroup: "Nos Box Signatures — Sélection du Chef",
    name: "Signature 40 pcs",
    description: "Grand assortiment de créations signatures pour partager en convivialité",
    tags: ["signature"],
    variants: [{ label: "40 pcs", price: 10500 }]
  },
  {
    id: "box-sig-56",
    category: "box",
    subgroup: "Nos Box Signatures — Sélection du Chef",
    name: "Signature 56 pcs",
    description: "Plateau prestige idéal pour les réceptions, dîners et grandes tablées",
    tags: ["signature"],
    variants: [{ label: "56 pcs", price: 13500 }]
  },
  {
    id: "mix-8",
    category: "box",
    subgroup: "Mix Box",
    name: "Mix 8",
    description: "04 Nigiri saumon, 04 Tiger roll",
    tags: [],
    variants: [{ label: "08 pcs", price: 2100 }]
  },
  {
    id: "mix-10",
    category: "box",
    subgroup: "Mix Box",
    name: "Mix 10",
    description: "06 Hosomaki avocat, 04 Fresh salmon",
    tags: [],
    variants: [{ label: "10 pcs", price: 2300 }]
  },
  {
    id: "mix-18",
    category: "box",
    subgroup: "Mix Box",
    name: "Mix 18",
    description: "02 Nigiri saumon, 02 Nigiri dorade, 04 Crispy, 04 Tiger roll, 06 Hosomaki avocat",
    tags: [],
    variants: [{ label: "18 pcs", price: 3850 }]
  },
  {
    id: "mix-23",
    category: "box",
    subgroup: "Mix Box",
    name: "Mix 23",
    description: "02 Nigiri saumon, 02 Nigiri dorade, 04 Crispy, 04 Tiger roll, 06 Hosomaki avocat, 05 Futomaki",
    tags: [],
    variants: [{ label: "23 pcs", price: 4900 }]
  },
  {
    id: "mix-35",
    category: "box",
    subgroup: "Mix Box",
    name: "Mix 35",
    description: "02 Nigiri saumon, 02 Nigiri dorade, 08 Crispy, 08 Fresh salmon, 06 Hosomaki avocat, 04 Tiger, 05 Futomaki",
    tags: ["signature"],
    variants: [{ label: "35 pcs", price: 6500 }]
  },
  {
    id: "mix-54",
    category: "box",
    subgroup: "Mix Box",
    name: "Mix 54",
    description: "08 Nigiri saumon dorade (thon selon arrivage), 08 Tiger roll, 08 Fresh salmon, 12 Hosomaki saumon avocat, 10 Crunchy futomaki, 08 Rainbow",
    tags: ["signature"],
    variants: [{ label: "54 pcs", price: 9000 }]
  },

  /* -------------------------------------------------------------------------
     6. ENTRÉES, SOUPES & SALADES
     ------------------------------------------------------------------------- */
  {
    id: "tomyum-vege",
    category: "entrees",
    subgroup: "Soupes Tom-Yum — Vermicelles de soja, légumes & champignons noir/blanc",
    name: "Tom-Yum Végé.",
    description: "Bouillon parfumé aux vermicelles de soja, légumes et champignons",
    tags: ["vege"],
    variants: [{ label: "Bol", price: 900 }]
  },
  {
    id: "tomyum-poulet",
    category: "entrees",
    subgroup: "Soupes Tom-Yum — Vermicelles de soja, légumes & champignons noir/blanc",
    name: "Tom-Yum Poulet",
    description: "Bouillon Tom-Yum au poulet, vermicelles de soja, légumes et champignons",
    tags: [],
    variants: [{ label: "Bol", price: 1200 }]
  },
  {
    id: "tomyum-crevette",
    category: "entrees",
    subgroup: "Soupes Tom-Yum — Vermicelles de soja, légumes & champignons noir/blanc",
    name: "Tom-Yum Crevette",
    description: "Bouillon Tom-Yum aux crevettes, vermicelles de soja et champignons",
    tags: [],
    variants: [{ label: "Bol", price: 1400 }]
  },
  {
    id: "tomkhai-vege",
    category: "entrees",
    subgroup: "Soupes Tom-Khaï — Vermicelles de soja, légumes, curry de coco & champignons",
    name: "Tom-Khaï Végé.",
    description: "Bouillon onctueux au curry de coco, légumes et champignons",
    tags: ["vege"],
    variants: [{ label: "Bol", price: 1000 }]
  },
  {
    id: "tomkhai-poulet",
    category: "entrees",
    subgroup: "Soupes Tom-Khaï — Vermicelles de soja, légumes, curry de coco & champignons",
    name: "Tom-Khaï Poulet",
    description: "Bouillon onctueux au curry de coco et poulet",
    tags: [],
    variants: [{ label: "Bol", price: 1300 }]
  },
  {
    id: "nems-vege",
    category: "entrees",
    subgroup: "Nems — 03 Pcs (Vermicelle de soja)",
    name: "Nems Végé.",
    description: "Nems croustillants aux légumes et vermicelles de soja",
    tags: ["vege"],
    variants: [{ label: "03 pcs", price: 650 }]
  },
  {
    id: "nems-poulet",
    category: "entrees",
    subgroup: "Nems — 03 Pcs (Vermicelle de soja)",
    name: "Nems Poulet",
    description: "Nems croustillants au poulet et vermicelles de soja",
    tags: [],
    variants: [{ label: "03 pcs", price: 800 }]
  },
  {
    id: "nems-crevette",
    category: "entrees",
    subgroup: "Nems — 03 Pcs (Vermicelle de soja)",
    name: "Nems Crevette",
    description: "Nems croustillants aux crevettes et vermicelles de soja",
    tags: [],
    variants: [{ label: "03 pcs", price: 1000 }]
  },
  {
    id: "rdp-vege",
    category: "entrees",
    subgroup: "Rouleaux de Printemps — 02 Pcs (Vermicelles de soja, légumes)",
    name: "Rouleaux de Printemps Végé.",
    description: "Galette de riz fraîche, vermicelles de soja et légumes croquants",
    tags: ["vege"],
    variants: [{ label: "02 pcs", price: 700 }]
  },
  {
    id: "rdp-poulet",
    category: "entrees",
    subgroup: "Rouleaux de Printemps — 02 Pcs (Vermicelles de soja, légumes)",
    name: "Rouleaux de Printemps Poulet",
    description: "Galette de riz fraîche au poulet, vermicelles de soja et légumes",
    tags: [],
    variants: [{ label: "02 pcs", price: 950 }]
  },
  {
    id: "rdp-crevette",
    category: "entrees",
    subgroup: "Rouleaux de Printemps — 02 Pcs (Vermicelles de soja, légumes)",
    name: "Rouleaux de Printemps Crevette",
    description: "Galette de riz fraîche aux crevettes, vermicelles et légumes",
    tags: [],
    variants: [{ label: "02 pcs", price: 1350 }]
  },
  {
    id: "gyoza-poulet",
    category: "entrees",
    subgroup: "Gyozas — 04 Pcs (Assaisonnement du chef, carotte, oignon & gingembre)",
    name: "Gyoza Poulet",
    description: "Raviolis japonais saisis, poulet, carotte, oignon et gingembre",
    tags: [],
    variants: [{ label: "04 pcs", price: 950 }]
  },
  {
    id: "gyoza-crevette",
    category: "entrees",
    subgroup: "Gyozas — 04 Pcs (Assaisonnement du chef, carotte, oignon & gingembre)",
    name: "Gyoza Crevette",
    description: "Raviolis japonais saisis aux crevettes et assaisonnement du chef",
    tags: [],
    variants: [{ label: "04 pcs", price: 1300 }]
  },
  {
    id: "gyoza-mushroom",
    category: "entrees",
    subgroup: "Gyozas — 04 Pcs (Assaisonnement du chef, carotte, oignon & gingembre)",
    name: "Mushroom Gyozas",
    description: "Champignons, chou blanc, gingembre et carotte",
    tags: ["vege"],
    variants: [{ label: "04 pcs", price: 1300 }]
  },
  {
    id: "ent-panko",
    category: "entrees",
    subgroup: "Crunchy Starters",
    name: "Crevette Panko (05 pcs)",
    description: "Servie avec une sauce sweet chili",
    tags: ["crispy"],
    variants: [{ label: "05 pcs", price: 1800 }]
  },
  {
    id: "ent-dynamite",
    category: "entrees",
    subgroup: "Crunchy Starters",
    name: "Dynamite Shrimp",
    description: "Crevettes crunchy épicées avec sauce dynamite",
    tags: ["epice", "crispy", "signature"],
    variants: [{ label: "Portion", price: 1900 }]
  },
  {
    id: "sal-sushiball",
    category: "entrees",
    subgroup: "Salades",
    name: "Salade SushiBall",
    description: "Laitue, avocat, fruits de saison, lait de coco et crevette",
    tags: ["signature"],
    variants: [{ label: "Bol", price: 1800 }]
  },
  {
    id: "sal-mango",
    category: "entrees",
    subgroup: "Salades",
    name: "Salade Mango",
    description: "Poivron rouge, concombre, mangue, purée de mangue",
    tags: ["vege"],
    variants: [{ label: "Bol", price: 1700 }]
  },
  {
    id: "sal-crispy-crabe",
    category: "entrees",
    subgroup: "Salades",
    name: "Salade Crispy-Crabe",
    description: "Crabe croustillant et concombre frais",
    tags: ["crispy"],
    variants: [{ label: "Bol", price: 1400 }]
  },

  /* -------------------------------------------------------------------------
     7. RAMENS, GRILLADES, NOUILLES, WOK, PLATS & PAD-THAÏ
     ------------------------------------------------------------------------- */
  {
    id: "ramen-vege",
    category: "chauds",
    subgroup: "Ramens — Nouilles, légumes, champignons noirs, algues & œufs",
    name: "Ramen Végé.",
    description: "Nouilles, légumes, champignons noirs, algues et œufs",
    tags: ["vege"],
    variants: [{ label: "Bol", price: 1200 }]
  },
  {
    id: "ramen-poulet",
    category: "chauds",
    subgroup: "Ramens — Nouilles, légumes, champignons noirs, algues & œufs",
    name: "Ramen Poulet",
    description: "Bouillon riche, poulet, nouilles, légumes, champignons noirs et œuf",
    tags: [],
    variants: [{ label: "Bol", price: 1400 }]
  },
  {
    id: "ramen-boeuf",
    category: "chauds",
    subgroup: "Ramens — Nouilles, légumes, champignons noirs, algues & œufs",
    name: "Ramen Bœuf",
    description: "Bouillon riche, bœuf fondant, nouilles, champignons noirs, algues et œuf",
    tags: ["signature"],
    variants: [{ label: "Bol", price: 1700 }]
  },
  {
    id: "grill-saumon",
    category: "chauds",
    subgroup: "Nos Grillades — Riz cantonais & salade coleslaw japonaise",
    name: "Yakitori Saumon",
    description: "Accompagné de riz cantonais et salade coleslaw japonaise",
    tags: [],
    variants: [{ label: "Assiette", price: 2300 }]
  },
  {
    id: "grill-poulet",
    category: "chauds",
    subgroup: "Nos Grillades — Riz cantonais & salade coleslaw japonaise",
    name: "Yakitori Poulet",
    description: "Accompagné de riz cantonais et salade coleslaw japonaise",
    tags: [],
    variants: [{ label: "Assiette", price: 1600 }]
  },
  {
    id: "grill-boeuf-fromage",
    category: "chauds",
    subgroup: "Nos Grillades — Riz cantonais & salade coleslaw japonaise",
    name: "Yakitori Bœuf Fromage",
    description: "Accompagné de riz cantonais et salade coleslaw japonaise",
    tags: ["signature"],
    variants: [{ label: "Assiette", price: 1800 }]
  },
  {
    id: "grill-mix",
    category: "chauds",
    subgroup: "Nos Grillades — Riz cantonais & salade coleslaw japonaise",
    name: "Mix Grillade",
    description: "2 yakitori poulet, 2 bœuf, 2 saumon, riz cantonais et coleslaw japonaise",
    tags: ["signature"],
    variants: [{ label: "Assiette", price: 3500 }]
  },
  {
    id: "nouilles-vege",
    category: "chauds",
    subgroup: "Nouilles — Base de nouilles de blé et légumes (Sauces +200 Da)",
    name: "Nouilles Végé.",
    description: "Nouilles de blé sautées aux légumes frais",
    tags: ["vege"],
    variants: [{ label: "Assiette", price: 1200 }]
  },
  {
    id: "nouilles-poulet",
    category: "chauds",
    subgroup: "Nouilles — Base de nouilles de blé et légumes (Sauces +200 Da)",
    name: "Nouilles Poulet",
    description: "Nouilles de blé sautées au poulet et légumes",
    tags: [],
    variants: [{ label: "Assiette", price: 1500 }]
  },
  {
    id: "nouilles-boeuf",
    category: "chauds",
    subgroup: "Nouilles — Base de nouilles de blé et légumes (Sauces +200 Da)",
    name: "Nouilles Bœuf",
    description: "Nouilles de blé sautées au bœuf et légumes",
    tags: [],
    variants: [{ label: "Assiette", price: 1700 }]
  },
  {
    id: "nouilles-crevette",
    category: "chauds",
    subgroup: "Nouilles — Base de nouilles de blé et légumes (Sauces +200 Da)",
    name: "Nouilles Crevette",
    description: "Nouilles de blé sautées aux crevettes et légumes",
    tags: [],
    variants: [{ label: "Assiette", price: 1900 }]
  },
  {
    id: "wok-vege",
    category: "chauds",
    subgroup: "Wok Riz-Thaï — Base de riz thaï et légumes (Sauces : Sucré citronnelle, Citron gingembre, Curry coco +200 Da)",
    name: "Wok Végé.",
    description: "Riz thaï sauté au wok avec légumes croquants",
    tags: ["vege"],
    variants: [{ label: "Assiette", price: 1200 }]
  },
  {
    id: "wok-poulet",
    category: "chauds",
    subgroup: "Wok Riz-Thaï — Base de riz thaï et légumes (Sauces : Sucré citronnelle, Citron gingembre, Curry coco +200 Da)",
    name: "Wok Poulet",
    description: "Riz thaï sauté au wok au poulet et légumes",
    tags: [],
    variants: [{ label: "Assiette", price: 1500 }]
  },
  {
    id: "wok-boeuf",
    category: "chauds",
    subgroup: "Wok Riz-Thaï — Base de riz thaï et légumes (Sauces : Sucré citronnelle, Citron gingembre, Curry coco +200 Da)",
    name: "Wok Bœuf",
    description: "Riz thaï sauté au wok au bœuf et légumes",
    tags: [],
    variants: [{ label: "Assiette", price: 1700 }]
  },
  {
    id: "wok-crevette",
    category: "chauds",
    subgroup: "Wok Riz-Thaï — Base de riz thaï et légumes (Sauces : Sucré citronnelle, Citron gingembre, Curry coco +200 Da)",
    name: "Wok Crevette",
    description: "Riz thaï sauté au wok aux crevettes et légumes",
    tags: [],
    variants: [{ label: "Assiette", price: 1900 }]
  },
  {
    id: "sauce-extra",
    category: "chauds",
    subgroup: "Supplément Sauces Wok & Nouilles",
    name: "Sauce au choix",
    description: "1. Sucré citronnelle · 2. Citron gingembre · 3. Curry coco",
    tags: ["vege"],
    variants: [
      { label: "Citronnelle", price: 200 },
      { label: "Citron gingembre", price: 200 },
      { label: "Curry coco", price: 200 }
    ]
  },
  {
    id: "plat-sticky-chicken",
    category: "chauds",
    subgroup: "Nos Plats",
    name: "Asian Sticky Chicken (200 gr)",
    description: "Cuisse de poulet marinée façon asiatique légèrement épicée, accompagnée de riz blanc",
    tags: ["epice"],
    variants: [{ label: "200 g", price: 2200 }]
  },
  {
    id: "plat-pave-saumon",
    category: "chauds",
    subgroup: "Nos Plats",
    name: "Le Pavé de Saumon (200 gr)",
    description: "Accompagné de riz blanc et de purée d’aubergines grillées",
    tags: ["signature"],
    variants: [{ label: "200 g", price: 2900 }]
  },
  {
    id: "plat-poulpe-grille",
    category: "chauds",
    subgroup: "Nos Plats",
    name: "Poulpe Grillé",
    description: "Poulpe mariné grillé accompagné de riz cantonais et salade",
    tags: [],
    variants: [{ label: "Assiette", price: 2300 }]
  },
  {
    id: "plat-boeuf-mongole",
    category: "chauds",
    subgroup: "Nos Plats",
    name: "Bœuf Mongole",
    description: "Accompagné de salade et riz thaï",
    tags: [],
    variants: [{ label: "Assiette", price: 2200 }]
  },
  {
    id: "plat-poulet-pane",
    category: "chauds",
    subgroup: "Nos Plats",
    name: "Poulet Pané",
    description: "Accompagné de riz cantonais et salade coleslaw japonaise",
    tags: ["crispy"],
    variants: [{ label: "Assiette", price: 1700 }]
  },
  {
    id: "plat-crevette-tempura",
    category: "chauds",
    subgroup: "Nos Plats",
    name: "Crevette Tempura",
    description: "Crevettes panées à la chapelure japonaise, riz thaï et salade",
    tags: ["crispy"],
    variants: [{ label: "Assiette", price: 2800 }]
  },
  {
    id: "fried-rice-chicken",
    category: "chauds",
    subgroup: "Japanese Fried-Rice — Riz de sushi, œuf, carottes, poivrons & sauce Yakemeshi",
    name: "Fried-Rice Chicken",
    description: "Riz de sushi sauté, poulet, œuf, carottes, poivrons et sauce Yakemeshi",
    tags: [],
    variants: [{ label: "Bol", price: 1700 }]
  },
  {
    id: "fried-rice-boeuf",
    category: "chauds",
    subgroup: "Japanese Fried-Rice — Riz de sushi, œuf, carottes, poivrons & sauce Yakemeshi",
    name: "Fried-Rice Bœuf",
    description: "Riz de sushi sauté, bœuf, œuf, carottes, poivrons et sauce Yakemeshi",
    tags: [],
    variants: [{ label: "Bol", price: 1950 }]
  },
  {
    id: "padthai-poulet",
    category: "chauds",
    subgroup: "Pad-Thaï — Nouilles de riz et œufs",
    name: "Pad-Thaï Poulet",
    description: "Nouilles de riz sautées au poulet et œufs",
    tags: [],
    variants: [{ label: "Assiette", price: 1900 }]
  },
  {
    id: "padthai-boeuf",
    category: "chauds",
    subgroup: "Pad-Thaï — Nouilles de riz et œufs",
    name: "Pad-Thaï Bœuf",
    description: "Nouilles de riz sautées au bœuf et œufs",
    tags: [],
    variants: [{ label: "Assiette", price: 2300 }]
  },

  /* -------------------------------------------------------------------------
     8. POUR LES PETITES FAIMS, BAO, CLUB, BURGER & MOCHI
     ------------------------------------------------------------------------- */
  {
    id: "pf-yaki-poulet",
    category: "snack-mochi",
    subgroup: "Pour les Petites Faims — 03 Pcs",
    name: "Yakitori Poulet & Riz Blanc",
    description: "3 brochettes yakitori poulet servies avec riz blanc",
    tags: ["cuit"],
    variants: [{ label: "03 pcs", price: 1100 }]
  },
  {
    id: "pf-yaki-boeuf",
    category: "snack-mochi",
    subgroup: "Pour les Petites Faims — 03 Pcs",
    name: "Yakitori Bœuf Fromage & Riz Blanc",
    description: "3 brochettes yakitori bœuf fromage servies avec riz blanc",
    tags: ["cuit"],
    variants: [{ label: "03 pcs", price: 1350 }]
  },
  {
    id: "pf-yaki-saumon",
    category: "snack-mochi",
    subgroup: "Pour les Petites Faims — 03 Pcs",
    name: "Yakitori Saumon & Riz Blanc",
    description: "3 brochettes yakitori saumon servies avec riz blanc",
    tags: ["cuit"],
    variants: [{ label: "03 pcs", price: 1650 }]
  },
  {
    id: "bao-poulet",
    category: "snack-mochi",
    subgroup: "Le Bao Bun",
    name: "Le Bao Poulet",
    description: "Pain vapeur japonais moelleux garni de poulet assaisonné",
    tags: ["cuit"],
    variants: [{ label: "Pièce", price: 1600 }]
  },
  {
    id: "bao-crevette",
    category: "snack-mochi",
    subgroup: "Le Bao Bun",
    name: "Le Bao Crevette",
    description: "Pain vapeur japonais moelleux garni de crevettes",
    tags: ["cuit"],
    variants: [{ label: "Pièce", price: 1800 }]
  },
  {
    id: "club-poulet",
    category: "snack-mochi",
    subgroup: "Club Sandwich Crunch — 02 Pcs (Feuilles d’algues, riz, fromage & avocat)",
    name: "Club Poulet",
    description: "Feuille d’algue croustillante, riz, poulet, fromage et avocat",
    tags: ["crispy"],
    variants: [{ label: "02 pcs", price: 1400 }]
  },
  {
    id: "club-saumon",
    category: "snack-mochi",
    subgroup: "Club Sandwich Crunch — 02 Pcs (Feuilles d’algues, riz, fromage & avocat)",
    name: "Club Saumon",
    description: "Feuille d’algue croustillante, riz, saumon, fromage et avocat",
    tags: ["crispy"],
    variants: [{ label: "02 pcs", price: 2000 }]
  },
  {
    id: "burger-saumon",
    category: "snack-mochi",
    subgroup: "Sushi Burger",
    name: "Burger Saumon-Avocat",
    description: "Buns de riz croustillants, saumon frais et avocat fondant",
    tags: ["signature"],
    variants: [{ label: "Pièce", price: 2000 }]
  },
  {
    id: "burger-poulet",
    category: "snack-mochi",
    subgroup: "Sushi Burger",
    name: "Burger Poulet-Avocat",
    description: "Buns de riz croustillants, poulet et avocat fondant",
    tags: ["cuit"],
    variants: [{ label: "Pièce", price: 1400 }]
  },
  {
    id: "dessert-mochi",
    category: "snack-mochi",
    subgroup: "Douceurs & Grab & Go",
    name: "SushiBall Mochi",
    description: "Mochi japonais artisanal servi frais, parfums du jour et fruits frais (selon disponibilité)",
    tags: ["vege", "signature"],
    variants: [{ label: "Sélection", price: 900 }]
  }
];

const GALLERY_ITEMS = [
  {
    src: "assets/images/crispy-rice-caviar.jpeg",
    caption: "Crispy Rice Saumon & Caviar",
    sub: "Finitions délicates à la feuille d’or"
  },
  {
    src: "assets/images/comptoir-sashimi.jpeg",
    caption: "Le Comptoir en Direct",
    sub: "Sashimi de saumon, thon & verrines dressés minute"
  },
  {
    src: "assets/images/comptoir-rolls.jpeg",
    caption: "L’Art du Roll",
    sub: "Tobiko, crispy & créations du chef alignées sur bois massif"
  },
  {
    src: "assets/images/signature-salmon-roll.jpg",
    caption: "Nassau Roll",
    sub: "Dorade snakée, micro-pousses & ponzu maison"
  },
  {
    src: "assets/images/sushiball-mochi.jpeg",
    caption: "SushiBall Mochi",
    sub: "Douceurs artisanales & infusion servies sur céramique émaillée"
  },
  {
    src: "assets/images/grab-and-go-alger.jpeg",
    caption: "Grab & Go — Alger",
    sub: "Dynamite Shrimp & Crispy Chicken Green Sauce"
  }
];
