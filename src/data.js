// src/data.js
// Ce fichier exporte un tableau avec toutes les images
// On l'importera dans les composants qui en ont besoin

const images = [
  // ── NATURE ──
  {
    fichier: "/mes images/brown-orange-trees.jpg",
    nom: "Forêt d'Automne",
    categorie: "Nature",
    type: "JPEG",
    taille: "4.2 MB",
    dimensions: "5184 × 3456",
    description: "Sentier forestier baigné dans les teintes ambrées de l'automne."
  },
  {
    fichier: "/mes images/pexels-pedro-h-novais-2154429539-35978141.jpg",
    nom: "Vallée Enneigée",
    categorie: "Nature",
    type: "JPEG",
    taille: "3.8 MB",
    dimensions: "4928 × 3264",
    description: "Vallée de montagne entre automne et hiver, sommets enneigés."
  },
  {
    fichier: "/mes images/pexels-rahimegul-36026443.jpg",
    nom: "Montagne Brumeuse",
    categorie: "Nature",
    type: "JPEG",
    taille: "2.9 MB",
    dimensions: "3024 × 4032",
    description: "Collines boisées qui s'estompent dans un voile de brume légère."
  },
  {
    fichier: "/mes images/pexels-slimmars-13-197677686-36700604.jpg",
    nom: "Côte Sauvage",
    categorie: "Nature",
    type: "JPEG",
    taille: "3.1 MB",
    dimensions: "5456 × 3064",
    description: "Baie rocheuse méditerranéenne aux eaux d'un bleu intense."
  },

  // ── OISEAUX ──
  {
    fichier: "/mes images/closeup-scarlet-macaw-from-side-view-scarlet-macaw-closeup-head.jpg",
    nom: "Ara Tricolore",
    categorie: "Oiseaux",
    type: "JPEG",
    taille: "5.1 MB",
    dimensions: "4016 × 5360",
    description: "Portrait en gros plan d'un ara aux plumes rouge, bleu et jaune."
  },
  {
    fichier: "/mes images/cute-beeeater-colorful-bird-sitting-tree-branch-with-blurred-background.jpg",
    nom: "Guêpier Perché",
    categorie: "Oiseaux",
    type: "JPEG",
    taille: "2.7 MB",
    dimensions: "3648 × 5472",
    description: "Guêpier européen posé sur une branche, plumage roux et turquoise."
  },
  {
    fichier: "/mes images/cute-bee-eater-colorful-bird-sitting-tree-branch-with-blurred-background.jpg",
    nom: "Guêpier Orangé",
    categorie: "Oiseaux",
    type: "JPEG",
    taille: "2.9 MB",
    dimensions: "3648 × 5472",
    description: "Guêpier au plumage orangé gonflé, œil rouge rubis."
  },
  {
    fichier: "/mes images/prothonotary-warbler-protonotaria-citrea.jpg",
    nom: "Paruline Orangée",
    categorie: "Oiseaux",
    type: "JPEG",
    taille: "3.4 MB",
    dimensions: "5464 × 3064",
    description: "Paruline au corps jaune safran contrastant avec ses ailes gris-bleu."
  },

  // ── ANIMAUX ──
  {
    fichier: "/mes images/closeup-shot-elephants-standing-near-lake-sunset.jpg",
    nom: "Famille d'Éléphants",
    categorie: "Animaux",
    type: "JPEG",
    taille: "6.2 MB",
    dimensions: "6720 × 4480",
    description: "Trois éléphants s'abreuvent au bord d'une rivière au coucher du soleil."
  },
  {
    fichier: "/mes images/tiger-looking-with-open-mouth.jpg",
    nom: "Tigre Royal",
    categorie: "Animaux",
    type: "JPEG",
    taille: "4.8 MB",
    dimensions: "3456 × 5184",
    description: "Tigre du Bengale couché, regard intense dirigé vers l'objectif."
  },
  {
    fichier: "/mes images/two-green-viper-snake-closeup-green-albolaris-snake-front-view.jpg",
    nom: "Vipère Verte",
    categorie: "Animaux",
    type: "JPEG",
    taille: "3.6 MB",
    dimensions: "5472 × 3648",
    description: "Vipère verte iridescente enroulée sur une branche, œil or."
  },

  // ── MAISONS ──
  {
    fichier: "/mes images/pexels-artbovich-7587882.jpg",
    nom: "Villa Contemporaine",
    categorie: "Maisons",
    type: "JPEG",
    taille: "4.4 MB",
    dimensions: "5472 × 3648",
    description: "Maison moderne gris anthracite avec jardin soigné et pergola bois."
  },
  {
    fichier: "/mes images/pexels-artbovich-7598378.jpg",
    nom: "Maison Brique et Bois",
    categorie: "Maisons",
    type: "JPEG",
    taille: "4.7 MB",
    dimensions: "5472 × 3648",
    description: "Architecture moderne associant brique rouge et bardage bois naturel."
  },
  {
    fichier: "/mes images/pexels-atomlaborblog-1105754.jpg",
    nom: "Chaumière Modernisée",
    categorie: "Maisons",
    type: "JPEG",
    taille: "2.8 MB",
    dimensions: "5456 × 3064",
    description: "Toit de chaume traditionnel sur façade noire contemporaine."
  },
  {
    fichier: "/mes images/pexels-curtis-adams-1694007-4290722.jpg",
    nom: "Maison Américaine",
    categorie: "Maisons",
    type: "JPEG",
    taille: "3.9 MB",
    dimensions: "5456 × 3648",
    description: "Maison de banlieue américaine craftsman avec jardinage paysagé."
  },
  {
    fichier: "/mes images/pexels-michaelgaultphotos-5587932.jpg",
    nom: "Cottage Vert",
    categorie: "Maisons",
    type: "JPEG",
    taille: "3.3 MB",
    dimensions: "5456 × 3637",
    description: "Demeure coloniale peinte en vert céladon avec palissade blanche."
  },

  // ── FLORE ──
  {
    fichier: "/mes images/pexels-andrea-rodriguez-m-3911184-5828137.jpg",
    nom: "Bouton de Magnolia",
    categorie: "Flore",
    type: "JPEG",
    taille: "2.4 MB",
    dimensions: "4000 × 6000",
    description: "Bourgeon de magnolia rose sur le point d'éclore au printemps."
  },
  {
    fichier: "/mes images/pexels-sofia-tsepeleva-2158837631-36106430.jpg",
    nom: "Rose Sauvage",
    categorie: "Flore",
    type: "JPEG",
    taille: "2.6 MB",
    dimensions: "4000 × 5333",
    description: "Rose sauvage rose vif éclairée par la lumière chaude du soleil."
  },
  {
    fichier: "/mes images/pexels-mohamed-b-2151113020-36704102.jpg",
    nom: "Dahlia Bicolore",
    categorie: "Flore",
    type: "JPEG",
    taille: "3.2 MB",
    dimensions: "4000 × 5335",
    description: "Dahlia boule blanc crème bordé de fuchsia aux pétales spiralés."
  },
  {
    fichier: "/mes images/pexels-yugankkulshrestha-4117347.jpg",
    nom: "Dahlia Rouge",
    categorie: "Flore",
    type: "JPEG",
    taille: "2.8 MB",
    dimensions: "3648 × 5472",
    description: "Dahlia rouge cramoisi photographié en contre-jour sur fond sombre."
  }
];

export default images;
// "export default" permet d'importer ce tableau dans d'autres fichiers