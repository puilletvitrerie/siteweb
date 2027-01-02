// Pages « Vitrier à [ville] ». Une entrée = une page /vitrier/[slug].
// Règle : uniquement des informations vraies (pas de chantier inventé dans une ville).
// `publie: false` = visible seulement sur la version d'essai.

import type { CodeReel } from "@/lib/reels";

export type Ville = {
  slug: string;
  nom: string;
  cp: string;
  publie: boolean;
  intro: string;
  voisines: string[];
  photo?: { src: string; alt: string };
  // Photo affichée sous le texte de gauche (cadrage 4/3), pour équilibrer les deux colonnes.
  photoGauche?: { src: string; alt: string; position?: string };
  // Chantiers réellement réalisés dans cette ville (photos avant/après).
  chantiers?: { avant: string; apres: string; ratio: number; caption: string }[];
  // Vidéo d'un chantier réel de la ville, avec la voix de Léo, lue sur la page : fichier du site (`src`), ou vidéo de sa
  // chaîne YouTube (`youtube`) quand le fichier contient une musique du commerce, interdite sur le site.
  // `autres` : vidéos Instagram montrées en bas de page sous « Voir plus d'interventions ».
  video?: { src?: string; youtube?: string; poster: string; title: string; date: string; autres: CodeReel[] };
  // Deuxième vidéo d'un autre chantier de la même ville, affichée sous la première (jamais côte à côte).
  video2?: { src: string; poster: string; title: string; date: string };
  // Texte explicatif en bas de page (titre + paragraphes), lié à un vrai chantier de la ville.
  texte?: { h2: string; p: string[]; liens?: { href: string; label: string }[] }[];
};

const R = (n: number, ratio: number, caption: string) => ({
  avant: `/assets/realisations/${String(n).padStart(2, "0")}-avant.jpg`,
  apres: `/assets/realisations/${String(n).padStart(2, "0")}-apres.jpg`,
  ratio,
  caption,
});
const S = (k: string, ratio: number, caption: string) => ({
  avant: `/assets/services/${k}-avant.jpg`,
  apres: `/assets/services/${k}-apres.jpg`,
  ratio,
  caption,
});

const V = (k: string, ratio: number, caption: string) => ({
  avant: `/assets/villes/${k}-avant.jpg`,
  apres: `/assets/villes/${k}-apres.jpg`,
  ratio,
  caption,
});

export const VILLES: Ville[] = [
  {
    slug: "meyzieu",
    nom: "Meyzieu",
    cp: "69330",
    publie: true,
    intro:
      "J'interviens régulièrement à Meyzieu, comme dans tout l'Est lyonnais, pour remplacer des vitrages cassés chez les particuliers, dans les copropriétés et dans les commerces.",
    voisines: ["Décines-Charpieu", "Jonage", "Genas", "Chassieu", "Pusignan", "Vaulx-en-Velin"],
    chantiers: [
      {
        avant: "/assets/villes/meyzieu-avant.jpg",
        apres: "/assets/villes/meyzieu-apres.jpg",
        ratio: 1005 / 1300,
        caption: "Meyzieu : vitrage de porte d'immeuble de 2,50 m × 90 cm remplacé en moins de 24 h",
      },
      V("meyzieu-miroir-ascenseur", 1040 / 1300, "Meyzieu : miroir d'ascenseur cassé lors d'une bagarre, remplacé"),
      V("meyzieu-carreau", 1040 / 1300, "Meyzieu : carreau cassé lors d'un déménagement, remplacé et posé au mastic traditionnel"),
    ],
    video: {
      src: "/videos/miroir-ascenseur-remplacement.mp4",
      poster: "/assets/services/miroir-ascenseur-remplacement-video.jpg",
      title: "Remplacement d'un miroir d'ascenseur à Meyzieu suite à une bagarre",
      date: "2026-12-29",
      autres: ["DcRFiu0Im4O", "DbWNGekK1LB", "Da7wbV2Ioz9"],
    },
    video2: {
      src: "/videos/vitre-carreau-pose-au-mastic.mp4",
      poster: "/assets/services/vitre-carreau-pose-au-mastic-video.jpg",
      title: "Carreau cassé lors d'un déménagement à Meyzieu, remplacé et posé au mastic",
      date: "2026-12-29",
    },
  },
  {
    slug: "lyon",
    nom: "Lyon",
    cp: "69001 à 69009",
    publie: true,
    intro:
      "J'interviens dans tous les arrondissements de Lyon pour remplacer des vitrages cassés, sans changer la menuiserie : portes d'immeuble, fenêtres, vitrines de commerce, miroirs. Un simple vitrage est remplacé en moins de 2 heures en urgence ; un vitrage sur mesure (feuilleté, double vitrage, miroir) sous 24 à 72 heures. Voici quelques chantiers réalisés à Lyon.",
    voisines: ["Villeurbanne", "Caluire-et-Cuire", "Vénissieux", "Bron", "Oullins", "Tassin-la-Demi-Lune", "Sainte-Foy-lès-Lyon", "Écully"],
    chantiers: [
      R(3, 590 / 1300, "Lyon 7e : vitrage de porte d'immeuble remplacé après vandalisme"),
      V("lyon4-verre-arme", 987 / 1300, "Lyon 4e : verre armé de porte d'immeuble cassé un vendredi soir, recoupé sur place et remplacé en moins de 2 h"),
      V("lyon6-martele", 1113 / 1300, "Lyon 6e : vitrage martelé de la porte du local poubelle d'une copropriété, recoupé sur place et posé au mastic traditionnel en moins de 2 h"),
      S("vitrine-facade", 757 / 1300, "Lyon 7e : vitrine de commerce, sécurisation en OSB puis pose du nouveau vitrage"),
      R(10, 1100 / 1109, "Lyon 7e : vitrage de porte d'immeuble remplacé"),
      S("miroir-hall", 661 / 1300, "Lyon 7e : miroir remplacé à l'identique dans un hall de copropriété"),
      R(9, 1091 / 1300, "Lyon 2e : remplacement du vitrage martelé d'une fenêtre de cage d'escalier, à l'identique, posé au mastic traditionnel"),
      R(12, 1, "Lyon 4e (Croix-Rousse) : verre de poêle à bois remplacé sur mesure"),
    ],
  },
  {
    slug: "lyon-7",
    nom: "Lyon 7e",
    cp: "69007",
    publie: true,
    intro:
      "J'interviens dans tout le 7e arrondissement de Lyon, de la Guillotière à Jean Macé et Gerland. Portes d'immeuble vandalisées, vitrines de commerce, miroirs de hall, fenêtres de particuliers : je remplace le vitrage sans changer la menuiserie, en moins de 2 heures pour un simple vitrage en urgence, sous 24 à 72 heures pour un vitrage sur mesure. Voici des chantiers que j'ai réalisés dans le 7e.",
    voisines: ["Lyon 2e", "Lyon 3e", "Lyon 8e", "Saint-Fons", "Vénissieux", "Oullins"],
    chantiers: [
      S("vitrine-facade", 757 / 1300, "Lyon 7e : vitrine de commerce, sécurisation en OSB puis pose du nouveau vitrage"),
      R(3, 590 / 1300, "Lyon 7e : vitrage de porte d'immeuble remplacé après vandalisme"),
      R(10, 1100 / 1109, "Lyon 7e : vitrage de porte d'immeuble remplacé"),
      S("miroir-hall", 661 / 1300, "Lyon 7e : miroir remplacé à l'identique dans un hall de copropriété"),
    ],
  },
  {
    slug: "lyon-4",
    nom: "Lyon 4e",
    cp: "69004",
    publie: true,
    intro:
      "J'interviens dans tout le 4e arrondissement de Lyon, sur le plateau de la Croix-Rousse comme dans les immeubles anciens du quartier : portes d'immeuble en verre armé, fenêtres et vitrages de cage d'escalier, verres de poêle à bois, vitrines de commerce. Je remplace le vitrage sans changer la menuiserie : en moins de 2 heures pour un simple vitrage en urgence, grâce au verre que je recoupe sur place dans le camion, et sous 24 à 72 heures pour un vitrage sur mesure. Voici des interventions que j'ai réalisées dans le 4e.",
    voisines: ["Lyon 1er", "Lyon 9e", "Caluire-et-Cuire", "Lyon 6e", "Rillieux-la-Pape"],
    chantiers: [
      V("lyon4-verre-arme", 987 / 1300, "Lyon 4e : verre armé de porte d'immeuble cassé un vendredi soir, recoupé sur place et remplacé en moins de 2 h"),
      R(12, 1, "Lyon 4e (Croix-Rousse) : verre de poêle à bois remplacé sur mesure"),
    ],
  },
  {
    slug: "lyon-6",
    nom: "Lyon 6e",
    cp: "69006",
    publie: true,
    intro:
      "J'interviens dans tout le 6e arrondissement de Lyon, des Brotteaux au parc de la Tête d'Or et à Masséna. Dans les immeubles anciens du quartier, je remplace à l'identique les vitrages imprimés, martelés ou armés des portes et des parties communes, avec une pose au mastic traditionnel sur les menuiseries en bois. Simple vitrage recoupé sur place et remplacé en moins de 2 heures en urgence ; vitrage sur mesure (feuilleté, double vitrage, miroir) sous 24 à 72 heures. Voici une intervention réalisée dans le 6e.",
    voisines: ["Lyon 3e", "Lyon 4e", "Villeurbanne", "Caluire-et-Cuire", "Lyon 1er"],
    chantiers: [
      V("lyon6-martele", 1113 / 1300, "Lyon 6e : vitrage martelé de la porte du local poubelle d'une copropriété, recoupé sur place et posé au mastic traditionnel en moins de 2 h"),
    ],
  },
  {
    slug: "lyon-2",
    nom: "Lyon 2e",
    cp: "69002",
    publie: true,
    intro:
      "J'interviens dans tout le 2e arrondissement de Lyon, des Cordeliers à Bellecour, Ainay, Perrache et la Confluence. Dans les immeubles anciens de la Presqu'île, je remplace à l'identique les vitrages imprimés, martelés ou armés des fenêtres de cage d'escalier et des portes d'immeuble, avec une pose au mastic traditionnel sur les menuiseries en bois. Je remplace aussi les vitrines de commerce et les miroirs. Simple vitrage recoupé sur place et remplacé en moins de 2 heures en urgence ; vitrage sur mesure (feuilleté, double vitrage, miroir) sous 24 à 72 heures. Voici une intervention réalisée dans le 2e.",
    voisines: ["Lyon 1er", "Lyon 5e", "Lyon 7e", "Lyon 3e", "Lyon 6e", "La Mulatière"],
    chantiers: [
      R(9, 1091 / 1300, "Lyon 2e : vitrage martelé d'une fenêtre de cage d'escalier remplacé à l'identique en moins de 2 h, posé au mastic traditionnel"),
    ],
  },
  {
    slug: "villeurbanne",
    nom: "Villeurbanne",
    cp: "69100",
    publie: true,
    intro:
      "Juste à côté de Lyon, Villeurbanne fait partie des communes où j'interviens le plus souvent, notamment sur les portes vitrées d'immeuble et les vitrages des parties communes. J'y ai récemment remplacé deux vitrages armés fissurés suite à un acte de vandalisme, sur la fenêtre d'une cage d'escalier d'immeuble, entre deux étages. Je remplace le vitrage sans toucher à la menuiserie : en moins de 2 heures pour un simple vitrage en urgence, sous 24 à 72 heures pour un vitrage sur mesure.",
    voisines: ["Lyon 3e", "Lyon 6e", "Vaulx-en-Velin", "Bron", "Caluire-et-Cuire", "Décines-Charpieu"],
    video: {
      src: "/videos/villeurbanne-verre-arme-cage-escalier.mp4",
      poster: "/assets/villes/villeurbanne-verre-arme-video.jpg",
      title: "Remplacement de vitrages armés à Villeurbanne suite à un acte de vandalisme",
      date: "2026-12-29",
      autres: ["Da7wbV2Ioz9", "DcbOYhoo9LT", "DbbbSo2IQ-7"],
    },
    chantiers: [
      V("villeurbanne-arme-imprime", 475 / 1080, "Villeurbanne : 2 vitrages armés fissurés sur une fenêtre de cage d'escalier, remplacés par du verre armé à petites mailles"),
      R(2, 708 / 1300, "Villeurbanne : vitrage de porte d'entrée d'immeuble remplacé"),
      R(5, 609 / 1300, "Villeurbanne : vitrage de porte d'entrée d'immeuble remplacé"),
    ],
    texte: [
      {
        h2: "C'est quoi un vitrage armé ?",
        p: [
          "Un vitrage armé, c'est un verre dans lequel un grillage de fils d'acier a été noyé au moment de sa fabrication, quand le verre était encore chaud. Le grillage fait partie du verre : on le voit à l'intérieur, mais on ne peut pas le toucher. Il existe en petites mailles et en grandes mailles.",
          "Son rôle : si le verre casse, le grillage retient les morceaux. Les éclats ne tombent pas, le vitrage reste en place et l'ouverture reste fermée en attendant le remplacement.",
          "C'est pour cela qu'on le trouve encore dans beaucoup d'immeubles anciens, à Villeurbanne comme à Lyon : fenêtres de cage d'escalier, portes de hall et de cave, locaux vélos, verrières et puits de lumière.",
        ],
        liens: [
          { href: "/vitrier/lyon-4", label: "Verre armé de porte d'immeuble à Lyon 4e" },
          { href: "/vitrier/irigny", label: "Verre armé grande maille à Irigny" },
          { href: "/realisations", label: "Toutes mes réalisations en images" },
          { href: "/catalogue", label: "Tous les types de verre" },
        ],
      },
      {
        h2: "Et un vitrage armé imprimé ?",
        p: [
          "Le verre armé peut être lisse ou imprimé. Un vitrage armé imprimé, c'est le même verre avec son grillage, mais avec une face en relief. Ce relief laisse passer la lumière tout en brouillant la vue : la cage d'escalier reste lumineuse, sans qu'on voie à travers.",
          "Le grillage retient les morceaux, mais il n'empêche pas les arêtes coupantes. Selon l'emplacement, un verre feuilleté peut être plus adapté : je vous présente les deux solutions sur place pour que vous choisissiez en connaissance de cause.",
        ],
      },
      {
        h2: "Mon chantier à Villeurbanne : 2 vitrages armés dans une cage d'escalier",
        p: [
          "Dans un immeuble de Villeurbanne, deux vitrages armés imprimés étaient fissurés sur la grande fenêtre de la cage d'escalier, entre deux étages, suite à un acte de vandalisme. Les anciens vitrages étaient à grandes mailles, je les ai remplacés par du verre armé à petites mailles. Dans les deux cas, le grillage a le même rôle : quand le verre casse, il retient les morceaux en place. L'intervention s'est faite à l'échelle, sur une ancienne menuiserie en fer que j'ai conservée.",
          "Vous avez un verre armé fendu ou cassé, dans une copropriété ou chez vous ? Envoyez-moi une photo et les dimensions, ou appelez-moi : je me déplace gratuitement pour le devis.",
        ],
      },
    ],
  },
  {
    slug: "bourgoin-jallieu",
    nom: "Bourgoin-Jallieu",
    cp: "38300",
    publie: true,
    intro:
      "J'interviens jusqu'à Bourgoin-Jallieu, dans le Nord-Isère. J'y remplace des vitrages de portes de résidence et d'immeubles, notamment en verre feuilleté, en conservant la menuiserie existante.",
    voisines: ["L'Isle-d'Abeau", "Villefontaine", "Saint-Quentin-Fallavier", "Heyrieux", "Crémieu"],
    chantiers: [
      R(6, 711 / 1300, "Bourgoin-Jallieu : vitrage de porte d'entrée de résidence remplacé"),
      S("feuillete-imprime-200", 1100 / 1282, "Bourgoin-Jallieu : vitrage feuilleté imprimé 200 remplacé sur une porte d'immeuble"),
    ],
  },
  {
    slug: "vaulx-en-velin",
    nom: "Vaulx-en-Velin",
    cp: "69120",
    publie: true,
    intro:
      "J'interviens à Vaulx-en-Velin pour les particuliers et les copropriétés. Sur les portes d'immeuble, je remplace les vitrages cassés et je peux remettre aux normes les anciens vitrages en passant au feuilleté 44.2.",
    voisines: ["Villeurbanne", "Décines-Charpieu", "Bron", "Rillieux-la-Pape", "Meyzieu"],
    video: {
      src: "/videos/vaulx-en-velin-feuillete-44-2.mp4",
      poster: "/assets/villes/vaulx-en-velin-feuillete-video.jpg",
      title: "Remplacement d'un vitrage de 8 mm par un feuilleté 44.2 à Vaulx-en-Velin",
      date: "2026-12-29",
      autres: ["DbbbSo2IQ-7", "Da7wbV2Ioz9", "DbWNGekK1LB"],
    },
    chantiers: [
      S("feuillete-44-2", 870 / 1300, "Vaulx-en-Velin : remise aux normes, vitrage de 8 mm remplacé par un feuilleté 44.2"),
    ],
  },
  {
    slug: "decines-charpieu",
    nom: "Décines-Charpieu",
    cp: "69150",
    publie: true,
    intro:
      "À Décines-Charpieu, j'interviens sur tous types de vitrages, y compris les verres décoratifs des portes anciennes. Je retrouve le même motif (martelé, imprimé) et je remplace le vitrage à l'identique, en respectant la menuiserie en bois.",
    voisines: ["Meyzieu", "Vaulx-en-Velin", "Chassieu", "Genas", "Villeurbanne"],
    chantiers: [S("martele-parclose-bois", 1100 / 891, "Décines-Charpieu : vitrage martelé remplacé à l'identique sur une porte de copropriété en bois")],
  },
  {
    slug: "bron",
    nom: "Bron",
    cp: "69500",
    publie: true,
    intro:
      "J'interviens à Bron chez les particuliers et dans les résidences : vitres cassées, doubles vitrages, portes vitrées, mais aussi garde-corps vitrés de balcon. Le vitrage est remplacé sans changer la structure existante.",
    voisines: ["Lyon 8e", "Vénissieux", "Saint-Priest", "Chassieu", "Villeurbanne"],
    video: {
      src: "/videos/bron-porte-copropriete-feuillete.mp4",
      poster: "/assets/villes/bron-porte-copropriete-video.jpg",
      title: "Remplacement à Bron d'un vitrage feuilleté fissuré par un caillou",
      date: "2026-12-29",
      autres: ["DdjinFqKpuG", "DbbbSo2IQ-7", "DbWNGekK1LB"],
    },
    chantiers: [
      V("bron-hall", 839 / 1300, "Bron : vitrage de 4 mm remis aux normes par un feuilleté"),
      R(1, 1100 / 852, "Bron : panneau en verre opale de garde-corps de balcon remplacé"),
    ],
  },
  {
    slug: "rillieux-la-pape",
    nom: "Rillieux-la-Pape",
    cp: "69140",
    publie: true,
    intro:
      "Au nord de Lyon, j'interviens à Rillieux-la-Pape, y compris pour les grands vitrages qui demandent plusieurs poseurs et un équipement à ventouses, comme les vitrages fixes de hall d'immeuble.",
    voisines: ["Caluire-et-Cuire", "Sathonay-Camp", "Vaulx-en-Velin", "Neuville-sur-Saône", "Montluel"],
    chantiers: [R(11, 1, "Rillieux-la-Pape : grand vitrage fixe de hall d'immeuble remplacé")],
  },
  {
    slug: "caluire-et-cuire",
    nom: "Caluire-et-Cuire",
    cp: "69300",
    publie: true,
    intro:
      "Juste au nord de Lyon, j'interviens à Caluire-et-Cuire pour les copropriétés et les particuliers. Je remplace les vitrages cassés à l'identique, y compris sur les menuiseries en bois avec parclose, sans changer la fenêtre : en moins de 2 heures pour un simple vitrage en urgence.",
    voisines: ["Lyon 4e", "Rillieux-la-Pape", "Sathonay-Camp", "Fontaines-sur-Saône", "Villeurbanne"],
    chantiers: [
      R(14, 875 / 1000, "Caluire-et-Cuire : vitrage 4 mm remplacé avec parclose en bois sur la fenêtre d'un local poubelle"),
      V("caluire-imposte", 795 / 1300, "Caluire-et-Cuire : vitre cassée de l'imposte cintrée au-dessus de la porte du hall d'un immeuble, remplacée"),
    ],
  },
  {
    slug: "tassin-la-demi-lune",
    nom: "Tassin-la-Demi-Lune",
    cp: "69160",
    publie: true,
    intro:
      "Tout proche de Francheville, Tassin-la-Demi-Lune fait partie de mon secteur d'intervention quotidien. J'y remplace les vitrages cassés des portes d'immeuble et des fenêtres, sans toucher à la menuiserie.",
    voisines: ["Francheville", "Craponne", "Écully", "Charbonnières-les-Bains", "Lyon 5e", "Lyon 9e"],
    chantiers: [R(4, 890 / 1300, "Tassin-la-Demi-Lune : vitrage de porte d'entrée d'immeuble remplacé")],
  },
  {
    slug: "montluel",
    nom: "Montluel",
    cp: "01120",
    publie: true,
    intro:
      "J'interviens jusqu'à Montluel, dans l'Ain, à l'est de Lyon. J'y remplace notamment des vitrages de portes de hall d'immeuble, avec prise de mesures sur place et devis gratuit.",
    voisines: ["Dagneux", "La Boisse", "Beynost", "Miribel", "Niévroz"],
    chantiers: [R(7, 874 / 1300, "Montluel : vitrage de porte vitrée de hall remplacé")],
  },
  {
    slug: "saint-bonnet-de-mure",
    nom: "Saint-Bonnet-de-Mure",
    cp: "69720",
    publie: true,
    intro:
      "J'interviens à Saint-Bonnet-de-Mure, à l'est de Lyon, notamment pour les syndics et les régies : portes d'entrée de résidence, vitrages de parties communes. Je me rends sur place, je prends les mesures et j'envoie un devis détaillé.",
    voisines: ["Saint-Laurent-de-Mure", "Saint-Priest", "Genas", "Toussieu", "Saint-Pierre-de-Chandieu"],
    chantiers: [
      V(
        "saint-bonnet-porte",
        732 / 1300,
        "Saint-Bonnet-de-Mure : double vitrage fissuré de la porte d'entrée d'une résidence (feuilleté 44.2 sur les deux faces), intervention en moins de 24 h pour le remplacer",
      ),
    ],
  },
  {
    slug: "saint-genis-les-ollieres",
    nom: "Saint-Genis-les-Ollières",
    cp: "69290",
    publie: true,
    intro:
      "À Saint-Genis-les-Ollières, dans l'ouest lyonnais, je remplace les doubles vitrages cassés ou embués sans changer la fenêtre : la menuiserie reste en place, seul le vitrage est remplacé.",
    voisines: ["Craponne", "Tassin-la-Demi-Lune", "Francheville", "Grézieu-la-Varenne", "Charbonnières-les-Bains"],
    chantiers: [R(8, 1100 / 1099, "Saint-Genis-les-Ollières : double vitrage cassé remplacé sur une fenêtre PVC")],
  },
  {
    slug: "craponne",
    nom: "Craponne",
    cp: "69290",
    publie: true,
    intro:
      "J'interviens à Craponne pour les vitrages et les miroirs, y compris les miroirs convexes de sortie de parking ou de résidence, remplacés à l'identique pour retrouver une bonne visibilité.",
    voisines: ["Francheville", "Tassin-la-Demi-Lune", "Saint-Genis-les-Ollières", "Brindas", "Grézieu-la-Varenne"],
    chantiers: [S("miroir-convexe", 960 / 1150, "Craponne : miroir convexe remplacé à l'identique")],
  },
  {
    slug: "francheville",
    nom: "Francheville",
    cp: "69340",
    publie: true,
    intro:
      "Puillet Vitrerie est installée à Francheville : j'y interviens très rapidement. Je remplace tous types de vitrages, y compris sur les fenêtres anciennes en bois, avec une pose au mastic traditionnel.",
    voisines: ["Tassin-la-Demi-Lune", "Craponne", "Sainte-Foy-lès-Lyon", "Chaponost", "Lyon 5e"],
    chantiers: [S("mastic", 1100 / 1183, "Francheville : vitre fendue remplacée et posée au mastic traditionnel")],
    photoGauche: {
      src: "/assets/artisan-camion-900.webp",
      alt: "Léo Puillet, artisan vitrier à Francheville, devant son camion Puillet Vitrerie",
      position: "50% 57%",
    },
    texte: [
      {
        h2: "Votre vitrier est installé à Francheville",
        p: [
          "Je m'appelle Léo Puillet et je suis artisan vitrier. Puillet Vitrerie est installée au 42 avenue du Chater, à Francheville. Quand vous m'appelez, vous parlez directement à l'artisan qui viendra chez vous : je travaille seul, de la prise de mesures à la pose, sans sous-traitance.",
          "Être sur place me permet de venir vite voir une vitre cassée ou un double vitrage embué à Francheville, et aussi chez nos voisins de Chaponost, Craponne, Tassin-la-Demi-Lune et Sainte-Foy-lès-Lyon. Mon camion transporte du verre en stock : un simple vitrage est recoupé et posé sur place.",
        ],
        liens: [
          { href: "/a-propos", label: "Qui je suis" },
          { href: "/vitrier-urgence-lyon", label: "Vitre cassée : dépannage en urgence" },
        ],
      },
      {
        h2: "Une vitre fendue posée au mastic à Francheville",
        p: [
          "Sur cette fenêtre ancienne en bois, la vitre était fendue. Je l'ai remplacée et posée au mastic traditionnel, sans changer la fenêtre : seul le vitrage est neuf.",
          "Pour ce type de pose, je retire l'ancien mastic et le verre abîmé, je nettoie la feuillure, l'encoche du bois qui reçoit la vitre, puis je pose le nouveau verre et j'applique le mastic en biseau. Une fois sec, le mastic peut être peint de la couleur de la fenêtre.",
        ],
        liens: [
          { href: "/blog/pose-au-mastic-traditionnel", label: "La pose au mastic, étape par étape" },
          { href: "/realisations", label: "Toutes mes réalisations en images" },
        ],
      },
      {
        h2: "Comment demander un devis ?",
        p: [
          "Envoyez-moi une photo de la vitre avec ses dimensions, ou appelez-moi au 06 50 44 06 73. Si besoin, je passe prendre les mesures : le déplacement pour établir le devis est gratuit et le devis est sans engagement.",
        ],
      },
    ],
  },
  {
    slug: "ecully",
    nom: "Écully",
    cp: "69130",
    publie: true,
    intro:
      "Écully est à quelques minutes de Francheville, où je suis installé, dans l'ouest lyonnais. J'y remplace les vitres cassées, les doubles vitrages embués et les vitrages de portes de résidence, sans changer la menuiserie. Mon camion transporte du verre en stock : un simple vitrage est recoupé et posé sur place, en moins de 2 heures en urgence.",
    voisines: ["Tassin-la-Demi-Lune", "Dardilly", "Champagne-au-Mont-d'Or", "Charbonnières-les-Bains", "Lyon 9e", "Lyon 5e"],
    video: {
      src: "/videos/ecully-vitrage-stopsol-cambriolage.mp4",
      poster: "/assets/villes/ecully-stopsol-video.jpg",
      title: "Remplacement d'un vitrage Stopsol à Écully suite à un cambriolage",
      date: "2026-12-29",
      autres: ["DbbbSo2IQ-7", "DcbOYhoo9LT", "DdjinFqKpuG"],
    },
    chantiers: [
      V(
        "ecully-stopsol",
        741 / 1300,
        "Écully : vitrage Stopsol extra-clair cassé lors d'un cambriolage, remplacé à l'identique sans changer la fenêtre en bois",
      ),
    ],
    texte: [
      {
        h2: "C'est quoi un vitrage Stopsol ?",
        p: [
          "Le Stopsol est un verre réfléchissant : une fine couche à base d'oxydes métalliques est déposée sur l'une de ses faces au moment de sa fabrication. Cette couche fait partie du verre : elle ne se raye pas et ne se décolle pas comme un film collé sur une vitre.",
          "Vu de l'extérieur en plein jour, il fait un effet miroir : on voit le reflet de la rue plutôt que l'intérieur de la pièce. Il limite aussi la chaleur du soleil et l'éblouissement. Le soir, quand la pièce est éclairée, l'effet s'inverse et on voit de nouveau à l'intérieur.",
          "Ici, la couche est posée sur un verre extra-clair, c'est-à-dire un verre sans la légère teinte verte du verre ordinaire : la lumière qui entre dans la pièce reste naturelle et les couleurs ne sont pas modifiées.",
        ],
      },
      {
        h2: "Une vitre cassée lors d'un cambriolage",
        p: [
          "Lors d'un cambriolage à Écully, la vitre de cette fenêtre a été cassée. J'ai effectué une mise en sécurité avec un vitrage de 4 mm, que j'ai collé au silicone afin de combler le trou et que le froid ne rentre pas en attendant la fabrication du vitrage. Le propriétaire a aussi scotché un panneau en plastique, le carré noir que l'on voit sur la photo. J'ai ensuite remplacé le vitrage à l'identique, en Stopsol extra-clair, pour que la fenêtre retrouve exactement le même aspect qu'avant.",
          "La fenêtre en bois n'a pas été changée : seul le vitrage a été remplacé.",
        ],
        liens: [
          { href: "/vitrier-urgence-lyon", label: "Vitre cassée : dépannage en urgence" },
          { href: "/realisations", label: "Toutes mes réalisations en images" },
        ],
      },
    ],
  },
  {
    slug: "sainte-foy-les-lyon",
    nom: "Sainte-Foy-lès-Lyon",
    cp: "69110",
    publie: false, // masquée tant qu\'il n\'y a pas de chantier réel dans cette ville
    intro:
      "Voisine directe de Francheville, Sainte-Foy-lès-Lyon fait partie de mon secteur de tous les jours. Maisons, copropriétés, commerces : je remplace le vitrage à l'identique en conservant vos fenêtres et vos portes, y compris les verres imprimés ou martelés des portes anciennes.",
    voisines: ["Francheville", "Lyon 5e", "Oullins", "La Mulatière", "Tassin-la-Demi-Lune", "Chaponost"],
  },
  {
    slug: "oullins",
    nom: "Oullins",
    cp: "69600",
    publie: true,
    intro:
      "J'interviens à Oullins (aujourd'hui Oullins-Pierre-Bénite) pour les particuliers, les commerces du centre-ville et les copropriétés. Vitre cassée, double vitrage fissuré ou embué, vitrage de porte d'immeuble : je prends les mesures sur place et j'envoie un devis gratuit, dont le prix est le prix final.",
    voisines: ["Pierre-Bénite", "Sainte-Foy-lès-Lyon", "La Mulatière", "Saint-Genis-Laval", "Lyon 7e", "Francheville"],
    video: {
      src: "/videos/oullins-porte-hall-feuillete.mp4",
      poster: "/assets/villes/oullins-porte-hall-video.jpg",
      title: "Remplacement d'un vitrage feuilleté à Oullins-Pierre-Bénite suite à un coup de pied",
      date: "2026-12-29",
      autres: ["DbbbSo2IQ-7", "DbWNGekK1LB", "DcbOYhoo9LT"],
    },
    chantiers: [V("oullins-porte-hall", 975 / 1300, "Oullins-Pierre-Bénite : vitrage cassé de la porte du hall d'un immeuble, remplacé par un verre feuilleté 44.2")],
  },
  {
    slug: "pierre-benite",
    nom: "Pierre-Bénite",
    cp: "69310",
    publie: true,
    intro:
      "Au sud de Lyon, j'interviens à Pierre-Bénite (commune d'Oullins-Pierre-Bénite) pour remplacer les vitrages cassés des logements, des parties communes et des locaux professionnels. Pour les portes d'immeuble, je pose du verre feuilleté 44.2, conforme aux exigences de sécurité.",
    voisines: ["Oullins", "Saint-Fons", "Irigny", "Saint-Genis-Laval", "Lyon 7e"],
    video: {
      src: "/videos/oullins-porte-hall-feuillete.mp4",
      poster: "/assets/villes/oullins-porte-hall-video.jpg",
      title: "Remplacement d'un vitrage feuilleté à Oullins-Pierre-Bénite suite à un coup de pied",
      date: "2026-12-29",
      autres: ["DdjinFqKpuG", "DbWNGekK1LB", "DbbbSo2IQ-7"],
    },
    chantiers: [V("oullins-porte-hall", 975 / 1300, "Oullins-Pierre-Bénite : vitrage cassé de la porte du hall d'un immeuble, remplacé par un verre feuilleté 44.2")],
  },
  {
    slug: "irigny",
    nom: "Irigny",
    cp: "69540",
    publie: true,
    intro:
      "Au sud de Lyon, j'interviens à Irigny pour les particuliers, les commerces et les copropriétés. Dans les immeubles, je remplace à l'identique les vitrages armés des parties communes, sans changer la menuiserie. Voici une intervention réalisée dans le local vélo d'un immeuble à Irigny.",
    voisines: ["Pierre-Bénite", "Oullins", "Saint-Genis-Laval", "Vernaison", "Charly", "Feyzin"],
    chantiers: [
      V("irigny-arme-1", 975 / 1300, "Irigny : remplacement d'un vitrage armé grande maille dans le local vélo d'un immeuble"),
      V("irigny-arme-2", 975 / 1300, "Irigny : remplacement d'un vitrage armé grande maille dans le local vélo d'un immeuble"),
    ],
  },
  {
    slug: "charbonnieres-les-bains",
    nom: "Charbonnières-les-Bains",
    cp: "69260",
    publie: false, // masquée tant qu\'il n\'y a pas de chantier réel dans cette ville
    intro:
      "À Charbonnières-les-Bains, dans l'ouest lyonnais, je remplace les vitrages de maisons et de résidences : doubles vitrages embués, baies vitrées, portes vitrées, miroirs sur mesure. La menuiserie reste en place, seul le verre est changé.",
    voisines: ["Tassin-la-Demi-Lune", "Écully", "Saint-Genis-les-Ollières", "Marcy-l'Étoile", "La Tour-de-Salvagny", "Dardilly"],
  },
  {
    slug: "dardilly",
    nom: "Dardilly",
    cp: "69570",
    publie: false, // masquée tant qu\'il n\'y a pas de chantier réel dans cette ville
    intro:
      "J'interviens à Dardilly chez les particuliers comme dans les entreprises et commerces de la zone d'activité. Vitre cassée à sécuriser, double vitrage à remplacer, vitrine endommagée : je peux poser un panneau OSB le jour même, puis le vitrage définitif sous 24 à 72 heures.",
    voisines: ["Écully", "Limonest", "Champagne-au-Mont-d'Or", "Charbonnières-les-Bains", "La Tour-de-Salvagny"],
  },
  {
    slug: "limonest",
    nom: "Limonest",
    cp: "69760",
    publie: false, // masquée tant qu\'il n\'y a pas de chantier réel dans cette ville
    intro:
      "Au nord-ouest de Lyon, j'interviens à Limonest pour les maisons, les bureaux et les commerces : remplacement de vitrages cassés, doubles vitrages, vitrines et miroirs. Je me déplace gratuitement pour le devis, et un seul interlocuteur suit votre chantier du premier appel à la pose.",
    voisines: ["Dardilly", "Champagne-au-Mont-d'Or", "Saint-Didier-au-Mont-d'Or", "Lissieu", "Écully"],
  },
  {
    slug: "champagne-au-mont-d-or",
    nom: "Champagne-au-Mont-d'Or",
    cp: "69410",
    publie: false, // masquée tant qu\'il n\'y a pas de chantier réel dans cette ville
    intro:
      "J'interviens à Champagne-au-Mont-d'Or, entre Écully et les Monts d'Or, pour les particuliers et les copropriétés. Je remplace les vitres cassées et les doubles vitrages sans changer la fenêtre, et je réalise des miroirs sur mesure pour salle de bain, dressing ou hall d'entrée.",
    voisines: ["Écully", "Dardilly", "Limonest", "Saint-Didier-au-Mont-d'Or", "Lyon 9e"],
  },
  {
    slug: "venissieux",
    nom: "Vénissieux",
    cp: "69200",
    publie: true,
    intro:
      "J'interviens à Vénissieux pour les particuliers, les commerces et les copropriétés, notamment pour les syndics et les régies : portes d'immeuble vandalisées, vitrages de parties communes, vitrines, miroirs. Je me rends sur place en autonomie et j'envoie un devis détaillé HT/TTC.",
    voisines: ["Lyon 8e", "Saint-Fons", "Saint-Priest", "Bron", "Corbas", "Feyzin"],
    chantiers: [
      V("venissieux-porte-1", 1040 / 1576, "Vénissieux : vitrage feuilleté cassé en bas d'une porte d'immeuble, remplacé"),
      V("venissieux-porte-2", 1040 / 1300, "Vénissieux : autre bas de porte d'immeuble, vitrage feuilleté remplacé (avant vu de dehors, après vu du hall)"),
      V("venissieux-miroir-ascenseur", 1040 / 1300, "Vénissieux : miroir de cabine d'ascenseur remplacé"),
    ],
    video: {
      src: "/videos/bas-de-porte-immeuble-vitrage.mp4",
      poster: "/assets/services/bas-de-porte-immeuble-vitrage-video.jpg",
      title: "Remplacement d'un vitrage feuilleté en bas d'une porte d'immeuble à Vénissieux",
      date: "2026-12-29",
      autres: ["DdjinFqKpuG", "DcbOYhoo9LT", "DbbbSo2IQ-7"],
    },
  },
  {
    slug: "saint-priest",
    nom: "Saint-Priest",
    cp: "69800",
    publie: true,
    intro:
      "À Saint-Priest, dans l'Est lyonnais, je remplace les vitrages cassés des logements, des immeubles et des locaux d'activité. Un simple vitrage est remplacé en moins de 2 heures en urgence ; un double vitrage ou un feuilleté, fabriqué sur mesure, est posé sous 24 à 72 heures.",
    voisines: ["Bron", "Vénissieux", "Chassieu", "Mions", "Corbas", "Genas"],
    video: {
      src: "/videos/porte-immeuble-feuillete-coup-de-pied.mp4",
      poster: "/assets/services/porte-immeuble-feuillete-coup-de-pied-video.jpg",
      title: "Remplacement d'un vitrage feuilleté à Saint-Priest suite à un coup de pied",
      date: "2026-12-21",
      autres: ["DdjinFqKpuG", "DbbbSo2IQ-7", "DcbOYhoo9LT"],
    },
    chantiers: [
      V("saint-priest-porte-feuillete", 1040 / 1300, "Saint-Priest : vitrage feuilleté de porte de hall explosé par un coup de pied, remplacé en moins de 24 h"),
      V("saint-priest-opale", 1024 / 1300, "Saint-Priest : vitrage feuilleté opale de clôture fissuré dans une résidence, remplacé à l'identique"),
    ],
  },
  {
    slug: "saint-fons",
    nom: "Saint-Fons",
    cp: "69190",
    publie: true,
    intro:
      "J'interviens à Saint-Fons pour remplacer les vitres cassées des particuliers, des commerces et des immeubles. Pour les portes d'entrée de résidence, je remets aux normes les anciens vitrages en passant au feuilleté 44.2, en conservant la menuiserie.",
    voisines: ["Vénissieux", "Pierre-Bénite", "Feyzin", "Lyon 7e", "Lyon 8e"],
    video: {
      youtube: "vULwqQrGYj8",
      poster: "/assets/villes/saint-fons-aerateur-video.jpg",
      title: "Remplacement d'un vitrage imprimé avec aérateur à Saint-Fons",
      date: "2026-12-16",
      autres: ["DbWNGekK1LB", "Da7wbV2Ioz9", "DbbbSo2IQ-7"],
    },
    chantiers: [
      V(
        "saint-fons-aerateur",
        1100 / 1300,
        "Saint-Fons : vitrage imprimé 200 fissuré dans un local poubelle, remplacé avec perçage du verre et pose d'un nouvel aérateur",
      ),
    ],
    texte: [
      {
        h2: "Un vitrage imprimé avec aérateur, c'est quoi ?",
        p: [
          "Le verre imprimé 200 est un verre dont une face porte un relief fin et régulier. Il laisse passer la lumière mais brouille la vue : on ne voit pas à travers. C'est pour cela qu'on le trouve souvent dans les locaux poubelles, les caves, les salles de bain et les parties communes des immeubles.",
          "Un local poubelle doit être aéré pour évacuer les odeurs et l'humidité. Quand la fenêtre ne s'ouvre pas, on perce le vitrage pour y poser un aérateur : une grille ronde qui laisse circuler l'air à travers la vitre.",
        ],
      },
      {
        h2: "Le chantier à Saint-Fons",
        p: [
          "Dans le local poubelle d'un immeuble de Saint-Fons, le vitrage imprimé 200 était fissuré depuis l'aérateur jusqu'au bas de la vitre. Je l'ai remplacé par un nouveau verre imprimé 200, percé pour recevoir un nouvel aérateur, sans changer la menuiserie.",
        ],
        liens: [
          { href: "/vitrier-syndic-regie-lyon", label: "Vitrier pour les syndics et les régies" },
          { href: "/realisations", label: "Toutes mes réalisations en images" },
        ],
      },
    ],
  },
  {
    slug: "neuville-sur-saone",
    nom: "Neuville-sur-Saône",
    cp: "69250",
    publie: false, // masquée tant qu\'il n\'y a pas de chantier réel dans cette ville
    intro:
      "Au nord de Lyon, au bord de la Saône, j'interviens à Neuville-sur-Saône pour les maisons, les commerces et les copropriétés : vitres cassées, doubles vitrages embués, verres de portes anciennes remplacés à l'identique, miroirs sur mesure.",
    voisines: ["Rillieux-la-Pape", "Fontaines-sur-Saône", "Genay", "Montanay", "Albigny-sur-Saône"],
  },
  {
    slug: "villefranche-sur-saone",
    nom: "Villefranche-sur-Saône",
    cp: "69400",
    publie: false, // masquée tant qu\'il n\'y a pas de chantier réel dans cette ville
    intro:
      "J'interviens jusqu'à Villefranche-sur-Saône, dans le Beaujolais, pour les particuliers, les commerces et les copropriétés. Je me déplace pour prendre les mesures, j'envoie un devis gratuit et je remplace le vitrage sans changer votre menuiserie : vitrines, portes d'immeuble, doubles vitrages, miroirs.",
    voisines: ["Gleizé", "Limas", "Arnas", "Anse", "Jassans-Riottier"],
  },
];

export const SHOW_DRAFTS_VILLES = process.env.VERCEL_ENV !== "production";

export function villesVisibles() {
  return VILLES.filter((v) => SHOW_DRAFTS_VILLES || v.publie);
}
