import type { Post } from "@/lib/blog";

const post: Post = {
  slug: "simple-vers-double-vitrage-ouvrant",
  title: "Changer un simple vitrage en double vitrage : comment ça se passe ?",
  description:
    "Remplacer un simple vitrage par un double vitrage ? Le verre seul ne suffit pas : il faut changer l'ouvrant. Ce qui change, ce qui reste, les étapes et le devis gratuit à Lyon.",
  date: "2026-12-16",
  publie: true,
  image: "/assets/realisations/08-apres.jpg",
  imageAlt: "Double vitrage neuf posé dans une fenêtre PVC",
  body: [
    {
      p: "On me demande souvent de remplacer un simple vitrage par un double vitrage, en gardant la même fenêtre. Malheureusement, ce n'est presque jamais possible en changeant seulement le verre. Voici pourquoi, et comment on passe vraiment au double vitrage.",
    },
    { h2: "Pourquoi on ne peut pas changer seulement le verre" },
    {
      p: "Le verre est posé dans la feuillure, l'emplacement prévu pour lui dans le cadre de l'ouvrant. Sur une fenêtre en simple vitrage, cette feuillure est faite pour un verre fin, de 3 ou 4 mm. Un double vitrage courant, le 4/16/4, fait 24 mm d'épaisseur : il ne rentre pas.",
    },
    {
      p: "Il pèse aussi environ deux fois plus lourd. Un ouvrant prévu pour un simple vitrage n'est pas fait pour porter ce poids.",
    },
    { h2: "La solution : un nouvel ouvrant" },
    {
      p: "Pour passer au double vitrage, il faut un nouvel ouvrant, avec une feuillure et des parcloses faites pour un double vitrage.",
    },
    {
      ul: [
        "Ce qui change : l'ouvrant, c'est-à-dire la partie de la fenêtre qui s'ouvre et qui porte le vitrage, et le vitrage lui-même.",
        "Ce qui peut souvent rester : le dormant, la partie fixée au mur.",
      ],
    },
    { h2: "Ce que vous y gagnez" },
    {
      p: "Dans une pièce chauffée, le double vitrage limite les pertes de chaleur, réduit la condensation sur les vitres et atténue les bruits extérieurs. C'est un vrai gain de confort, surtout dans une chambre ou un séjour.",
    },
    {
      p: "Sur une fenêtre de cage d'escalier, de cave ou d'un local non chauffé, le gain est faible. Garder un simple vitrage remplacé à l'identique est alors souvent plus raisonnable.",
    },
    { h2: "Comment ça se passe, étape par étape" },
    {
      ul: [
        "Je passe une première fois pour voir la fenêtre et prendre les dimensions.",
        "J'établis moi-même un devis gratuit et sans engagement.",
        "Si vous acceptez, je m'occupe de tout jusqu'à la pose.",
      ],
    },
    { h2: "Et le survitrage ?" },
    {
      p: "Le survitrage, qui consiste à ajouter un second verre devant la vitre existante, est parfois présenté comme une solution plus simple. Je n'en pose pas : je propose un vrai double vitrage.",
    },
    { h2: "Fenêtre ancienne en bois : un cas à part" },
    {
      p: "Sur une fenêtre ancienne qui a du cachet, on peut aussi choisir de garder le simple vitrage d'origine et de le remplacer à l'identique, au mastic traditionnel. J'explique comment choisir dans un article dédié.",
    },
    {
      liens: [
        { href: "/blog/simple-ou-double-vitrage-fenetre-ancienne", label: "Double vitrage sur une fenêtre ancienne" },
      ],
    },
    { h2: "Votre fenêtre est déjà en double vitrage ?" },
    {
      p: "Là, pas besoin de changer l'ouvrant : un double vitrage cassé, fissuré ou plein de buée se remplace sans changer la fenêtre. Le vitrage est fabriqué sur mesure et posé sous 24 à 72 heures.",
    },
    {
      galerie: [
        {
          avant: "/assets/realisations/08-avant.jpg",
          apres: "/assets/realisations/08-apres.jpg",
          ratio: 1100 / 1099,
          caption: "Saint-Genis-les-Ollières : double vitrage cassé remplacé sur une fenêtre PVC, sans changer la fenêtre.",
        },
      ],
    },
    {
      liens: [
        { href: "/survitrage-lyon", label: "Survitrage ou double vitrage à Lyon" },
        { href: "/double-vitrage-lyon", label: "Remplacement de double vitrage" },
        { href: "/blog/buee-entre-les-vitres-double-vitrage", label: "Buée entre les vitres d'un double vitrage" },
      ],
    },
    { p: "J'interviens à Lyon, dans la métropole et dans l'Est lyonnais." },
  ],
};

export default post;
