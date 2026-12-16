import type { Post } from "@/lib/blog";

const post: Post = {
  slug: "simple-ou-double-vitrage-fenetre-ancienne",
  title: "Double vitrage sur une fenêtre ancienne : est-ce possible ?",
  description:
    "Peut-on mettre un double vitrage sur une fenêtre ancienne en bois ? Pas dans l'ouvrant d'origine. Les deux vraies solutions, expliquées par un artisan vitrier à Lyon.",
  date: "2026-12-16",
  publie: true,
  image: "/assets/services/mastic-apres.jpg",
  imageAlt: "Fenêtre ancienne en bois avec un vitrage neuf posé au mastic traditionnel",
  avantApresEnHaut: {
    avant: "/assets/services/mastic-avant.jpg",
    apres: "/assets/services/mastic-apres.jpg",
    ratio: 1100 / 1183,
    caption: "Francheville : vitre fendue d'une fenêtre ancienne, remplacée et posée au mastic traditionnel.",
  },
  body: [
    {
      p: "Quand une vitre casse sur une fenêtre ancienne, la question revient presque à chaque fois : « Tant qu'à faire, on ne pourrait pas mettre du double vitrage ? » La réponse courte : pas dans l'ouvrant d'origine. Il reste deux vraies solutions, et je vous explique ici comment choisir.",
    },
    { h2: "Pourquoi un double vitrage ne rentre pas dans une fenêtre ancienne" },
    {
      p: "Le verre est posé dans la feuillure, l'encoche du cadre prévue pour le recevoir. Sur une fenêtre ancienne en bois, cette feuillure a été faite pour un simple vitrage, qui mesure en général 3 ou 4 mm d'épaisseur.",
    },
    {
      p: "Un double vitrage, c'est deux verres séparés par une lame d'air ou de gaz. Le plus courant, le 4/16/4, fait 24 mm d'épaisseur : six fois plus qu'un simple vitrage. Il ne rentre tout simplement pas dans la feuillure d'origine.",
    },
    {
      p: "Il y a aussi le poids. Un verre de 4 mm pèse environ 10 kg au mètre carré, un double vitrage 4/16/4 environ 20 kg. Un ouvrant ancien n'est pas fait pour porter le double : même en creusant la feuillure, il finirait par s'affaisser et frotter.",
    },
    { h2: "Solution 1 : garder le simple vitrage, remplacé à l'identique" },
    {
      p: "C'est la solution que je fais le plus souvent sur les fenêtres anciennes. Je remplace le verre cassé par un verre de même épaisseur et je le pose au mastic traditionnel, comme à l'origine. La fenêtre garde son aspect et son cachet, sans travaux de menuiserie.",
    },
    {
      p: "Comme je transporte du verre en stock dans mon camion, un simple vitrage est recoupé sur place et remplacé en moins de 2 heures en urgence.",
    },
    { p: "C'est le bon choix quand :" },
    {
      ul: [
        "La fenêtre a du cachet (immeuble ancien, petits bois, verre imprimé ou martelé d'origine) et vous voulez la conserver.",
        "C'est une fenêtre de cage d'escalier, de cave ou d'un local non chauffé, où l'isolation compte peu.",
        "Vous voulez simplement réparer une vitre cassée, vite, sans gros chantier.",
      ],
    },
    {
      galerie: [
        {
          avant: "/assets/realisations/09-avant.jpg",
          apres: "/assets/realisations/09-apres.jpg",
          ratio: 1091 / 1300,
          caption: "Lyon 2e : vitrage martelé d'une fenêtre de cage d'escalier remplacé à l'identique, posé au mastic traditionnel.",
        },
      ],
    },
    { h2: "Solution 2 : changer l'ouvrant pour passer au double vitrage" },
    {
      p: "Si vous voulez vraiment du double vitrage, il faut un nouvel ouvrant, c'est-à-dire la partie de la fenêtre qui s'ouvre et qui porte le verre, avec une feuillure faite pour un double vitrage. Le dormant, la partie fixée au mur, peut souvent être conservé.",
    },
    {
      p: "Dans une pièce chauffée, c'est un vrai gain de confort : moins de pertes de chaleur, moins de condensation sur les vitres et moins de bruit de la rue. J'explique comment ça se passe étape par étape dans un article dédié.",
    },
    {
      liens: [
        { href: "/blog/simple-vers-double-vitrage-ouvrant", label: "Changer un simple vitrage en double vitrage" },
      ],
    },
    { h2: "Et le survitrage ?" },
    {
      p: "Le survitrage consiste à ajouter un second verre devant la vitre existante. Je n'en pose pas : quand on me demande d'isoler une fenêtre à simple vitrage, je propose un vrai double vitrage, avec un nouvel ouvrant.",
    },
    { h2: "Comment je vous conseille" },
    {
      p: "Je viens sur place, je regarde la fenêtre, son usage et l'état du bois, et je vous dis honnêtement ce qui est le plus adapté, sans vous pousser vers la solution la plus chère. Le déplacement pour établir le devis est gratuit, et le devis est sans engagement.",
    },
    {
      liens: [
        { href: "/survitrage-lyon", label: "Survitrage ou double vitrage à Lyon" },
        { href: "/double-vitrage-lyon", label: "Remplacement de double vitrage" },
        { href: "/blog/pose-au-mastic-traditionnel", label: "La pose au mastic traditionnel" },
      ],
    },
  ],
};

export default post;
