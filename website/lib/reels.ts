// Vidéos Instagram de Léo proposées sous « Voir plus d'interventions », en bas des pages qui montrent déjà une vidéo de chantier.
// Le texte décrit la vidéo pour les lecteurs d'écran. Le miroir a une musique de la bibliothèque Instagram : au clic il
// s'ouvre sur Instagram. Les autres se lisent directement sur la page (à préférer).
export const REELS = {
  DdjinFqKpuG: "Porte d'immeuble brisée, vitrage remplacé le jour même",
  DcRFiu0Im4O: "Remplacement d'une porte vitrée de hall",
  "DbbbSo2IQ-7": "Pose d'un double vitrage à la ventouse",
  DcbOYhoo9LT: "Découpe du verre sur place pour une porte d'immeuble",
  DbWNGekK1LB: "Remplacement d'un vitrage martelé à l'identique",
  Da7wbV2Ioz9: "Vitrage de porte remplacé le jour même pour une copropriété",
  "Dd4CGY7h-Es": "Remplacement d'un miroir dans un hall d'immeuble",
} as const;

export type CodeReel = keyof typeof REELS;
